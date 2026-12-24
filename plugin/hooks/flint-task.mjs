// World of Agents: the task Flint sent (5.0, docs/flint.md). The team pane runs it as `node <plugin>/hooks/flint-task.mjs`
// in the plugin's folder, with no input. Where Flint is switched on it asks the hall, after the handshake and with the
// hooks' token, for the task that waits, and prints it as one line of strict JSON for the pane to check and show:
// {"id":"<16 hex>","text":"..."}.
//
// Exit codes: 0 switched on (a task was printed, or none waits), 4 switched off (nothing was asked), 1 no answer.

import { readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { hallUrl } from './port.mjs';
import { hallKnowsToken, readToken } from './send.mjs';

const HALL = hallUrl();
const TIMEOUT_MS = 2000;
const MAX_ANSWER = 4096;
const KEY = /^[A-Za-z0-9_-]{43}$/;
const ID = /^[0-9a-f]{16}$/;

/** Is Flint switched on? Only whether the key file holds a key: the key itself goes nowhere. */
export function flintOn(home = homedir()) {
  try {
    return KEY.test(readFileSync(join(home, '.world-of-agents', 'flint-key'), 'utf8').trim());
  } catch {
    return false;
  }
}

/** The waiting task as {id, text}, null when none waits, undefined when the hall gave no such answer. Never throws. */
export async function waitingTask(token, { hall = HALL, timeoutMs = TIMEOUT_MS } = {}) {
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    if (!(await hallKnowsToken(hall, token, signal))) return undefined;
    const res = await fetch(`${hall}/api/flint`, {
      headers: { Authorization: `Bearer ${token}` },
      redirect: 'error',
      signal,
    });
    if (res.status !== 200 || !res.body) {
      await res.body?.cancel();
      return undefined;
    }
    const chunks = [];
    let size = 0;
    for await (const chunk of res.body) {
      size += chunk.length;
      if (size > MAX_ANSWER) return undefined;
      chunks.push(chunk);
    }
    const { task } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (task === null) return null;
    return ID.test(task?.id) && typeof task.text === 'string' ? { id: task.id, text: task.text } : undefined;
  } catch {
    return undefined;
  }
}

async function main() {
  if (!flintOn()) return 4;
  const token = readToken();
  const task = token ? await waitingTask(token) : undefined;
  if (task === undefined) return 1;
  if (task !== null) await new Promise((done) => process.stdout.write(JSON.stringify(task), done));
  return 0;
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
    (code) => process.exit(code),
    () => process.exit(1),
  );
}
