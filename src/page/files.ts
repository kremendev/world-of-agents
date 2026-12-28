import { agentById, specialistWords } from '../office/roster';
import { MAX_FILES, type ChangedFile, type OfficeState } from '../state/office';

export type FileLine = { path: string; who: string };

const by = (f: ChangedFile) =>
  f.specialist
    ? `${specialistWords(f.specialist)} for the ${agentById(f.agent).name}`
    : agentById(f.agent).name;

/** v5.1: one line per file, sorted by path, with everyone who changed it, in the order they first did. */
export function fileLines(files: OfficeState['files']): FileLine[] {
  const lines = new Map<string, string[]>();
  for (const f of files) lines.set(f.path, [...(lines.get(f.path) ?? []), by(f)]);
  return [...lines]
    .map(([path, who]) => ({ path, who: who.join(', ') }))
    .sort((a, b) => (a.path < b.path ? -1 : 1));
}

/** What the list can't know, said with it every time: it must not pass for the diff. */
export const FILES_NOTE = "Edits and new files only: what a command changed isn't here. Read the diff.";

export const filesFull = (files: OfficeState['files']) => files.length >= MAX_FILES;
