import { describe, expect, it } from 'vitest';
import { nightAt, nightNow } from './daylight';

describe('the light by your clock (4.2)', () => {
  it('keeps the approved light by day, and is dark from 21:00 to 05:00', () => {
    for (const h of [7, 9, 12, 16, 19]) expect(nightAt(h)).toBe(0);
    for (const h of [21, 23.9, 0, 3, 5]) expect(nightAt(h)).toBe(1);
  });
  it('eases both ways, with no jump at any minute, midnight and noon included', () => {
    expect(nightAt(20)).toBeCloseTo(0.5);
    expect(nightAt(6)).toBeCloseTo(0.5);
    for (let m = 0; m < 24 * 60; m++) {
      const jump = Math.abs(nightAt(((m + 1) / 60) % 24) - nightAt(m / 60));
      expect(jump).toBeLessThan(0.02);
    }
  });
  it('reads the viewer’s own hours and minutes', () => {
    expect(nightNow(new Date(2026, 11, 24, 20, 0))).toBeCloseTo(0.5);
  });
});
