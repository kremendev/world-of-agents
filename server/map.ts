import {
  AGENT_IDS,
  LIMITS,
  parseEvent,
  type AgentId,
  type AgentState,
  type OfficeEvent,
  type ToolCounts,
} from '../src/events/schema';
import type { GuildLead } from '../src/state/office';
import { NOTE_AGENTS, proposalOf, type NoteAgent } from '../src/team/note';
import type { HookInput } from './hook-input';

/** A task card: one Agent call by the Lead, keyed by that call's `tool_use_id`. */
export type Card = { taskId: string; owner: AgentId; title: string; agentId?: string; done: boolean };

/**
 * One subagent run, keyed by its `agent_id`. A stopped run is kept: hooks run in the background and can
 * arrive out of order, so a start or a tool call that lands after its stop must be ignored.
 */
export type Run = {
  agent: AgentId;
  taskId?: string;
  state: AgentState;
  stopped: boolean;
  /** The tool its last PermissionRequest was for, and when: its own PreToolUse may still land after it. */
  asked?: { tool: string | undefined; at: number };
  /** The tools it asked for that haven't come back yet, while its flag is up (v5.3). */
  open?: readonly string[];
  /** The Read, Grep and Glob calls the hall saw it start, before it stopped. None seen yet: undefined. */
  tools?: ToolCounts;
};

export type MapState = {
  /**
   * The session the hall follows: the first one it hears from, until another starts new, cleared or resumed, or you
   * type a prompt in another (3.4g). Null until it hears from one.
   */
  session: string | null;
  /** Oldest first: a subagent that starts is matched to the oldest open card of its type. */
  cards: readonly Card[];
  runs: Readonly<Record<string, Run>>;
  /** The run that used Edit, Write or Bash last: a permission_prompt doesn't say who is waiting (promptOpen()). */
  lastWriter: string | null;
  /** A PermissionRequest has arrived in this session, so they get here and a permission_prompt has nothing to guess. */
  askSeen: boolean;
  /** The same for the Lead: the tools it asked for, while its flag is up; none: no flag. */
  leadOpen: readonly string[];
  /** v3.4: the team's specialist runs seen, by agent_id: whose, which, and whether it has stopped. */
  specialists: Readonly<Record<string, { lead: GuildLead; name: string; stopped: boolean }>>;
};

export const INITIAL_MAP: MapState = {
  session: null,
  cards: [],
  runs: {},
  lastWriter: null,
  askSeen: false,
  leadOpen: [],
  specialists: {},
};

type Step = { state: MapState; events: OfficeEvent[] };

const nothing = (state: MapState): Step => ({ state, events: [] });

const PREFIX = 'world-of-agents:';
/** What a subagent says to the Lead when its SubagentStop carries no last message (run 2, in `auto` mode). */
const REPORT_SENT = 'Report sent to the Lead';
const READING: ReadonlySet<string> = new Set(['Read', 'Grep', 'Glob']);
const WRITING: ReadonlySet<string> = new Set(['Edit', 'Write', 'Bash', 'PowerShell']);
const isReading = (tool: string): tool is keyof ToolCounts => READING.has(tool);
const NO_CALLS: ToolCounts = { Read: 0, Grep: 0, Glob: 0 };
/**
 * A tool's PreToolUse fires 12 to 18 ms before its PermissionRequest (run 4), and each hook is its own process,
 * so they can land in either order. A PreToolUse for the same tool this soon after is that one, not your approval.
 */
const LATE_PRE_TOOL_USE_MS = 1000;
/** The SessionStart sources that switch the hall to that session and reset the run. Not `compact`. */
const TAKES_OVER: ReadonlySet<string> = new Set(['startup', 'clear', 'resume']);

const GUILD_LEAD: Readonly<Record<string, GuildLead>> = {
  design: 'designer',
  frontend: 'frontend',
  backend: 'backend',
  review: 'reviewer',
};
const SPECIALIST = /^woa-team:(design|frontend|backend|review)-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

/** `woa-team:<guild>-<name>` (v3.4) to its guild lead and its name. Anything else is no specialist. */
export function specialistOf(type: string | undefined): { lead: GuildLead; name: string } | null {
  const match = SPECIALIST.exec(type ?? '');
  return match && match[2]!.length <= 40 ? { lead: GUILD_LEAD[match[1]!]!, name: match[2]! } : null;
}

