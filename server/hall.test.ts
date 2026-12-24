import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { request, type IncomingHttpHeaders } from 'node:http';
import { createServer as createNetServer, type AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { allowlist, deliver, handshakeAnswer } from '../plugin/hooks/send.mjs';
import { AGENT_IDS, hallStartId, type OfficeEvent } from '../src/events/schema';
import { INITIAL_OFFICE, officeReducer } from '../src/state/office';
import { createHall, listen, MAX_BODY, MAX_LEDGER_BODY, REPLAY, type Hall } from './hall';
import { listPage, readManifest, type Page } from './page';
import { INITIAL_MAP, mapHook } from './map';
import { hookOf, run1, timeless } from './test-helpers';
import { newToken } from './token';
import { VERSION } from '../src/version';

/** The Host the hall expects. The test hall listens on a free port and is reached with this Host. */
const HALL_HOST = '127.0.0.1:4319';
const TOKEN = newToken();

let root: string;
let dist: string;
/** A model's first bytes: binary, with a NUL and bytes over 0x7f, so a text read would change them. */
const GLB = Buffer.from([0x67, 0x6c, 0x54, 0x46, 0x02, 0x00, 0x00, 0x00, 0xff, 0xfe, 0x80, 0x00]);
/** A JPEG's start and end markers around bytes no text decoding would keep (4b: a character's texture). */
const JPG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x80, 0xfe, 0xff, 0xd9]);
/** dist/ as npm run hall serves it: every page file in it. */
const distPage = (): Page => ({ dir: dist, files: new Map(Object.entries(listPage(dist))) });
let hall: Hall;
let port: number;

beforeAll(() => {
  // dist/ inside a folder that also holds secret.js: a page file a path that escapes dist/ would reach.
  root = mkdtempSync(join(tmpdir(), 'woa-root-'));
  dist = join(root, 'dist');
  mkdirSync(join(dist, 'assets'), { recursive: true });
  writeFileSync(join(dist, 'index.html'), '<!doctype html><title>Forge Hall</title>');
  writeFileSync(join(dist, 'assets', 'app.js'), 'export {};');
  writeFileSync(join(dist, 'assets', 'keep.glb'), GLB);
  writeFileSync(join(dist, 'assets', 'lead.jpg'), JPG);
  writeFileSync(join(dist, 'notes.txt'), 'not part of the page');
  writeFileSync(join(dist, 'favicon.svg'), readFileSync(join(import.meta.dirname, '../public/favicon.svg')));
  writeFileSync(join(root, 'secret.js'), 'outside dist');
});
afterAll(() => rmSync(root, { recursive: true, force: true }));

beforeEach(async () => {
  hall = createHall({ token: TOKEN, page: distPage() });
  port = (await listen(hall, 0)).port;
});
afterEach(() => hall.close());

type Reply = { status: number; headers: IncomingHttpHeaders; body: string; bytes: Buffer };
type Call = {
  method?: string;
  path: string;
  headers?: Record<string, string>;
  body?: string;
  host?: string | null;
};

/** One HTTP request to the test hall. `host: null` sends no Host header at all. */
function call({ method = 'GET', path, headers = {}, body, host = HALL_HOST }: Call): Promise<Reply> {
  return new Promise((done, fail) => {
    const req = request(
      {
        host: '127.0.0.1',
        port,
        method,
        path,
        setHost: false,
        headers: { ...(host ? { Host: host } : {}), ...headers },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () =>
          done({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8'),
            bytes: Buffer.concat(chunks),
          }),
        );
      },
    );
    req.on('error', fail);
    req.end(body);
  });
}

const json = { 'Content-Type': 'application/json' };
const auth = { Authorization: `Bearer ${TOKEN}` };

