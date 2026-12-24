import type { Cost, RunCosts, RunSpent } from '../src/events/schema';
import type { MapState } from './map';

/** One session's costs as the mod last sent them, by run id ('' for the Lead). */
export type Spent = ReadonlyMap<string, Cost>;

const NONE: Cost = { tokens: 0, micros: 0 };

/** Two costs together. One with no price leaves the sum without one: part of a price would look like all of it. */
const plus = (a: Cost, b: Cost): Cost => ({
  tokens: Math.min(a.tokens + b.tokens, Number.MAX_SAFE_INTEGER),
  micros:
    a.micros === null || b.micros === null ? null : Math.min(a.micros + b.micros, Number.MAX_SAFE_INTEGER),
});

/**
 * The mod's newest costs merged into what the hall had for that session. A run missing from them keeps its cost, and none
 * goes down: a session resumed in a fresh process starts counting again from nothing.
 */
export function mergeSpent(had: Spent | undefined, spent: RunSpent['spent']): Spent {
  const all = new Map(had);
  for (const { agent, tokens, micros } of spent) {
    const was = all.get(agent ?? '');
    if (!was || tokens >= was.tokens) all.set(agent ?? '', { tokens, micros });
  }
  return all;
}

/** The followed run's costs by task card, matched through the runs the hall saw, or null when it has none. */
export function costsOf(map: MapState, spent: Spent | undefined): RunCosts | null {
  if (!spent || spent.size === 0) return null;
  let total = NONE;
  let specialists: Cost | null = null;
  const tasks = new Map<string, Cost>();
  for (const [id, cost] of spent) {
    total = plus(total, cost);
    const taskId = Object.hasOwn(map.runs, id) ? map.runs[id]!.taskId : undefined;
    if (taskId !== undefined) tasks.set(taskId, plus(tasks.get(taskId) ?? NONE, cost));
    else if (Object.hasOwn(map.specialists, id)) specialists = plus(specialists ?? NONE, cost);
  }
  return {
    total,
    lead: spent.get('') ?? null,
    specialists,
    tasks: [...tasks].slice(-50).map(([taskId, cost]) => ({ taskId, ...cost })),
  };
}