/**
 * A specialist's hook, in the session the hall follows (v3.4): at work from the first one seen, done at its
 * SubagentStop. Its guild lead's own state stays its own. A hook after the stop changes nothing.
 */
function specialistHook(
  state: MapState,
  input: HookInput,
  who: { lead: GuildLead; name: string },
  at: number,
): Step {
  const id = input.agent_id;
  if (!id || !state.session || input.session_id !== state.session) return nothing(state);
  const file = changed(input, who.lead, at, who.name);
  if (file.length > 0) {
    // the hooks of one run can land in any order: a change counts, whether its start or its stop has been seen or not
    return { state, events: file };
  }
  const seen = state.specialists[id];
  if (seen?.stopped) return nothing(state);
  const stopping = input.hook_event_name === 'SubagentStop';
  if (seen && !stopping) return nothing(state);
  const specialists = { ...state.specialists, [id]: { ...who, stopped: stopping } };
  // A stop of one never seen at work says nothing: there is no label to take away.
  if (!seen && stopping) return { state: { ...state, specialists }, events: [] };
  return {
    state: { ...state, specialists },
    events: [{ type: 'specialist', lead: who.lead, name: who.name, working: !stopping, at }],
  };
}

/** v5.1: the file an Edit or Write that has run changed, as an event; none for any other hook. */
function changed(input: HookInput, agent: AgentId, at: number, specialist?: string): OfficeEvent[] {
  if (input.hook_event_name !== 'PostToolUse' || !input.changed_file) return [];
  return [{ type: 'file', agent, ...(specialist ? { specialist } : {}), path: input.changed_file, at }];
}

/** `world-of-agents:<name>` to one of our five ids. Anything else (built-in agents, other plugins) is not ours. */
export function agentOf(type: string | undefined): AgentId | null {
  const name = type?.startsWith(PREFIX) ? type.slice(PREFIX.length) : undefined;
  return AGENT_IDS.find((id) => id === name) ?? null;
}

/**
 * Turns one hook post into the OfficeEvents it means, following the run table in docs/v2-brief.md.
 * Pure: returns the next state and the events, and never changes the state it is given. Every event goes
 * through parseEvent() on the way out; one that fails is dropped. Where agents stand is the page's job.
 * `at` is the hook's time in ms on the server's clock.
 */
export function mapHook(state: MapState, input: HookInput, at: number): Step {
  const agent = agentOf(input.agent_type);
  const specialist = agent ? null : specialistOf(input.agent_type);
  if (!agent && !specialist) return nothing(state);
  const step = agent ? route(state, input, agent, at) : specialistHook(state, input, specialist!, at);
  // anything else the Lead does takes its flag down, whatever it had asked for
  const moved = step.events.some((e) => e.type === 'state' && e.agent === 'lead' && e.state !== 'needs-you');
  return {
    state: moved && step.state.leadOpen.length > 0 ? { ...step.state, leadOpen: [] } : step.state,
    events: step.events.flatMap((event) => {
      const result = parseEvent(event);
      return result.ok ? [result.event] : [];
    }),
  };
}

function route(state: MapState, input: HookInput, agent: AgentId, at: number): Step {
  const session = input.session_id;
  if (input.hook_event_name === 'SessionStart' && session && TAKES_OVER.has(input.source ?? '')) {
    // The desktop app serves a session from a fresh process after a focus change, and that process resumes the session
    // the hall already follows: the same conversation goes on, so the run does too. Another session's resume takes over.
    if (input.source === 'resume' && session === state.session) return nothing(state);
    return takeOver(session, at);
  }
  // 3.4g (Dima's desktop test, 14 Nov): a new session took the hall over, and going back to the older one, still open in
  // the desktop app, sends no SessionStart, so that session's run never reached the hall. The session you type into is
  // the one you watch. A frame (a background run's notice, a hand-back) comes with no prompt text, so it never does this.
  if (session && state.session && session !== state.session && typedPrompt(input, agent)) {
    const over = takeOver(session, at);
    const next = dispatch(over.state, input, agent, at);
    return { state: next.state, events: [...over.events, ...next.events] };
  }
  // One session at a time: hooks from another Claude Code window don't mix into this run. A hall with no
  // session yet (it started after Claude Code) follows the first one it hears from.
  const followed = state.session ?? session;
  if (!followed || session !== followed) return nothing(state);
  return dispatch(state.session ? state : { ...state, session: followed }, input, agent, at);
}

