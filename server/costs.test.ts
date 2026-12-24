import { describe, expect, it } from 'vitest';
import { parseCosts } from '../src/events/schema';
import { costsOf, mergeSpent } from './costs';
import { INITIAL_MAP, type MapState } from './map';

const map: MapState = {
  ...INITIAL_MAP,
  runs: {
    b1: { agent: 'backend', taskId: 'card-1', state: 'done', stopped: true },
    b2: { agent: 'backend', taskId: 'card-1', state: 'done', stopped: true },
    r1: { agent: 'reviewer', state: 'done', stopped: true },
  },
  specialists: { s1: { lead: 'frontend', name: 'react-dev', stopped: true } },
};
const spent = (...rows: [string | null, number, number | null][]) =>
  mergeSpent(
    undefined,
    rows.map(([agent, tokens, micros]) => ({ agent, tokens, micros })),
  );

describe('costsOf (v4.3)', () => {
  it("adds each card's runs, the Lead's, the specialists' and everything together", () => {
    const costs = costsOf(
      map,
      spent([null, 1000, 500], ['b1', 10, 1], ['b2', 20, 2], ['r1', 5, 1], ['s1', 7, 3], ['unknown', 1, 1]),
    );
    expect(costs).toEqual({
      total: { tokens: 1043, micros: 508 },
      lead: { tokens: 1000, micros: 500 },
      specialists: { tokens: 7, micros: 3 },
      tasks: [{ taskId: 'card-1', tokens: 30, micros: 3 }],
    });
    expect(parseCosts(costs)).toEqual(costs);
  });

  it('gives a sum no price when one part has none: half a price would look like all of it', () => {
    const costs = costsOf(map, spent(['b1', 10, 1], ['b2', 20, null]));
    expect(costs?.tasks).toEqual([{ taskId: 'card-1', tokens: 30, micros: null }]);
    expect(costs?.total.micros).toBeNull();
  });

  it('is null with nothing sent, and a run named like an object key matches no card', () => {
    expect(costsOf(map, undefined)).toBeNull();
    expect(costsOf(map, spent(['constructor', 5, 1]))).toMatchObject({ tasks: [], specialists: null });
  });
});

describe('mergeSpent', () => {
  it('keeps a run the newest post no longer has, and never lets one go down', () => {
    const had = spent([null, 1000, 500], ['b1', 10, 1]);
    const now = mergeSpent(had, [
      { agent: null, tokens: 5, micros: 1 },
      { agent: 'b2', tokens: 20, micros: 2 },
    ]);
    expect([...now]).toEqual([
      ['', { tokens: 1000, micros: 500 }],
      ['b1', { tokens: 10, micros: 1 }],
      ['b2', { tokens: 20, micros: 2 }],
    ]);
  });
});
