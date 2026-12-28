import { describe, expect, it } from 'vitest';
import { lightNow, nightNow } from './daylight';

const at = (month: number, day: number, hour: number, minute = 0) =>
  nightNow(new Date(2026, month - 1, day, hour, minute));

describe('the light by your clock (4.2, v5.1)', () => {
  it('follows a northern winter: day at noon, dark by 17:15 and still at 07:00', () => {
    expect(at(12, 28, 12)).toBe(0);
    expect(at(12, 28, 15)).toBe(0);
    expect(at(12, 28, 17, 15)).toBe(1);
    expect(at(12, 28, 0)).toBe(1);
    expect(at(12, 28, 7)).toBe(1);
    expect(at(12, 28, 9, 15)).toBe(0);
  });
  it('and its summer: light until past 21:00 and from 04:15', () => {
    expect(at(6, 21, 21)).toBe(0);
    expect(at(6, 21, 23, 15)).toBe(1);
    expect(at(6, 21, 4, 15)).toBe(0);
  });
  it('eases both ways, with no jump at any minute of any month', () => {
    for (let m = 1; m <= 12; m++) {
      for (let min = 0; min < 24 * 60 - 1; min++) {
        const jump = Math.abs(at(m, 15, 0, min + 1) - at(m, 15, 0, min));
        expect(jump, `month ${m}, minute ${min}`).toBeLessThan(0.02);
      }
    }
  });
  it('is only asked by "By clock": Evening and Night hold at any hour', () => {
    for (const hour of [3, 13]) {
      const now = new Date(2026, 11, 28, hour);
      expect(lightNow('evening', now)).toBe(0);
      expect(lightNow('night', now)).toBe(1);
      expect(lightNow('clock', now)).toBe(hour === 3 ? 1 : 0);
    }
  });
});
