/** The viewer's choices for how the keep is drawn (4.2), in this browser only. Each is off until they turn it on. */
export const CLOCK_KEY = 'world-of-agents.night-by-clock';
export const LOW_KEY = 'world-of-agents.low-detail';

/** The last choice. Storage can be missing or refuse (a private window, blocked site data): then off. */
export function savedOn(key: string): boolean {
  try {
    return localStorage.getItem(key) === 'on';
  } catch {
    return false;
  }
}

/** Keeps the choice; a browser that refuses keeps nothing, and the page works as before. */
export function saveOn(key: string, on: boolean): void {
  try {
    localStorage.setItem(key, on ? 'on' : 'off');
  } catch {
    // nothing kept
  }
}
