// Types for setup-check.mjs, so its tests are typechecked. The script itself stays plain JS: the plugin needs no build.

export const SET_UP: 0;
export const NOT_YET: 4;
export const CANT_TELL: 5;
export function status(folder: string | null): 0 | 4 | 5;
