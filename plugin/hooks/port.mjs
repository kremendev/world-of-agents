// The hall's port (v4.5). 4319, unless ~/.world-of-agents/port holds another: a whole number from 1024 to 65535 and
// nothing else. Anything else in that file counts as no file. One file for the whole PC, so the hall, the hooks and the
// pane always agree; no agent can write it (the guard denies every edit in that folder). The address stays 127.0.0.1.

import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export const DEFAULT_PORT = 4319;

/** The hall's port on this PC. Never throws. */
export function hallPort(home = homedir()) {
  try {
    // trim() also takes the byte order mark Windows PowerShell writes
    const text = readFileSync(join(home, '.world-of-agents', 'port'), 'utf8').trim();
    const port = /^\d{4,5}$/.test(text) ? Number(text) : 0;
    return port >= 1024 && port <= 65535 ? port : DEFAULT_PORT;
  } catch {
    return DEFAULT_PORT;
  }
}

/** The hall's address on this PC. */
export const hallUrl = (home = homedir()) => `http://127.0.0.1:${hallPort(home)}`;
