import * as z from 'zod';

// Zod's speed-up probes for `new Function`. The page's Content-Security-Policy forbids that and reports even a caught
// attempt, so it stays off. Has to run before the first parse.
z.config({ jitless: true });

/**
 * The event contract from the v1 spec. v1 plays a fake script of these events;
 * v2 receives the same events from the back-end over Server-Sent Events.
 * Every event goes through parseEvent() first, so fake and real events pass the same gate.
 */

export const AGENT_IDS = ['lead', 'designer', 'frontend', 'backend', 'reviewer'] as const;
export const AGENT_STATES = [
  'idle',
  'walking',
  'thinking',
  'reading',
  'writing',
  'waiting',
  'needs-you',
  'done',
  'error',
] as const;
export const TASK_STATUSES = ['todo', 'in-progress', 'in-review', 'done'] as const;

/** Upper bounds keep one bad event from flooding the UI or memory. */
export const LIMITS = {
  idLength: 64,
  titleLength: 200,
  /** An agent's last message or the Lead's answer, whole up to this: send.mjs cuts there (MAX_REPORT). */
  messageLength: 20_000,
  agentCopies: 20,
  /** The most calls of one tool the hall reports for a run: map.ts stops counting there. */
  toolCalls: 10_000,
} as const;

const agentId = z.enum(AGENT_IDS);
const agentState = z.enum(AGENT_STATES);
const taskStatus = z.enum(TASK_STATUSES);
const taskId = z
  .string()
  .min(1)
  .max(LIMITS.idLength)
  .regex(/^[A-Za-z0-9_-]+$/, 'letters, digits, _ and - only');
const timestamp = z.number().int().nonnegative();

// strictObject rejects unknown keys, so nothing unexpected sneaks into app state.
const stateEvent = z.strictObject({
  type: z.literal('state'),
  agent: agentId,
  state: agentState,
  taskId: taskId.optional(),
  /** How many copies of this agent are running, when more than one (v2: the Lead can start two at once). */
  copies: z.number().int().min(2).max(LIMITS.agentCopies).optional(),
  at: timestamp,
});

const taskEvent = z.strictObject({
  type: z.literal('task'),
  taskId,
  title: z.string().min(1).max(LIMITS.titleLength),
  owner: agentId,
  status: taskStatus,
  at: timestamp,
});

const toolCount = z.number().int().min(0).max(LIMITS.toolCalls);

/**
 * v3.1: how many Read, Grep and Glob calls the hall saw a run start, from its PreToolUse hooks, by tool name only.
 * map.ts puts it on the Reviewer's report, so the review board can show it beside what the Reviewer says it ran.
 */
const toolCounts = z.strictObject({ Read: toolCount, Grep: toolCount, Glob: toolCount });

const messageEvent = z.strictObject({
  type: z.literal('message'),
  from: agentId,
  to: z.union([agentId, z.literal('you')]),
  text: z.string().min(1).max(LIMITS.messageLength),
  tools: toolCounts.optional(),
  at: timestamp,
});

/** The guild leads, who start specialists (v3.4). */
export const GUILD_LEADS = ['designer', 'frontend', 'backend', 'reviewer'] as const;

const specialistName = z
  .string()
  .max(40)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

/**
 * v3.4: one of the team's specialists (`woa-team:<guild>-<name>`) is at work for its guild lead, or done. `name` is the
 * slug after the guild, from the agent type Claude Code set, never from text; the hall shows it as words.
 */
const specialistEvent = z.strictObject({
  type: z.literal('specialist'),
  lead: z.enum(GUILD_LEADS),
  name: specialistName,
  working: z.boolean(),
  at: timestamp,
});

/**
 * v3.7: a guild lead's final report proposed a note. The text stays in the hall, behind the Team page's session; the
 * feed only says that one came, an ordinary row.
 */
const noteEvent = z.strictObject({
  type: z.literal('note'),
  agent: agentId, // v5.1: the Lead's too
  at: timestamp,
});

/**
 * v5.1: a file's path inside the project, `/` between its parts. send.mjs makes it (changedFile()); this holds whatever
 * comes to the same rules: no root, drive, backslash, `.` or `..` part, `.env` file or hidden character.
 */
