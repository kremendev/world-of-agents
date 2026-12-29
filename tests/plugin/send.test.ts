import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allowlist, MAX_REPORT, text } from '../../plugin/hooks/send.mjs';
import { MAX_BODY } from '../../server/hall';
import { hookInputSchema } from '../../server/hook-input';
import { LIMITS } from '../../src/events/schema';

const HOME = 'C:\\Users\\woa-tester';
const HOME_FORMS = ['C:\\Users\\woa-tester', 'C:/Users/woa-tester', '/c/Users/woa-tester', 'woa-tester'];

type Payload = Record<string, unknown>;
const FIXTURES = join(import.meta.dirname, '../../server/fixtures');
const fixtures: { name: string; payload: Payload }[] = readdirSync(FIXTURES, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((name) => ({ name, payload: JSON.parse(readFileSync(join(FIXTURES, name), 'utf8')) as Payload }));

/**
 * The fixtures are redacted. Put the dangerous values back: every `<redacted>` becomes a unique sentinel
 * (file contents, commands, prompts, outputs), and every placeholder path a real one under HOME.
 */
function poison(value: unknown, counter = { n: 0 }): unknown {
  if (typeof value === 'string') {
    return value
      .replace(/<redacted>/g, () => `SENTINEL_${counter.n++}`)
      .replace(/<home>/g, HOME)
      .replace(/<project>/g, `${HOME}\\projects\\demo`)
      .replace(/<tmp>/g, `${HOME}\\AppData\\Local\\Temp`)
      .replace(/<path>/g, `${HOME}\\projects\\demo\\server.js`);
  }
  if (Array.isArray(value)) return value.map((v) => poison(v, counter));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, poison(v, counter)]));
  }
  return value;
}

/** Every string value in a payload, raw (JSON.stringify would double the backslashes in Windows paths). */
function strings(value: unknown): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(strings).join('\n');
  if (value && typeof value === 'object') return Object.values(value).map(strings).join('\n');
  return '';
}

describe('allowlist() on every fixture', () => {
  it('has fixtures to check', () => {
    expect(fixtures.length).toBeGreaterThanOrEqual(28);
  });

  it.each(fixtures)('$name forwards no path, content, command or home folder', ({ payload }) => {
    const poisoned = poison(payload) as Payload;
    expect(strings(poisoned)).toContain(HOME); // the poisoning really put paths in
    const forwarded = allowlist(poisoned, HOME);
    const sent = strings(forwarded).toLowerCase();
    expect(sent).not.toMatch(/sentinel_/);
    for (const form of HOME_FORMS) expect(sent).not.toContain(form.toLowerCase());
    const keys = JSON.stringify(forwarded);
    for (const field of ['transcript_path', 'agent_transcript_path', 'cwd', 'scratchpad_dir', 'content'])
      expect(keys).not.toContain(`"${field}"`);
  });

  it('forwards the Agent call fields the hall needs', () => {
    const launch = fixtures.find(
      (f) =>
        f.payload.hook_event_name === 'PostToolUse' &&
        (f.payload.tool_response as Payload).status === 'async_launched',
    );
    expect(allowlist(launch!.payload, HOME)).toMatchObject({
      tool_name: 'Agent',
      tool_input: { subagent_type: 'world-of-agents:designer', run_in_background: true },
      tool_response: { status: 'async_launched', agentId: 'afcc4e7953aac3c28' },
    });
  });
});

describe('<task-notification> detection', () => {
  const prompts = fixtures.filter((f) => f.payload.hook_event_name === 'UserPromptSubmit');

  it('turns a background task notification into ids and status, with no prompt text', () => {
    const notice = prompts.find((f) => f.name.endsWith('16-UserPromptSubmit.json'))!;
    const sent = allowlist(poison(notice.payload) as Payload, HOME);
    expect(sent.prompt).toBeUndefined();
    expect(sent.task_notification).toEqual({
      task_id: 'aa4e749e181be82c3',
      tool_use_id: 'toolu_01TcTEJVVnWvZDWev4NN1c25',
      status: 'completed',
    });
  });

  it('finds both notifications in run 1 and leaves the real user prompt alone', () => {
    const run1 = prompts.filter((f) => f.name.startsWith('run1-background'));
    const kinds = run1.map((f) => (allowlist(f.payload, HOME).task_notification ? 'notice' : 'user'));
    expect(kinds).toEqual(['user', 'notice', 'notice']);
    expect(allowlist(run1[0]!.payload, HOME).prompt).toMatch(/^Make a tiny hello page/);
  });

  it('finds them in the interactive run 3 too: the frame does not depend on -p', () => {
    const run3 = prompts.filter((f) => f.name.startsWith('run3-manual'));
    const kinds = run3.map((f) => (allowlist(f.payload, HOME).task_notification ? 'notice' : 'user'));
    expect(kinds).toEqual(['user', 'notice', 'notice']);
  });
});

