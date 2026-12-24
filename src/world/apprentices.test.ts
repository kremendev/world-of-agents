import { describe, expect, it } from 'vitest';
import { INITIAL_OFFICE, officeReducer } from '../state/office';
import { APPRENTICES, guildsAtWork } from './apprentices';
import { ROOM, SPOTS, toLocal, type House } from './map';
import { WORK } from './places';

describe('the apprentices (4.2)', () => {
  it('stand in their guild lead’s room, across its desk and on no spot anyone uses', () => {
    for (const lead of ['designer', 'frontend', 'backend', 'reviewer'] as const) {
      const a = APPRENTICES[lead];
      const desk = SPOTS[WORK[lead]];
      const room = ROOM[desk.room] as House;
      const [lx, lz] = toLocal(room, a.x, a.z);
      expect(Math.abs(lx)).toBeLessThan(room.w / 2 - 0.4);
      expect(Math.abs(lz)).toBeLessThan(room.d / 2 - 0.4);
      expect(Math.hypot(a.x - desk.x, a.z - desk.z)).toBeLessThan(2.1);
      for (const s of Object.values(SPOTS)) expect(Math.hypot(a.x - s.x, a.z - s.z)).toBeGreaterThan(0.7);
    }
  });
  it('show for the guilds with a specialist at work, and go when the last one ends', () => {
    const at = (working: boolean, name: string, office = INITIAL_OFFICE) =>
      officeReducer(office, { type: 'specialist', lead: 'frontend', name, working, at: 1 });
    expect(guildsAtWork(INITIAL_OFFICE)).toEqual([]);
    const two = at(true, 'form-builder', at(true, 'react-dev'));
    expect(guildsAtWork(two)).toEqual(['frontend']);
    const one = at(false, 'react-dev', two);
    expect(guildsAtWork(one)).toEqual(['frontend']);
    expect(guildsAtWork(at(false, 'form-builder', one))).toEqual([]);
  });
});
