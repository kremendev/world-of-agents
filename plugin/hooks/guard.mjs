// World of Agents guard. Claude Code runs it before every Agent, Bash, PowerShell, Edit and Write call (a PreToolUse hook that is NOT
// async: an async hook runs in the background and can't block anything) and pipes the hook input as JSON on stdin.
//
// Deny-only: it prints a PreToolUse deny, or nothing. It never answers allow, because allow would skip your permission
// prompt; with no answer, Claude Code decides exactly as it would without the guard.
//
// Fail closed: input it can't read, a caller it doesn't know and an agent type not in its table are all denied, and so is
// any error it catches. hooks.json sets "onFailure": "block", so a crash, a timeout or a Node that won't start blocks the
// call too (Claude Code 2.1.295 or later; an older one lets the call through).
//
// It reads stdin and the team table, and answers. From v3.9 the table is the team of the session's project
// (~/.world-of-agents/projects/<key>/team/team.json, through team.mjs's strict schema), the project being the folder
// Claude Code names in CLAUDE_PROJECT_DIR, the one environment variable it reads: never the hook's cwd, which is a
// worktree's for an agent in one. The shared team of v3.4 to v3.8 only counts as being there, for its reasons.
// No network, no hall, no writes. Its imports are team.mjs and Node built-ins: to tell whether it runs as a script (the
// real path of the file Node started against its own), to look at BACKLOG.md or its plan file before the Lead writes it
// (lstat: what kind of file, how many names, never its content), and to find where an edit really lands (paths, never
// content).

import { lstatSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LEADS, projectTeamOf } from '../team/team.mjs';

const MAX_STDIN = 1024 * 1024;
const PREFIX = 'world-of-agents:';
const LEAD = `${PREFIX}lead`;
/** The team's specialists, a local plugin (v3.4): `woa-team:<guild>-<name>`. */
const TEAM_PREFIX = 'woa-team:';

/**
 * Who may start whom, by exact agent type. `main` is the main thread, which must be the Lead: real hook input from the
 * Lead's Agent calls has no agent_id and agent_type "world-of-agents:lead", whether the Lead is main through --agent or
 * through settings (docs/v3-spike.md; from v3.8 the project's, written by the setup, never the plugin's). `subagents`
 * is keyed by a subagent's own agent_type, and kept apart from `main` so no agent type can ever name the main thread's
 * row. Every caller not listed may start nobody;
 * milestone 5 adds the guild leads. Claude Code's own agents (Explore, Plan, general-purpose, ...) are in no row, so they
 * are always denied: some run on Haiku.
 */
export const MAY_START = Object.freeze({
  main: Object.freeze([`${PREFIX}designer`, `${PREFIX}frontend`, `${PREFIX}backend`, `${PREFIX}reviewer`]),
});

/**
 * The subagents' rows (v3.4), from the team table (v3.9: the project's team): each guild lead may start its guild's specialists, and nobody else
 * may start anyone. A Map, so no agent type can name an inherited key.
 */
export function teamRows(team) {
  const rows = new Map();
  for (const [guild, lead] of Object.entries(LEADS)) {
    const specialists = team.specialists.filter((p) => p.guild === guild).map((p) => `${TEAM_PREFIX}${p.id}`);
    rows.set(`${PREFIX}${lead}`, Object.freeze(specialists));
  }
  return rows;
}

/**
 * A shell command that names a .env file: `.env`, `.env.<anything>`, `.envrc` (direnv's) or `.envrc.<anything>`, alone, at
 * the end of a path or quoted. Best effort:
 * it catches accidents and lazy prompt injection, not a determined attacker (a variable, an escape or a script that opens
 * the file itself gets past it). `process.env`, `printenv` and the word "environment" don't match.
 */
