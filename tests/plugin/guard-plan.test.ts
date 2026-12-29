// The Lead's plan file (v5.3.1, Dima, 29 Dec): in plan mode the guard leaves the Lead's write alone for a plain .md file
// directly in ~/.claude/plans, and for nothing else there or anywhere. Real files in a temp home.
import { execFileSync } from 'node:child_process';
import { linkSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { decide, denial, REASONS } from '../../plugin/hooks/guard.mjs';
import { defaults } from '../../plugin/team/team.mjs';

const TABLE = defaults().team;
const temp = mkdtempSync(join(tmpdir(), 'woa-plan-'));
afterAll(() => rmSync(temp, { recursive: true, force: true, maxRetries: 5 }));

function homeWith(name: string, make = true): { home: string; plans: string } {
  const home = join(temp, name);
  const plans = join(home, '.claude', 'plans');
  mkdirSync(make ? plans : home, { recursive: true });
  return { home, plans };
}

const input = (file_path: string, over: Record<string, unknown> = {}) =>
  JSON.stringify({
    hook_event_name: 'PreToolUse',
    agent_type: 'world-of-agents:lead',
    permission_mode: 'plan',
    cwd: join(temp, 'project'),
    tool_name: 'Write',
    tool_input: { file_path, content: '# Plan' },
    ...over,
  });
const ask = (home: string, file: string, over?: Record<string, unknown>) =>
  decide(input(file, over), TABLE, home);

describe("the Lead's plan file in plan mode", () => {
  it('answers nothing for a new plan, a plan that is there, and an Edit of it', () => {
    const { home, plans } = homeWith('plain');
    const file = join(plans, 'quiet-orange-fox.md');
    expect(ask(home, file)).toBeNull();
    writeFileSync(file, '# Plan\n');
    expect(ask(home, file)).toBeNull();
    expect(ask(home, file, { tool_name: 'Edit' })).toBeNull();
  });

  it('answers nothing before Claude Code has made the folder', () => {
    const { home, plans } = homeWith('fresh', false);
    expect(ask(home, join(plans, 'first.md'))).toBeNull();
  });

  it('denies it in every other mode, and with no mode or an odd one', () => {
    const { home, plans } = homeWith('modes');
    for (const permission_mode of [
      'default',
      'acceptEdits',
      'auto',
      'bypassPermissions',
      'dontAsk',
      'Plan',
      ['plan'],
      null,
      undefined,
    ])
      expect(ask(home, join(plans, 'a.md'), { permission_mode }), String(permission_mode)).toBe(
        denial(REASONS.edit),
      );
  });

  it('denies any other file in plan mode: beside it, under it, settings, code, another type, a way out', () => {
    const { home, plans } = homeWith('others');
    const claude = join(home, '.claude');
    for (const file of [
      join(claude, 'settings.json'),
      join(claude, 'CLAUDE.md'),
      join(claude, 'agents', 'x.md'),
      `${claude}/plans-old/a.md`,
      `${plans}/sub/a.md`,
      `${plans}/../CLAUDE.md`,
      `${plans}/./a.md`,
      `${plans}//a.md`,
      `${plans}/a.json`,
      `${plans}/a.md:stream`,
      `${plans}/a.md.`,
      `${plans}/PLANS~1.md`,
      `${plans}/a\n.md`,
      `${plans}/a.md\n`,
      plans,
      join(temp, 'project', '.claude', 'plans', 'a.md'),
      join(temp, 'project', 'src', 'app.ts'),
      '~/.claude/plans/a.md',
    ])
      expect(ask(home, file), JSON.stringify(file)).toBe(denial(REASONS.edit));
  });

  it('still leaves BACKLOG.md to the Lead in plan mode', () => {
    const { home } = homeWith('backlog');
    expect(ask(home, join(temp, 'project', 'BACKLOG.md'))).toBeNull();
  });

  it('is for the Lead alone: another main thread and every read-only agent are denied', () => {
    const { home, plans } = homeWith('callers');
    const file = join(plans, 'a.md');
    expect(ask(home, file, { agent_type: undefined })).toBe(denial(REASONS.main));
    for (const agent_type of ['world-of-agents:lead', 'world-of-agents:reviewer', 'Plan'])
      expect(ask(home, file, { agent_id: 'a1', agent_type })).toBe(denial(REASONS.edit));
  });

  it('denies a hard link, a folder and a symbolic link in the place of the plan', (context) => {
    const { home, plans } = homeWith('links');
    const settings = join(home, '.claude', 'settings.json');
    writeFileSync(settings, '{}\n');
    linkSync(settings, join(plans, 'hard.md'));
    mkdirSync(join(plans, 'folder.md'));
    expect(ask(home, join(plans, 'hard.md'))).toBe(denial(REASONS.plan));
    expect(ask(home, join(plans, 'folder.md'))).toBe(denial(REASONS.plan));
    try {
      symlinkSync(settings, join(plans, 'soft.md'), 'file');
    } catch {
      context.skip();
    }
    expect(ask(home, join(plans, 'soft.md'))).toBe(denial(REASONS.plan));
  });

  it('denies every plan when the plans folder, or .claude, is a link or a junction to somewhere else', () => {
    const kind = process.platform === 'win32' ? 'junction' : 'dir';
    const elsewhere = join(temp, 'elsewhere');
    mkdirSync(join(elsewhere, 'plans'), { recursive: true });
    const one = join(temp, 'linked-plans');
    mkdirSync(join(one, '.claude'), { recursive: true });
    symlinkSync(elsewhere, join(one, '.claude', 'plans'), kind);
    expect(ask(one, join(one, '.claude', 'plans', 'a.md'))).toBe(denial(REASONS.plan));
    const nowhere = join(temp, 'linked-nowhere');
    mkdirSync(join(nowhere, '.claude'), { recursive: true });
    symlinkSync(join(temp, 'not-there'), join(nowhere, '.claude', 'plans'), kind);
    expect(ask(nowhere, join(nowhere, '.claude', 'plans', 'a.md'))).toBe(denial(REASONS.plan));
    const two = join(temp, 'linked-claude');
    mkdirSync(two);
    symlinkSync(elsewhere, join(two, '.claude'), kind);
    expect(ask(two, join(two, '.claude', 'plans', 'a.md'))).toBe(denial(REASONS.plan));
  });

  it('works in the real script, which takes the home folder from the system', () => {
    const { home, plans } = homeWith('script');
    const run = (file: string, over?: Record<string, unknown>) =>
      execFileSync(process.execPath, ['plugin/hooks/guard.mjs'], {
        input: input(file, over),
        encoding: 'utf8',
        env: { ...process.env, HOME: home, USERPROFILE: home, CLAUDE_PROJECT_DIR: join(temp, 'project') },
      });
    expect(run(join(plans, 'a.md'))).toBe('');
    expect(run(join(plans, 'a.md'), { permission_mode: 'default' })).toBe(denial(REASONS.edit));
  });
});
