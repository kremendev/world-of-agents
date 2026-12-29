import { execFileSync } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { argsOf, findClaude, start } from '../../plugin-woa/start.mjs';
import { projectOf } from '../../plugin/team/team.mjs';
import { files, LIB } from '../../scripts/build-woa.mjs';

const WOA = resolve(import.meta.dirname, '../../plugin-woa');
const json = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>;

let root: string;
let home: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'woa-start-'));
  home = mkdtempSync(join(tmpdir(), 'woa home-'));
  execFileSync('git', ['init', '-q'], { cwd: root });
});
afterEach(() => {
  for (const d of [root, home]) rmSync(d, { recursive: true, force: true });
});
const settings = () => join(root, '.claude/settings.local.json');
const go = (writing: boolean, extra: Parameters<typeof start>[1] = {}, russian = false) =>
  start({ root, home, writing, russian }, { claude: '/x/claude', run: () => true, ...extra });

describe('the short commands (v5.2)', () => {
  it("lib/ is plugin/'s own scripts, only the commands' names shorter: run npm run build:woa", () => {
    const at = (dir: string): string[] =>
      readdirSync(join(LIB, dir), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? at(join(dir, e.name)) : [join(dir, e.name).replaceAll('\\', '/')],
      );
    const wanted = files();
    expect(at('').sort()).toEqual([...wanted.keys()].sort());
    for (const [path, text] of wanted) expect(readFileSync(join(LIB, path), 'utf8'), path).toBe(text);
  });

  it('has the version of the plugin it brings, no hook, and only commands the user starts', () => {
    const own = json(join(WOA, '.claude-plugin/plugin.json'));
    expect(own.version).toBe(json(resolve(WOA, '../plugin/.claude-plugin/plugin.json')).version);
    expect(own.dependencies).toEqual(['world-of-agents']);
    expect(readdirSync(WOA).sort()).toEqual(['.claude-plugin', 'lib', 'skills', 'start.d.mts', 'start.mjs']);
    for (const name of readdirSync(join(WOA, 'skills'))) {
      const text = readFileSync(join(WOA, 'skills', name, 'SKILL.md'), 'utf8');
      expect(text, name).toContain(`\nname: ${name}\n`);
      expect(text, name).toContain('\ndisable-model-invocation: true\n');
      expect(text, name).not.toContain('$ARGUMENTS');
      // the one injected command is the one it is allowed, its path in single quotes, and its script is there
      const run = [...text.matchAll(/^!`(.*)`$/gm)].map((m) => m[1]);
      if (name === 'team') expect(run).toEqual([]);
      else {
        expect(run, name).toHaveLength(1);
        expect(text, name).toContain(`\nallowed-tools: Bash(${run[0]})\n`);
        const script = /^node '\$\{CLAUDE_PLUGIN_ROOT\}\/([^']+)'( --[a-z]+)*$/.exec(run[0] ?? '')?.[1];
        expect(existsSync(join(WOA, script ?? '?')), name).toBe(true);
      }
    }
  });
});

