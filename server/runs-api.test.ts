// Saved runs through the hall (v5.1): nothing on disk until the page asks for a save, by id, with the Team page's session
// and for that session's project alone; and nothing touched on disk that runs.ts could not have written.
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { request, type IncomingHttpHeaders } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { init, projectOf } from '../plugin/team/team.mjs';
import type { OfficeEvent } from '../src/events/schema';
import { MAX_RUNS, type RunList, type SavedRun } from '../src/team/runs';
import { createHall, listen, type Hall } from './hall';
import { deleteRun, listRuns, readRun, saveRun } from './runs';
import { newToken } from './token';

const HOST = '127.0.0.1:4319';
const ORIGIN = `http://${HOST}`;
const TOKEN = newToken();
const json = { 'Content-Type': 'application/json' };

let home: string;
let mine: string;
let other: string;
let hall: Hall;
let port: number;
let clock: number;
let keyNo: number;

beforeEach(async () => {
  home = mkdtempSync(join(tmpdir(), 'woa-runs-'));
  mine = mkdtempSync(join(tmpdir(), 'woa-runs-mine-'));
  other = mkdtempSync(join(tmpdir(), 'woa-runs-other-'));
  init(home);
  clock = Date.UTC(2026, 11, 28, 12);
  keyNo = 0;
  hall = createHall({ token: TOKEN, teamHome: home, now: () => clock });
  port = (await listen(hall, 0)).port;
});
afterEach(async () => {
  await hall.close();
  for (const dir of [home, mine, other]) rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
});

type Reply = { status: number; headers: IncomingHttpHeaders; body: string };
function call(
  method: string,
  path: string,
  headers: Record<string, string> = {},
  body?: string,
): Promise<Reply> {
  return new Promise((done, fail) => {
    const req = request(
      { host: '127.0.0.1', port, method, path, setHost: false, headers: { Host: HOST, ...headers } },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (c: Buffer) => chunks.push(c));
        res.on('end', () =>
          done({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8'),
          }),
        );
      },
    );
    req.on('error', fail);
    req.end(body);
  });
}
const auth = { ...json, Authorization: `Bearer ${TOKEN}` };
async function session(project: string): Promise<string> {
  keyNo += 1;
  const key = `${String(keyNo).repeat(42).slice(0, 42)}A`;
  await call('POST', '/api/key', auth, JSON.stringify({ key, project }));
  const res = await call('POST', '/api/session', { ...json, Origin: ORIGIN }, JSON.stringify({ key }));
  return String(res.headers['set-cookie']?.[0]).split(';')[0]!;
}
const hook = (input: Record<string, unknown>) => call('POST', '/api/hook', auth, JSON.stringify(input));
const keyOf = (folder: string) => projectOf(folder)!.key;
async function play(session_id: string, project: string, prompt: string) {
  const lead = { session_id, agent_type: 'world-of-agents:lead' };
  await hook({ ...lead, hook_event_name: 'SessionStart', source: 'startup' });
  await hook({ ...lead, hook_event_name: 'UserPromptSubmit', prompt });
  await hook({
    session_id,
    hook_event_name: 'SubagentStop',
    agent_type: 'world-of-agents:backend',
    agent_id: `b-${session_id}`,
    project: keyOf(project),
    last_assistant_message: 'Built the API.',
  });
}
const post = (cookie: string, body: unknown, origin = ORIGIN) =>
  call('POST', '/api/team/runs', { ...json, Origin: origin, Cookie: cookie }, JSON.stringify(body));
const list = async (cookie: string) => JSON.parse((await post(cookie, { action: 'list' })).body) as RunList;
const folder = () => join(home, '.world-of-agents', 'runs');

