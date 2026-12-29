// The World of Agents mod: the team pane, the hall's start and the voice. It watches, shows and speaks; it never decides.
//
// Every hook hands back exactly what `next` resolved to: no answer on tool.call, no decision on tool.check, no change
// to a spawn, a prompt or a turn. It submits no prompt: a preset only puts its fixed text after Dima's draft
// (presets.ts). Its only processes are fixed commands (hall.ts, voice.ts); it uses no network and no files. Of the
// settings it reads one key, the user's own enabledPlugins (checkScope).
// register.test.tsx, hall.test.tsx and voice.test.tsx pin all of it, and scripts/mod-surface.json lists every event and
// $ call it uses.

import { atom, read, update } from 'claude-code';
import type { EngineInterface, Register } from 'claude-code';

import {
  DEFAULT_PORT,
  findNode,
  gateStatus,
  keepHall,
  projectSetup,
  flintTask,
  recountSessions,
  sendKey,
  sendLedger,
  teamChanges,
  teamFiles,
} from './hall';
import { addSpent, addTurn, LEDGER_KEY, readLedger, recount, SESSION_ID, summarize } from './ledger';
import type { TurnUsageLike } from './ledger';
import { askerName, drawPane, firstSteps } from './pane';
import { fillFlint, fillPreset } from './presets';
import type { PresetKey } from './presets';
import { rosterIdOf, specialistOf } from './roster';
import { KEY_LIFE_MS, makeKey, SHOWN, WATCH_MS, WATCH_TICKS } from './team';
import { plain } from './text';
import type { PaneAgent, PaneHall, PaneLedger, PaneSpecialist, PaneView } from './types';
import { approvalLine, backgroundRun, heardRun, hush, say, teamLine } from './voice';

const PANE = 'world-of-agents';
const EMPTY: PaneView = {
  lead: 'idle',
  agents: [],
  specialists: [],
  asks: [],
  mode: null,
  usage: null,
  ledger: null,
  spent: null,
  past: { state: 'idle', counted: null },
  editor: 'none',
  teamChanges: [],
  gates: 'unknown',
  teamFiles: 'unknown',
  offered: { leads: [], team: false },
  teamMissing: false,
  gateRetry: null,
  round: [],
  unheard: [],
  hall: 'checking',
  hallVersion: null,
  flint: null,
  setup: 'unknown',
  hallPort: DEFAULT_PORT,
  node: 'unchecked',
  nodeVersion: null,
  muted: false,
  fillRefused: null,
  everyProject: [],
};
// Change the tag when PaneView's fields change: a value an older version stored outlives a reload, and is then
// read as EMPTY instead.
const view = atom({ plugin: 'world-of-agents', key: 'view' } as const, EMPTY, { shape: 'view-12' });

const POLL_MS = 2000;
const MAX_RUNS = 50;
const MAX_TASK = 120;
const FINISHED = new Set(['completed', 'failed', 'killed']);
/** The $.store key that keeps the voice muted from one session to the next. */
const MUTED = 'muted';

/** Our agents' runs from `$.agent.list()`, merged into what the pane already holds: the list forgets finished runs. */
async function refreshAgents($: EngineInterface): Promise<void> {
  const listed = await $.agent.list();
  const seen = listed.flatMap((a): PaneAgent[] => {
    const agent = rosterIdOf(a.type);
    return agent ? [{ id: a.id, agent, status: a.status, task: plain(a.description, MAX_TASK) }] : [];
  });
  // v3.4: the team's specialists, by the shape of their agent type alone.
  const helpers = listed.flatMap((a): PaneSpecialist[] => {
    const who = specialistOf(a.type);
    return who ? [{ id: a.id, lead: who.lead, name: who.name, status: a.status }] : [];
  });
  await update($, view, (v) => {
    const specialists = [...v.specialists];
    for (const run of helpers) {
      const at = specialists.findIndex((s) => s.id === run.id);
      if (at >= 0) specialists[at] = run;
      else specialists.push(run);
    }
    const agents = [...v.agents];
    const round = [...v.round];
    for (const run of seen) {
      const at = agents.findIndex((a) => a.id === run.id);
      if (at >= 0) agents[at] = run;
      else {
        agents.push(run);
        // A run seen for the first time is part of the team's work: "the team is done" waits for it.
        round.push(run.id);
      }
    }
    // A finished run has no call waiting any more, whatever a lost reload left behind.
    const done = new Set(agents.filter((a) => FINISHED.has(a.status)).map((a) => a.id));
    const asks = v.asks.filter((ask) => ask.agentId === undefined || !done.has(ask.agentId));
    const next = {
      ...v,
      agents: agents.slice(-MAX_RUNS),
      specialists: specialists.slice(-MAX_RUNS),
      asks,
      round: round.slice(-MAX_RUNS),
    };
    return JSON.stringify(next) === JSON.stringify(v) ? v : next;
  });
}