/** One hook from the session the hall follows. */
function dispatch(state: MapState, input: HookInput, agent: AgentId, at: number): Step {
  // The Lead's own events carry no agent_id; every event inside a subagent does.
  const sub = input.agent_id && agent !== 'lead' ? input.agent_id : null;
  const byLead = !input.agent_id && agent === 'lead';
  switch (input.hook_event_name) {
    case 'UserPromptSubmit':
      return byLead ? prompted(state, input, at) : nothing(state);
    case 'PreToolUse':
      if (sub) return toolUsed(state, sub, agent, input.tool_name, at);
      if (!byLead) return nothing(state);
      // The Lead reads the project too. Handing out a task is thinking again.
      if (READING.has(input.tool_name ?? '')) return { state, events: [lead('reading', at)] };
      if (input.tool_name !== 'Agent') return nothing(state);
      return handOut(state, input, at);
    case 'SubagentStart':
      return sub && !state.runs[sub] ? startRun(state, sub, agent, at) : nothing(state);
    case 'Notification':
      return notified(state, input, agent, sub, at);
    case 'PermissionRequest':
      return asking(state, agent, sub, input.tool_name, at);
    case 'SubagentStop':
      if (!sub) return nothing(state);
      // v3.3: the quality gate sent the agent back, or it failed its last try (gate.mjs forwards these stops).
      if (input.gate === 'retry') return act(state, sub, agent, 'thinking', at);
      return withNote(
        input,
        input.gate === 'failed'
          ? gateFailed(state, sub, agent, input.last_assistant_message, at)
          : stopRun(state, sub, agent, input.last_assistant_message, at),
        at,
      );
    case 'PostToolUse': {
      const back = came(state, sub, agent, input.tool_name, at);
      if (input.changed_file)
        return { state: back.state, events: [...changed(input, agent, at), ...back.events] };
      if (!byLead) return back;
      const step = agentReturned(back.state, input, at);
      return { ...step, events: [...back.events, ...step.events] };
    }
    case 'PostToolUseFailure':
      return came(state, sub, agent, input.tool_name, at);
    case 'Stop':
      return byLead ? withNote(input, turnEnded(state, input, at), at) : nothing(state);
    case 'StopFailure':
      return byLead ? { state, events: [lead('error', at)] } : nothing(state);
    case 'SessionEnd': {
      const rest = everyoneRests(state, at);
      return { state: rest.state, events: [...rest.events, { type: 'session-end', at }] };
    }
    default:
      return nothing(state); // SessionStart from compaction, and any event Claude Code adds later
  }
}

const lead = (state: AgentState, at: number): OfficeEvent => ({ type: 'state', agent: 'lead', state, at });

const taskEvent = (card: Card, status: 'todo' | 'in-progress' | 'done', at: number): OfficeEvent => ({
  type: 'task',
  taskId: card.taskId,
  title: card.title,
  owner: card.owner,
  status,
  at,
});

/** The runs of `agent` that have not stopped, oldest first. */
const running = (state: MapState, agent: AgentId) =>
  Object.entries(state.runs).filter(([, run]) => run.agent === agent && !run.stopped);

/** The state event for run `id`'s agent, with the number of copies when more than one is running. */
function shown(state: MapState, id: string, at: number): OfficeEvent {
  const run = state.runs[id]!;
  const copies = running(state, run.agent).length;
  return {
    type: 'state',
    agent: run.agent,
    state: run.state,
    ...(run.taskId ? { taskId: run.taskId } : {}),
    ...(copies > 1 ? { copies } : {}),
    at,
  };
}

/** A prompt you typed to the Lead: not a frame (send.mjs drops a frame's text), and not empty. */
const typedPrompt = (input: HookInput, agent: AgentId): boolean =>
  input.hook_event_name === 'UserPromptSubmit' &&
  agent === 'lead' &&
  !input.agent_id &&
  !input.task_notification &&
  !input.agent_message &&
  Boolean(input.prompt?.trim());

/**
 * A new, cleared or resumed session takes the hall over and resets the run, so restarting Claude Code needs
 * no hall restart; so does a prompt typed in another session (3.4g). Compaction starts the current session again
 * mid-run: same run, nothing to reset.
 */
function takeOver(session: string, at: number): Step {
  return { state: { ...INITIAL_MAP, session }, events: [{ type: 'reset', at }] };
}

