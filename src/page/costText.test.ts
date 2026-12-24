import { describe, expect, it } from 'vitest';
import { costText, howLong, sessionText } from './costText';

describe('the words for time and cost (v4.3)', () => {
  it('says how long, short', () => {
    expect([0, 45_400, 59_600, 192_000, 3_599_600, 3_900_000, -5].map(howLong)).toEqual([
      '0 s',
      '45 s',
      '1 min',
      '3 min 12 s',
      '1 h',
      '1 h 5 min',
      '0 s',
    ]);
  });

  it('says tokens and "about" a price, and tokens alone with no price', () => {
    expect(costText({ tokens: 45_000, micros: 53_000 })).toBe('45K tokens, about $0.05');
    expect(costText({ tokens: 900, micros: 4999 })).toBe('900 tokens, under $0.01');
    expect(costText({ tokens: 0, micros: 0 })).toBe('0 tokens, about $0.00');
    expect(costText({ tokens: 45_000, micros: null })).toBe('45K tokens');
  });

  it("names the Lead's part of the session, and the specialists' when they worked", () => {
    const total = { tokens: 100_000, micros: 580_000 };
    const lead = { tokens: 90_000, micros: 530_000 };
    expect(sessionText({ total, lead, specialists: null, tasks: [] })).toBe(
      'This session: 100K tokens, about $0.58 at API prices (Lead/PM 90K tokens, about $0.53).',
    );
    expect(sessionText({ total, lead: null, specialists: null, tasks: [] })).toBe(
      'This session: 100K tokens, about $0.58 at API prices.',
    );
  });
});