const set = ($: EngineInterface, change: (v: PaneView) => PaneView) => update($, view, change);

/**
 * What the mod found at the port. A hall that becomes ours (`running`) gets the ledger's total at once (3.2d): a hall the
 * mod started itself answered after session start's push, and showed no total until the Lead's next answer (Dima's
 * desktop check, step 6, 13 Nov).
 */
const setHall =
  ($: EngineInterface) =>
  async (hall: PaneHall, version: string | null = null, port?: number): Promise<void> => {
    let came = false;
    await set($, (v) => {
      came = hall === 'running' && v.hall !== 'running';
      const hallPort = port ?? v.hallPort;
      return v.hall === hall && v.hallVersion === version && v.hallPort === hallPort
        ? v
        : { ...v, hall, hallVersion: version, hallPort };
    });
    if (came) {
      counting = counting.then(() => pushLedger($)).catch(() => {});
      // v3.4c: changes come only through a running hall's page, so the change log is read as it becomes ours too.
      quietly(checkChanges($));
    }
  };

/** Watching must never get in the way: a failure here is dropped, and the event goes on as the engine settled it. */
function quietly(work: Promise<unknown>): void {
  work.catch(() => {});
}

/** At session start: the mute kept from before, then Node, then the hall, if there is a Node to run it. */
async function startUp($: EngineInterface): Promise<void> {
  let muted = false;
  try {
    muted = (await $.store.get(MUTED)) === true;
  } catch {
    // No store: the voice is on, as by default.
  }
  let ledger: PaneLedger | null = null;
  let counted: number | null = null;
  try {
    ({ ledger, counted } = await storedTotals($));
  } catch {
    // No store: the pane says nothing has been counted yet.
  }
  await set($, (v) => ({
    ...v,
    muted,
    ledger,
    past: { state: 'idle', counted },
    hall: 'checking',
    hallVersion: null,
    node: 'unchecked',
    nodeVersion: null,
  }));
  const found = await findNode($);
  const gates = found.node === 'ok' ? await gateStatus($) : 'unknown';
  const files = found.node === 'ok' ? await teamFiles($) : 'unknown';
  const setup = found.node === 'ok' ? await projectSetup($) : 'unknown';
  await set($, (v) => ({ ...v, ...found, gates, teamFiles: files, setup }));
  // A hall found ours gets the total as it becomes `running` (setHall).
  if (found.node === 'ok') await keepHall($, setHall($));
  if (found.node === 'ok') quietly(watchFlint($));
  else await setHall($)('stopped');
}

/** The quality gate's fixed first line (gate.mjs, firstLine()): the only part of its answer the pane reads. */
const GATE_LINE = /^World of Agents quality gate: npm run check failed, retry ([1-3]) of 3\./;

/** One of our ids as a settings key holds it: our name, then a marketplace name of plain characters. */
const OUR_ID = /^world-of-agents@[A-Za-z0-9._-]{1,64}$/;

/**
 * Is the plugin on for every project? One key of the user's own settings, `enabledPlugins`, and nothing else of them:
 * our ids that are on there, at most three. The Plugins screen made exactly that install on 11 Nov.
 */
async function checkScope($: EngineInterface): Promise<void> {
  const enabled = await $.settings.read({ key: 'enabledPlugins', source: 'user' });
  const on =
    enabled !== null && typeof enabled === 'object' && !Array.isArray(enabled)
      ? Object.entries(enabled).filter(([id, value]) => OUR_ID.test(id) && value === true)
      : [];
  const everyProject = on.map(([id]) => id).slice(0, 3);
  await set($, (v) =>
    JSON.stringify(v.everyProject) === JSON.stringify(everyProject) ? v : { ...v, everyProject },
  );
}

/**
 * The team editor (v3.4c, T8). The key lives here only, for the minute its link is shown: never in $.state or $.store.
 */
let editorKey: string | null = null;
let makingKey = false;
let watching: { cancel: () => void } | undefined;

