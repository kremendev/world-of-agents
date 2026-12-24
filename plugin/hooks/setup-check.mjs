// World of Agents setup check (v4.5). The team pane runs it as `node <plugin>/hooks/setup-check.mjs` in the plugin's
// folder, with {"project": "<the session's folder>"} on stdin, for its first steps: does this project's setup name the
// Lead as the main agent yet?
//
// It answers by exit code only and prints nothing: 0 when .claude/settings.local.json or .claude/settings.json there
// has `agent` as the Lead, 4 when neither does, 5 when it can't tell (the input isn't a project, or a file is there and
// can't be read as settings). It looks at that one key, writes nothing and uses no network.

import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projectInput } from '../team/team.mjs';

export const SET_UP = 0;
export const NOT_YET = 4;
export const CANT_TELL = 5;
const LEAD = 'world-of-agents:lead';
const MAX_STDIN = 4096;

/** The exit code for the project in `folder`. The local file wins over the shared one, as in Claude Code. */
export function status(folder) {
  if (folder === null) return CANT_TELL;
  for (const name of ['settings.local.json', 'settings.json']) {
    try {
      const settings = JSON.parse(readFileSync(join(folder, '.claude', name), 'utf8'));
      if (settings?.agent !== undefined) return settings.agent === LEAD ? SET_UP : NOT_YET;
    } catch (error) {
      if (error?.code !== 'ENOENT') return CANT_TELL;
    }
  }
  return NOT_YET;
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
  readStdin().then(
    (raw) => process.exit(status(projectInput(raw))),
    () => process.exit(CANT_TELL),
  );
}