describe('PermissionRequest', () => {
  it('from a real run: the Backend dev asks for a Write, and only who and which tool go on', () => {
    const asks = fixtures.find((f) => f.name.endsWith(join('run4-manual', '10-PermissionRequest.json')))!;
    const sent = allowlist(asks.payload, HOME);
    expect(Object.keys(sent).sort()).toEqual([
      'agent_id',
      'agent_type',
      'hook_event_name',
      'session_id',
      'tool_name',
    ]);
    expect(sent).toMatchObject({
      hook_event_name: 'PermissionRequest',
      agent_type: 'world-of-agents:backend',
      tool_name: 'Write',
    });
  });

  const request = (more: Payload = {}): Payload => ({
    session_id: 's1',
    transcript_path: `${HOME}\\.claude\\projects\\demo\\s1.jsonl`,
    cwd: `${HOME}\\projects\\demo`,
    permission_mode: 'default',
    hook_event_name: 'PermissionRequest',
    agent_type: 'world-of-agents:backend',
    tool_name: 'Bash',
    tool_input: { command: 'SENTINEL_command', description: 'SENTINEL_description' },
    permission_suggestions: [
      {
        type: 'addRules',
        rules: [{ toolName: 'Bash', ruleContent: 'SENTINEL_rule' }],
        behavior: 'allow',
        destination: 'localSettings',
      },
    ],
    ...more,
  });

  it('forwards only the event name, the ids, the agent type and the tool name', () => {
    expect(allowlist(request({ agent_id: 'a1', tool_use_id: 'toolu_1' }), HOME)).toEqual({
      hook_event_name: 'PermissionRequest',
      session_id: 's1',
      agent_id: 'a1',
      agent_type: 'world-of-agents:backend',
      tool_name: 'Bash',
      tool_use_id: 'toolu_1',
    });
  });

  it('never forwards tool_input, not even for the Agent tool, whose input other events do forward', () => {
    const agentCall = {
      tool_name: 'Agent',
      tool_input: { description: 'SENTINEL_description', subagent_type: 'world-of-agents:backend' },
      tool_response: { status: 'SENTINEL_status', agentId: 'SENTINEL_agent' },
    };
    const sent = allowlist(request(agentCall), HOME);
    expect(sent).not.toHaveProperty('tool_input');
    expect(sent).not.toHaveProperty('tool_response');
    expect(strings(sent)).not.toMatch(/SENTINEL_/);
  });

  it('forwards no free text, should a later version add it to this event', () => {
    const sent = allowlist(
      request({
        prompt: 'SENTINEL_prompt',
        last_assistant_message: 'SENTINEL_message',
        message: 'SENTINEL_note',
      }),
      HOME,
    );
    expect(strings(sent)).not.toMatch(/SENTINEL_/);
    expect(Object.keys(sent).sort()).toEqual(['agent_type', 'hook_event_name', 'session_id', 'tool_name']);
  });
});

describe('Notification', () => {
  it("forwards run 3's permission_prompt as its type only, never its message", () => {
    const notice = fixtures.find((f) => f.name.endsWith('11-Notification.json'))!;
    expect(notice.payload.message).toBe('Claude needs your permission');
    expect(allowlist(poison(notice.payload) as Payload, HOME)).toEqual({
      hook_event_name: 'Notification',
      session_id: '00000000-0000-4000-8000-000000000003',
      agent_type: 'world-of-agents:lead',
      notification_type: 'permission_prompt',
    });
  });
});

