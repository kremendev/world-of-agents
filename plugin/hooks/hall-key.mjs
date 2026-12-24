// World of Agents hall key (v3.4c, docs/v3.4-plan.md, T8). The team pane runs it when Dima presses "Open Team page", as
// `node <plugin>/hooks/hall-key.mjs` in the plugin's folder, with {"key": "<43 base64url characters>", "project": "<the
// session's folder>"} on stdin: a random one-time key the mod made, and (v3.9) the project whose team it opens. It hands the key to the hall the way send.mjs posts a hook: only after the hall proves it
// holds the token, with the token, no redirect, the reply thrown away. The key never goes on a command line or in an
// environment variable. The hall then takes it once, within 60 seconds, from the page the pane's link opens.
//
// It prints nothing. Its exit code is its whole answer: 0 the hall has the key, 1 it doesn't. Node built-ins and send.mjs only.

import { realpathSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projectInput } from '../team/team.mjs';
import { hallUrl } from './port.mjs';
import { hallKnowsToken, readToken } from './send.mjs';

const HALL = hallUrl();
const TIMEOUT_MS = 2000;
const MAX_STDIN = 4096;
const KEY = /^[A-Za-z0-9_-]{43}$/;

/**
 * {key, project} when `raw` is exactly {"key": "<43 base64url characters>", "project": "<an absolute folder>"}, else null.
 * The project is checked as team.mjs's projectInput() checks it; the hall reads it as a project again.
 */
export function keyOf(raw) {
  if (typeof raw !== 'string' || raw.length > MAX_STDIN) return null;
  let v;
  try {
    v = JSON.parse(raw);
  } catch {
    return null;
  }
  if (v === null || typeof v !== 'object' || Array.isArray(v) || Object.keys(v).join() !== 'key,project')
    return null;
  if (typeof v.key !== 'string' || !KEY.test(v.key)) return null;
  const project = projectInput(JSON.stringify({ project: v.project }));
  return project === null ? null : { key: v.key, project };
}

/** Hands the key and its project to the hall once it has proved itself, and says whether the hall took it. Never throws. */
export async function postKey({ key, project }, token, { hall = HALL, timeoutMs = TIMEOUT_MS } = {}) {
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    if (!(await hallKnowsToken(hall, token, signal))) return false;
    const res = await fetch(`${hall}/api/key`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ key, project }),
      redirect: 'error',
      signal,
    });
    await res.body?.cancel(); // only the status is read
    return res.status === 204;
  } catch {
    return false;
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

async function main() {
  const given = keyOf(await readStdin());
  if (!given) return false;
  const token = readToken();
  if (!token) return false;
  return postKey(given, token);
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
  process.on('uncaughtException', () => process.exit(1));
  process.on('unhandledRejection', () => process.exit(1));
  main().then(
    (taken) => process.exit(taken ? 0 : 1),
    () => process.exit(1),
  );
}
