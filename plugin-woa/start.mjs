// The whole setup of a project in one go (v5.2, Dima, 29 Dec). Claude Code runs it, never the model, through the skills'
// injected commands, in the session's folder, the project's:
//   node start.mjs [--ru]           shows everything it would do, changes nothing      (/woa:start, /woa:start-ru)
//   node start.mjs [--ru] --write   does it; typing the command is the yes             (/woa:start-write, …-ru-write)
//
// Three steps, each the plugin's own: the project's settings (lib/…/setup.mjs), its team (lib/…/team-setup.mjs), and the
// three fixed `claude plugin` commands that load that team, which the user typed by hand until now. It stops at the first
// step that stops. The commands are team.mjs's installCommands(), run with no shell on a claude found by its full path,
// never one inside the project (a cloned repo could bring its own). None found: it prints them to type, as before.
//
// lib/ is written by `npm run build:woa` from plugin/, the names of its commands made short. Exits 0 whenever it printed
// a result: a non-zero exit aborts the skill, and the model could not explain the stop.

import { spawnSync } from 'node:child_process';
import { existsSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, delimiter, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { report as teamReport } from './lib/skills/setup-team/team-setup.mjs';
import { installCommands, projectOf } from './lib/team/team.mjs';

const SETUP = join(import.meta.dirname, 'lib/skills/setup-project/setup.mjs');
/** A command that hangs doesn't hang the session: three of them, a minute each at most. */
const TIMEOUT = 60_000;

const real = (path) => {
  try {
    return realpathSync.native(path);
  } catch {
    return resolve(path);
  }
};
const inside = (path, folder) => {
  const rest = relative(real(folder), real(path));
  return rest === '' || (!rest.startsWith('..') && !isAbsolute(rest));
};

/** The full path of the claude to run: the one this session is, else one on PATH or where its installer puts it. */
export function findClaude(
  root,
  env = process.env,
  home = homedir(),
  windows = process.platform === 'win32',
) {
  // Only a real program: a .cmd needs a shell, and nothing here runs one.
  const file = windows ? 'claude.exe' : 'claude';
  const onPath = (env.PATH ?? env.Path ?? '').split(delimiter).filter(isAbsolute);
  const own = env.CLAUDE_CODE_EXECPATH;
  const tries = [
    ...(own && isAbsolute(own) && basename(own).toLowerCase() === file ? [own] : []),
    ...[...onPath, join(home, '.local', 'bin')].map((folder) => join(folder, file)),
  ];
  return (
    tries.find((path) => existsSync(path) && !inside(path, root) && !inside(dirname(path), root)) ?? null
  );
}

/** installCommands() as the arguments to run: no shell, so ~ is made the home folder here. */
export const argsOf = (command, home = homedir()) =>
  command
    .split(' ')
    .slice(1)
    .map((word) => (word.startsWith('~/') ? join(home, word.slice(2)) : word));

function runClaude(claude, args, root) {
  const r = spawnSync(claude, args, {
    cwd: root,
    encoding: 'utf8',
    timeout: TIMEOUT,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return r.status === 0;
}

/** The team script's lines without its own list of commands and next steps, which this script takes care of. */
function teamLines(lines) {
  const end = lines.findIndex((line) => line.startsWith('Once, in Git Bash'));
  return (end < 0 ? lines : lines.slice(0, end))
    .filter(
      (line) => !line.startsWith('Nothing has been written.') && !line.startsWith('Type /reload-plugins'),
    )
    .join('\n')
    .trimEnd();
}
const stopped = (text) => /^Stopped:/m.test(text);

/** Does the steps in `root` and gives what to print. The parts it runs can be handed in, for the tests. */
export function start(
  { root, home = homedir(), writing, russian },
  { claude = findClaude(root), run = runClaude, now = Date.now() } = {},
) {
  const out = ['1. The project settings', ''];
  const args = [...(russian ? ['--ru'] : []), ...(writing ? ['--write'] : [])];
  const setup = spawnSync(process.execPath, [SETUP, ...args], {
    cwd: root,
    encoding: 'utf8',
    windowsHide: true,
  });
  out.push(setup.status === 0 ? setup.stdout.trimEnd() : 'Stopped: the settings script failed.');
  if (stopped(out[2])) return [...out, '', 'The next steps were not started.'].join('\n');

  const project = projectOf(root);
  const team = teamLines(teamReport(home, writing, root, now));
  out.push('', "2. The project's team", '', team);
  if (!project || stopped(team)) return [...out, '', 'The next step was not started.'].join('\n');

  const commands = installCommands(project.key);
  out.push('', '3. Loading the team in Claude Code', '');
  if (!claude) {
    out.push(
      'Claude Code’s own program was not found, so type these once in a terminal, in the project’s folder:',
    );
    out.push(
      ...commands.map((c) => `  ${c}`),
      '(The uninstall line may say it found nothing: that is fine.)',
    );
  } else if (!writing) {
    out.push('It runs exactly these three commands for you:', ...commands.map((c) => `  ${c}`));
  } else {
    const [add, drop, install] = commands;
    const added = run(claude, argsOf(add, home), root);
    // The old shared team's install: on most PCs there is none, and "not found" is the expected answer.
    run(claude, argsOf(drop, home), root);
    if (added && run(claude, argsOf(install, home), root)) out.push('Done: the three commands ran.');
    else {
      out.push(
        'Not done: Claude Code refused a command. Type them in a terminal, in the project’s folder, to see why:',
      );
      out.push(...commands.map((c) => `  ${c}`));
      return out.join('\n');
    }
  }
  out.push(
    '',
    writing
      ? 'All set. Start a new session in this project, and check that the selector under the prompt box says Manual.'
      : `Nothing has been changed. To do all of it, type /woa:start${russian ? '-ru' : ''}-write.`,
  );
  return out.join('\n');
}

/**
 * True only when Node was started on this very file: the real path of process.argv[1] is this module's own. A name check
 * (endsWith) also fires for any file whose name ends the same, such as xguard.mjs importing guard.mjs.
 */
function runAsScript() {
  try {
    const script = process.argv[1];
    if (typeof script !== 'string' || script === '') return false;
    const own = pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href;
    return pathToFileURL(realpathSync(script)).href === own;
  } catch {
    return false;
  }
}

// Run only as a script, so tests can import its functions.
if (runAsScript()) {
  const args = process.argv.slice(2);
  const russian = args[0] === '--ru';
  const rest = russian ? args.slice(1) : args;
  if (rest.length > 1 || (rest.length === 1 && rest[0] !== '--write')) {
    console.log('Usage: node start.mjs [--ru] [--write]');
    process.exit(1);
  }
  try {
    console.log(start({ root: process.cwd(), writing: rest[0] === '--write', russian }));
  } catch {
    console.log('Stopped: something could not be read or written. Run /woa:start to see where it stands.');
  }
}