describe('Claude Code frames never reach the hall as text', () => {
  const run2 = (n: number) =>
    fixtures.find(
      (f) => f.name.startsWith('run2-interactive') && f.name.endsWith(`${n}-UserPromptSubmit.json`),
    )!.payload;
  const prompted = (prompt: string) => allowlist({ ...run2(2), prompt }, HOME);

  it("turns run 2's hand-backs into `from` only: no prompt, and none of the report", () => {
    for (const [n, from] of [
      [12, 'a99a671337edc9498'],
      [20, 'a97f9a9679cf77d92'],
    ] as const) {
      const sent = allowlist(poison(run2(n)) as Payload, HOME);
      expect(sent.agent_message).toEqual({ from });
      expect(sent.prompt).toBeUndefined();
      expect(sent.task_notification).toBeUndefined();
      expect(strings(sent)).not.toMatch(/SENTINEL_|hand-back|report/i);
    }
  });

  it("keeps run 2's real prompt, and a tag that is not at the very start", () => {
    expect(allowlist(run2(2), HOME).prompt).toMatch(/^ {3}Ask the backend dev/);
    const quoted = prompted('please read <task-notification><status>failed</status>');
    expect(quoted.prompt).toMatch(/^please read/);
    expect(quoted.task_notification).toBeUndefined();
    expect(prompted('<3 thanks').prompt).toBe('<3 thanks');
  });

  it.each([
    [
      "run 2's hand-back with its frame renamed",
      (p: string) => p.replace('<agent-message', '<subagent-report'),
    ],
    [
      "run 2's hand-back with a from that is not an id",
      (p: string) => p.replace(/from="[^"]+"/, 'from="../x y"'),
    ],
    ['a slash command frame', () => '<command-message>init is analyzing</command-message>'],
    ['markup typed at the start', () => '<img src=x onerror=alert(1)>'],
  ])('forwards no text at all for a prompt that starts with a tag: %s', (_, make) => {
    const sent = prompted(make(String(run2(12).prompt)));
    expect(sent).not.toHaveProperty('prompt');
    expect(sent).not.toHaveProperty('agent_message');
    expect(sent).not.toHaveProperty('task_notification');
    expect(sent).toMatchObject({ hook_event_name: 'UserPromptSubmit', agent_type: 'world-of-agents:lead' });
  });

  it('forwards only id-shaped values from a <task-notification>', () => {
    const sent = prompted(
      '<task-notification>\n<task-id>a1 b2</task-id>\n<tool-use-id>toolu_1</tool-use-id>\n<status>completed</status>',
    );
    expect(sent.task_notification).toEqual({ tool_use_id: 'toolu_1', status: 'completed' });
    expect(sent.prompt).toBeUndefined();
  });

  it('only counts a prompt that starts with the tag', () => {
    const sent = allowlist({ prompt: 'Please explain <task-notification><task-id>x</task-id>' }, HOME);
    expect(sent.task_notification).toBeUndefined();
    expect(sent.prompt).toContain('Please explain');
  });
});

