// Saved runs (v5.1, Dima, 28 Dec: "yes, but only with asking"): what the page and the hall say to each other about them.
// Every call needs the Team page's session, so a run is only ever saved, read or deleted by the project it belongs to.
import * as z from 'zod';
import { officeEventSchema, type OfficeEvent } from '../events/schema';
import { INITIAL_OFFICE, doneCount, officeReducer } from '../state/office';

/** The most a project keeps: one more takes the place of the oldest, and the page says so before you save. */
export const MAX_RUNS = 50;
/** The hall's id for a run: 12 random bytes as base64url. It is the file's name too, so its shape is all it may hold. */
export const runId = z.string().regex(/^[A-Za-z0-9_-]{16}$/);
/** The hall's replay is at most this many events (hall.ts's REPLAY). */
const events = z.array(officeEventSchema).max(500);
const when = z.number().int().min(1).max(Number.MAX_SAFE_INTEGER);

/** One saved run, as its file holds it: exactly the events the page was sent. */
export const savedRunSchema = z.strictObject({
  version: z.literal(1),
  id: runId,
  savedAt: when,
  events,
});
export type SavedRun = z.infer<typeof savedRunSchema>;

const rowSchema = z.strictObject({
  id: runId,
  title: z.string().max(200),
  done: z.number().int().min(0),
  total: z.number().int().min(0),
  /** When it was saved; for a run still in memory, null. */
  savedAt: when.nullable(),
});
export type RunRow = z.infer<typeof rowSchema>;

/** The body of POST /api/team/runs. Never any of a run's text: the hall saves its own copy. */
export const runAskSchema = z.discriminatedUnion('action', [
  z.strictObject({ action: z.literal('list') }),
  z.strictObject({ action: z.literal('read'), id: runId }),
  z.strictObject({ action: z.literal('save'), id: runId }),
  z.strictObject({ action: z.literal('delete'), id: runId }),
  z.strictObject({ action: z.literal('delete-all') }),
]);
export type RunAsk = z.infer<typeof runAskSchema>;

/** `now`: this project's runs the hall still holds in memory. `saved`: the ones on disk, newest first. */
const listSchema = z.strictObject({
  now: z.array(rowSchema).max(10),
  saved: z.array(rowSchema).max(MAX_RUNS),
});
export type RunList = z.infer<typeof listSchema>;
export const runAnswerSchema = z.union([listSchema, z.strictObject({ run: savedRunSchema })]);

export const officeOf = (run: readonly OfficeEvent[]) => run.reduce(officeReducer, INITIAL_OFFICE);

export function rowOf(id: string, run: readonly OfficeEvent[], savedAt: number | null): RunRow {
  const office = officeOf(run);
  const title = Array.from((office.runText ?? '').replace(/\s+/g, ' ').trim() || 'A run with no task text');
  return {
    id,
    title: title.length > 100 ? `${title.slice(0, 99).join('')}…` : title.join(''),
    done: doneCount(office),
    total: office.tasks.length,
    savedAt,
  };
}

/** A quiet stretch of a run plays as this long at most in a replay: a 20-minute wait isn't watched again. */
export const REPLAY_GAP_MS = 10_000;

/** The run as a script for the player: each `at` from the start, the waits cut, no reset or session end. */
export function replayScript(run: readonly OfficeEvent[]): OfficeEvent[] {
  let clock = 0;
  let last: number | null = null;
  return run
    .filter((e) => e.type !== 'reset' && e.type !== 'session-end' && e.type !== 'awaiting-prompt')
    .map((e) => {
      clock += last === null ? 0 : Math.min(Math.max(0, e.at - last), REPLAY_GAP_MS);
      last = e.at;
      return { ...e, at: clock };
    });
}