function prompted(state: MapState, input: HookInput, at: number): Step {
  const notice = input.task_notification;
  if (notice) {
    // A background subagent ended, and Claude Code tells the Lead as if you had typed it. It is not a new
    // run, and it doesn't end the card (its SubagentStop does). Any status but "completed" reopens it.
    const id = notice.tool_use_id;
    const failure = id && notice.status !== 'completed' ? failed(state, id, at) : nothing(state);
    return { state: failure.state, events: [...failure.events, lead('thinking', at)] };
  }
  // A hand-back (agent_message) or any other prompt that starts with a tag comes with no text: the Lead reads
  // a result, and the header keeps its run text.
  const text = input.prompt?.trim();
  return { state, events: [...(text ? [{ type: 'run' as const, text, at }] : []), lead('thinking', at)] };
}

/** The Lead hands out a task with the Agent tool: a new card for the agent that owns it, and the Lead thinks. */
function handOut(state: MapState, input: HookInput, at: number): Step {
  const thinking = { state, events: [lead('thinking', at)] };
  const taskId = input.tool_use_id;
  const owner = agentOf(input.tool_input?.subagent_type);
  if (!taskId || !owner || owner === 'lead') return thinking;
  if (state.cards.some((c) => c.taskId === taskId)) return thinking;
  const card: Card = {
    taskId,
    owner,
    title: input.tool_input?.description?.trim() || 'Untitled task',
    done: false,
  };
  const event = taskEvent(card, 'todo', at);
  // A tool_use_id that can't be a task id (odd characters, too long) gets no card at all.
  if (!parseEvent(event).ok) return thinking;
  const withCard = { ...state, cards: [...state.cards, card] };
  // The Agent call and its SubagentStart can fire in the same millisecond, and each hook is its own process,
  // so the subagent can get here first. PostToolUse corrects the match if another run of that agent is the one.
  const started = running(state, owner).find(([, run]) => !run.taskId)?.[0];
  if (!started) return { state: withCard, events: [event, ...thinking.events] };
  const linked = link(withCard, taskId, started);
  return {
    state: linked,
    events: [taskEvent(card, 'in-progress', at), shown(linked, started, at), ...thinking.events],
  };
}

/**
 * Adds a subagent run and gives it its card: the one PostToolUse already linked to it, or else the oldest
 * open card of its type that has no run yet (SubagentStart carries no tool_use_id).
 */
function linkRun(state: MapState, id: string, agent: AgentId): { state: MapState; card?: Card } {
  const card =
    state.cards.find((c) => c.agentId === id) ??
    state.cards.find((c) => c.owner === agent && !c.done && !c.agentId);
  const cards = card ? state.cards.map((c) => (c === card ? { ...c, agentId: id } : c)) : state.cards;
  const run: Run = { agent, taskId: card?.taskId, state: 'thinking', stopped: false };
  return { state: { ...state, cards, runs: { ...state.runs, [id]: run } }, card };
}

function startRun(state: MapState, id: string, agent: AgentId, at: number): Step {
  const linked = linkRun(state, id, agent);
  const card = linked.card && !linked.card.done ? [taskEvent(linked.card, 'in-progress', at)] : [];
  return { state: linked.state, events: [...card, shown(linked.state, id, at)] };
}

/** A subagent run doing something. A run never seen starting is started first; a stopped run stays stopped. */
function act(state: MapState, id: string, agent: AgentId, activity: AgentState, at: number): Step {
  if (state.runs[id]?.stopped) return nothing(state);
  const started = state.runs[id] ? nothing(state) : startRun(state, id, agent, at);
  const run = { ...started.state.runs[id]!, state: activity };
  const next = { ...started.state, runs: { ...started.state.runs, [id]: run } };
  return { state: next, events: [...started.events, shown(next, id, at)] };
}

function toolUsed(state: MapState, id: string, agent: AgentId, tool: string | undefined, at: number): Step {
  const activity = !tool ? null : READING.has(tool) ? 'reading' : WRITING.has(tool) ? 'writing' : null;
  if (!tool || !activity) return nothing(state);
  const run = state.runs[id];
  const asked = run?.state === 'needs-you' ? run.asked : undefined;
  const late = asked && asked.tool === tool && at - asked.at < LATE_PRE_TOOL_USE_MS;
  const step = late ? nothing(state) : act(state, id, agent, activity, at);
  if (run?.stopped) return step;
  // A late PreToolUse is still a call the run made: it doesn't clear the flag, but it counts.
  const next = activity === 'writing' ? { ...step.state, lastWriter: id } : counted(step.state, id, tool);
  return { ...step, state: next };
}