export const ENV_FILE =
  /(?:^|[\s'"`=:/\\<>|;&(){}[\],])\.env(?:rc)?(?:\.[\w.-]*)?(?=$|[\s'"`|;&()<>{}[\],:*?])/i;

/** A shell command that names the World of Agents folder (v3.4): the team and the hall's token live there. Best effort, as for .env. */
export const TEAM_FOLDER = /\.world-of-agents\b/i;

export const REASONS = Object.freeze({
  agent: 'World of Agents guard: that start is not in the team table of who may start whom.',
  env: 'World of Agents guard: this command names a .env or .envrc file, and the team never reads those.',
  input: 'World of Agents guard: this call could not be checked, so it is denied.',
  team: 'World of Agents guard: no World of Agents team is set up on this PC, so no agent may start. Type /woa:start in this project.',
  missing:
    "World of Agents guard: this project's team has no specialist of that name. The hall's Team page shows who is in it; do the work yourself, and tell the user.",
  noTeam:
    'World of Agents guard: this project has no team of its own yet, so no specialist may start. Type /woa:start-write in this project, or press Give this project its own team in the pane.',
  broken:
    "World of Agents guard: this project's team file (in ~/.world-of-agents/projects) is broken, so no specialist may start. Type /woa:start in this project to see what it says.",
  folder:
    'World of Agents guard: this command names the World of Agents folder (~/.world-of-agents), which only Dima changes.',
  model:
    "World of Agents guard: the team's models are set in its agent files, so an Agent call may not choose one. Make the same call again without `model`.",
  isolation:
    'World of Agents guard: an agent runs here or in a worktree, never remotely or in an isolation the guard does not know. Make the same call again without `isolation`.',
  edit: 'World of Agents guard: the Lead/PM edits BACKLOG.md at the project root and, in plan mode, its plan file, and nothing else.',
  main: "World of Agents guard: this session's main agent is not the Lead/PM, so it may not start agents or edit files. The project setup names the Lead as the main agent: type /woa:start, then start a new session once it is written. Or turn World of Agents off for this project.",
  woa: 'World of Agents guard: that file is in the World of Agents folder (~/.world-of-agents), which only Dima changes.',
  backlog:
    'World of Agents guard: BACKLOG.md here is a link, a folder or a file with more than one name, so the Lead may not write it.',
  plan: 'World of Agents guard: that plan file, or the folder it is in, is a link, a folder or a file with more than one name, so the Lead may not write it. Show the plan in your answer instead.',
  memory:
    'World of Agents guard: agent memory is off, so no agent writes into a memory folder (.claude/agent-memory-local, .claude/agent-memory or ~/.claude/agent-memory).',
  off: "World of Agents guard: that specialist is switched off on the hall's Team page, so it may not start until the user switches it on.",
  shell:
    'World of Agents guard: this agent has no shell in its role (only the Frontend dev, the Backend dev and specialists that edit files and run checks do), so it may not run commands.',
  checks:
    'World of Agents guard: a specialist runs only `npm test` or `npm run check`, exactly that and as one command on its own. Leave any other command to your guild lead.',
});

/** The one answer the guard ever gives. */
export const denial = (reason) =>
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: reason,
    },
  });

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** v3.9: what the guard knows of a project with no team of its own yet, and of one whose team file is broken. */
export const NO_TEAM_HERE = Object.freeze({ status: 'none' });
export const BROKEN_TEAM = Object.freeze({ status: 'broken' });

/**
 * The project's team as {status, team}: projectTeamOf()'s answer as it is, null as a PC with no team at all, and a team
 * on its own (tests hand one) as the project's own.
 */
const hereOf = (team) => (team === null ? { status: 'unset' } : team.status ? team : { status: 'own', team });
/** The project's specialists: none unless it has a team of its own. */
const specialistsHere = (here) => (here.status === 'own' ? here.team.specialists : []);
/** Is this agent type one of our guild leads? */
const isGuildLead = (type) => Object.values(LEADS).some((lead) => type === `${PREFIX}${lead}`);

/** What the caller may start: its table row, or undefined for a caller the guard doesn't know. */
function rowOf(input, here) {
  if (input.agent_id !== undefined) {
    const known = typeof input.agent_id === 'string' && typeof input.agent_type === 'string';
    return known ? teamRows({ specialists: specialistsHere(here) }).get(input.agent_type) : undefined;
  }
  return input.agent_type === LEAD ? MAY_START.main : undefined;
}

/**
 * The Agent tool's `model` argument takes precedence over the model an agent file sets, so a call that names one could
 * run the Reviewer on a weaker model, or anyone on a far dearer one. Whatever its value, a call that has it is denied:
 * the agent file's model always wins.
 *
 * `isolation` (v3.1 review): no isolation or "worktree" (a git worktree on this PC) only. "remote" runs the agent off this
 * PC, out of reach of these hooks and the hall, so it is denied, and so is any value the guard doesn't know, as for model.
 */
