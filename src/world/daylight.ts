/**
 * The keep's light by your clock (4.2), pure. 0 is the light Dima approved, early evening; 1 is night. The day hours keep
 * the approved light: the switch only adds the dark.
 */
const smooth = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** The viewer's choice (v5.1): the approved early evening, night, or whichever the clock says. */
export const LIGHTS = ['evening', 'night', 'clock'] as const;
export type Light = (typeof LIGHTS)[number];

/**
 * How far into the night it is at `now`, by the viewer's own clock. The sun of about 56° north (v5.1, Dima, 28 Dec, in
 * Sweden: with one hour all year, 19:00, the switch did nothing on a December afternoon): it sets from 15:30 at midwinter
 * to 21:30 at midsummer and rises from 09:00 to 04:00. No place is asked for or read. Each change eases over 90 minutes.
 */
export function nightNow(now: Date): number {
  const day =
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 1)) / 864e5;
  const summer = Math.cos(((day - 171) / 365) * 2 * Math.PI);
  const hour = now.getHours() + now.getMinutes() / 60;
  const sunset = 18.5 + 3 * summer;
  const sunrise = 6.5 - 2.5 * summer;
  return hour >= 12 ? smooth(sunset, sunset + 1.5, hour) : 1 - smooth(sunrise - 1.5, sunrise, hour);
}

export const lightNow = (light: Light, now: Date): number =>
  light === 'clock' ? nightNow(now) : light === 'night' ? 1 : 0;

/** Everything the light changes, at early evening and at night. */
export const EVENING = {
  zen: '#2b3b78',
  mid: '#7f8fc4',
  hor: '#f2aa7c',
  low: '#c98a72',
  sunCol: '#ffa864',
  fog: '#d6a487',
  sky: '#9aa8d8',
  ground: '#4a3428',
  sun: '#ffb070',
  cloud: '#e8c8b0',
  cloudBody: '#fff4ea',
  skyLight: 1.05,
  sunLight: 2.3,
} as const;
export const NIGHT = {
  zen: '#070b1f',
  mid: '#111a3d',
  hor: '#25305c',
  low: '#141a38',
  sunCol: '#3a4a7a',
  fog: '#1b2447',
  sky: '#7d90d8',
  ground: '#2c2a44',
  sun: '#8fa6e8',
  cloud: '#23263a',
  cloudBody: '#6b6a74',
  skyLight: 1.5,
  sunLight: 1.5,
} as const;