/** One more Read, Grep or Glob seen from run `id`, up to LIMITS.toolCalls, so its report still passes parseEvent(). */
function counted(state: MapState, id: string, tool: string): MapState {
  const run = state.runs[id];
  if (!run || !isReading(tool)) return state;
  const seen = run.tools ?? NO_CALLS;
  const tools = { ...seen, [tool]: Math.min(seen[tool] + 1, LIMITS.toolCalls) };
  return { ...state, runs: { ...state.runs, [id]: { ...run, tools } } };
}

/**
 * A PermissionRequest says who is asking, the moment Claude Code asks: a subagent's has its agent_id, the
 * Lead's has none (run 4). No hook says when you answer: the flag clears when that tool comes back (came()), or at the
 * agent's next event, whichever is first.
 */
function asking(
  before: MapState,
  agent: AgentId,
  sub: string | null,
  tool: string | undefined,
  at: number,
): Step {
  const state = { ...before, askSeen: true };
  if (!sub)
    return {
      state: { ...state, leadOpen: [...state.leadOpen, tool ?? ''] },
      events: [lead('needs-you', at)],
    };
  const was = state.runs[sub];
  const open = [...(was?.state === 'needs-you' ? (was.open ?? []) : []), tool ?? ''];
  const step = act(state, sub, agent, 'needs-you', at);
  const run = step.state.runs[sub];
  return run
    ? {
        ...step,
        state: { ...step.state, runs: { ...step.state.runs, [sub]: { ...run, asked: { tool, at }, open } } },
      }
    : step;
}

/**
 * A tool came back, so whatever it asked you is answered (v5.3, Dima, 29 Dec: his "needs you" stayed up after he had
 * approved, until that agent's next tool, and the Lead's own edits never took it down). With two asks open, the flag
 * stays for the other. A tool that never asked changes nothing.
 */
function came(
  state: MapState,
  sub: string | null,
  agent: AgentId,
  tool: string | undefined,
  at: number,
): Step {
  const without = (open: readonly string[]) => {
    const i = open.indexOf(tool ?? '');
    return i < 0 ? null : open.filter((_, k) => k !== i);
  };
  if (!sub) {
    const left = agent === 'lead' ? without(state.leadOpen) : null;
    if (!left) return nothing(state);
    return { state: { ...state, leadOpen: left }, events: left.length > 0 ? [] : [lead('thinking', at)] };
  }
  const run = state.runs[sub];
  const left = run?.state === 'needs-you' && !run.stopped ? without(run.open ?? []) : null;
  if (!run || !left) return nothing(state);
  const next = { ...state, runs: { ...state.runs, [sub]: { ...run, open: left } } };
  return left.length > 0 ? nothing(next) : act(next, sub, agent, 'thinking', at);
}

/**
 * A permission_prompt comes 6 s after the prompt opens and doesn't say who is waiting: even for a subagent's
 * tool it has the Lead's agent_type and no agent_id (runs 3 and 4). A PermissionRequest has named the agent by
 * then, so once one has arrived in this session it adds nothing and never guesses. If none has (the hall started
 * mid-wait, or an older Claude Code): Edit, Write and Bash are the tools that ask and each one's PreToolUse comes
 * just before its prompt, so the waiting agent is the running subagent that used one last, or the Lead if none.
 */
function promptOpen(state: MapState, agent: AgentId, sub: string | null, at: number): Step {
  if (sub) return act(state, sub, agent, 'needs-you', at);
  if (state.askSeen) return nothing(state);
  const writer = state.lastWriter;
  const run = writer ? state.runs[writer] : undefined;
  return writer && run && !run.stopped
    ? act(state, writer, run.agent, 'needs-you', at)
    : { state, events: [lead('needs-you', at)] };
}

/** idle_prompt: the Lead has finished and Claude Code waits for your next message. Nothing needs approving. */
function notified(state: MapState, input: HookInput, agent: AgentId, sub: string | null, at: number): Step {
  if (input.notification_type === 'idle_prompt') return { state, events: [{ type: 'awaiting-prompt', at }] };
  return input.notification_type === 'permission_prompt' ? promptOpen(state, agent, sub, at) : nothing(state);
}

