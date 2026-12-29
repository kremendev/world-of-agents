// World of Agents hook script. Claude Code runs it in the background (async) for every hook in hooks.json
// and pipes the hook payload as JSON on stdin.
//
// One way only: it posts an allowlisted subset of the payload to the hall server on 127.0.0.1 and throws
// the reply away. It prints nothing and always exits 0, so it can never send Claude Code a decision.
// Node built-ins only, so the plugin needs no npm install. No token file or no server: it does nothing.
//
// A token file proves nothing about who holds the port: a shutdown can leave one behind with no hall running. So before
// it posts, it sends a random nonce and the hall must answer HMAC-SHA256(token, nonce). Anything else on the port gets
// that nonce and nothing more: no token, no hook text. The answer is only compared, never printed.
//
// WOA_CAPTURE=1 also saves the raw payload to ~/.world-of-agents/capture/ (milestone 1 only). Raw payloads
// hold file contents and commands: redact them before they go anywhere near a repo.

import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projectOf } from '../team/team.mjs';
import { hallUrl } from './port.mjs';

const HALL = hallUrl();
const TIMEOUT_MS = 800;
const MAX_STDIN = 5 * 1024 * 1024;
/** The hall's answer is under 100 bytes. Whatever sends more is not the hall, and must not fill the memory. */
const MAX_ANSWER = 1024;
const HOME_DIR = join(homedir(), '.world-of-agents');

/** The only tool whose input and response fields we forward. Every other tool sends just its name. */
const AGENT_TOOL = 'Agent';
const MAX_BACKGROUND_TASKS = 20;
/**
 * An agent's last message (its report, or the Lead's answer) goes on whole up to this many characters, so the hall's
 * feed can show all of it. The hall's body limit (MAX_BODY in server/hall.ts) holds the largest post this can make.
 */
export const MAX_REPORT = 20_000;

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : undefined);

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * The home folder in every spelling an agent or Git Bash may write it: `C:\Users\dima`, `C:/Users/dima`
 * and `/c/Users/dima`, any case (Windows paths ignore it). Matches only whole folder names, so
 * `C:\Users\dimaX` is left alone.
 */
export function homePattern(home) {
  const drive = home.match(/^([A-Za-z]):[\\/](.*)$/);
  const forms = drive
    ? [`${drive[1]}:\\`, `${drive[1]}:/`, `/${drive[1]}/`].map(
        (root) => escapeRegExp(root) + drive[2].split(/[\\/]/).map(escapeRegExp).join('[\\\\/]'),
      )
    : [escapeRegExp(home)];
  return new RegExp(`(?:${forms.join('|')})(?![\\w.-])`, drive ? 'gi' : 'g');
}

/** Common secret formats an agent may echo: Anthropic, GitHub and AWS keys, and PEM blocks. */
const SECRETS = [
  /-----BEGIN [A-Z ]*-----[\s\S]*?(?:-----END [A-Z ]*-----|$)/g,
  /sk-ant-[\w-]+/g,
  /github_pat_\w+/g,
  /gh[pousr]_[A-Za-z0-9]+/g,
  /AKIA[0-9A-Z]{16}/g,
];

/**
 * Free text (the prompt, an agent's last message, an Agent call's description): the home folder becomes
 * `~` and key-shaped strings become `[redacted]`. Scrubbed before the cap, so a cut can't leave half a key.
 * Text cut at the cap ends with "…", which counts towards it.
 */
export function text(v, max, home = homedir()) {
  if (typeof v !== 'string') return undefined;
  let out = v.replace(homePattern(home), '~');
  for (const secret of SECRETS) out = out.replace(secret, '[redacted]');
  return out.length > max ? `${out.slice(0, max - 1)}…` : out;
}

const withoutUndefined = (v) => JSON.parse(JSON.stringify(v));
const bool = (v) => (typeof v === 'boolean' ? v : undefined);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
/** An id or status inside a Claude Code frame: id-shaped only, so no free text can ride along. */
const tag = (prompt, name) => prompt.match(new RegExp(`<${name}>([\\w-]{1,100})</${name}>`))?.[1];

/**
 * A prompt that starts with a tag is a Claude Code frame, not you typing: its text never goes on, and the
 * hall keeps the run text it has. The two frames we know send their ids instead (docs/v2-hooks.md).
 */
const STARTS_WITH_TAG = /^<[A-Za-z][\w-]*/;

/**
 * v5.3.1: text you pasted into the prompt box comes wrapped in a tag of Claude Code's own, `<pasted_content id="f0e1">`,
 * which can also name a file on your disk (`path="…"`). It is you typing, not a frame: the tags go, whole, and the words stay.
 */
