// Types for flint-task.mjs, so its tests are typechecked. The script itself stays plain JS: the plugin needs no build.

export function flintOn(home?: string): boolean;
export function waitingTask(
  token: string,
  options?: { hall?: string; timeoutMs?: number },
): Promise<{ id: string; text: string } | null | undefined>;