describe('text()', () => {
  it.each([
    ['backslashes', 'see C:\\Users\\woa-tester\\proj\\a.js', 'see ~\\proj\\a.js'],
    ['forward slashes', 'see C:/Users/woa-tester/proj/a.js', 'see ~/proj/a.js'],
    ['Git Bash form', 'see /c/Users/woa-tester/proj/a.js', 'see ~/proj/a.js'],
    ['another case', 'see c:\\users\\WOA-TESTER\\proj', 'see ~\\proj'],
    ['mixed slashes', 'see C:\\Users/woa-tester\\proj', 'see ~\\proj'],
    ['two paths', 'C:/Users/woa-tester/a and /c/Users/woa-tester/b', '~/a and ~/b'],
  ])('replaces the home folder written with %s', (_, input, expected) => {
    expect(text(input, 200, HOME)).toBe(expected);
  });

  it('replaces only whole folder names', () => {
    expect(text('C:\\Users\\woa-tester2\\x', 200, HOME)).toBe('C:\\Users\\woa-tester2\\x');
    expect(text('C:\\Users\\woa-tester', 200, HOME)).toBe('~');
  });

  it('handles a POSIX home folder', () => {
    expect(text('at /home/dima/proj and /home/dimas', 200, '/home/dima')).toBe('at ~/proj and /home/dimas');
  });

  it.each([
    ['Anthropic', 'sk-ant-api03-AbC_dEf-123456789'],
    ['GitHub classic', 'ghp_A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8'],
    ['GitHub fine-grained', 'github_pat_11ABCDEFG0123456789_abcdefghijklmnop'],
    ['GitHub OAuth', 'gho_A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8'],
    ['AWS access key', 'AKIAIOSFODNN7EXAMPLE'],
  ])('redacts a %s key', (_, key) => {
    expect(text(`the key is ${key}, done`, 200, HOME)).toBe('the key is [redacted], done');
  });

  it('redacts a whole PEM block, and an unclosed one to the end', () => {
    const pem = '-----BEGIN RSA PRIVATE KEY-----\nMIIEow\nIBAAK\n-----END RSA PRIVATE KEY-----';
    expect(text(`a ${pem} b`, 200, HOME)).toBe('a [redacted] b');
    expect(text('a -----BEGIN OPENSSH PRIVATE KEY-----\nb3BlbnNz', 200, HOME)).toBe('a [redacted]');
  });

  it('scrubs before it caps, so a cut leaves no part of a key', () => {
    const out = text(`${'x'.repeat(190)} sk-ant-api03-SECRETSECRETSECRET`, 200, HOME)!;
    expect(out).toHaveLength(200);
    expect(out).not.toMatch(/sk-ant|SECRET/);
  });

  it('ends text cut at the cap with "…", which counts towards the cap', () => {
    expect(text('x'.repeat(201), 200, HOME)).toBe(`${'x'.repeat(199)}…`);
    expect(text('x'.repeat(201), 200, HOME)).toHaveLength(200);
  });

  it('leaves text that fits the cap whole, with no "…"', () => {
    expect(text('x'.repeat(200), 200, HOME)).toBe('x'.repeat(200));
    expect(text('short', 200, HOME)).toBe('short');
  });

  it('leaves ordinary text alone', () => {
    const plain = 'Routes `/` and `/index.html`; ask-anthony and AKIA123 are fine.';
    expect(text(plain, 200, HOME)).toBe(plain);
  });

  it('scrubs the free-text fields allowlist() forwards', () => {
    const sent = allowlist(
      {
        hook_event_name: 'PreToolUse',
        tool_name: 'Agent',
        tool_input: { description: 'Fix C:/Users/woa-tester/app', subagent_type: 'world-of-agents:backend' },
        prompt: 'use ghp_A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8',
        last_assistant_message: 'wrote /c/Users/woa-tester/app/x.js with AKIAIOSFODNN7EXAMPLE',
      },
      HOME,
    );
    expect(sent.tool_input?.description).toBe('Fix ~/app');
    expect(sent.prompt).toBe('use [redacted]');
    expect(sent.last_assistant_message).toBe('wrote ~/app/x.js with [redacted]');
  });
});

describe("an agent's last message: whole up to MAX_REPORT, still scrubbed", () => {
  const stop = (message: string) =>
    allowlist({ hook_event_name: 'SubagentStop', last_assistant_message: message }, HOME);

  it('goes on whole up to 20,000 characters, and is cut there with "…"', () => {
    expect(MAX_REPORT).toBe(20_000);
    const whole = `All done. ${'y'.repeat(MAX_REPORT - 10)}`;
    expect(stop(whole).last_assistant_message).toBe(whole);
    const cut = stop(`${whole}and more`).last_assistant_message!;
    expect(cut).toHaveLength(MAX_REPORT);
    expect(cut.endsWith('y…')).toBe(true);
  });

  it('is scrubbed all the way through, a key near the end included', () => {
    const sent = stop(
      `${'z'.repeat(15_000)} at C:\\Users\\woa-tester\\app with sk-ant-api03-SECRETSECRETSECRET.`,
    );
    expect(sent.last_assistant_message).toMatch(/ at ~\\app with \[redacted\]\.$/);
  });

  it("is what the hall's hook schema and the page's event schema take, no less", () => {
    const longest = 'r'.repeat(MAX_REPORT);
    expect(
      hookInputSchema.safeParse({ hook_event_name: 'Stop', last_assistant_message: longest }).success,
    ).toBe(true);
    expect(LIMITS.messageLength).toBe(MAX_REPORT);
  });

  it('makes no post the hall refuses: the largest one, every field full of 6-byte characters, fits MAX_BODY', () => {
    const c = String.fromCodePoint(1); // JSON writes it as a 6-character escape, the most any character takes
    const full = (n: number) => c.repeat(n);
    const sent = allowlist(
      {
        hook_event_name: full(40),
        session_id: full(100),
        agent_id: full(100),
        agent_type: full(100),
        tool_name: 'Agent',
        tool_use_id: full(100),
        notification_type: full(40),
        source: full(40),
        reason: full(40),
        prompt: full(500),
        last_assistant_message: full(30_000),
        tool_input: { description: full(500), subagent_type: full(100), run_in_background: true },
        tool_response: { status: full(40), agentId: full(100) },
        background_tasks: Array.from({ length: 30 }, () => ({
          id: full(100),
          type: full(40),
          status: full(40),
          agent_type: full(100),
        })),
      },
      HOME,
    );
    const bytes = Buffer.byteLength(JSON.stringify(sent));
    expect(bytes).toBeGreaterThan(64 * 1024); // the old limit would have refused it, and the whole hook with it
    expect(bytes).toBeLessThanOrEqual(MAX_BODY);
  });
});