/** The changes the hall's page made to the team, newest last: only what changesOf() takes. */
async function checkChanges($: EngineInterface): Promise<void> {
  const changes = await teamChanges($);
  if (changes === null) return;
  const shown = changes.slice(-SHOWN);
  await set($, (v) =>
    JSON.stringify(v.teamChanges) === JSON.stringify(shown) ? v : { ...v, teamChanges: shown },
  );
}

/**
 * "Open Team page" (3.6e; "Change skills" before): a new key to the hall through hall-key.mjs's stdin, then the link that carries it, for a minute. Then the
 * pane looks at the change log every 20 s for ten minutes, so each change shows while Dima edits.
 */
async function openEditor($: EngineInterface): Promise<void> {
  if (makingKey) return;
  makingKey = true;
  try {
    editorKey = null;
    await set($, (v) => ({ ...v, editor: 'making' }));
    const key = makeKey();
    if (!(await sendKey($, key))) {
      await set($, (v) => ({ ...v, editor: 'failed' }));
      return;
    }
    editorKey = key;
    await set($, (v) => ({ ...v, editor: 'open' }));
    $.clock.after(KEY_LIFE_MS, () => {
      if (editorKey !== key) return;
      editorKey = null;
      quietly(set($, (v) => (v.editor === 'open' ? { ...v, editor: 'none' } : v)));
    });
    watching?.cancel();
    let left = WATCH_TICKS;
    const tick = $.clock.every(WATCH_MS, () => {
      left -= 1;
      if (left <= 0) tick.cancel();
      quietly(checkChanges($));
    });
    watching = tick;
  } finally {
    makingKey = false;
  }
}

/** The editor through the session's own `$`, like the hall check: its timers must outlive the press. */
let openEditorInSession: (() => Promise<void>) | undefined;

/** Is the hall still there? Not before Node has been found at session start. */
async function checkHall($: EngineInterface): Promise<void> {
  const v = await read($, view);
  if (v.node !== 'ok') return;
  // v4.5: the first steps tick themselves, so they are asked again while one is open
  if (firstSteps(v)) {
    const [setup, files] = [await projectSetup($), await teamFiles($)];
    await set($, (now) => ({ ...now, setup, teamFiles: files }));
  }
  await keepHall($, setHall($));
  quietly(watchFlint($));
}

/**
 * Flint's tasks (5.0): asked for only while Flint is switched on, every FLINT_MS, and otherwise once at each of the
 * checks above, so a PC without Flint runs one small script a turn and no timer. `done` is the last task used or
 * dismissed here, which the hall still holds.
 */
const FLINT_MS = 10_000;
let flintTimer: { cancel: () => void } | null = null;
let flintDone = '';
async function watchFlint($: EngineInterface): Promise<void> {
  const found = await flintTask($);
  const flint = found === 'off' || found?.id === flintDone ? null : found;
  await set($, (v) => (v.flint?.id === flint?.id ? v : { ...v, flint }));
  if (found === 'off') {
    flintTimer?.cancel();
    flintTimer = null;
  } else flintTimer ??= $.clock.every(FLINT_MS, () => quietly(watchFlint($)));
}

/** A press under Flint's task: into the prompt box, or away. One the box didn't take stays. */
async function pressFlint($: EngineInterface, use: boolean): Promise<void> {
  const { flint } = await read($, view);
  if (flint === null) return;
  const fillRefused = use ? await fillFlint($, flint) : null;
  if (fillRefused === null) flintDone = flint.id;
  await set($, (v) => ({ ...v, fillRefused, flint: fillRefused === null ? null : v.flint }));
}

/**
 * The check at each of the Lead's turns, made through the session's own `$`, never the turn's: a child dies with the
 * dispatch it was started in when that is abandoned, and an interrupted turn abandons its own.
 */
let checkHallInSession: (() => Promise<void>) | undefined;

/**
 * One turn's tokens added to its session in the ledger in $.store (v3.2, per session since 3.2d), then shown. Numbers,
 * the engine's model id, the session id and the run's id only (`agent`, null for the Lead, whose cache writes count as
 * 1-hour ones: ledger.ts). A store that fails costs this turn's count and nothing else; two sessions ending turns at once can lose
 * one (no atomic update).
 */
