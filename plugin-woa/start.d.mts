export function findClaude(
  root: string,
  env?: Record<string, string | undefined>,
  home?: string,
  windows?: boolean,
): string | null;
export function argsOf(command: string, home?: string): string[];
export function start(
  where: { root: string; home?: string; writing: boolean; russian: boolean },
  parts?: {
    claude?: string | null;
    run?: (claude: string, args: string[], root: string) => boolean;
    now?: number;
  },
): string;