describe('a stop the quality gate covers (v3.3)', () => {
  // main() posts to 127.0.0.1:4319, which tests never reach, so its source holds the rule: a covered stop is skipped
  // before anything is delivered, because gate.mjs forwards it with its verdict.
  const source = readFileSync(join(import.meta.dirname, '../../plugin/hooks/send.mjs'), 'utf8');
  const main = source.slice(source.indexOf('async function main()'));

  it('main() skips it before it delivers anything', () => {
    const skip = main.indexOf('if (gated(payload, process.env)) return;');
    expect(skip).toBeGreaterThan(0);
    expect(skip).toBeLessThan(main.indexOf('deliver('));
  });
});

// v3.9: a stop names its project by key, so a note a guild lead proposes can be kept in that project's notes.
describe("a stop's project (v3.9)", () => {
  it('only on a stop (v5.1: the Lead one too), as the key: the folder name and a hash, never the path', () => {
    const folder = mkdtempSync(join(tmpdir(), 'woa-send-project-'));
    try {
      const stop = allowlist({ hook_event_name: 'SubagentStop', agent_id: 'a1' }, HOME, folder);
      expect(stop.project).toMatch(/^woa-send-project-[a-z0-9]+-[0-9a-f]{10}$/);
      expect(JSON.stringify(stop)).not.toContain(folder.slice(3));
      for (const event of ['SessionStart', 'PreToolUse', 'PostToolUse', 'UserPromptSubmit'])
        expect(allowlist({ hook_event_name: event }, HOME, folder).project, event).toBeUndefined();
      expect(allowlist({ hook_event_name: 'Stop' }, HOME, folder).project).toBe(stop.project);
      // No project, or not a folder: nothing.
      expect(allowlist({ hook_event_name: 'SubagentStop' }, HOME, undefined).project).toBeUndefined();
      expect(
        allowlist({ hook_event_name: 'SubagentStop' }, HOME, join(folder, 'missing')).project,
      ).toBeUndefined();
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  });
});

describe('a pasted prompt (v5.3.1)', () => {
  const sent = (prompt: string) => allowlist({ hook_event_name: 'UserPromptSubmit', prompt }, HOME).prompt;

  it("goes on without Claude Code's tags, wherever they stand", () => {
    expect(sent('<pasted_content id="f0e1">\nBuild it\n</pasted_content id="f0e1">')).toBe('Build it');
    expect(sent('\n<pasted_content id="f0e1">\nBuild it\n</pasted_content>\nplease')).toBe(
      'Build it\n\nplease',
    );
    expect(sent('Do this: <pasted_content id="f0e1">a < b</pasted_content id="f0e1">')).toBe(
      'Do this: a < b',
    );
  });

  it('never sends the path a tag names, and still redacts and cuts what it held', () => {
    const out = sent(
      `<pasted_content id="f0e1" path="D:\\private\\x.txt">ghp_${'a'.repeat(30)} ${'b'.repeat(300)}`,
    );
    expect(out).not.toMatch(/private|ghp_/);
    expect(out).toHaveLength(120);
  });

  it('is typed text even when what you pasted is a frame, and a real frame still sends no text', () => {
    const frame = '<task-notification><task-id>x1</task-id></task-notification>';
    const pasted = allowlist({ prompt: `<pasted_content id="f0e1">${frame}</pasted_content>` }, HOME);
    expect(pasted.task_notification).toBeUndefined();
    expect(pasted.prompt).toBe(frame);
    expect(sent(frame)).toBeUndefined();
    expect(sent('<pasted_contents>x')).toBeUndefined();
  });
});
