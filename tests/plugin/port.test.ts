// port.mjs (v4.5): the hall's port, 4319 unless ~/.world-of-agents/port holds another, and never anything but a port.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { hallPort, hallUrl } from '../../plugin/hooks/port.mjs';

const made: string[] = [];
afterEach(() => {
  for (const dir of made.splice(0)) rmSync(dir, { recursive: true, force: true });
});
function home(text?: string) {
  const dir = mkdtempSync(join(tmpdir(), 'woa-port-'));
  made.push(dir);
  mkdirSync(join(dir, '.world-of-agents'));
  if (text !== undefined) writeFileSync(join(dir, '.world-of-agents', 'port'), text);
  return dir;
}

describe('the hall’s port', () => {
  it('is 4319 with no file, and the one the file holds, byte order mark and line end aside', () => {
    expect(hallPort(home())).toBe(4319);
    expect(hallPort(home('4400'))).toBe(4400);
    expect(hallPort(home(`${String.fromCodePoint(0xfeff)}65535\r\n`))).toBe(65535);
    expect(hallUrl(home('4400\n'))).toBe('http://127.0.0.1:4400');
  });

  it.each([
    '',
    '80',
    '1023',
    '65536',
    '99999',
    '4400x',
    '0x1130',
    '-4400',
    '44 00',
    '4400@evil.example',
    '4400/a',
  ])('counts %j as no file', (text) => {
    expect(hallUrl(home(text))).toBe('http://127.0.0.1:4319');
  });

  it('is the only place a script or the hall gets its address from', () => {
    const root = resolve(import.meta.dirname, '../..');
    for (const file of [
      'plugin/hooks/send.mjs',
      'plugin/hooks/hall-check.mjs',
      'plugin/hooks/hall-key.mjs',
      'plugin/hooks/hall-stop.mjs',
      'plugin/hooks/ledger-post.mjs',
    ]) {
      const source = readFileSync(join(root, file), 'utf8');
      expect(source, file).toContain('const HALL = hallUrl();');
      expect(source.match(/https?:\/\/127/g), file).toBeNull();
    }
  });
});