/**
 * A subagent run ends: its last message to the Lead, its card Done and the agent done, even when the run
 * already counts as stopped. All three recorded runs send SubagentStop, so it is what ends a card. Run 2 (`auto`
 * mode) sent no last message (the report came in a hand-back the hall never sees), so the message then only
 * says it was sent. A run whose task already failed keeps its agent in error and its card open. The Reviewer's
 * report carries the Read, Grep and Glob calls the hall saw it start (none seen: zeros), so the review board can
 * show them beside what the Reviewer says it ran. Only this, the Reviewer's own stop, gives a message `tools`.
 */
function stopRun(state: MapState, id: string, agent: AgentId, text: string | undefined, at: number): Step {
  // A stop whose start never arrived still links its run to a card, and a late start is then ignored.
  const linked = state.runs[id] ? state : linkRun(state, id, agent).state;
  const run: Run = { ...linked.runs[id]!, stopped: true };
  let next: MapState = { ...linked, runs: { ...linked.runs, [id]: run } };
  const events: OfficeEvent[] = [
    {
      type: 'message',
      from: agent,
      to: 'lead',
      text: text?.trim() ? text : REPORT_SENT,
      ...(agent === 'reviewer' ? { tools: run.tools ?? NO_CALLS } : {}),
      at,
    },
  ];
  // Only failed() gives a run the error state: a failed subagent stays failed.
  if (run.state === 'error') return { state: next, events };
  if (run.taskId) {
    const ended = finish(next, run.taskId, at);
    next = ended.state;
    events.push(...ended.events);
  }
  // Another copy still running keeps the agent busy; the last one to stop sends it to rest.
  const other = running(next, agent).at(-1);
  events.push(
    other
      ? shown(next, other[0], at)
      : { type: 'state', agent, state: 'done', ...(run.taskId ? { taskId: run.taskId } : {}), at },
  );
  return { state: next, events };
}

/**
 * v3.7 (option A, Dima): a guild lead's note, proposed in the last line of its own final report, or null. Only a
 * `SubagentStop` of one of the four guild leads, by the agent type Claude Code set, and never one the quality gate sent
 * back to work, or from v5.1 the Lead's own answer: never a specialist, a frame or a text that only claims to be one. The hall keeps the text.
 */
export function proposalIn(input: HookInput): { agent: NoteAgent; text: string; project: string } | null {
  // v5.1: the Lead's own answer, the main thread's Stop, which has no agent id; a guild lead's always has one.
  const stop = input.hook_event_name;
  const byLead = stop === 'Stop' && !input.agent_id && input.agent_type === 'world-of-agents:lead';
  if (!byLead && (stop !== 'SubagentStop' || input.gate === 'retry' || !input.agent_id)) return null;
  // v3.9: a note belongs to its project, so a stop that names none proposes nothing.
  if (!input.project) return null;
  const agent = NOTE_AGENTS.find(
    (a) => input.agent_type === `world-of-agents:${a}` && (a === 'lead') === byLead,
  );
  const text = agent ? proposalOf(input.last_assistant_message) : null;
  return agent && text !== null ? { agent, text, project: input.project } : null;
}

/** A stop's step, and after it the feed's "proposed a note" row when its report proposed one. */
function withNote(input: HookInput, step: Step, at: number): Step {
  const note = proposalIn(input);
  return note ? { ...step, events: [...step.events, { type: 'note', agent: note.agent, at }] } : step;
}

/**
 * The quality gate's last try failed (v3.3): the agent's last message goes to the Lead, the agent shows the error, and its
 * card stays In progress, for Dima to look at. The run counts as stopped, so a late hook can't put it back to work.
 */
function gateFailed(state: MapState, id: string, agent: AgentId, text: string | undefined, at: number): Step {
  const linked = state.runs[id] ? state : linkRun(state, id, agent).state;
  const run: Run = { ...linked.runs[id]!, state: 'error', stopped: true };
  const next: MapState = { ...linked, runs: { ...linked.runs, [id]: run } };
  return {
    state: next,
    events: [
      { type: 'message', from: agent, to: 'lead', text: text?.trim() ? text : REPORT_SENT, at },
      { type: 'state', agent, state: 'error', ...(run.taskId ? { taskId: run.taskId } : {}), at },
    ],
  };
}

/**
 * Marks a card done, once: at its agent's SubagentStop, or at a foreground PostToolUse with status
 * "completed" (which arrives after that stop, so it changes nothing then).
 */