function checkAgent(input, here) {
  const call = isObject(input.tool_input) ? input.tool_input : undefined;
  if (typeof call?.subagent_type !== 'string') return denial(REASONS.input);
  // v3.4: no team at all on this PC, no start at all, the Lead's included.
  if (here.status === 'unset') return denial(REASONS.team);
  // v3.8: the setup names the Lead, so a main thread that isn't it is a project not set up yet. Its own reason.
  if (input.agent_id === undefined && input.agent_type !== LEAD) return denial(REASONS.main);
  if (Object.hasOwn(call, 'model')) return denial(REASONS.model);
  if (Object.hasOwn(call, 'isolation') && call.isolation !== 'worktree') return denial(REASONS.isolation);
  if (!rowOf(input, here)?.includes(call.subagent_type)) {
    // v3.9: a guild lead's specialist in a project with no team of its own yet, or a broken one, says which.
    const specialist = isGuildLead(input.agent_type) && call.subagent_type.startsWith(TEAM_PREFIX);
    if (specialist && here.status === 'none') return denial(REASONS.noTeam);
    if (specialist && here.status === 'broken') return denial(REASONS.broken);
    // v5.3.1: a name nobody in the project's team has says so. Another guild's specialist keeps the table's reason.
    const inTeam = specialistsHere(here).some((p) => `${TEAM_PREFIX}${p.id}` === call.subagent_type);
    if (specialist && !inTeam) return denial(REASONS.missing);
    return denial(REASONS.agent);
  }
  return switchedOff(here, call.subagent_type) ? denial(REASONS.off) : null;
}

/**
 * A specialist switched off on the Team page (v3.6, E10, E11): its agent file stays as it is, so the guard is the lock.
 * It reads team.json on every call, so a switch counts at once, both ways, with no reload.
 */
const switchedOff = (here, type) =>
  specialistsHere(here).some((p) => `${TEAM_PREFIX}${p.id}` === type && p.on !== true);

/** The agents whose edits the guard leaves to their own permission prompts (v3.3): the ones that write files. */
export const EDITORS = Object.freeze([`${PREFIX}designer`, `${PREFIX}frontend`, `${PREFIX}backend`]);

/** `file_path` is BACKLOG.md directly in `cwd`: exact, no `.` or `..` segment, case-blind on Windows only. */
function isBacklog(filePath, cwd) {
  if (typeof filePath !== 'string' || typeof cwd !== 'string' || cwd === '') return false;
  const norm = (p) => p.replace(/\\/g, '/').replace(/\/+$/, '');
  const got = norm(filePath);
  if (got.split('/').some((segment) => segment === '.' || segment === '..')) return false;
  const want = `${norm(cwd)}/BACKLOG.md`;
  return process.platform === 'win32' ? got.toLowerCase() === want.toLowerCase() : got === want;
}

/**
 * Is `filePath` Claude Code's plan file (v5.3.1, Dima, 29 Dec)? Plan mode keeps the plan in a Markdown file of its own,
 * directly in ~/.claude/plans, and the approval window shows that file: without it the window is empty. By the path as
 * written: exact, no `.` or `..` segment, a plain name ending in .md, case-blind on Windows only. A `plansDirectory` of
 * the user's own, or a CLAUDE_CONFIG_DIR, is not followed: there the write stays denied, as before.
 */
function isPlanFile(filePath, home) {
  const norm = (p) => p.replace(/\\/g, '/').replace(/\/+$/, '');
  const fold = (p) => (process.platform === 'win32' ? p.toLowerCase() : p);
  const folder = `${norm(home)}/.claude/plans/`;
  const got = norm(filePath);
  return fold(got).startsWith(fold(folder)) && /^[\w-]+\.md$/i.test(got.slice(folder.length));
}

/**
 * ~/.claude/plans is a real folder in a real ~/.claude, or not made yet. `lstat` first, because a link whose target is
 * missing looks like no folder at all to realpath; then where it lands, for a junction.
 */
function plansFolderIsReal(home) {
  const fold = (p) => (process.platform === 'win32' ? p.toLowerCase() : p);
  const claude = join(home, '.claude');
  const plans = join(claude, 'plans');
  for (const folder of [claude, plans]) {
    const stat = lstatSync(folder, { throwIfNoEntry: false });
    if (stat !== undefined && !stat.isDirectory()) return false;
  }
  return fold(canonical(plans)) === fold(join(canonical(home), '.claude', 'plans'));
}

/**
 * Edit and Write (v3.3). The Lead (the main thread) keeps the backlog and writes no code: it may edit BACKLOG.md at the
 * project root and, while the session is in plan mode (v5.3.1), the plan file, and nothing else. A subagent of ours that
 * edits gets no answer: its own permission prompt decides. Anyone else, an unknown caller included, is denied.
 */
