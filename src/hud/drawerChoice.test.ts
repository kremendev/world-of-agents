import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DRAWER_KEY, drawerStartsOpen, saveDrawer } from './drawerChoice';

beforeEach(() => localStorage.clear());
afterEach(() => localStorage.clear());

describe("the drawer's start (D5)", () => {
  it('starts closed, whatever the width (Dima, 28 Dec)', () => {
    expect(drawerStartsOpen()).toBe(false);
  });

  it("follows the viewer's last choice", () => {
    saveDrawer(true);
    expect(localStorage.getItem(DRAWER_KEY)).toBe('open');
    expect(drawerStartsOpen()).toBe(true);
    saveDrawer(false);
    expect(localStorage.getItem(DRAWER_KEY)).toBe('closed');
    expect(drawerStartsOpen()).toBe(false);
  });

  it('ignores a kept value it did not write', () => {
    localStorage.setItem(DRAWER_KEY, 'sideways');
    expect(drawerStartsOpen()).toBe(false);
  });

  it('works without storage: a browser that refuses starts it closed and keeps nothing', () => {
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(drawerStartsOpen()).toBe(false);
    expect(() => saveDrawer(false)).not.toThrow();
    get.mockRestore();
    set.mockRestore();
  });
});
