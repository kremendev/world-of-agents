export function contextFor(
  payload: unknown,
  home?: string,
  folder?: string,
): { hookSpecificOutput: { hookEventName: 'SessionStart'; additionalContext: string } } | null;