async function countTurn(
  $: EngineInterface,
  session: Promise<string>,
  usage: TurnUsageLike,
  agent: string | null,
): Promise<void> {
  const id = await session;
  const ledger = addTurn(readLedger(await $.store.get(LEDGER_KEY)), id, usage, agent === null, Date.now());
  await $.store.set(LEDGER_KEY, ledger);
  await set($, (v) => {
    // Another session (a /clear) starts its costs from nothing.
    const spent = addSpent(v.spent?.session === id ? v.spent.spent : [], agent, usage);
    return { ...v, ledger: summarize(ledger), spent: SESSION_ID.test(id) ? { session: id, spent } : null };
  });
}

/** The ledger as $.store keeps it: its total for the pane and the hall, and when Recount last ran. */
async function storedTotals(
  $: EngineInterface,
): Promise<{ ledger: PaneLedger | null; counted: number | null }> {
  const ledger = readLedger(await $.store.get(LEDGER_KEY));
  return { ledger: ledger === null ? null : summarize(ledger), counted: ledger?.counted ?? null };
}

/**
 * The counts in line, one at a time: the Lead's turn and a background run's can end together, and two counts that both
 * read the old total would lose one of the turns.
 */
let counting: Promise<void> = Promise.resolve();
function count($: EngineInterface, usage: TurnUsageLike, agent: string | null): void {
  // The session id now, as the turn ends: a /clear before the count's turn in line would name another session.
  const session = $.session.id().catch(() => '');
  counting = counting.then(() => countTurn($, session, usage, agent)).catch(() => {});
}

/**
 * Recount (v3.2c, L7; per session since 3.2d): only on Dima's press, one at a time. Every session in Claude Code's
 * transcripts, numbers only; each one it covers takes the transcript's count in place of the stored one, by recount()'s
 * rules. A count that fails changes nothing.
 */
let recounting = false;
async function recountPressed($: EngineInterface): Promise<void> {
  if (recounting) return;
  recounting = true;
  try {
    await set($, (v) => ({ ...v, past: { ...v.past, state: 'counting' } }));
    const before = readLedger(await $.store.get(LEDGER_KEY));
    const found = await recountSessions($);
    if (found === null) throw new Error('not counted');
    // In line with the turns' counts, against the ledger as it stands once they are in.
    const stored = counting.then(async () => {
      const table = readLedger(await $.store.get(LEDGER_KEY));
      await $.store.set(LEDGER_KEY, recount(table, before, found, Date.now()));
      const { ledger, counted } = await storedTotals($);
      await set($, (v) => ({ ...v, ledger, past: { state: 'idle', counted } }));
      await pushLedger($);
    });
    counting = stored.catch(() => {});
    await stored;
  } catch {
    await set($, (v) => ({ ...v, past: { ...v.past, state: 'failed' } }));
  } finally {
    recounting = false;
  }
}

/** The ledger's total to the hall's page, while the hall runs: at session start and after each of the Lead's turns. */
async function pushLedger($: EngineInterface): Promise<void> {
  const v = await read($, view);
  if (v.hall !== 'running' || v.ledger === null) return;
  await sendLedger($, v.ledger, v.spent);
}

/** Speaks a line, unless the voice is muted. */
async function speakUp($: EngineInterface, line: string): Promise<void> {
  if (!(await read($, view)).muted) say($, line);
}

async function toggleMute($: EngineInterface): Promise<void> {
  const muted = !(await read($, view)).muted;
  if (muted) hush();
  await set($, (v) => ({ ...v, muted }));
  await $.store.set(MUTED, muted);
}

/** A preset press: its text goes after Dima's draft, and the pane says why when the box didn't take it. */
async function pressPreset($: EngineInterface, key: PresetKey): Promise<void> {
  const fillRefused = await fillPreset($, key);
  await set($, (v) => (v.fillRefused === fillRefused ? v : { ...v, fillRefused }));
}

