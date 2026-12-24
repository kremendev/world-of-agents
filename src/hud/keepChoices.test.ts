import { afterEach, describe, expect, it, vi } from 'vitest';
import { CLOCK_KEY, LOW_KEY, saveOn, savedOn } from './keepChoices';

afterEach(() => localStorage.clear());

describe('how the keep is drawn, as last chosen (4.2)', () => {
  it('starts off, keeps each choice on its own, and reads anything else as off', () => {
    expect(savedOn(CLOCK_KEY)).toBe(false);
    saveOn(CLOCK_KEY, true);
    expect([savedOn(CLOCK_KEY), savedOn(LOW_KEY)]).toEqual([true, false]);
    saveOn(CLOCK_KEY, false);
    expect(savedOn(CLOCK_KEY)).toBe(false);
    localStorage.setItem(LOW_KEY, 'yes');
    expect(savedOn(LOW_KEY)).toBe(false);
  });
  it('is off, and keeps nothing, where the browser refuses storage', () => {
    const refuse = () => {
      throw new Error('refused');
    };
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(refuse);
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(refuse);
    expect(() => saveOn(LOW_KEY, true)).not.toThrow();
    expect(savedOn(LOW_KEY)).toBe(false);
    get.mockRestore();
    set.mockRestore();
  });
});
