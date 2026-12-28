/** The viewer's last choice for the drawer (D5), in this browser only. */
export const DRAWER_KEY = 'world-of-agents.drawer';

/**
 * Whether the drawer starts open: only where the viewer left it open. From v5.1 it starts closed at any width, like the
 * menu, so the first look is the keep and not five panels (Dima, 28 Dec). Storage can be missing or refuse: then closed.
 */
export function drawerStartsOpen(): boolean {
  try {
    return localStorage.getItem(DRAWER_KEY) === 'open';
  } catch {
    return false;
  }
}

/** Keeps the viewer's choice; a browser that refuses keeps nothing, and the page works as before. */
export function saveDrawer(open: boolean): void {
  try {
    localStorage.setItem(DRAWER_KEY, open ? 'open' : 'closed');
  } catch {
    // nothing kept
  }
}
