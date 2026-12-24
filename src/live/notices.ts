/**
 * Desktop notifications (5.0): an agent needs you, or the Lead has answered, while you look at something else. Off until
 * the viewer turns them on, and the browser asks for its own permission then. The words are ours and the roster's names
 * only, never agent text: a notification shows outside the page, where nothing says whose words they are. A press
 * brings the hall to the front and does nothing else: approving stays in the Claude app.
 */
import { useEffect, useRef } from 'react';
import type { OfficeState } from '../state/office';
import { waitingAgents, waitingWords } from './announce';

export const NOTICE_KEY = 'world-of-agents.notices';
export const ANSWERED = 'The Lead/PM has answered in Claude Code';

/** What is new for you between two offices: each agent that now waits for you, and the Lead's answer. */
export function noticesBetween(before: OfficeState, after: OfficeState): string[] {
  const waited = waitingAgents(before);
  const lines = waitingAgents(after)
    .filter((id) => !waited.includes(id))
    .map(waitingWords);
  if (after.awaitingPrompt && !before.awaitingPrompt) lines.push(ANSWERED);
  return lines;
}

/** Turns them on: true once the browser allows it. */
export async function askForNotices(): Promise<boolean> {
  if (typeof Notification === 'undefined') return false;
  try {
    return (await Notification.requestPermission()) === 'granted';
  } catch {
    return false;
  }
}

function show(line: string) {
  try {
    // one at a time per line, so a second hall window doesn't say it twice
    const notice = new Notification('World of Agents', { body: line, tag: line });
    notice.onclick = () => {
      window.focus();
      notice.close();
    };
  } catch {
    // a browser that shows none from a page: the banner still says it
  }
}

/** Shows what is new while the page is out of sight or behind another window. `hushed`: this office is a replay. */
export function useNotices(office: OfficeState, { on, hushed }: { on: boolean; hushed: boolean }): void {
  const before = useRef(office);
  useEffect(() => {
    const was = before.current;
    before.current = office;
    if (!on || hushed || was === office || document.hasFocus()) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    for (const line of noticesBetween(was, office)) show(line);
  }, [office, on, hushed]);
}