const PASTE_TAG = /<\/?pasted_content(?:\s[^>\n]*)?>/g;
const STARTS_WITH_PASTE = /^\s*<pasted_content\s/;
const withoutPasteTags = (prompt) =>
  typeof prompt === 'string' && /<pasted_content\s/.test(prompt)
    ? prompt.replace(PASTE_TAG, '').trim()
    : prompt;

/**
 * A background subagent finishing re-prompts the Lead with a `<task-notification>` as if the user typed it
 * (runs 1 and 3). Only its ids and status go on: its <result> is the subagent's full output and
 * <output-file> is a path.
 */
function taskNotification(prompt) {
  if (typeof prompt !== 'string' || !prompt.startsWith('<task-notification>')) return undefined;
  return {
    task_id: tag(prompt, 'task-id'),
    tool_use_id: tag(prompt, 'tool-use-id'),
    status: tag(prompt, 'status'),
  };
}

/**
 * In run 2 (`auto` mode) the result came back as an `<agent-message from="<agent_id>">` hand-back instead.
 * Only `from` goes on: the report inside held file contents and a command.
 */
function agentMessage(prompt) {
  const from =
    typeof prompt === 'string' ? prompt.match(/^<agent-message from="([\w-]{1,100})">/)?.[1] : undefined;
  return from ? { from } : undefined;
}

/**
 * The fields the hall needs, and nothing else: never a tool's input or result, file contents or transcripts, and
 * from v5.1 one path, the project file an Edit or Write changed (changedFile()).
 * The free text is your prompt's start and the agents' own words, and an agent's last message can quote code or a
 * command it wrote. v3.9: a stop names its project by key, the folder's name and a hash of its path (never the path),
 * so a note a guild lead proposes can be kept in that project's notes. `project` is Claude Code's CLAUDE_PROJECT_DIR.
 */
export function allowlist(p, home = homedir(), project = process.env.CLAUDE_PROJECT_DIR) {
  const who = {
    hook_event_name: str(p.hook_event_name, 40),
    session_id: str(p.session_id, 100),
    agent_id: str(p.agent_id, 100),
    agent_type: str(p.agent_type, 100),
    tool_name: str(p.tool_name, 100),
    tool_use_id: str(p.tool_use_id, 100),
  };
  // Who is asking and for which tool, nothing more: its tool_input is the very command or file waiting for you.
  if (p.hook_event_name === 'PermissionRequest') return withoutUndefined(who);
  const framed =
    typeof p.prompt === 'string' && STARTS_WITH_TAG.test(p.prompt) && !STARTS_WITH_PASTE.test(p.prompt);
  const out = {
    ...who,
    notification_type: str(p.notification_type, 40),
    source: str(p.source, 40),
    reason: str(p.reason, 40),
    prompt: framed ? undefined : text(withoutPasteTags(p.prompt), 120, home),
    task_notification: taskNotification(p.prompt),
    agent_message: agentMessage(p.prompt),
    last_assistant_message: text(p.last_assistant_message, MAX_REPORT, home),
  };
  if (p.tool_name === AGENT_TOOL) {
    const input = obj(p.tool_input);
    out.tool_input = {
      description: text(input.description, 120, home),
      subagent_type: str(input.subagent_type, 100),
      run_in_background: bool(input.run_in_background),
    };
    if (p.tool_response !== undefined) {
      const response = obj(p.tool_response);
      out.tool_response = { status: str(response.status, 40), agentId: str(response.agentId, 100) };
    }
  }
  if (Array.isArray(p.background_tasks)) {
    out.background_tasks = p.background_tasks.slice(0, MAX_BACKGROUND_TASKS).map((t) => ({
      id: str(obj(t).id, 100),
      type: str(obj(t).type, 40),
      status: str(obj(t).status, 40),
      agent_type: str(obj(t).agent_type, 100),
    }));
  }
  out.changed_file = changedFile(p, project);
  if (p.hook_event_name === 'SubagentStop' || p.hook_event_name === 'Stop')
    out.project = projectOf(project)?.key;
  return withoutUndefined(out);
}

/** Longer than any path worth showing. A longer one is left out, never cut: a cut path would name another file. */
export const MAX_PATH = 300;
/** Control and format characters (bidi marks, zero-width): a name that holds one could show as another name. */
const HIDDEN = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u;

/**
 * v5.1 (Dima, 28 Dec): the file an Edit or Write that has run changed, as its path inside the project with `/` between
 * the parts, or undefined, which means nothing goes on. Never a path outside the project, never `.env`, `.envrc` or
 * `.env.<anything>` at any depth, never one that holds a hidden character or something key-shaped. The path only: never
 * what was written. It is by name: a junction inside the project that leads out still shows its name inside.
 */
