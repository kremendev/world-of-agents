/**
 * The keep's light by your clock (4.2), pure. 0 is the light Dima approved, early evening; 1 is night. The day hours keep
 * the approved light: the switch only adds the dark.
 */
const smooth = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** How far into the night it is at `hour` (0 to 24, with its minutes): dark from 21:00 to 05:00, eased over two hours. */
export const nightAt = (hour: number): number => (hour >= 12 ? smooth(19, 21, hour) : 1 - smooth(5, 7, hour));

export const nightNow = (now: Date): number => nightAt(now.getHours() + now.getMinutes() / 60);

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
