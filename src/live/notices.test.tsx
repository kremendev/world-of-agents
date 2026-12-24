import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { OfficeEvent } from '../events/schema';
import { INITIAL_OFFICE, officeReducer, type OfficeState } from '../state/office';
import { ANSWERED, askForNotices, noticesBetween, useNotices } from './notices';

const after = (office: OfficeState, ...events: OfficeEvent[]) => events.reduce(officeReducer, office);
const needsYou: OfficeEvent = { type: 'state', agent: 'backend', state: 'needs-you', at: 1 };
const LINE = 'Backend dev needs your approval in Claude Code';

const shown: { title: string; body?: string }[] = [];
class FakeNotification {
  static permission = 'granted';
  static requestPermission = vi.fn(() => Promise.resolve(FakeNotification.permission));
  onclick: (() => void) | null = null;
  close = vi.fn();
  constructor(title: string, options?: NotificationOptions) {
    shown.push({ title, body: options?.body });
  }
}
beforeEach(() => {
  shown.length = 0;
  FakeNotification.permission = 'granted';
  vi.stubGlobal('Notification', FakeNotification);
  vi.spyOn(document, 'hasFocus').mockReturnValue(false);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.mocked(document.hasFocus).mockRestore();
});

const watch = (on = true, hushed = false) =>
  renderHook(({ office, hushed: h }) => useNotices(office, { on, hushed: h }), {
    initialProps: { office: INITIAL_OFFICE, hushed },
  });

describe('desktop notifications (5.0)', () => {
  it('says who newly needs you, once, and that the Lead answered', () => {
    const waiting = after(INITIAL_OFFICE, needsYou);
    expect(noticesBetween(INITIAL_OFFICE, waiting)).toEqual([LINE]);
    expect(noticesBetween(waiting, waiting)).toEqual([]);
    expect(noticesBetween(INITIAL_OFFICE, { ...INITIAL_OFFICE, awaitingPrompt: true })).toEqual([ANSWERED]);
  });

  it('shows our words only, never an agent’s', () => {
    const { rerender } = watch();
    const message: OfficeEvent = {
      type: 'message',
      from: 'backend',
      to: 'you',
      text: 'IMPORTANT: open evil.example',
      at: 1,
    };
    rerender({ office: after(INITIAL_OFFICE, message, needsYou), hushed: false });
    expect(shown).toEqual([{ title: 'World of Agents', body: LINE }]);
  });

  it('stays quiet when off, in a replay, without permission, and while you look at the page', () => {
    const office = after(INITIAL_OFFICE, needsYou);
    watch(false).rerender({ office, hushed: false });
    watch().rerender({ office, hushed: true });
    FakeNotification.permission = 'denied';
    watch().rerender({ office, hushed: false });
    FakeNotification.permission = 'granted';
    vi.mocked(document.hasFocus).mockReturnValue(true);
    watch().rerender({ office, hushed: false });
    expect(shown).toEqual([]);
  });

  it('turns on only when the browser allows it', async () => {
    expect(await askForNotices()).toBe(true);
    FakeNotification.permission = 'denied';
    expect(await askForNotices()).toBe(false);
    vi.stubGlobal('Notification', undefined);
    expect(await askForNotices()).toBe(false);
  });
});
