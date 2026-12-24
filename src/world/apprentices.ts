/**
 * The apprentices (4.2): one small figure beside each guild lead's desk while a specialist of that guild works, so your
 * own team shows in the keep and not only as "+ React dev" on a name tag. Pure data, no three.js. Each spot is clear
 * floor, off every walk in its room (measured with rays in the real scene; tools/world-check/apprentices.mjs).
 */
import type { GuildLead, OfficeState } from '../state/office';
import { ROOM, SPOTS, toWorld, type SpotId, type Vec2 } from './map';
import { WORK } from './places';

/** How tall an apprentice is beside its guild lead. */
export const APPRENTICE_SCALE = 0.55;

/** Where each stands, in its room's frame: across the desk from its guild lead, where the room's view sees it. */
const BESIDE: Readonly<Record<GuildLead, Vec2>> = {
  designer: [-1.6, -0.5],
  frontend: [-2.1, -0.5],
  backend: [1.1, -0.5],
  reviewer: [2.4, -0.5],
};

export type ApprenticeSpot = { readonly x: number; readonly z: number; readonly ry: number };

const spotOf = (lead: GuildLead): ApprenticeSpot => {
  const desk = SPOTS[WORK[lead] as SpotId];
  const [x, z] = toWorld(ROOM[desk.room], ...BESIDE[lead]);
  // turned to its guild lead
  return { x, z, ry: Math.atan2(desk.x - x, desk.z - z) };
};

export const APPRENTICES: Readonly<Record<GuildLead, ApprenticeSpot>> = {
  designer: spotOf('designer'),
  frontend: spotOf('frontend'),
  backend: spotOf('backend'),
  reviewer: spotOf('reviewer'),
};

/** The guilds with a specialist at work now. */
export const guildsAtWork = (office: OfficeState): GuildLead[] =>
  (Object.keys(APPRENTICES) as GuildLead[]).filter((lead) => office.specialists[lead].length > 0);