export const filePath = z
  .string()
  .min(1)
  .max(300)
  .refine(
    (path) =>
      !/[\\\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(path) &&
      !/^[A-Za-z]:/.test(path) &&
      path.split('/').every((part) => part !== '' && !/^\.{1,2}$|^\.env(?:rc)?(?:\.|$)/i.test(part)),
    'a path inside the project',
  );

/** v5.1: an agent changed a file with Edit or Write, once the call had run. `specialist` did it for its guild lead. */
const fileEvent = z.strictObject({
  type: z.literal('file'),
  agent: agentId,
  specialist: specialistName.optional(),
  path: filePath,
  at: timestamp,
});

/** v2: a new session started. Everything from the run before goes. */
const resetEvent = z.strictObject({
  type: z.literal('reset'),
  at: timestamp,
});

/** v2: the task you typed in Claude Code (its first 120 characters), for the header. */
const runEvent = z.strictObject({
  type: z.literal('run'),
  text: z.string().min(1).max(LIMITS.titleLength),
  at: timestamp,
});

/** v2: the Claude Code session closed. The page shows "Session ended" until the next reset. */
const sessionEndEvent = z.strictObject({
  type: z.literal('session-end'),
  at: timestamp,
});

/** v2: the Lead has finished and Claude Code waits for your next message. Nothing needs approving. */
const awaitingPromptEvent = z.strictObject({
  type: z.literal('awaiting-prompt'),
  at: timestamp,
});

export const officeEventSchema = z.discriminatedUnion('type', [
  stateEvent,
  taskEvent,
  messageEvent,
  resetEvent,
  runEvent,
  sessionEndEvent,
  awaitingPromptEvent,
  specialistEvent,
  noteEvent,
  fileEvent,
]);

const tokenCount = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);

/**
 * v3.2: the token ledger's total on this PC, as the mod sends it (plugin/hooks/ledger-post.mjs) and the hall passes on.
 * Numbers, the date of the price table, and the engine's ids of models it couldn't price: never text. It is not an office
 * event: it comes as its own named SSE event, through parseLedger(), and changes nothing in the office.
 */
export const ledgerSchema = z.strictObject({
  since: timestamp,
  tokensIn: tokenCount,
  tokensOut: tokenCount,
  cents: tokenCount,
  pricedOn: z.string().regex(/^\d{1,2} [A-Z][a-z]{2} \d{4}$/),
  unpriced: z
    .array(
      z.strictObject({ model: z.string().regex(/^(?:other|[a-z][a-z0-9.-]{0,63})$/), tokens: tokenCount }),
    )
    .max(3),
});

export type LedgerTotals = z.infer<typeof ledgerSchema>;

/** The ledger's total, or null for anything else. Never throws. */
export function parseLedger(input: unknown): LedgerTotals | null {
  const result = ledgerSchema.safeParse(input);
  return result.success ? result.data : null;
}

/** v4.3: one cost: tokens in and out, and their value at API prices in millionths of a dollar, null with no price. */
const costSchema = z.strictObject({ tokens: tokenCount, micros: tokenCount.nullable() });

/** The most runs of one session the mod sends a cost for. */
export const MAX_SPENT = 51;

/**
 * v4.3: what each agent's run of one session has cost so far, as the mod sends it beside the ledger's total: numbers, the
 * session's id and Claude Code's own run ids (`agent`, null for the Lead). Never text.
 */
export const runSpentSchema = z.strictObject({
  session: z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
  spent: z
    .array(
      costSchema.extend({
        agent: z
          .string()
          .regex(/^[A-Za-z0-9_-]{1,100}$/)
          .nullable(),
      }),
    )
    .max(MAX_SPENT),
});

/** What the mod posts to /api/ledger: the total, and from v4.3 the session's costs. */
export const ledgerPostSchema = ledgerSchema.extend({ run: runSpentSchema.optional() });

/**
 * v4.3: the costs of the run the hall follows, by task card, as it sends them to the page: a named SSE event like the
 * ledger's, never an office event. `total` is every agent's, the ones on no card included.
 */
export const costsSchema = z.strictObject({
  total: costSchema,
  lead: costSchema.nullable(),
  specialists: costSchema.nullable(),
  tasks: z.array(costSchema.extend({ taskId })).max(MAX_SPENT),
});

export type Cost = z.infer<typeof costSchema>;
export type RunSpent = z.infer<typeof runSpentSchema>;
export type RunCosts = z.infer<typeof costsSchema>;

/** The run's costs, or null for anything else. Never throws. */
export function parseCosts(input: unknown): RunCosts | null {
  const result = costsSchema.safeParse(input);
  return result.success ? result.data : null;
}

/**
 * v3: the id a hall picks when it starts, sent with the end of every replay (12 random bytes as base64url). Another id
 * on a reconnect means the hall restarted and remembers nothing of the run. Anything else, such as an older hall's `1`,
 * is no id at all.
 */
export const hallStartId = z.string().regex(/^[A-Za-z0-9_-]{16}$/);

export type AgentId = z.infer<typeof agentId>;
export type AgentState = z.infer<typeof agentState>;
export type TaskStatus = z.infer<typeof taskStatus>;
export type ToolCounts = z.infer<typeof toolCounts>;
export type OfficeEvent = z.infer<typeof officeEventSchema>;

export type ParseResult = { ok: true; event: OfficeEvent } | { ok: false; error: string };

/** Validates one incoming event. Never throws: a bad event is reported and dropped, not rendered. */
export function parseEvent(input: unknown): ParseResult {
  const result = officeEventSchema.safeParse(input);
  if (result.success) {
    return { ok: true, event: result.data };
  }
  const first = result.error.issues[0];
  const where = first && first.path.length > 0 ? first.path.join('.') : 'event';
  return { ok: false, error: `${where}: ${first?.message ?? 'invalid event'}` };
}
