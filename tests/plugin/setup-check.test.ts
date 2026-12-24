// setup-check.mjs (v4.5): does the project's setup name the Lead? An exit code, nothing printed, one key looked at.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CANT_TELL, NOT_YET, SET_UP, status } from '../../plugin/hooks/setup-check.mjs';

const SCRIPT = resolve(import.meta.dirname, '../../plugin/hooks/setup-check.mjs');
const made: string[] = [];
afterEach(() => {
  for (const dir of made.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function project(files: Record<string, string> = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'woa-setup-check-'));
  made.push(dir);
  mkdirSync(join(dir, '.claude'));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, '.claude', name), text);
  return dir;
}
const LEAD = JSON.stringify({ agent: 'world-of-agents:lead' });

describe('setup-check.mjs', () => {
  it('knows a set up project from one that is not, the local file first', () => {
    expect(status(project())).toBe(NOT_YET);
    expect(status(project({ 'settings.local.json': LEAD }))).toBe(SET_UP);
    expect(status(project({ 'settings.json': LEAD }))).toBe(SET_UP);
    expect(status(project({ 'settings.local.json': '{"enabledPlugins":{}}' }))).toBe(NOT_YET);
    expect(status(project({ 'settings.local.json': '{"agent":"mine"}', 'settings.json': LEAD }))).toBe(
      NOT_YET,
    );
  });

  it("says it can't tell for no project and for a file it can't read, and never guesses", () => {
    expect(status(null)).toBe(CANT_TELL);
    expect(status(project({ 'settings.local.json': '{ broken', 'settings.json': LEAD }))).toBe(CANT_TELL);
  });

  it('as a script: the project on stdin, the exit code, and nothing printed, a secret in the file included', () => {
    const secret = JSON.stringify({ agent: 'x', env: { TOKEN: 'sk-planted' } });
    const run = (input: string) => {
      const r = spawnSync(process.execPath, [SCRIPT], { input, encoding: 'utf8', timeout: 20_000 });
      return [r.status, r.stdout + r.stderr];
    };
    expect(run(JSON.stringify({ project: project({ 'settings.local.json': LEAD }) }))).toEqual([SET_UP, '']);
    expect(run(JSON.stringify({ project: project({ 'settings.local.json': secret }) }))).toEqual([
      NOT_YET,
      '',
    ]);
    expect(run('garbage')).toEqual([CANT_TELL, '']);
  });
});
