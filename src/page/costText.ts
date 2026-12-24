import type { Cost, RunCosts } from '../events/schema';
import { shortCount } from './ledgerText';

/** How long, short: 45 s, 3 min 12 s, 1 h 5 min. */
export function howLong(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s} s`;
  if (s < 3600) return s % 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s / 60} min`;
  const min = Math.round(s / 60);
  return min % 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min / 60} h`;
}

/** "45K tokens, about $0.05": an estimate, so "about"; tokens alone when a model has no price. */
export function costText({ tokens, micros }: Cost): string {
  const count = `${shortCount(tokens)} tokens`;
  if (micros === null) return count;
  return micros > 0 && micros < 5000
    ? `${count}, under $0.01`
    : `${count}, about $${(micros / 1_000_000).toFixed(2)}`;
}

/** The task board's line for the whole session: every agent's tokens, then the Lead's and the specialists' part. */
export function sessionText(costs: RunCosts): string {
  const parts = [
    costs.lead && `Lead/PM ${costText(costs.lead)}`,
    costs.specialists && `specialists ${costText(costs.specialists)}`,
  ].filter(Boolean);
  return `This session: ${costText(costs.total)} at API prices${parts.length > 0 ? ` (${parts.join('; ')})` : ''}.`;
}