/**
 * BACKLOG.md as it stands (v3.3 review): a plain file with one name, or none yet (the Lead's first write creates it). A
 * symbolic link, a junction, a folder, or a hard link (a file with more than one name) would carry the Lead's write to
 * another file, such as .claude/settings.local.json, so each is denied, and so is a file the guard can't look at. A dev
 * could still swap the file between this look and the write: the window is short, and the devs' own prompts decide.
 */
function plainOrMissing(filePath) {
  let stat;
  try {
    stat = lstatSync(filePath);
  } catch (error) {
    return error?.code === 'ENOENT';
  }
  return stat.isFile() && stat.nlink === 1;
}

/**
 * The team's specialists that edit (v3.4; by preset since v3.6): their edits go to their own permission prompts, as the
 * guild leads' do.
 */
const teamEditors = (here) =>
  specialistsHere(here)
    .filter((p) => p.preset !== 'reads')
    .map((p) => `${TEAM_PREFIX}${p.id}`);

/** The deepest part of `path` that exists, through realpathSync.native, then the rest as written. */
function canonical(path) {
  const rest = [];
  let head = path;
  for (;;) {
    try {
      return join(realpathSync.native(head), ...rest);
    } catch (error) {
      if (error?.code !== 'ENOENT' && error?.code !== 'ENOTDIR') throw error;
    }
    const parent = dirname(head);
    if (parent === head) return path;
    rest.unshift(basename(head));
    head = parent;
  }
}

/**
 * Is `filePath` in ~/.world-of-agents (v3.4 review)? The team there loads as a plugin and the hall's token lives there, so
 * no agent edits it, whoever it is and whether or not the project ran the setup. Checked twice, case-blind on Windows:
 * as written, normalised (a leading ~ is home, `.` and `..` resolved against the call's cwd, a Windows \\?\ prefix
 * dropped), and as it really lands: the deepest existing part through realpathSync.native, so a junction, a link or an
 * 8.3 short name (WORLD-~1) that leads in is caught too. A path it can't resolve fails closed (the caller denies).
 */
export function inWoaFolder(filePath, cwd, home = homedir()) {
  const win = process.platform === 'win32';
  let path = filePath.replace(/^~(?=$|[\\/])/, () => home);
  if (win) path = path.replace(/^\\\\[?.]\\(?=[A-Za-z]:)/, '');
  const written = resolve(typeof cwd === 'string' && cwd !== '' ? cwd : home, path);
  const folder = resolve(home, '.world-of-agents');
  const fold = (p) => (win ? p.toLowerCase() : p);
  const within = (p, dir) =>
    fold(p) === fold(dir) || fold(p).startsWith(fold(dir).replace(/[\\/]+$/, '') + sep);
  return within(written, folder) || within(canonical(written), canonical(folder));
}

/** The agent memory folders' names, each right under a `.claude` folder (3.4f). */
const MEMORY_FOLDERS = ['agent-memory-local', 'agent-memory'];

/**
 * Is `filePath` in an agent memory folder (3.4f)? Claude Code keeps them in three places: `.claude/agent-memory-local`
 * and `.claude/agent-memory` in a project, and `~/.claude/agent-memory` (all three: a `.claude` folder, then one of the
 * two names). Agent memory is off (Dima, 14 Nov): no agent file sets `memory`, because notes an agent writes unasked are
 * a place where a hijacked agent plants instructions it reads again next session. A write there gets its own reason, for
 * every caller, instead of one about the backlog. By the path as written, `.` and `..` resolved against the call's
 * cwd, case-blind on Windows: nothing loads from those folders now, so the rule is for a true reason, not a lock.
 */
export function inAgentMemory(filePath, cwd) {
  const win = process.platform === 'win32';
  const written = resolve(typeof cwd === 'string' && cwd !== '' ? cwd : '.', filePath);
  const parts = written.split(/[\\/]+/).map((p) => (win ? p.toLowerCase() : p));
  return parts.some((p, i) => p === '.claude' && MEMORY_FOLDERS.includes(parts[i + 1]));
}

function checkEdit(input, here, home) {
  const filePath = isObject(input.tool_input) ? input.tool_input.file_path : undefined;
  if (typeof filePath !== 'string') return denial(REASONS.input);
  if (inWoaFolder(filePath, input.cwd, home)) return denial(REASONS.woa);
  if (inAgentMemory(filePath, input.cwd)) return denial(REASONS.memory);
  if (input.agent_id !== undefined) {
    const ours =
      typeof input.agent_id === 'string' &&
      (EDITORS.includes(input.agent_type) || teamEditors(here).includes(input.agent_type));
    return ours ? null : denial(REASONS.edit);
  }
  if (input.agent_type !== LEAD) return denial(REASONS.main);
  if (input.permission_mode === 'plan' && isPlanFile(filePath, home)) {
    return plansFolderIsReal(home) && plainOrMissing(filePath) ? null : denial(REASONS.plan);
  }
  if (!isBacklog(filePath, input.cwd)) return denial(REASONS.edit);
  return plainOrMissing(filePath) ? null : denial(REASONS.backlog);
}

