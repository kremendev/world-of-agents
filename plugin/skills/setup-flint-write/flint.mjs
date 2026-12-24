// Flint's switch (5.0, docs/flint.md): `--on` writes a new random key to ~/.world-of-agents/flint-key, `--off` deletes
// that one file. Only Dima starts it, by typing the skill. The key is never printed: this output goes into the
// conversation. It exits 0 whenever it printed a result, because any other code aborts the skill.

import { randomBytes } from 'node:crypto';
import { chmodSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { flintOn } from '../../hooks/flint-task.mjs';

/** What happened, in one line. */
export function flint(mode, home = homedir()) {
  const dir = join(home, '.world-of-agents');
  const file = join(dir, 'flint-key');
  if (mode === '--off') {
    const was = flintOn(home);
    rmSync(file, { force: true });
    return was ? 'Turned off. The key is deleted, and the hall takes nothing from Flint.' : 'Already off.';
  }
  if (mode !== '--on') return 'Nothing done: use --on or --off.';
  if (flintOn(home)) return `Already on. The key is in ${file}.`;
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  rmSync(file, { force: true }); // what is there holds no key
  writeFileSync(file, randomBytes(32).toString('base64url'), { mode: 0o600, flag: 'wx' });
  chmodSync(file, 0o600);
  return `Turned on. The key is in ${file}, for Flint to read.`;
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
  try {
    console.log(flint(process.argv[2]));
  } catch {
    console.log('Nothing done: the key file could not be written or deleted.');
  }
}