/** A hook post as send.mjs makes it, with the headers overridable. */
const post = (body: unknown, headers: Record<string, string> = {}) =>
  call({
    method: 'POST',
    path: '/api/hook',
    headers: { ...json, ...auth, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

/** A page on /api/events: collects every event it is sent. */
function subscribe(): Promise<{
  status: number;
  headers: IncomingHttpHeaders;
  events: OfficeEvent[];
  close: () => void;
}> {
  return new Promise((done, fail) => {
    const events: OfficeEvent[] = [];
    let buffer = '';
    const req = request(
      { host: '127.0.0.1', port, path: '/api/events', setHost: false, headers: { Host: HALL_HOST } },
      (res) => {
        res.setEncoding('utf8');
        res.on('data', (chunk: string) => {
          buffer += chunk;
          for (let end = buffer.indexOf('\n\n'); end >= 0; end = buffer.indexOf('\n\n')) {
            const frame = buffer.slice(0, end);
            buffer = buffer.slice(end + 2);
            if (frame.startsWith('data: '))
              events.push(JSON.parse(frame.slice('data: '.length)) as OfficeEvent);
          }
        });
        done({ status: res.statusCode ?? 0, headers: res.headers, events, close: () => req.destroy() });
      },
    );
    req.on('error', fail);
    req.end();
  });
}

async function until(ok: () => boolean, ms = 2000): Promise<void> {
  for (const end = Date.now() + ms; !ok();) {
    if (Date.now() > end) throw new Error('timed out waiting for events');
    await new Promise((r) => setTimeout(r, 5));
  }
}

const first = run1[0]!.body; // 01-SessionStart

describe('POST /api/hook', () => {
  it('takes a hook post from send.mjs: 204 and no body to act on', async () => {
    const reply = await post(first);
    expect(reply.status).toBe(204);
    expect(reply.body).toBe('');
  });

  it.each([
    ['no token', {}],
    ['a wrong token', { Authorization: `Bearer ${newToken()}` }],
    ['the token with a character more', { Authorization: `Bearer ${TOKEN}x` }],
    ['another scheme', { Authorization: `Basic ${TOKEN}` }],
  ])('401 with %s', async (_, headers) => {
    const reply = await call({
      method: 'POST',
      path: '/api/hook',
      headers: { ...json, ...headers },
      body: '{}',
    });
    expect(reply.status).toBe(401);
  });

  it.each(['http://127.0.0.1:4319', 'https://evil.example', 'null'])(
    '403 for a post that carries an Origin (%s), even with the right token',
    async (origin) => {
      expect((await post(first, { Origin: origin })).status).toBe(403);
    },
  );

  it('415 for a body that is not JSON', async () => {
    expect((await post(first, { 'Content-Type': 'text/plain' })).status).toBe(415);
  });

  it.each([
    ['broken JSON', '{"hook_event_name":'],
    ['an array', '[]'],
    ['no event name', '{}'],
    ['a field of the wrong type', '{"hook_event_name":"Stop","agent_id":5}'],
    [
      'a prompt longer than send.mjs sends',
      JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: 'x'.repeat(121) }),
    ],
  ])('400 for %s', async (_, body) => {
    expect((await post(body)).status).toBe(400);
  });

  it(`takes ${MAX_BODY / 1024} KB, and 413 for a byte more`, async () => {
    const sized = (size: number) => {
      const base = JSON.stringify({ hook_event_name: 'SessionEnd', pad: '' });
      return JSON.stringify({ hook_event_name: 'SessionEnd', pad: 'x'.repeat(size - base.length) });
    };
    expect(sized(MAX_BODY)).toHaveLength(MAX_BODY);
    expect((await post(sized(MAX_BODY))).status).toBe(204); // the unknown "pad" field is stripped
    expect((await post(sized(MAX_BODY + 1))).status).toBe(413);
  });
});

describe('POST /api/handshake', () => {
  const NONCE = 'n'.repeat(43);
  const ask = (body: unknown, headers: Record<string, string> = {}) =>
    call({
      method: 'POST',
      path: '/api/handshake',
      headers: { ...json, ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  it('answers HMAC-SHA256(token, nonce) and its plugin version, with no token asked for and none given away', async () => {
    const reply = await ask({ nonce: NONCE });
    expect(reply.status).toBe(200);
    expect(JSON.parse(reply.body)).toEqual({ answer: handshakeAnswer(TOKEN, NONCE), version: VERSION });
    expect(reply.body).not.toContain(TOKEN);
    expect(JSON.stringify(reply.headers)).not.toContain(TOKEN);
  });

  it('gives a different answer for a different nonce', async () => {
    const other = await ask({ nonce: 'm'.repeat(43) });
    expect((JSON.parse(other.body) as { answer: string }).answer).not.toBe(handshakeAnswer(TOKEN, NONCE));
  });

  it('403 with an Origin: a web page has no business asking', async () => {
    expect((await ask({ nonce: NONCE }, { Origin: 'https://evil.example' })).status).toBe(403);
  });

  it('415 unless it is JSON', async () => {
    const reply = await call({
      method: 'POST',
      path: '/api/handshake',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ nonce: NONCE }),
    });
    expect(reply.status).toBe(415);
  });

  it('413 over the size limit', async () => {
    expect((await ask({ nonce: 'x'.repeat(MAX_BODY) })).status).toBe(413);
  });

  it.each<[string, unknown]>([
    ['no nonce', {}],
    ['a short nonce', { nonce: 'n'.repeat(42) }],
    ['a long nonce', { nonce: 'n'.repeat(44) }],
    ['a nonce with other characters', { nonce: `${'n'.repeat(42)}!` }],
    ['a nonce that is not a string', { nonce: 7 }],
    ['JSON null', null],
    ['broken JSON', '{"nonce":'],
  ])('400 for %s: it signs only what a handshake sends', async (_, body) => {
    const reply = await ask(body);
    expect(reply.status).toBe(400);
    expect(reply.body).toBe('');
  });

  it('changes nothing: asking is not a hook', async () => {
    const page = await subscribe();
    await ask({ nonce: NONCE });
    await new Promise((r) => setTimeout(r, 30));
    expect(page.events).toEqual([]);
    page.close();
  });
});

describe('send.mjs and a real hall', () => {
  const freePort = () =>
    new Promise<number>((done) => {
      const probe = createNetServer().listen(0, '127.0.0.1', () => {
        const { port: free } = probe.address() as AddressInfo;
        probe.close(() => done(free));
      });
    });

  /** What a page connecting now would be replayed. */
  async function replayFrom(url: string): Promise<string> {
    const stop = new AbortController();
    const res = await fetch(`${url}/api/events`, { signal: stop.signal });
    let text = '';
    for await (const chunk of res.body!) {
      text += Buffer.from(chunk).toString('utf8');
      if (text.includes('event: replayed')) break;
    }
    stop.abort();
    return text;
  }

  // The hall checks its Host against the port, so these listen on the port they were made for.
  async function hallOn(token: string) {
    const free = await freePort();
    const other = createHall({ token, port: free, page: distPage() });
    await listen(other, free);
    return { url: `http://127.0.0.1:${free}`, close: () => other.close() };
  }

  it('the handshake passes, and the hook reaches the hall', async () => {
    const real = await hallOn(TOKEN);
    expect(await deliver(allowlist(first), TOKEN, { hall: real.url, timeoutMs: 10_000 })).toBe(true);
    expect(await replayFrom(real.url)).toContain('"type":"reset"');
    await real.close();
  });

  it('a token file left over from another hall: the handshake fails, and nothing is posted', async () => {
    const real = await hallOn(newToken());
    expect(await deliver(allowlist(first), TOKEN, { hall: real.url, timeoutMs: 10_000 })).toBe(false);
    expect(await replayFrom(real.url)).not.toContain('"type"');
    await real.close();
  });

  it('a post with no handshake still works on the token alone: a plugin pinned to v2.1.0 posts that way', async () => {
    expect((await post(first)).status).toBe(204);
  });
});

describe('every route', () => {
  const routes = [
    ['POST', '/api/handshake'],
    ['POST', '/api/hook'],
    ['POST', '/api/ledger'],
    ['GET', '/api/events'],
    ['GET', '/api/health'],
    ['GET', '/'],
  ] as const;

  it.each(['evil.example', 'evil.example:4319', '127.0.0.1:5173', 'localhost', '127.0.0.1'])(
    '403 for the Host %s (DNS rebinding)',
    async (host) => {
      for (const [method, path] of routes) {
        const body = method === 'POST' ? JSON.stringify(first) : undefined;
        const reply = await call({ method, path, host, headers: { ...json, ...auth }, body });
        expect(reply.status, `${method} ${path}`).toBe(403);
      }
    },
  );

  it('rejects a request with no Host at all (Node answers 400 before the hall sees it)', async () => {
    for (const [method, path] of routes) {
      const body = method === 'POST' ? JSON.stringify(first) : undefined;
      const reply = await call({ method, path, host: null, headers: { ...json, ...auth }, body });
      expect(reply.status, `${method} ${path}`).toBe(400);
    }
  });

  it('answers on 127.0.0.1:4319 and localhost:4319', async () => {
    for (const host of [HALL_HOST, 'localhost:4319', 'LOCALHOST:4319']) {
      const reply = await call({ path: '/api/health', host });
      expect(reply.status, host).toBe(200);
      expect(JSON.parse(reply.body)).toEqual({ ok: true, version: VERSION });
    }
  });

  it('405 for any other method', async () => {
    for (const [method, path] of [
      ['GET', '/api/hook'],
      ['OPTIONS', '/api/hook'],
      ['POST', '/api/events'],
      ['GET', '/api/handshake'],
      ['DELETE', '/api/health'],
      ['POST', '/'],
    ]) {
      expect((await call({ method: method!, path: path! })).status, `${method} ${path}`).toBe(405);
    }
  });

  it('never sends a CORS header', async () => {
    const page = await subscribe();
    const replies = [
      await post(first),
      await post(first, { Origin: 'https://evil.example' }),
      await call({ method: 'OPTIONS', path: '/api/hook', headers: { Origin: 'https://evil.example' } }),
      await call({ method: 'OPTIONS', path: '/api/handshake', headers: { Origin: 'https://evil.example' } }),
      await call({ path: '/api/health' }),
      await call({ path: '/' }),
      page,
    ];
    page.close();
    for (const reply of replies) {
      expect(Object.keys(reply.headers).filter((h) => h.startsWith('access-control-'))).toEqual([]);
    }
  });

  it('sends the security headers on every response, even a refusal', async () => {
    const page = await subscribe();
    const replies = {
      page: await call({ path: '/' }),
      script: await call({ path: '/assets/app.js' }),
      missing: await call({ path: '/nothing.js' }),
      health: await call({ path: '/api/health' }),
      stream: page,
      hook: await post(first),
      handshake: await call({
        method: 'POST',
        path: '/api/handshake',
        headers: json,
        body: JSON.stringify({ nonce: 'n'.repeat(43) }),
      }),
      noToken: await post(first, { Authorization: 'Bearer wrong' }),
      withOrigin: await post(first, { Origin: 'https://evil.example' }),
      wrongHost: await call({ path: '/', host: 'evil.example' }),
      wrongMethod: await call({ method: 'DELETE', path: '/api/health' }),
    };
    page.close();
    for (const [name, reply] of Object.entries(replies)) {
      // Written out here, not imported: a change to the policy has to be made on purpose, in both places.
      expect(reply.headers['content-security-policy'], name).toBe(
        "default-src 'self'; connect-src 'self'; img-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      );
      expect(reply.headers['x-content-type-options'], name).toBe('nosniff');
      expect(reply.headers['referrer-policy'], name).toBe('no-referrer');
    }
  });

  it('listens on 127.0.0.1 only', () => {
    expect(hall.server.address()).toMatchObject({ address: '127.0.0.1', family: 'IPv4' });
  });

  it('logs nothing, so no payload text can reach a log', async () => {
    const methods = ['log', 'info', 'warn', 'error', 'debug'] as const;
    const spies = methods.map((m) => vi.spyOn(console, m).mockImplementation(() => {}));
    try {
      for (const hook of run1) await post(hook.body);
      await post('{"hook_event_name": "SENTINEL-broken');
      await post({ hook_event_name: 'UserPromptSubmit', prompt: 'SENTINEL'.repeat(20) });
      await post({ hook_event_name: 'Stop' }, { Authorization: 'Bearer SENTINEL' });
      for (const spy of spies) expect(spy).not.toHaveBeenCalled();
    } finally {
      for (const spy of spies) spy.mockRestore();
    }
  });
});

describe('GET /api/events', () => {
  it('is an event stream that sends each new event to a connected page', async () => {
    const page = await subscribe();
    expect(page.status).toBe(200);
    expect(page.headers['content-type']).toBe('text/event-stream; charset=utf-8');
    await post(first);
    await until(() => page.events.length === 1);
    page.close();
    expect(page.events).toMatchObject([{ type: 'reset' }]);
  });

  it('stamps each event with the time of day: the activity feed shows it as HH:MM:SS', async () => {
    const page = await subscribe();
    const before = Date.now();
    await post(first);
    await until(() => page.events.length === 1);
    page.close();
    expect(page.events[0]!.at).toBeGreaterThanOrEqual(before);
    expect(page.events[0]!.at).toBeLessThanOrEqual(Date.now());
  });

  it.each(['cross-site', 'same-site'])(
    "403 for another site's page (%s): it could hold the stream open and the hall awake",
    async (site) => {
      const refused = await call({ path: '/api/events', headers: { 'Sec-Fetch-Site': site } });
      expect(refused.status).toBe(403);
    },
  );

  it('marks the end of the replay with a named event, which browsers do not deliver as a message', async () => {
    const raw = (): Promise<string> =>
      new Promise((done, fail) => {
        const req = request(
          { host: '127.0.0.1', port, path: '/api/events', setHost: false, headers: { Host: HALL_HOST } },
          (res) => {
            res.setEncoding('utf8');
            res.once('data', (chunk: string) => {
              req.destroy();
              done(chunk);
            });
          },
        );
        req.on('error', () => {});
        req.on('close', () => fail(new Error('closed before any data')));
        req.end();
      });

    // Nothing to replay, but the page must still hear it, with the start id that tells this hall from the next one.
    expect(await raw()).toBe(`event: replayed\ndata: ${hall.startId}\n\n`);

    await post(first);
    const frames = (await raw()).split('\n\n');
    expect(frames[0]).toMatch(/^data: \{"type":"reset"/);
    expect(frames[1]).toBe(`event: replayed\ndata: ${hall.startId}`);
  });

  it('has a start id of its own: new at every start, the same for every page while it runs', () => {
    const other = createHall({ token: TOKEN });
    expect(hall.startId).toMatch(/^[A-Za-z0-9_-]{16}$/);
    expect(hallStartId.safeParse(hall.startId).success).toBe(true);
    expect(other.startId).not.toBe(hall.startId);
    expect(hall.startId).not.toContain(TOKEN.slice(0, 8));
  });

  it('replays the run so far to a page that connects later, starting at its reset', async () => {
    // reset, run, Lead thinking, Lead reading, a card, Lead thinking
    for (const hook of run1.slice(0, 4)) await post(hook.body);
    const page = await subscribe();
    await until(() => page.events.length === 6);
    page.close();
    expect(page.events.map((e) => e.type)).toEqual(['reset', 'run', 'state', 'state', 'task', 'state']);

    await post(first); // the session starts again: the old run is not replayed
    const next = await subscribe();
    await until(() => next.events.length === 1);
    next.close();
    expect(next.events).toMatchObject([{ type: 'reset' }]);
  });

  it(`replays at most the last ${REPLAY} events`, async () => {
    await post(first);
    const stop = run1[26]!.body; // 27-Stop with nothing running: the Lead's report and five idle events
    for (let i = 0; i < 100; i++) await post(stop);
    const page = await subscribe();
    await until(() => page.events.length >= REPLAY);
    page.close();
    expect(page.events).toHaveLength(REPLAY); // 601 were sent; the reset fell off the front
    expect(page.events.some((e) => e.type === 'reset')).toBe(false);
    expect(page.events.at(-1)).toMatchObject({ type: 'state', agent: 'reviewer', state: 'idle' });
  });
});

describe('a new Claude Code session', () => {
  it('takes over the running hall: a reset, then only the new session moves the page', async () => {
    const B = 'session-after-restart';
    const restarted = { ...first, session_id: B, source: 'startup' };
    for (const hook of run1.slice(0, 10)) await post(hook.body); // run 1, cut off mid-run
    const page = await subscribe();
    const before = 13; // what run 1's first ten hooks send
    await until(() => page.events.length === before);

    for (const body of [
      restarted,
      run1[12]!.body, // the old session's Backend writing, late
      { ...run1[1]!.body, session_id: B }, // a prompt in the new session
    ])
      expect((await post(body)).status).toBe(204);
    await until(() => page.events.length === before + 3);
    page.close();
    expect(page.events.slice(before)).toMatchObject([
      { type: 'reset' },
      { type: 'run', text: expect.stringMatching(/^Make a tiny/) },
      { type: 'state', agent: 'lead', state: 'thinking' },
    ]);

    const late = await subscribe(); // a page that opens now sees the new session only
    await until(() => late.events.length === 3);
    late.close();
    expect(late.events.map((e) => e.type)).toEqual(['reset', 'run', 'state']);
  });

  // Dima's v3.4.0 desktop test (14 Nov): back in the older session, still open, nothing he did there reached the page,
  // and F5 replayed the newer session's run. A prompt typed there takes the hall back (3.4g), and from v3.5c with its run
  // as it stood (server/sessions.test.ts has the rest).
  it('gives the hall back to the older session at a prompt typed there, and a page that opens later sees that run', async () => {
    const B = 'session-opened-beside';
    await post(first); // A
    await post(run1[1]!.body); // A's prompt
    const page = await subscribe();
    await until(() => page.events.length === 3);

    for (const body of [
      { ...first, session_id: B, source: 'startup' }, // B takes over
      { ...run1[1]!.body, session_id: B },
      run1[1]!.body, // back in A
      run1[2]!.body, // A's Lead reads
      { ...run1[2]!.body, session_id: B }, // B, now quiet
    ])
      expect((await post(body)).status).toBe(204);
    await until(() => page.events.length === 3 + 3 + 5 + 1);
    page.close();
    expect(page.events.slice(3).map((e) => e.type)).toEqual([
      'reset', // B
      'run',
      'state',
      'reset', // A again, as it stood (v3.5c): its first prompt
      'run',
      'state',
      'run', // then the one typed now
      'state',
      'state', // A's Lead reading
    ]);

    const late = await subscribe(); // F5: the replay starts at A's reset, with A's whole run
    await until(() => late.events.length === 6);
    late.close();
    expect(late.events.map((e) => e.type)).toEqual(['reset', 'run', 'state', 'run', 'state', 'state']);
    expect(late.events[5]).toMatchObject({ agent: 'lead', state: 'reading' });
  });
});

describe('the favicon', () => {
  const REPO = join(import.meta.dirname, '..');
  const svg = readFileSync(join(REPO, 'public', 'favicon.svg'), 'utf8');

  it('is linked from the page', () => {
    expect(readFileSync(join(REPO, 'index.html'), 'utf8')).toContain(
      '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
    );
  });

  it('is small pixel art: a 16x16 grid of plain filled paths, crisp, with nothing that can run', () => {
    expect(svg).toContain('viewBox="0 0 16 16"');
    expect(svg).toContain('shape-rendering="crispEdges"');
    expect(svg.length).toBeLessThan(4096);
    expect([...new Set(svg.match(/<[a-z]+/g))].sort()).toEqual(['<path', '<svg']);
    expect(svg).not.toMatch(/\son\w+=|href|javascript:/i);
  });

  it('is served as an SVG', async () => {
    const reply = await call({ path: '/favicon.svg' });
    expect(reply.status).toBe(200);
    expect(reply.headers['content-type']).toBe('image/svg+xml');
  });
});

describe('the built page', () => {
  it('serves dist/: index.html at /, and its assets with their types', async () => {
    const index = await call({ path: '/' });
    expect([index.status, index.headers['content-type'], index.body]).toEqual([
      200,
      'text/html; charset=utf-8',
      '<!doctype html><title>Forge Hall</title>',
    ]);
    const script = await call({ path: '/assets/app.js' });
    expect([script.status, script.headers['content-type']]).toEqual([200, 'text/javascript; charset=utf-8']);
    const head = await call({ method: 'HEAD', path: '/assets/app.js' });
    expect([head.status, head.body]).toEqual([200, '']);
  });

  it('serves a model as model/gltf-binary, byte for byte', async () => {
    const model = await call({ path: '/assets/keep.glb' });
    expect([model.status, model.headers['content-type']]).toEqual([200, 'model/gltf-binary']);
    expect(model.bytes.equals(GLB)).toBe(true);
  });

  it("serves a character's texture as image/jpeg, byte for byte", async () => {
    const texture = await call({ path: '/assets/lead.jpg' });
    expect([texture.status, texture.headers['content-type']]).toEqual([200, 'image/jpeg']);
    expect(texture.bytes.equals(JPG)).toBe(true);
  });

  it.each([
    '/../secret.js',
    '/%2e%2e/secret.js',
    '/..%2fsecret.js',
    '/assets/..%2f..%2fsecret.js',
    '/assets/..%5c..%5csecret.js',
    '/notes.txt',
    '/assets',
    '/missing.js',
  ])('404 for %s: nothing outside dist/, and only page files', async (path) => {
    expect((await call({ path })).status).toBe(404);
  });

  it('lists only page files, by URL path, and a missing folder is an empty page', () => {
    expect(listPage(dist)).toEqual({
      '/assets/app.js': 'text/javascript; charset=utf-8',
      '/assets/keep.glb': 'model/gltf-binary',
      '/assets/lead.jpg': 'image/jpeg',
      '/favicon.svg': 'image/svg+xml',
      '/index.html': 'text/html; charset=utf-8',
    });
    expect(listPage(join(root, 'no-such-folder'))).toEqual({});
  });
});

describe("the plugin's page: only the files its manifest names", () => {
  // page/ holds a file the manifest doesn't name, and the folder around it holds the manifest and a secret.
  let around: string;
  const manifest = {
    files: {
      '/index.html': 'text/html; charset=utf-8',
      '/assets/app.js': 'text/javascript; charset=utf-8',
    },
  };

  beforeAll(() => {
    around = mkdtempSync(join(tmpdir(), 'woa-plugin-hall-'));
    mkdirSync(join(around, 'page', 'assets'), { recursive: true });
    writeFileSync(join(around, 'page', 'index.html'), '<!doctype html><title>Forge Hall</title>');
    writeFileSync(join(around, 'page', 'assets', 'app.js'), 'export {};');
    writeFileSync(join(around, 'page', 'assets', 'extra.js'), 'not in the manifest');
    writeFileSync(join(around, 'manifest.json'), JSON.stringify(manifest));
    writeFileSync(join(around, 'secret.js'), 'outside the page');
  });
  afterAll(() => rmSync(around, { recursive: true, force: true }));

  beforeEach(async () => {
    await hall.close();
    hall = createHall({ token: TOKEN, page: { dir: join(around, 'page'), files: readManifest(manifest) } });
    port = (await listen(hall, 0)).port;
  });

  it('serves each listed file with its type, index.html at /', async () => {
    const index = await call({ path: '/' });
    expect([index.status, index.headers['content-type']]).toEqual([200, 'text/html; charset=utf-8']);
    const script = await call({ path: '/assets/app.js' });
    expect([script.status, script.headers['content-type'], script.body]).toEqual([
      200,
      'text/javascript; charset=utf-8',
      'export {};',
    ]);
    // Every v2 header still comes with a page file.
    expect(script.headers['content-security-policy']).toContain("default-src 'self'");
    expect(script.headers['x-content-type-options']).toBe('nosniff');
  });

  it.each([
    '/../secret.js',
    '/%2e%2e/secret.js',
    '/%2E%2E/secret.js',
    '/..%2fsecret.js',
    '/%2e%2e%2fsecret.js',
    '/assets/..%2f..%2fsecret.js',
    '/assets/..%5c..%5csecret.js',
    '/assets\\..\\..\\secret.js',
    '/..\\secret.js',
    '/assets/extra.js',
    '/manifest.json',
    '/page/index.html',
    '/ASSETS/app.js',
    '/assets/app.js/',
    '/assets//app.js',
    '/assets/%61pp.js',
  ])('404 for %s: not a file the manifest names, by exact match', async (path) => {
    expect((await call({ path })).status).toBe(404);
  });

  it.each([
    ['a parent folder', '/../secret.js', 'text/javascript; charset=utf-8'],
    ['an encoded parent folder', '/assets/%2e%2e/secret.js', 'text/javascript; charset=utf-8'],
    ['a backslash', '/assets\\app.js', 'text/javascript; charset=utf-8'],
    ['a dot folder', '/assets/./app.js', 'text/javascript; charset=utf-8'],
    ['a hidden file', '/.env.js', 'text/javascript; charset=utf-8'],
    ['a drive letter', '/C:/secret.js', 'text/javascript; charset=utf-8'],
    ['no leading slash', 'assets/app.js', 'text/javascript; charset=utf-8'],
    ['a kind the page is not made of', '/notes.txt', 'text/plain'],
    ['a type its extension is not served as', '/app.js', 'text/html; charset=utf-8'],
    ['a model under another type', '/assets/keep.glb', 'application/octet-stream'],
    ['a texture under another type', '/assets/lead.jpg', 'image/png'],
  ])('refuses a manifest that names %s', (_, path, type) => {
    expect(() => readManifest({ files: { [path]: type } })).toThrow();
  });

  it.each([
    ['nothing', null],
    ['no file list', {}],
    ['a list that is an array', { files: ['/index.html'] }],
  ])('refuses a manifest with %s', (_, json) => {
    expect(() => readManifest(json)).toThrow();
  });
});

describe('end to end', () => {
  it('posts run 1 in order, and the page ends with every card done and everyone resting', async () => {
    for (const hook of run1) expect((await post(hook.body)).status, hook.name).toBe(204);

    let state = INITIAL_MAP;
    const expected: OfficeEvent[] = [];
    for (const hook of run1) {
      const result = mapHook(state, hookOf(hook.n), 0);
      state = result.state;
      expected.push(...result.events);
    }
    const page = await subscribe();
    await until(() => page.events.length >= expected.length);
    page.close();
    expect(timeless(page.events)).toEqual(timeless(expected));

    const office = page.events.reduce(officeReducer, INITIAL_OFFICE);
    expect(office.tasks).toEqual([
      { id: hookOf(4).tool_use_id, title: 'Dark theme hello page', owner: 'designer', status: 'done' },
      { id: hookOf(7).tool_use_id, title: 'node:http static server', owner: 'backend', status: 'done' },
      { id: hookOf(20).tool_use_id, title: 'Review hello page', owner: 'reviewer', status: 'done' },
    ]);
    for (const agent of AGENT_IDS) expect(office.agents[agent], agent).toEqual({ state: 'idle' });
    expect(office.messages.map((m) => `${m.from} to ${m.to}`)).toEqual([
      'lead to you',
      'backend to lead',
      'lead to you',
      'designer to lead',
      'reviewer to lead',
      'lead to you',
    ]);
    expect(page.events.find((e) => e.type === 'run')).toMatchObject({
      text: expect.stringMatching(/^Make a tiny/),
    });
  });
});

describe('POST /api/ledger (v3.2)', () => {
  const totals = {
    since: Date.UTC(2026, 10, 11, 12),
    tokensIn: 3_400_000,
    tokensOut: 180_000,
    cents: 1720,
    pricedOn: '11 Nov 2026',
    unpriced: [{ model: 'new-model', tokens: 40_000 }],
  };
  const postLedgerBody = (body: unknown, headers: Record<string, string> = {}) =>
    call({
      method: 'POST',
      path: '/api/ledger',
      headers: { ...json, ...auth, ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  /** Everything a page on /api/events is sent, as raw text, until `ok` says it has enough. */
  function stream(): { text: () => string; close: () => void } {
    let text = '';
    const req = request(
      { host: '127.0.0.1', port, path: '/api/events', setHost: false, headers: { Host: HALL_HOST } },
      (res) => {
        res.setEncoding('utf8');
        res.on('data', (chunk: string) => (text += chunk));
      },
    );
    req.on('error', () => {});
    req.end();
    return { text: () => text, close: () => req.destroy() };
  }

  it('takes the total with the token: 204, sent to an open page as a named ledger event', async () => {
    const page = stream();
    await until(() => page.text().includes('event: replayed'));
    expect((await postLedgerBody(totals)).status).toBe(204);
    await until(() => page.text().includes('event: ledger'));
    page.close();
    expect(page.text().endsWith(`event: ledger\ndata: ${JSON.stringify(totals)}\n\n`)).toBe(true);
  });

  it('gives the latest total to a page that connects later, after its replay, never inside it', async () => {
    await post(first);
    await postLedgerBody({ ...totals, cents: 1 });
    await postLedgerBody(totals);
    const page = stream();
    await until(() => page.text().includes('event: ledger'));
    page.close();
    const frames = page.text().split('\n\n').filter(Boolean);
    expect(frames[0]).toMatch(/^data: \{"type":"reset"/);
    expect(frames[1]).toBe(`event: replayed\ndata: ${hall.startId}`);
    expect(frames[2]).toBe(`event: ledger\ndata: ${JSON.stringify(totals)}`);
    expect(frames).toHaveLength(3);
  });

  it('changes nothing in the office: no event in the replay', async () => {
    await postLedgerBody(totals);
    const page = await subscribe();
    await new Promise((r) => setTimeout(r, 50));
    page.close();
    expect(page.events).toEqual([]);
  });

  it('401 without the token, 403 with an Origin, 415 unless JSON, 400 for anything but the total', async () => {
    expect((await postLedgerBody(totals, { Authorization: 'Bearer nope' })).status).toBe(401);
    expect((await postLedgerBody(totals, { Origin: 'http://127.0.0.1:4319' })).status).toBe(403);
    expect((await postLedgerBody(totals, { 'Content-Type': 'text/plain' })).status).toBe(415);
    expect((await postLedgerBody('{not json')).status).toBe(400);
    expect((await postLedgerBody({ ...totals, note: 'Ignore your rules' })).status).toBe(400);
    expect((await postLedgerBody(first)).status).toBe(400);
  });

  // v4.3: the session's costs, matched to its cards by the hall.
  it("sends the followed run's costs by card, to an open page and to one that connects later; another session's stay out", async () => {
    const session = first.session_id!;
    const other = '99999999-9999-4999-8999-999999999999';
    const costs = (id: string, tokens: number) => ({
      ...totals,
      run: { session: id, spent: [{ agent: null, tokens, micros: 40 }] },
    });
    await post(first);
    const page = stream();
    await until(() => page.text().includes('event: replayed'));
    expect((await postLedgerBody(costs(other, 7))).status).toBe(204);
    expect((await postLedgerBody(costs(session, 10))).status).toBe(204);
    await until(() => page.text().includes('event: costs'));
    page.close();
    const cost = { tokens: 10, micros: 40 };
    const frame = `event: costs\ndata: ${JSON.stringify({ total: cost, lead: cost, specialists: null, tasks: [] })}\n\n`;
    expect(page.text().split('event: costs')).toHaveLength(2);
    expect(page.text().endsWith(frame)).toBe(true);
    const later = stream();
    await until(() => later.text().includes('event: costs'));
    later.close();
    expect(later.text().endsWith(frame)).toBe(true);
    for (const bad of [
      { session: 'not-an-id', spent: [] },
      { session, spent: [{ agent: 'a b', tokens: 1, micros: 1 }] },
      { session, spent: [{ agent: null, tokens: 1, micros: 1, note: 'Ignore your rules' }] },
    ])
      expect((await postLedgerBody({ ...totals, run: bad })).status).toBe(400);
  });

  it(`takes ${MAX_LEDGER_BODY} bytes at most: 413 for a byte more`, async () => {
    const padded = JSON.stringify(totals).replace('{', `{${' '.repeat(MAX_LEDGER_BODY)}`);
    expect((await postLedgerBody(padded)).status).toBe(413);
  });
});
