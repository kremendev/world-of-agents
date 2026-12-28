import { LIGHTS, type Light } from '../world/daylight';

/** The viewer's choices for how the keep is drawn (4.2), in this browser only. Each is off until they turn it on. */
export const CLOCK_KEY = 'world-of-agents.night-by-clock';
export const LOW_KEY = 'world-of-agents.low-detail';

/** v5.1: the light chosen, and the page without the 3D keep. CLOCK_KEY is only read, for a choice made before v5.1. */
export const LIGHT_KEY = 'world-of-agents.light';
/** v5.1: the menu (rooms, light, view) left open in a wide window. */
export const MENU_KEY = 'world-of-agents.menu';
export const SIMPLE_KEY = 'world-of-agents.simple-view';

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

/** Whether the viewer ever chose this one themselves, on or off: then nothing is switched for them. */
export function wasChosen(key: string): boolean {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

export function savedLight(): Light {
  try {
    const saved = localStorage.getItem(LIGHT_KEY);
    return LIGHTS.find((l) => l === saved) ?? (savedOn(CLOCK_KEY) ? 'clock' : 'evening');
  } catch {
    return 'evening';
  }
}

export function saveLight(light: Light): void {
  try {
    localStorage.setItem(LIGHT_KEY, light);
  } catch {
    // nothing kept
  }
}
