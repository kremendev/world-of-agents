import { afterEach, describe, expect, it, vi } from 'vitest';
import { CLOCK_KEY, LOW_KEY, saveLight, saveOn, savedLight, savedOn, wasChosen } from './keepChoices';

afterEach(() => localStorage.clear());

describe('how the keep is drawn, as last chosen (4.2)', () => {
  it('keeps the light, takes over a Night by clock from before v5.1, and knows a choice from none', () => {
    expect(savedLight()).toBe('evening');
    saveOn(CLOCK_KEY, true);
    expect(savedLight()).toBe('clock');
    saveLight('night');
    expect(savedLight()).toBe('night');
    localStorage.setItem('world-of-agents.light', 'noon');
    expect(savedLight()).toBe('clock');
    expect(wasChosen(LOW_KEY)).toBe(false);
    saveOn(LOW_KEY, false);
    expect(wasChosen(LOW_KEY)).toBe(true);
    localStorage.clear();
  });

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
