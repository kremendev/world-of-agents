import type { AgentId, AgentState, GUILD_LEADS, OfficeEvent, TaskStatus, ToolCounts } from '../events/schema';

export type GuildLead = (typeof GUILD_LEADS)[number];

/** `copies` is set only while more than one copy of the agent runs (v2). */
export type AgentStatus = { state: AgentState; taskId?: string; copies?: number };
export type Task = { id: string; title: string; owner: AgentId; status: TaskStatus };
/** `tools`: the calls the hall saw, on the Reviewer's report only (v3.1). */
export type Message = { from: AgentId; to: AgentId | 'you'; text: string; tools?: ToolCounts; at: number };

/** One line of activity: an agent changing state, or a message between agents. */
export type LogEntry =
  | { kind: 'state'; agent: AgentId; state: AgentState; taskId?: string; at: number }
  | ({ kind: 'message' } & Message)
  /** v3.7: a guild lead proposed a note. */
  | { kind: 'note'; agent: AgentId; at: number };

/** v5.1: a file one agent, or a specialist for its guild lead, changed, and how many edits it took. */
export type ChangedFile = { path: string; agent: AgentId; specialist?: string; edits: number };

export type OfficeState = {
  agents: Readonly<Record<AgentId, AgentStatus>>;
  /** In the order they were first announced, which is the order the dashboard shows them in. */
  tasks: readonly Task[];
  /** v4.3: when each task's work began, and when it was done. A task never seen in progress has no entry. */
  times: Readonly<Record<string, { from: number; to?: number }>>;
  /** Oldest first, at most MAX_MESSAGES of them. */
  messages: readonly Message[];
  /** Every state change and message, oldest first, at most MAX_LOG of them. */
  log: readonly LogEntry[];
  /** v2: the task you typed in Claude Code, for the header. A reset clears it, a hand-back never replaces it. */
  runText: string | null;
  /** v2: the Claude Code session closed. A reset clears it. */
  sessionEnded: boolean;
  /** v2: the Lead has finished and Claude Code waits for your next message. Anything the Lead does next clears it. */
  awaitingPrompt: boolean;
  /** v3.4: each guild lead's specialists at work now, by their slug, in the order they started. */
  specialists: Readonly<Record<GuildLead, readonly string[]>>;
  /** v5.1: the files changed, in the order they were first, at most MAX_FILES entries. */
  files: readonly ChangedFile[];
};

/** Keeps a long run from growing the message list without limit. The oldest messages go first. */
export const MAX_MESSAGES = 100;

/** The same for the activity log, which holds state changes as well as messages. */
export const MAX_LOG = 200;

/** A run can announce at most this many tasks; later new ones are ignored. Updates to known tasks still apply. */
export const MAX_TASKS = 20;

/** v5.1: past this many a new file is not listed; the board says so. */
export const MAX_FILES = 200;

const IDLE: AgentStatus = { state: 'idle' };

export const INITIAL_OFFICE: OfficeState = {
  agents: { lead: IDLE, designer: IDLE, frontend: IDLE, backend: IDLE, reviewer: IDLE },
  tasks: [],
  times: {},
  messages: [],
  log: [],
  runText: null,
  sessionEnded: false,
  awaitingPrompt: false,
  specialists: { designer: [], frontend: [], backend: [], reviewer: [] },
  files: [],
};

/** The task's times after one more status: work that starts again (a failed run) keeps its first start. */
function timed(
  times: OfficeState['times'],
  id: string,
  status: TaskStatus,
  at: number,
): OfficeState['times'] {
  const was = Object.hasOwn(times, id) ? times[id] : undefined;
  if (status === 'in-progress') return { ...times, [id]: { from: was?.from ?? at } };
  return status === 'done' && was
    ? { ...times, [id]: { from: was.from, to: Math.max(at, was.from) } }
    : times;
}

const logged = (state: OfficeState, entry: LogEntry) => [...state.log, entry].slice(-MAX_LOG);

/** Applies one event that already passed parseEvent(). Pure: returns a new state, never edits the old one. */
export function officeReducer(state: OfficeState, event: OfficeEvent): OfficeState {
  switch (event.type) {
    case 'state': {
      const { agent, state: agentState, taskId, copies, at } = event;
      return {
        ...state,
        agents: { ...state.agents, [agent]: { state: agentState, taskId, copies } },
        awaitingPrompt: state.awaitingPrompt && agent !== 'lead',
        log: logged(state, { kind: 'state', agent, state: agentState, taskId, at }),
      };
    }
    case 'task': {
      const task: Task = { id: event.taskId, title: event.title, owner: event.owner, status: event.status };
      const known = state.tasks.some((t) => t.id === task.id);
      if (!known && state.tasks.length >= MAX_TASKS) return state;
      return {
        ...state,
        tasks: known ? state.tasks.map((t) => (t.id === task.id ? task : t)) : [...state.tasks, task],
        times: timed(state.times, task.id, task.status, event.at),
      };
    }
    case 'message': {
      const { from, to, text, tools, at } = event;
      const message: Message = { from, to, text, ...(tools ? { tools } : {}), at };
      return {
        ...state,
        messages: [...state.messages, message].slice(-MAX_MESSAGES),
        log: logged(state, { kind: 'message', ...message }),
      };
    }
    case 'reset':
      return INITIAL_OFFICE;
    case 'run':
      return { ...state, runText: event.text };
    case 'session-end':
      return { ...state, sessionEnded: true };
    case 'awaiting-prompt':
      return { ...state, awaitingPrompt: true };
    case 'specialist': {
      const was = state.specialists[event.lead];
      const now = event.working
        ? was.includes(event.name)
          ? was
          : [...was, event.name].slice(-8)
        : was.filter((name) => name !== event.name);
      return now === was ? state : { ...state, specialists: { ...state.specialists, [event.lead]: now } };
    }
    case 'file': {
      const { path, agent, specialist } = event;
      const same = (f: ChangedFile) => f.path === path && f.agent === agent && f.specialist === specialist;
      if (state.files.some(same)) {
        return { ...state, files: state.files.map((f) => (same(f) ? { ...f, edits: f.edits + 1 } : f)) };
      }
      if (state.files.length >= MAX_FILES) return state;
      const file: ChangedFile = { path, agent, ...(specialist ? { specialist } : {}), edits: 1 };
      return { ...state, files: [...state.files, file] };
    }
    case 'note':
      return { ...state, log: logged(state, { kind: 'note', agent: event.agent, at: event.at }) };
  }
}

/** How many tasks are done. */
export const doneCount = (state: OfficeState) => state.tasks.filter((t) => t.status === 'done').length;

const WORKING: ReadonlySet<AgentState> = new Set(['thinking', 'reading', 'writing']);

/** How many agents are working right now. The furnace burns hotter the more there are. */
export function workingCount(state: OfficeState): number {
  return Object.values(state.agents).filter((a) => WORKING.has(a.state)).length;
}
