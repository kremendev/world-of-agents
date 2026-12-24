/**
 * A task from Flint, Dima's voice assistant (5.0, docs/flint.md; the rules are docs/v3-brief.md's). The hall keeps it for
 * the team pane, which shows it whole; only Dima's press puts it in the prompt box, and only his Enter sends it.
 *
 * Its key is its own (`~/.world-of-agents/flint-key`, written by /world-of-agents:setup-flint-write), never the hooks'
 * token, so one leaking opens nothing of the other. No key file means off, read at each request, so turning it off counts
 * at once. The key never crosses: Flint sends an HMAC-SHA256 of the body under it, so a program that takes the hall's port
 * while no hall runs learns only the task it was sent.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as z from 'zod';

export const MAX_FLINT_BODY = 4096;
/** The most a task may be, in code points: short enough to be read whole in the pane. */
export const MAX_FLINT_TEXT = 500;
/** One task in this long, whoever sends it. */
export const FLINT_EVERY_MS = 10_000;
/** A task nobody used is gone after this long. */
export const FLINT_LIFE_MS = 10 * 60_000;
/** A task's own time may be this far from the hall's. */
const FLINT_CLOCK_MS = 60_000;
const KEY = /^[A-Za-z0-9_-]{43}$/;
const PROOF = /^[0-9a-f]{64}$/;

/**
 * One line of visible text: no control, format, private or unassigned character, no line separator, and nothing a font
 * draws as nothing (`Default_Ignorable_Code_Point`). Refused, never cleaned, so what Dima reads is what Flint sent.
 */
const HIDDEN = /[\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u;
const taskSchema = z.strictObject({
  text: z
    .string()
    .refine((t) => t !== '' && t === t.trim() && !HIDDEN.test(t) && Array.from(t).length <= MAX_FLINT_TEXT),
  /** When Flint sent it, in milliseconds since 1970. */
  at: z.number().int().positive(),
});

export type FlintTask = { id: string; text: string };

/** The key Flint and the hall share, or null: switched off, or a file that holds no key. */
export function flintKey(home: string): string | null {
  try {
    const key = readFileSync(join(home, '.world-of-agents', 'flint-key'), 'utf8').trim();
    return KEY.test(key) ? key : null;
  } catch {
    return null;
  }
}

export const flintProof = (key: string, body: string) => createHmac('sha256', key).update(body).digest('hex');

export function createFlint({ home, now }: { home: string; now: () => number }) {
  let task: (FlintTask & { until: number }) | null = null;
  let takenAt = -Infinity;
  /** The newest `at` taken: a request sent again, by whoever saw it, is refused. */
  let lastAt = 0;

  return {
    /** The status to answer. 404 while it is off, so a caller can't tell it from a hall that has no such door. */
    take(body: string, proof: unknown): 204 | 400 | 401 | 404 | 409 | 429 {
      const key = flintKey(home);
      if (key === null) return 404;
      if (typeof proof !== 'string' || !PROOF.test(proof)) return 401;
      if (!timingSafeEqual(Buffer.from(proof, 'hex'), Buffer.from(flintProof(key, body), 'hex'))) return 401;
      let json: unknown;
      try {
        json = JSON.parse(body);
      } catch {
        return 400;
      }
      const sent = taskSchema.safeParse(json);
      if (!sent.success) return 400;
      const { text, at } = sent.data;
      if (at <= lastAt || Math.abs(now() - at) > FLINT_CLOCK_MS) return 409;
      if (now() - takenAt < FLINT_EVERY_MS) return 429;
      lastAt = at;
      takenAt = now();
      task = { id: randomBytes(8).toString('hex'), text, until: now() + FLINT_LIFE_MS };
      return 204;
    },
    /** The task waiting for Dima, or null; undefined while Flint is switched off, which drops one that waited. */
    waiting(): FlintTask | null | undefined {
      if (flintKey(home) === null) {
        task = null;
        return undefined;
      }
      if (task !== null && now() > task.until) task = null;
      return task === null ? null : { id: task.id, text: task.text };
    },
  };
}
