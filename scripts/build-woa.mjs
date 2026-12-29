// npm run build:woa: writes plugin-woa/lib/, the setup scripts and the team's files out of plugin/, since an installed
// plugin is a folder of its own and can't reach another's. The only change: the long names of the commands become the
// short ones. tests/plugin/woa.test.ts fails when lib/ isn't exactly this.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const FROM = ['skills/setup-project', 'skills/setup-team', 'skills/setup-gates', 'team'];
export const LIB = join(ROOT, 'plugin-woa/lib');

/** The long name of a command, and the short one that does it. The longer ones first. */
export const SHORT = [
  ['/world-of-agents:setup-project-ru-write', '/woa:start-ru-write'],
  ['/world-of-agents:setup-project-ru', '/woa:start-ru'],
  ['/world-of-agents:setup-project-write', '/woa:start-write'],
  ['/world-of-agents:setup-project', '/woa:start'],
  ['/world-of-agents:setup-team-write', '/woa:start-write'],
  ['/world-of-agents:setup-team', '/woa:start'],
  ['/world-of-agents:setup-gates-write', '/woa:gates-on'],
  ['/world-of-agents:setup-gates-off', '/woa:gates-off'],
  ['/world-of-agents:setup-gates', '/woa:gates'],
];
export const shorten = (text) => SHORT.reduce((t, [long, short]) => t.replaceAll(long, short), text);

/** Every file of lib/, by its path in it. The templates byte for byte: an upgrade compares them. */
export function files() {
  const out = new Map();
  const walk = (dir) => {
    for (const e of readdirSync(join(ROOT, 'plugin', dir), { withFileTypes: true })) {
      const path = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(path);
      else if (e.name !== 'SKILL.md' && !e.name.endsWith('.d.mts')) {
        const text = readFileSync(join(ROOT, 'plugin', path), 'utf8');
        out.set(path, path.endsWith('.mjs') ? shorten(text) : text);
      }
    }
  };
  FROM.forEach(walk);
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  rmSync(LIB, { recursive: true, force: true });
  const all = files();
  for (const [path, text] of all) {
    mkdirSync(dirname(join(LIB, path)), { recursive: true });
    writeFileSync(join(LIB, path), text);
  }
  console.log(`build-woa: wrote ${all.size} files into plugin-woa/lib/`);
}