describe('saved runs through the hall (v5.1)', () => {
  it('writes nothing until asked, then the hall own copy, and reads it back', async () => {
    await play('s1', mine, 'Build a shop');
    const cookie = await session(mine);
    const before = await list(cookie);
    expect(before).toEqual({
      now: [
        { id: expect.stringMatching(/^[\w-]{16}$/), title: 'Build a shop', done: 0, total: 0, savedAt: null },
      ],
      saved: [],
    });
    expect(existsSync(folder())).toBe(false);
    const { id } = before.now[0]!;
    const after = JSON.parse((await post(cookie, { action: 'save', id })).body) as RunList;
    expect(after.saved).toEqual([{ id, title: 'Build a shop', done: 0, total: 0, savedAt: clock }]);
    expect(readdirSync(join(folder(), keyOf(mine)))).toEqual([`${id}.json`]);
    const { run } = JSON.parse((await post(cookie, { action: 'read', id })).body) as { run: SavedRun };
    expect(run.events.some((e) => e.type === 'message' && e.text === 'Built the API.')).toBe(true);
    await post(cookie, { action: 'save', id });
    expect((await list(cookie)).saved).toHaveLength(1);
    expect((await post(cookie, { action: 'delete', id })).status).toBe(200);
    expect(readdirSync(join(folder(), keyOf(mine)))).toEqual([]);
    expect((await post(cookie, { action: 'delete', id })).status).toBe(409);
  });

  it("keeps each project to its own runs: not listed, saved, read or deleted from another's page", async () => {
    await play('s1', mine, 'Mine');
    await play('s2', other, 'Theirs');
    const [a, b] = [await session(mine), await session(other)];
    expect((await list(a)).now.map((r) => r.title)).toEqual(['Mine']);
    expect((await list(b)).now.map((r) => r.title)).toEqual(['Theirs']);
    const { id } = (await list(a)).now[0]!;
    expect((await post(b, { action: 'save', id })).status).toBe(409);
    await post(a, { action: 'save', id });
    expect((await post(b, { action: 'read', id })).status).toBe(409);
    expect((await post(b, { action: 'delete', id })).status).toBe(409);
    expect((await post(b, { action: 'delete-all' })).status).toBe(200);
    expect((await list(a)).saved).toHaveLength(1);
  });

  it('refuses no session, another origin, a GET, an odd id and text of the page own', async () => {
    await play('s1', mine, 'Mine');
    const cookie = await session(mine);
    const { id } = (await list(cookie)).now[0]!;
    expect((await post('', { action: 'list' })).status).toBe(401);
    expect((await post(cookie, { action: 'save', id }, 'http://evil.example')).status).toBe(403);
    expect((await call('GET', '/api/team/runs', { Cookie: cookie })).status).toBe(405);
    expect((await post(cookie, { action: 'read', id: '../../token12345' })).status).toBe(400);
    expect((await post(cookie, { action: 'save', id, events: [] })).status).toBe(400);
    expect((await post(cookie, { action: 'list', pad: 'x'.repeat(300) })).status).toBe(413);
    expect(existsSync(folder())).toBe(false);
  });
});

describe('runs.ts', () => {
  const events: OfficeEvent[] = [{ type: 'message', from: 'lead', to: 'you', text: 'Hi', at: 1 }];
  const idAt = (n: number) => `run-${String(n).padStart(12, '0')}`;
  const dir = () => join(folder(), keyOf(mine));

  it('keeps the newest 50, and never a file it did not write', () => {
    saveRun(home, keyOf(mine), idAt(0), events, 1);
    writeFileSync(join(dir(), 'notes.txt'), 'mine');
    for (let i = 1; i <= MAX_RUNS; i += 1) saveRun(home, keyOf(mine), idAt(i), events, i + 1);
    const ids = listRuns(home, keyOf(mine)).map((r) => r.id);
    expect(ids).toHaveLength(MAX_RUNS);
    expect(ids[0]).toBe(idAt(MAX_RUNS));
    expect(existsSync(join(dir(), `${idAt(0)}.json`))).toBe(false);
    expect(readFileSync(join(dir(), 'notes.txt'), 'utf8')).toBe('mine');
  });

  it('reads no file that is not one of its runs', () => {
    saveRun(home, keyOf(mine), idAt(1), events, 1);
    const file = join(dir(), `${idAt(1)}.json`);
    const good = readFileSync(file, 'utf8');
    for (const bad of [
      '{',
      good.replace('"version":1', '"version":2'),
      good.replace(idAt(1), idAt(2)),
      good.replace('"lead"', '"boss"'),
    ]) {
      writeFileSync(file, bad);
      expect(readRun(home, keyOf(mine), idAt(1))).toBeNull();
    }
    expect(() => readRun(home, keyOf(mine), '../../../secret0')).toThrow('No such run.');
    expect(() => readRun(home, '../..', idAt(1))).toThrow();
  });

  it.skipIf(process.platform === 'win32')('follows no link, to read, write or delete', () => {
    const away = join(other, 'away.json');
    saveRun(home, keyOf(mine), idAt(1), events, 1);
    writeFileSync(away, readFileSync(join(dir(), `${idAt(1)}.json`), 'utf8').replace(idAt(1), idAt(3)));
    symlinkSync(away, join(dir(), `${idAt(3)}.json`));
    expect(readRun(home, keyOf(mine), idAt(3))).toBeNull();
    expect(() => deleteRun(home, keyOf(mine), idAt(3))).toThrow('No such run.');
    rmSync(dir(), { recursive: true });
    mkdirSync(join(other, 'target'));
    symlinkSync(join(other, 'target'), dir());
    expect(() => saveRun(home, keyOf(mine), idAt(4), events, 1)).toThrow('plain folder');
    expect(readdirSync(join(other, 'target'))).toEqual([]);
  });
});