export const register: Register = (on) => {
  on('session.start', async ($, e, next) => {
    const started = await next(e);
    checkHallInSession = () => checkHall($);
    openEditorInSession = () => openEditor($);
    quietly($.ui.open({ id: PANE, title: 'World of Agents' }));
    $.clock.every(POLL_MS, () => quietly(refreshAgents($)));
    // a timer of the session before went with its `$`
    flintTimer?.cancel();
    flintTimer = null;
    quietly(startUp($));
    quietly(checkScope($));
    return started;
  });

  // /world-of-agents:team is a skill only the user can start (skills/team). The mod answers it here without `next`, so
  // the skill's text never reaches the model and the command costs no turn.
  on('command.run', { command: 'world-of-agents:team' }, async ($) => {
    const opened = await $.ui.open({ id: PANE, title: 'World of Agents' });
    return {
      text: opened.isPlaced ? 'Team pane open.' : 'Team pane open. It shows once there is room for it.',
    };
  });
  // the same from the short commands' plugin (v5.2)
  on('command.run', { command: 'woa:team' }, async ($) => {
    const opened = await $.ui.open({ id: PANE, title: 'World of Agents' });
    return {
      text: opened.isPlaced ? 'Team pane open.' : 'Team pane open. It shows once there is room for it.',
    };
  });

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) =>
    drawPane(
      $,
      e,
      await read($, view),
      {
        onPreset: (key) => pressPreset($, key),
        onFlint: (use) => pressFlint($, use),
        onMute: () => toggleMute($),
        onRecount: () => recountPressed($),
        onOpenTeam: () => (openEditorInSession ? openEditorInSession() : openEditor($)),
      },
      editorKey,
    ),
  );

  // The mode isn't announced when it changes: the next prompt or subagent start carries it.
  on('classic.UserPromptSubmit', async ($, e, next) => {
    const result = await next(e);
    quietly(set($, (v) => ({ ...v, mode: e.permission_mode ?? v.mode })));
    return result;
  });
  on('classic.SubagentStart', async ($, e, next) => {
    const result = await next(e);
    quietly(set($, (v) => ({ ...v, mode: e.permission_mode ?? v.mode })));
    return result;
  });

  // v3.3: a quality gate sent an agent back. Its answer comes up from the plugin's settings hooks beneath; the pane reads
  // only the gate's fixed first line, never the check's output under it, and hands the answer back unchanged.
  on('classic.SubagentStop', async ($, e, next) => {
    const answered = await next(e);
    try {
      const retry = GATE_LINE.exec(answered.block ?? '')?.[1];
      const agent = rosterIdOf(e.agent_type);
      if (retry !== undefined && agent !== undefined && agent !== 'reviewer') {
        await set($, (v) => ({ ...v, gateRetry: { agent, retry: Number(retry) } }));
      }
    } catch {
      // What it answered goes back unchanged either way.
    }
    return answered;
  });

  // The Lead is the main thread, which `$.agent.list()` doesn't list: its state is its own turn's.
  on('turn.start', async ($, e, next) => {
    const started = await next(e);
    if (e.agentId === undefined) {
      quietly(set($, (v) => ({ ...v, lead: 'running' })));
      quietly(checkHallInSession ? checkHallInSession() : checkHall($));
    }
    return started;
  });
  on('turn.complete', async ($, e, next) => {
    const completed = await next(e);
    // Every agent's turn costs tokens: the Lead's and each subagent's.
    if (e.usage !== undefined) count($, e.usage, e.agentId ?? null);
    if (e.agentId === undefined) {
      // After the counts in line, this turn's included.
      counting = counting.then(() => pushLedger($)).catch(() => {});
      quietly(
        (async () => {
          // The Lead's turn is over, so none of its own calls still waits.
          await set($, (v) => ({
            ...v,
            lead: 'idle',
            asks: v.asks.filter((ask) => ask.agentId !== undefined),
            // All four of ours offered and no specialist: the list came, and the team wasn't in it.
            teamMissing:
              (v.teamFiles === 'current' || v.teamFiles === 'older') &&
              v.offered.leads.length === 4 &&
              !v.offered.team,
          }));
          // Then, with the runs as they stand now: is the team done?
          await refreshAgents($);
          let line: string | undefined;
          await set($, (v) => {
            const end = teamLine(v, e.reason, e.answer);
            line = end.line;
            return { ...v, round: end.round };
          });
          if (line !== undefined) await speakUp($, line);
          // v3.4c: anything the hall's page changed in the team since.
          if ((await read($, view)).hall === 'running') await checkChanges($);
        })(),
      );
    }
    return completed;
  });

  // v4.4: which agents Claude Code offers the session, to say when the project's team didn't load. The offer goes back as
  // it was settled.
  on('agent.offer', async ($, e, next) => {
    const offer = await next(e);
    const lead = rosterIdOf(e.agent);
    const team = specialistOf(e.agent) !== undefined;
    if (lead || team) {
      quietly(
        set($, (v) => {
          const leads =
            lead && !v.offered.leads.includes(lead) ? [...v.offered.leads, lead] : v.offered.leads;
          if (leads === v.offered.leads && (!team || v.offered.team)) return v;
          return { ...v, offered: { leads, team: team || v.offered.team } };
        }),
      );
    }
    return offer;
  });

  on('agent.spawn', async ($, e, next) => {
    const spawned = await next(e);
    quietly(refreshAgents($));
    return spawned;
  });

  // An ask goes to the mode's decider: a dialog in Manual, the classifier first in Auto, which settles most calls with
  // no dialog. So it is only recorded here, before the verdict goes back so the entry is there before the call can
  // resolve, and it goes when the call does (tool.call below). It is "needs you" once its dialog opens.
  on('tool.check', async ($, e, next) => {
    const verdict = await next(e);
    const id = e.tool_use_id;
    if (verdict.decision === 'ask' && e.approver === 'person' && id !== undefined) {
      try {
        await set($, (v) =>
          v.asks.some((ask) => ask.id === id)
            ? v
            : { ...v, asks: [...v.asks, { id, agentId: e.agentId, tool: e.tool, shown: false }] },
        );
        if (e.agentId !== undefined) quietly(refreshAgents($));
      } catch {
        // The verdict goes back unchanged either way.
      }
    }
    return verdict;
  });

  // Who needs you: the dialog for a recorded ask opens, so Dima is asked now. It names the agent (agent_id, absent for
  // the Lead) and the tool, not the call, so it marks that agent's newest open ask of that tool. Spoken by the pane's
  // name for the asker: the roster's, or "An agent", never a name from the event. What it answers goes on unchanged.
  on('classic.PermissionRequest', async ($, e, next) => {
    const answered = await next(e);
    try {
      let shown: string | undefined;
      await set($, (v) => {
        shown = [...v.asks]
          .reverse()
          .find((a) => !a.shown && a.agentId === e.agent_id && a.tool === e.tool_name)?.id;
        return shown === undefined
          ? v
          : { ...v, asks: v.asks.map((a) => (a.id === shown ? { ...a, shown: true } : a)) };
      });
      if (shown !== undefined) {
        quietly(
          (async () => {
            if (e.agent_id !== undefined) await refreshAgents($);
            await speakUp($, approvalLine(askerName(await read($, view), e.agent_id)));
          })(),
        );
      }
    } catch {
      // What it answered goes back unchanged either way.
    }
    return answered;
  });

  on('tool.call', async ($, e, next) => {
    try {
      const answer = await next(e);
      // The Lead started a run in the background: its result reaches the Lead later, in a frame (prompt.submit below).
      // Until then the team isn't done, even once the run is over. Recorded before the answer goes back.
      const launched = e.agentId === undefined && e.tool === 'Agent' ? backgroundRun(answer) : undefined;
      if (launched !== undefined) {
        try {
          await set($, (v) =>
            v.unheard.includes(launched) ? v : { ...v, unheard: [...v.unheard, launched].slice(-MAX_RUNS) },
          );
        } catch {
          // The answer goes back unchanged either way.
        }
      }
      return answer;
    } finally {
      try {
        await set($, (v) =>
          v.asks.some((ask) => ask.id === e.tool_use_id)
            ? { ...v, asks: v.asks.filter((ask) => ask.id !== e.tool_use_id) }
            : v,
        );
      } catch {
        // Nothing to undo: the call's own result goes back.
      }
    }
  });

  // A frame naming one of the Lead's background runs (a task notification, or Auto's hand-back): its result has reached
  // the Lead, whether as a turn of its own or delivered into the running one. The prompt goes on exactly as it entered.
  on('prompt.submit', async ($, e, next) => {
    const entered = await next(e);
    const heard = entered.drop === undefined ? heardRun(e.text) : undefined;
    if (heard !== undefined) {
      try {
        await set($, (v) =>
          v.unheard.includes(heard) ? { ...v, unheard: v.unheard.filter((id) => id !== heard) } : v,
        );
      } catch {
        // What entered goes back unchanged either way.
      }
    }
    return entered;
  });

  on('session.measure', async ($, e, next) => {
    const measured = await next(e);
    const { tokens, window, percent } = e.context;
    const limits = e.rateLimits.map(({ kind, percentUsed, resetsAt }) => ({ kind, percentUsed, resetsAt }));
    quietly(set($, (v) => ({ ...v, usage: { tokens, window, percent, limits } })));
    return measured;
  });
};