describe('/woa:start and /woa:start-write', () => {
  it('shows all three parts and changes nothing', () => {
    const run = vi.fn(() => true);
    const out = go(false, { run });
    expect(out).toContain('"agent": "world-of-agents:lead"');
    expect(out).toContain('Writing gives it an empty team');
    expect(out).toContain(`claude plugin install woa-team@woa-${projectOf(root)?.key} --scope local`);
    expect(out.endsWith('Nothing has been changed. To do all of it, type /woa:start-write.')).toBe(true);
    expect(out).not.toContain('/world-of-agents:');
    expect([run.mock.calls.length, existsSync(settings()), readdirSync(home)]).toEqual([0, false, []]);
  });

  it('does all three, the three commands exactly, in the project, and again without harm', () => {
    const run = vi.fn(() => true);
    const out = go(true, { run });
    const key = projectOf(root)?.key;
    expect(json(settings()).agent).toBe('world-of-agents:lead');
    expect(existsSync(join(home, `.world-of-agents/projects/${key}/team/team.json`))).toBe(true);
    expect(run.mock.calls).toEqual([
      [
        '/x/claude',
        ['plugin', 'marketplace', 'add', join(home, '.world-of-agents/projects', `${key}`)],
        root,
      ],
      ['/x/claude', ['plugin', 'uninstall', 'woa-team@woa-local', '--scope', 'local'], root],
      ['/x/claude', ['plugin', 'install', `woa-team@woa-${key}`, '--scope', 'local'], root],
    ]);
    expect(out).toContain('All set. Start a new session');
    const before = readFileSync(settings(), 'utf8');
    expect(go(true)).toContain('All set.');
    expect(readFileSync(settings(), 'utf8')).toBe(before);
  });

  it('in Russian sets the language and names its own next command', () => {
    expect(go(false, {}, true)).toContain('type /woa:start-ru-write.');
    go(true, {}, true);
    expect(json(settings()).language).toBe('russian');
  });

  it("stops at settings it can't merge: no team, no command", () => {
    mkdirSync(join(root, '.claude'));
    writeFileSync(settings(), '{"model":"secret-model"}');
    const run = vi.fn(() => true);
    const out = go(true, { run });
    expect(out).toContain('The next steps were not started.');
    expect(out).not.toContain('secret-model');
    expect([run.mock.calls.length, readdirSync(home)]).toEqual([0, []]);
  });

  it('says so when a command fails, but not for the uninstall, which finds nothing on most PCs', () => {
    expect(go(true, { run: (_c: string, a: string[]) => a[1] !== 'uninstall' })).toContain('All set.');
    for (const bad of ['install', 'marketplace']) {
      const out = go(true, { run: (_c: string, a: string[]) => a[1] !== bad });
      expect(out, bad).toContain('Not done: Claude Code refused a command.');
      expect(out, bad).not.toContain('All set.');
    }
  });

  it('gives the commands to type when no claude is found', () => {
    const run = vi.fn(() => true);
    const out = go(true, { claude: null, run });
    expect(out).toContain('type these once in a terminal');
    expect(run).not.toHaveBeenCalled();
  });
});

describe('the claude it runs', () => {
  const windows = process.platform === 'win32';
  const file = windows ? 'claude.exe' : 'claude';
  const put = (dir: string, name = file) => {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, name), '');
    chmodSync(join(dir, name), 0o755);
    return join(dir, name);
  };
  const find = (env: Record<string, string>) => findClaude(root, env, home, windows);

  it("is this session's own, else PATH's, else its installer's", () => {
    const local = put(join(home, '.local/bin'));
    expect(find({})).toBe(local);
    const path = put(join(home, 'bin'));
    expect(find({ PATH: join(home, 'bin') })).toBe(path);
    const own = put(join(home, 'app'));
    expect(find({ PATH: join(home, 'bin'), CLAUDE_CODE_EXECPATH: own })).toBe(own);
  });

  it('is never one from the project, a relative path or another program', () => {
    const planted = put(root);
    put(join(root, 'bin'));
    const other = put(join(home, 'app'), windows ? 'evil.exe' : 'evil');
    expect(
      find({ PATH: ['', '.', root, join(root, 'bin')].join(delimiter), CLAUDE_CODE_EXECPATH: planted }),
    ).toBeNull();
    expect(find({ CLAUDE_CODE_EXECPATH: other })).toBeNull();
    expect(find({ CLAUDE_CODE_EXECPATH: file })).toBeNull();
  });

  it('gets the home folder in full, one argument even with a space in it', () => {
    expect(argsOf('claude plugin marketplace add ~/.world-of-agents/projects/a-1', '/home/a b')).toEqual([
      'plugin',
      'marketplace',
      'add',
      join('/home/a b', '.world-of-agents/projects/a-1'),
    ]);
  });
});