export function changedFile(p, project) {
  if (p.hook_event_name !== 'PostToolUse' || (p.tool_name !== 'Edit' && p.tool_name !== 'Write'))
    return undefined;
  const file = obj(p.tool_input).file_path;
  if (typeof file !== 'string' || !file || typeof project !== 'string' || !isAbsolute(project))
    return undefined;
  const inside = relative(resolve(project), resolve(project, file));
  if (!inside || isAbsolute(inside)) return undefined;
  const parts = inside.split(sep);
  if (parts[0] === '..' || parts.some((part) => /^\.env(?:rc)?(?:\.|$)/i.test(part))) return undefined;
  const path = parts.join('/');
  if (path.length > MAX_PATH || path.includes('\\') || HIDDEN.test(path)) return undefined;
  return text(path, MAX_PATH) === path ? path : undefined;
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

function capture(raw, event) {
  const dir = join(HOME_DIR, 'capture');
  mkdirSync(dir, { recursive: true });
  const name = `${Date.now()}-${process.pid}-${String(event).replace(/[^A-Za-z]/g, '')}.json`;
  writeFileSync(join(dir, name), raw);
}

/** The agents a quality gate checks when a project turns gates on (v3.3): the ones that edit. */
export const GATED = new Set([
  'world-of-agents:designer',
  'world-of-agents:frontend',
  'world-of-agents:backend',
]);

/**
 * Is this a stop the quality gate covers? Then gate.mjs forwards it to the hall with its verdict, and this script
 * doesn't: an agent the gate sends back is still working. `env` is the hook's environment, where the project's settings
 * put WOA_QUALITY_GATE (/world-of-agents:setup-gates-write).
 */
export const gated = (payload, env) =>
  env.WOA_QUALITY_GATE === '1' &&
  payload?.hook_event_name === 'SubagentStop' &&
  GATED.has(payload?.agent_type);

/** The hall's token, or null when there is none or it isn't token-shaped. hall-check.mjs reads it the same way. */
export function readToken() {
  try {
    const token = readFileSync(join(HOME_DIR, 'token'), 'utf8').trim();
    return /^[A-Za-z0-9_-]{16,200}$/.test(token) ? token : null;
  } catch {
    return null;
  }
}

/** What the hall must answer for this nonce. Only something that holds the token can work it out. */
export const handshakeAnswer = (token, nonce) =>
  createHmac('sha256', token).update(nonce).digest('base64url');

/** A version as a hall states it (3.2d): digits and dots, three parts. */
const VERSION = /^\d{1,4}\.\d{1,4}\.\d{1,4}$/;

/**
 * Does whatever holds the port know the token, and which plugin version is it (3.2d)? The request carries only a random
 * nonce, never the token. The version counts only beside an answer that proves the token, and only in its exact shape;
 * a hall from before 3.2.0 states none. Rejects when nothing answers (hall-check.mjs tells a refused connection from the
 * rest).
 */
export async function askHall(hall, token, signal) {
  const no = { ours: false, version: null };
  const nonce = randomBytes(32).toString('base64url');
  const res = await fetch(`${hall}/api/handshake`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nonce }),
    redirect: 'error',
    signal,
  });
  if (!res.ok) {
    await res.body?.cancel();
    return no;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of res.body ?? []) {
    size += chunk.length;
    if (size > MAX_ANSWER) return no;
    chunks.push(chunk);
  }
  const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  const answer = body?.answer;
  if (typeof answer !== 'string') return no;
  const got = Buffer.from(answer);
  const expected = Buffer.from(handshakeAnswer(token, nonce));
  if (got.length !== expected.length || !timingSafeEqual(got, expected)) return no;
  const version = body.version;
  return { ours: true, version: typeof version === 'string' && VERSION.test(version) ? version : null };
}

/** Does whatever holds the port know the token? askHall()'s first half: what send.mjs needs before it posts. */
export async function hallKnowsToken(hall, token, signal) {
  return (await askHall(hall, token, signal)).ours;
}

/**
 * Posts to the hall once it has proved itself, and says whether it did. Never throws. Both requests share one time limit,
 * and neither follows a redirect: a redirect would hand the hook text to wherever a server on the port points it.
 */
export async function deliver(forwarded, token, { hall = HALL, timeoutMs = TIMEOUT_MS } = {}) {
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    if (!(await hallKnowsToken(hall, token, signal))) return false;
    const res = await fetch(`${hall}/api/hook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(forwarded),
      redirect: 'error',
      signal,
    });
    await res.body?.cancel(); // the reply is never read
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const raw = await readStdin();
  if (!raw) return;
  const payload = JSON.parse(raw);
  if (!payload || typeof payload !== 'object') return;
  if (process.env.WOA_CAPTURE === '1') capture(raw, payload.hook_event_name);
  if (gated(payload, process.env)) return; // gate.mjs forwards it, with its verdict

  const token = readToken();
  if (!token) return;
  await deliver(allowlist(payload), token);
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
  process.on('uncaughtException', () => process.exit(0));
  process.on('unhandledRejection', () => process.exit(0));
  main()
    .catch(() => {})
    .finally(() => process.exit(0));
}
