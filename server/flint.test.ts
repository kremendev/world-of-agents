// Flint's door (5.0, docs/flint.md): off without its key, its own key only, one task, short, visible, and never twice.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { flintOn, waitingTask } from '../plugin/hooks/flint-task.mjs';
import { flint } from '../plugin/skills/setup-flint-write/flint.mjs';
import { FLINT_EVERY_MS, FLINT_LIFE_MS, flintKey, flintProof, MAX_FLINT_BODY } from './flint';
import { createHall, listen, type Hall } from './hall';
import { newToken } from './token';

const TOKEN = newToken();
let home: string;
let hall: Hall;
let url: string;
let clock = 0;

beforeEach(async () => {
  home = mkdtempSync(join(tmpdir(), 'woa-flint-'));
  clock = Date.now();
  // The hall's Host check wants its own port: a free one, taken first.
  const probe = createServer();
  const port = await new Promise<number>((done) =>
    probe.listen(0, '127.0.0.1', () => {
      const { port: free } = probe.address() as AddressInfo;
      probe.close(() => done(free));
    }),
  );
  hall = createHall({ token: TOKEN, port, teamHome: home, now: () => clock });
  await listen(hall, port);
  url = `http://127.0.0.1:${port}`;
});
afterEach(async () => {
  await hall.close();
  rmSync(home, { recursive: true, force: true });
});

const keyOf = () => readFileSync(join(home, '.world-of-agents', 'flint-key'), 'utf8');
async function post(
  json: unknown,
  { key = keyOf(), headers = {} as Record<string, string>, raw = undefined as string | undefined } = {},
) {
  const body = raw ?? JSON.stringify(json);
  const res = await fetch(`${url}/api/flint`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Flint-Proof': flintProof(key, body), ...headers },
    body,
  });
  return res.status;
}
const waiting = () => waitingTask(TOKEN, { hall: url });

describe('Flint’s door', () => {
  it('is shut without a key file, says so like a door that is not there, and opens and shuts at once', async () => {
    const key = newToken();
    expect(await post({ text: 'Add a page', at: clock }, { key })).toBe(404);
    expect(await waiting()).toBeUndefined();
    flint('--on', home);
    expect(await waiting()).toBeNull();
    expect(await post({ text: 'Add a page', at: clock })).toBe(204);
    expect(await waiting()).toEqual({ id: expect.stringMatching(/^[0-9a-f]{16}$/), text: 'Add a page' });
    flint('--off', home);
    expect(await waiting()).toBeUndefined();
    flint('--on', home);
    // what waited went with the switch
    expect(await waiting()).toBeNull();
  });

  it('takes its own key only: not the hooks’ token, not another key, not a changed body, not a page', async () => {
    flint('--on', home);
    const task = { text: 'Add a page', at: clock };
    expect(await post(task, { key: TOKEN })).toBe(401);
    expect(await post(task, { headers: { 'X-Flint-Proof': '' } })).toBe(401);
    expect(await post(task, { headers: { 'X-Flint-Proof': flintProof(keyOf(), 'other') } })).toBe(401);
    expect(await post(task, { headers: { Origin: url } })).toBe(403);
    expect(await post(task, { headers: { 'Content-Type': 'text/plain' } })).toBe(415);
    expect(await waiting()).toBeNull();
    // and Flint's key opens nothing else
    const hook = await fetch(`${url}/api/hook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${keyOf()}` },
      body: '{}',
    });
    expect(hook.status).toBe(401);
    const get = await fetch(`${url}/api/flint`, { headers: { Authorization: `Bearer ${keyOf()}` } });
    expect(get.status).toBe(401);
  });

  it('refuses hidden, long, empty and malformed text whole, never cleaning it', async () => {
    flint('--on', home);
    for (const code of [0x0a, 0x0d, 0x1b, 0x202e, 0x2066, 0x200b, 0xfeff, 0xe0041, 0x2028, 0x3164, 0xad])
      expect(await post({ text: `a${String.fromCodePoint(code)}b`, at: clock }), code.toString(16)).toBe(400);
    expect(await post({ text: 'x'.repeat(501), at: clock })).toBe(400);
    expect(await post({ text: '', at: clock })).toBe(400);
    expect(await post({ text: ' a', at: clock })).toBe(400);
    expect(await post({ text: 'a' })).toBe(400);
    expect(await post({ text: 'a', at: clock, send: true })).toBe(400);
    expect(await post(null, { raw: '{' })).toBe(400);
    expect(await post({ text: 'x'.repeat(MAX_FLINT_BODY), at: clock })).toBe(413);
    expect(await waiting()).toBeNull();
    expect(await post({ text: 'x'.repeat(500), at: clock })).toBe(204);
  });

  it('takes one at a time, never the same request twice, never an old one, and forgets', async () => {
    flint('--on', home);
    const first = { text: 'First', at: clock };
    expect(await post(first)).toBe(204);
    expect(await post({ text: 'Second', at: clock + 1 })).toBe(429);
    clock += FLINT_EVERY_MS;
    expect(await post(first)).toBe(409);
    expect(await post({ text: 'Old', at: clock - 60_001 })).toBe(409);
    expect(await post({ text: 'Early', at: clock + 60_001 })).toBe(409);
    expect((await waiting())?.text).toBe('First');
    expect(await post({ text: 'Second', at: clock })).toBe(204);
    expect((await waiting())?.text).toBe('Second');
    clock += FLINT_LIFE_MS + 1;
    expect(await waiting()).toBeNull();
  });
});

describe('Flint’s switch', () => {
  it('makes a new key, never says it, keeps one that is there, and deletes only that file', () => {
    const dir = join(home, '.world-of-agents');
    mkdirSync(dir);
    writeFileSync(join(dir, 'token'), 'kept');
    expect(flintOn(home)).toBe(false);
    const said = flint('--on', home);
    const key = keyOf();
    expect(flintKey(home)).toBe(key);
    expect(said).toMatch(/^Turned on\./);
    expect(said).not.toContain(key);
    expect(flint('--on', home)).toMatch(/^Already on\./);
    expect(keyOf()).toBe(key);
    expect(flint(undefined, home)).toMatch(/^Nothing done/);
    expect(flint('--off', home)).toMatch(/^Turned off\./);
    expect(flint('--off', home)).toBe('Already off.');
    expect(readFileSync(join(dir, 'token'), 'utf8')).toBe('kept');
  });

  it('is two skills only the user can start, each one fixed command', () => {
    for (const [name, mode] of [
      ['setup-flint-write', '--on'],
      ['setup-flint-off', '--off'],
    ]) {
      const skill = readFileSync(join(import.meta.dirname, `../plugin/skills/${name}/SKILL.md`), 'utf8');
      const command = `node '\${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' ${mode}`;
      expect(skill).toContain('disable-model-invocation: true');
      expect(skill).toContain(`allowed-tools: Bash(${command})`);
      expect(skill.match(/^!`.*`$/gm)).toEqual([`!\`${command}\``]);
      expect(skill).not.toContain('$ARGUMENTS');
    }
  });
});