function finish(state: MapState, taskId: string, at: number): Step {
  const card = state.cards.find((c) => c.taskId === taskId);
  if (!card || card.done) return nothing(state);
  const done = { ...card, done: true };
  return {
    state: { ...state, cards: state.cards.map((c) => (c === card ? done : c)) },
    events: [taskEvent(done, 'done', at)],
  };
}

/**
 * A task that ended any way but "completed": its card goes back to In progress if its SubagentStop already
 * closed it, and its agent shows the error. Its run counts as stopped with that error, so a SubagentStop that
 * lands later keeps both, and a late start or tool call can't put the agent back to work.
 */
function failed(state: MapState, taskId: string, at: number): Step {
  const card = state.cards.find((c) => c.taskId === taskId);
  if (!card) return nothing(state);
  const open = { ...card, done: false };
  const id = card.agentId;
  // The calls seen so far stay: its SubagentStop may still come and report them.
  const tools = id ? state.runs[id]?.tools : undefined;
  const run: Run = { agent: card.owner, taskId, state: 'error', stopped: true, ...(tools ? { tools } : {}) };
  return {
    state: {
      ...state,
      cards: state.cards.map((c) => (c === card ? open : c)),
      runs: id ? { ...state.runs, [id]: run } : state.runs,
    },
    events: [
      ...(card.done ? [taskEvent(open, 'in-progress', at)] : []),
      { type: 'state', agent: card.owner, state: 'error', taskId, at },
    ],
  };
}

function agentReturned(state: MapState, input: HookInput, at: number): Step {
  const taskId = input.tool_use_id;
  const card = state.cards.find((c) => c.taskId === taskId);
  if (input.tool_name !== 'Agent' || !taskId || !card) return nothing(state);
  const agentId = input.tool_response?.agentId;
  const linked = agentId ? link(state, taskId, agentId) : state;
  // A run already going that only now gets this card: the card goes In progress and the agent shows it.
  const run = agentId ? linked.runs[agentId] : undefined;
  const started =
    agentId && run && !run.stopped && !card.done && card.agentId !== agentId
      ? [taskEvent(card, 'in-progress', at), shown(linked, agentId, at)]
      : [];
  // A background call comes back at once with "async_launched": beyond that, it only links the card to its run.
  // A run that ended in an error (its quality gate's last try failed, v3.3) keeps its card open for Dima: the call's
  // "completed", which comes after that stop, doesn't close it (3.3d, seen in a real run on 14 Nov).
  const owner = run ?? Object.values(linked.runs).find((r) => r.taskId === taskId);
  const failed = owner?.stopped === true && owner.state === 'error';
  const ended =
    input.tool_response?.status === 'completed' && !failed ? finish(linked, taskId, at) : nothing(linked);
  return { state: ended.state, events: [...started, ...ended.events] };
}

/** The Agent call's own word on which run works its card. It beats linkRun's oldest-open-card guess. */
function link(state: MapState, taskId: string, agentId: string): MapState {
  const cards = state.cards.map((c) =>
    c.taskId === taskId ? { ...c, agentId } : c.agentId === agentId ? { ...c, agentId: undefined } : c,
  );
  const runs = Object.fromEntries(
    Object.entries(state.runs).map(([id, run]) => [
      id,
      id === agentId ? { ...run, taskId } : run.taskId === taskId ? { ...run, taskId: undefined } : run,
    ]),
  );
  return { ...state, cards, runs };
}

function turnEnded(state: MapState, input: HookInput, at: number): Step {
  // What the Lead said last this turn is what you read in the terminal: it comes to you as a message.
  const text = input.last_assistant_message;
  const report: OfficeEvent[] = text?.trim() ? [{ type: 'message', from: 'lead', to: 'you', text, at }] : [];
  // Stop fires after every Lead turn. While subagents still run in the background, the Lead waits for them.
  if ((input.background_tasks ?? []).length > 0) return { state, events: [...report, lead('waiting', at)] };
  const rest = everyoneRests(state, at);
  return { state: rest.state, events: [...report, ...rest.events] };
}

/** Nothing runs any more: everyone rests, and a late hook from a finished run changes nothing. Cards stay put. */
function everyoneRests(state: MapState, at: number): Step {
  const runs = Object.fromEntries(
    Object.entries(state.runs).map(([id, run]) => [id, { ...run, stopped: true }]),
  );
  return {
    state: { ...state, runs },
    events: AGENT_IDS.map((agent): OfficeEvent => ({ type: 'state', agent, state: 'idle', at })),
  };
}
