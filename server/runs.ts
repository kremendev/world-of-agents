/**
 * Saved runs on disk (v5.1, Dima, 28 Dec: "yes, but only with asking"): `~/.world-of-agents/runs/<project key>/<id>.json`.
 * The hall writes one only when Dima presses Save on the Team page, from its own copy of the run, and deletes only what
 * this module could have written. Nothing here is ever read by an agent: the guard keeps them out of the whole folder.
 */
import {
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
  type Stats,
} from 'node:fs';
import { join } from 'node:path';
import { isProjectKey } from '../plugin/team/team.mjs';
import type { OfficeEvent } from '../src/events/schema';
import { MAX_RUNS, rowOf, runId, savedRunSchema, type RunRow, type SavedRun } from '../src/team/runs';

/** A run past this isn't saved, and a file past it isn't read. Real runs are a few hundred KB. */
export const MAX_RUN_BYTES = 8 * 1024 * 1024;

const stat = (path: string): Stats | null => {
  try {
    return lstatSync(path);
  } catch {
    return null;
  }
};

/** The project's folder of runs. Its parts are real folders or missing: through a link, a save could land anywhere. */
function folderOf(home: string, key: string): string {
  if (!isProjectKey(key)) throw new Error('That is not a project.');
  const runs = join(home, '.world-of-agents', 'runs');
  const folder = join(runs, key);
  for (const part of [runs, folder]) {
    const s = stat(part);
    if (s && !s.isDirectory()) throw new Error("The folder of saved runs isn't a plain folder.");
  }
  return folder;
}

function fileOf(home: string, key: string, id: string): string {
  if (!runId.safeParse(id).success) throw new Error('No such run.');
  return join(folderOf(home, key), `${id}.json`);
}

/** One saved run, or null when it is missing, a link, too big, or not as this module wrote it. */
export function readRun(home: string, key: string, id: string): SavedRun | null {
  const file = fileOf(home, key, id);
  const s = stat(file);
  if (!s?.isFile() || s.size > MAX_RUN_BYTES) return null;
  try {
    const run = savedRunSchema.safeParse(JSON.parse(readFileSync(file, 'utf8')));
    return run.success && run.data.id === id ? run.data : null;
  } catch {
    return null;
  }
}

/** Every file there that is named as a run and is a plain file, readable or not. */
function idsOf(home: string, key: string): string[] {
  const folder = folderOf(home, key);
  if (!stat(folder)) return [];
  return readdirSync(folder, { withFileTypes: true })
    .filter((f) => f.isFile() && f.name.endsWith('.json') && runId.safeParse(f.name.slice(0, -5)).success)
    .map((f) => f.name.slice(0, -5));
}

/** The project's saved runs, newest first. */
export function listRuns(home: string, key: string): RunRow[] {
  return idsOf(home, key)
    .flatMap((id) => readRun(home, key, id) ?? [])
    .sort((a, b) => b.savedAt - a.savedAt)
    .slice(0, MAX_RUNS)
    .map((run) => rowOf(run.id, run.events, run.savedAt));
}

/** Writes the run whole or not at all (a file beside it, then a rename), then drops the oldest past MAX_RUNS. */
export function saveRun(
  home: string,
  key: string,
  id: string,
  events: readonly OfficeEvent[],
  now: number,
): void {
  const file = fileOf(home, key, id);
  const text = JSON.stringify(savedRunSchema.parse({ version: 1, id, savedAt: now, events }));
  if (Buffer.byteLength(text) > MAX_RUN_BYTES) throw new Error('That run is too big to save.');
  mkdirSync(folderOf(home, key), { recursive: true, mode: 0o700 });
  const temp = `${file}.tmp`;
  rmSync(temp, { force: true });
  writeFileSync(temp, text, { mode: 0o600, flag: 'wx' });
  renameSync(temp, file);
  const kept = new Set(listRuns(home, key).map((row) => row.id));
  if (kept.size === MAX_RUNS) {
    for (const old of idsOf(home, key)) if (!kept.has(old)) rmSync(fileOf(home, key, old));
  }
}

export function deleteRun(home: string, key: string, id: string): void {
  const file = fileOf(home, key, id);
  if (!stat(file)?.isFile()) throw new Error('No such run.');
  rmSync(file);
}

export function deleteRuns(home: string, key: string): void {
  for (const id of idsOf(home, key)) rmSync(fileOf(home, key, id));
}