/** Our agents whose role has a shell (3.6f): the two devs. The Designer and the Reviewer have none. */
export const SHELLS = Object.freeze([`${PREFIX}frontend`, `${PREFIX}backend`]);

/** The team's specialists whose preset has a shell (3.6f): Edits files and runs checks, and no other. */
const teamShells = (here) =>
  specialistsHere(here)
    .filter((p) => p.preset === 'edits-and-checks')
    .map((p) => `${TEAM_PREFIX}${p.id}`);

/**
 * Bash and PowerShell. A subagent may run a command only when its role has a shell (3.6f, Dima's review): an agent file
 * whose frontmatter breaks loads with every tool (3.6e), so the guard holds the shell to the roles, as it holds Edit and
 * Write. Any other subagent, an agent type it doesn't know included, is denied. The main thread keeps exactly the rules
 * it had: the user's own ! commands never reach this hook (checked on 2.1.319, 3.6f), and the Lead has no shell.
 * `table` reads the team only when a subagent calls.
 *
 * v4.4: a specialist's shell is what its preset says, "runs npm test and npm run check": those two commands, exactly, and
 * nothing else, in either shell. The two devs keep their shell, with the user's own prompt for the rest.
 */
const CHECKS = Object.freeze(['npm test', 'npm run check']);

function checkShell(input, table) {
  const command = isObject(input.tool_input) ? input.tool_input.command : undefined;
  if (typeof command !== 'string') return denial(REASONS.input);
  let checksOnly = false;
  if (input.agent_id !== undefined) {
    const known = typeof input.agent_id === 'string' && typeof input.agent_type === 'string';
    if (!known) return denial(REASONS.shell);
    if (!SHELLS.includes(input.agent_type)) {
      if (!teamShells(table()).includes(input.agent_type)) return denial(REASONS.shell);
      checksOnly = true;
    }
  }
  if (ENV_FILE.test(command)) return denial(REASONS.env);
  if (TEAM_FOLDER.test(command)) return denial(REASONS.folder);
  return checksOnly && !CHECKS.includes(command.trim()) ? denial(REASONS.checks) : null;
}

/**
 * The answer for one hook input: a deny to print, or null for no answer. `raw` is null when stdin was too big. `team` is the
 * team table: when not given, the team of the project in `folder` (Claude Code's CLAUDE_PROJECT_DIR), read through
 * projectTeamOf(); a team, NO_TEAM_HERE, BROKEN_TEAM, or null for a PC with no team at all, in tests. `home` is the home
 * folder, for tests.
 */
export function decide(raw, team, home = homedir(), folder = process.env.CLAUDE_PROJECT_DIR) {
  const table = () => hereOf(team === undefined ? projectTeamOf(home, folder) : team);
  try {
    if (typeof raw !== 'string') return denial(REASONS.input);
    const input = JSON.parse(raw);
    if (!isObject(input)) return denial(REASONS.input);
    if (input.tool_name === 'Agent') return checkAgent(input, table());
    if (input.tool_name === 'Bash' || input.tool_name === 'PowerShell') return checkShell(input, table);
    if (input.tool_name === 'Edit' || input.tool_name === 'Write') return checkEdit(input, table(), home);
    return denial(REASONS.input);
  } catch {
    return denial(REASONS.input);
  }
}

async function readStdin() {
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > MAX_STDIN) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * True only when Node was started on this very file: the real path of process.argv[1] is this module's own. A name check
 * (endsWith) also fires for any file whose name ends the same, such as xguard.mjs importing guard.mjs.
 */
function runAsScript() {
  try {
    const script = process.argv[1];
    if (typeof script !== 'string' || script === '') return false;
    const own = pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href;
    return pathToFileURL(realpathSync(script)).href === own;
  } catch {
    return false;
  }
}

// Run only as a script, so tests can import its functions.
if (runAsScript()) {
  readStdin()
    .then(decide, () => denial(REASONS.input))
    .then((answer) => {
      if (answer) process.stdout.write(answer);
    });
}
