// Claude Code runs this script itself, through the skills' injected commands, before the model sees anything: the model
// never runs it and never types a permission rule. It copies template.json, next to it, into the project's
// .claude/settings.local.json. It runs in the session's folder, the project's top folder:
//
//   node setup.mjs           shows what it would do and writes nothing    (/world-of-agents:setup-project)
//   node setup.mjs --write   checks everything again, then writes         (/world-of-agents:setup-project-write)
//   node setup.mjs --ru [--write]   the same, and Claude Code's own `language` setting as Russian, where the file sets
//                            none (v5.1, Dima, 28 Dec)                   (/world-of-agents:setup-project-ru, …-ru-write)
//
// It exits 0 whenever it printed a result, a stop included: a non-zero exit would abort the skill, and the model could
// not explain the stop. Only a wrong argument exits 1. Running --write twice changes nothing: the second run compares the
// file with the template itself and says "Already set up" or names the settings that differ, never their values.
//
// It writes only into a file it fully understands: none yet, or one holding nothing but what a local-scope plugin install
// puts there (enabledPlugins, extraKnownMarketplaces), which it keeps exactly as it is, and maybe permission rule lists
// the project gathered before (allow, deny and ask alone, nothing else under permissions), and maybe an `agent` that
// is already the template's. The settings it manages are `permissions`, its own env keys and, from version 4 (v3.8),
// `agent`: the main agent, which the plugin itself no longer sets (Claude Code 2.1.325 warns that will stop). A rule in
// permissions.allow, deny or ask is ours when any template version has it in that list; any other rule is one the user added (an "Always allow" click adds one), and it stays where it is. When
// the file's managed settings, its own rules aside, are exactly those of an earlier template version (versions/), it
// replaces them with the current template, keeps the user's rules after the template's, and leaves every other setting
// as it is. Anything else, and it shows the template and the settings' names and stops. It never prints an existing
// file's values: settings can hold secrets in env, and this output goes into the conversation. It shows rules only: the
// two template versions' rules, which the file matched exactly, and the user's own, quoted, with control, bidi and
// zero-width characters escaped, because an "Always allow" rule can hold text an agent chose.

import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { devNull } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const TEMPLATE = join(import.meta.dirname, 'template.json');
/** Every earlier template.json main had, oldest first, byte for byte: 1.json, 2.json, … template.json is the newest. */
const VERSIONS = join(import.meta.dirname, 'versions');
const RELATIVE = '.claude/settings.local.json';
/** What installing the plugin at local scope writes into the file, and nothing else. */
const INSTALL_KEYS = new Set(['enabledPlugins', 'extraKnownMarketplaces']);
/** The permission lists that hold rules. */
const RULE_LISTS = ['allow', 'deny', 'ask'];
/** The longest a user's rule shows in the output, in code points. */
const MAX_RULE = 200;

/** What --ru sets: Claude Code hands the word to the model as it is. */
const LANGUAGE = 'russian';

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const pretty = (value) => `${JSON.stringify(value, null, 2)}\n`;

/** Runs git with no shell; `ok` only when it exits 0. Git missing or not a repo is just "not ok". */
function git(root, args) {
  try {
    const out = execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return { ok: true, out };
  } catch {
    return { ok: false, out: '' };
  }
}

/**
 * Whether the project's own .gitignore covers the file. Only a .gitignore counts: a global ignore or .git/info/exclude
 * doesn't travel with the repo. With -v git also reports a negation rule (`!pattern`), which means not ignored.
 */
function ignoreState(root) {
  if (!git(root, ['rev-parse', '--is-inside-work-tree']).ok) return 'no-git';
  const found = git(root, [
    '-c',
    `core.excludesFile=${devNull}`,
    'check-ignore',
    '-v',
    '--no-index',
    '--',
    RELATIVE,
  ]);
  const match = /^(.*?):\d+:(.*)\t/.exec(found.out);
  const fromGitignore = match !== null && /(^|[\\/])\.gitignore$/.test(match[1] ?? '');
  return found.ok && fromGitignore && !match[2]?.startsWith('!') ? 'covered' : 'add';
}

/**
 * The dotted names of every setting where `have` differs from `want`: missing, extra or changed. Names only: the values
 * never leave this function, so nothing secret can reach the output.
 */
function differences(want, have, name) {
  if (isObject(want) && isObject(have)) {
    const keys = new Set([...Object.keys(want), ...Object.keys(have)]);
    return [...keys].flatMap((key) => differences(want[key], have[key], `${name}.${key}`));
  }
  return JSON.stringify(want) === JSON.stringify(have) ? [] : [name];
}

/** The earlier templates, oldest first. */
const pastTemplates = () =>
  readdirSync(VERSIONS)
    .filter((name) => /^\d+\.json$/.test(name))
    .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
    .map((name) => JSON.parse(readFileSync(join(VERSIONS, name), 'utf8')));

/** The settings the templates manage, shaped like a template: `permissions`, the env keys in `ours`, and `agent`. */
const managed = (settings, ours) => ({
  permissions: settings.permissions,
  env: Object.fromEntries(ours.map((key) => [key, isObject(settings.env) ? settings.env[key] : undefined])),
  agent: settings.agent,
});

/** The dotted names of the managed settings where `have` differs from `want`. */
const managedDifferences = (want, have) =>
  ['permissions', 'env', 'agent'].flatMap((key) => differences(want[key], have[key], key));

/** The names of every setting the templates don't manage: top-level keys, and other env keys as env.NAME. */
function otherNames(settings, ours) {
  return Object.keys(settings).flatMap((key) => {
    if (key === 'permissions' || key === 'agent') return [];
    if (key !== 'env') return [key];
    if (!isObject(settings.env)) return ['env'];
    return Object.keys(settings.env)
      .filter((name) => !ours.includes(name))
      .map((name) => `env.${name}`);
  });
}

/** Every rule any template version has, by list. */
const ourRules = (versions) =>
  Object.fromEntries(
    RULE_LISTS.map((list) => [list, new Set(versions.flatMap((version) => version.permissions[list] ?? []))]),
  );

/**
 * The file's permissions in two parts: ours (every rule a template version has in that list, in its place, and every
 * setting that isn't a rule list) and the rules the user added, by list, in their order. A list holding only the user's
 * rules is theirs alone, so it leaves ours. A rule that isn't a string stays in ours, where it can't match a template.
 */
function split(permissions, rules) {
  if (!isObject(permissions)) return { ours: permissions, added: [] };
  const ours = { ...permissions };
  const added = [];
  for (const list of RULE_LISTS) {
    if (!Array.isArray(permissions[list])) continue;
    const theirs = permissions[list].filter((rule) => typeof rule === 'string' && !rules[list].has(rule));
    if (theirs.length === 0) continue;
    added.push(...theirs.map((rule) => ({ list, rule })));
    const left = permissions[list].filter((rule) => !theirs.includes(rule));
    if (left.length > 0) ours[list] = left;
    else delete ours[list];
  }
  return { ours, added };
}

/**
 * Whether the file's permissions hold rule lists alone (allow, deny and ask, each an array of strings): the rules a
 * project gathered before its first setup, such as "Always allow" clicks. Each rule is the user's, or one the current
 * template has in that list already. Anything else under permissions, defaultMode included, is no first setup; nor is
 * a rule only an earlier template had, which writing the template would drop without a word.
 */
function onlyRules(permissions, rules, template) {
  return (
    isObject(permissions) &&
    Object.entries(permissions).every(
      ([list, value]) =>
        RULE_LISTS.includes(list) &&
        Array.isArray(value) &&
        value.every(
          (rule) =>
            typeof rule === 'string' &&
            (!rules[list].has(rule) || (template.permissions[list] ?? []).includes(rule)),
        ),
    )
  );
}

/** Control, bidi and zero-width characters, and U+FEFF: what could hide or disguise part of a rule. */
const hidden = (n) =>
  n < 0x20 ||
  (n >= 0x7f && n <= 0x9f) ||
  (n >= 0x200b && n <= 0x200f) ||
  (n >= 0x202a && n <= 0x202e) ||
  (n >= 0x2060 && n <= 0x2069) ||
  n === 0xfeff;

/** A user's rule as the output shows it: quoted, hidden characters as escapes, cut at MAX_RULE code points. */
function shown(rule) {
  const points = [...rule];
  const cut = points.length > MAX_RULE ? [...points.slice(0, MAX_RULE), '…'] : points;
  const text = cut
    .map((c) => {
      const n = c.codePointAt(0) ?? 0;
      if (c === '"' || c === '\\') return `\\${c}`;
      return hidden(n) ? `\\u${n.toString(16).padStart(4, '0')}` : c;
    })
    .join('');
  return `"${text}"`;
}

/** The file with its managed settings replaced by the template's, the user's rules after the template's own. */
function upgraded(settings, template, ours, added) {
  const env = isObject(settings.env) ? { ...settings.env } : {};
  for (const key of ours) if (!Object.hasOwn(template.env, key)) delete env[key];
  Object.assign(env, template.env);
  const permissions = { ...template.permissions };
  for (const { list, rule } of added) permissions[list] = [...(permissions[list] ?? []), rule];
  return { ...settings, permissions, env, agent: template.agent };
}

/** What going from one template version to another changes. Template values only, never the file's. */
function changes(from, to) {
  const lines = [];
  const kinds = new Set([...Object.keys(from.permissions), ...Object.keys(to.permissions)]);
  for (const kind of kinds) {
    const was = from.permissions[kind];
    const now = to.permissions[kind];
    if (Array.isArray(was) || Array.isArray(now)) {
      for (const rule of now ?? [])
        if (!(was ?? []).includes(rule)) lines.push(`adds the ${kind} rule ${rule}`);
      for (const rule of was ?? [])
        if (!(now ?? []).includes(rule)) lines.push(`removes the ${kind} rule ${rule}`);
    } else if (now === undefined) {
      lines.push(`removes permissions.${kind}`);
    } else if (JSON.stringify(was) !== JSON.stringify(now)) {
      lines.push(`sets permissions.${kind} to ${JSON.stringify(now)}`);
    }
  }
  for (const key of new Set([...Object.keys(from.env), ...Object.keys(to.env)])) {
    if (!Object.hasOwn(to.env, key)) lines.push(`removes env.${key}`);
    else if (from.env[key] !== to.env[key]) lines.push(`sets env.${key} to ${JSON.stringify(to.env[key])}`);
  }
  if (from.agent !== to.agent)
    lines.push(to.agent === undefined ? 'removes agent' : `sets agent to ${JSON.stringify(to.agent)}`);
  return lines.length > 0 ? lines : ['adds and removes no rule: only their order changes'];
}

/** What a write would do, worked out from scratch each time. */
function plan(root) {
  const template = JSON.parse(readFileSync(TEMPLATE, 'utf8'));
  const past = pastTemplates();
  const ours = [...new Set([...past, template].flatMap((version) => Object.keys(version.env)))];
  const rules = ourRules([...past, template]);
  const target = resolve(root, RELATIVE);
  const stop = (reason, keys = []) => ({ status: 'stop', reason, target, template, keys });

  if (git(root, ['ls-files', '--error-unmatch', '--', RELATIVE]).ok)
    return stop('git tracks this file, so these settings could end up in a commit');
  if (!existsSync(target))
    return { status: 'new', target, template, result: template, ignore: ignoreState(root) };

  const raw = readFileSync(target, 'utf8');
  let current;
  try {
    current = JSON.parse(raw);
  } catch {
    return stop('the file is not valid JSON');
  }
  if (!isObject(current)) return stop('the file is not a JSON object');
  const others = otherNames(current, ours);
  const want = managed(template, ours);
  const ourEnv = isObject(current.env) && ours.some((key) => Object.hasOwn(current.env, key));
  // Our env key makes it ours whatever permissions holds: never a first setup then.
  const gathered = Object.hasOwn(current, 'permissions') && onlyRules(current.permissions, rules, template);
  const present = ourEnv || (Object.hasOwn(current, 'permissions') && !gathered);
  if (!present) {
    // None of our settings yet: add them only to a file that holds nothing but what an install wrote, and rules the
    // project gathered before, which stay after the template's own.
    const blocking = others.filter((name) => !INSTALL_KEYS.has(name));
    // A main agent of the user's own would be overwritten: it stops it like any other setting (v3.8).
    const clash = Object.hasOwn(current, 'agent') && current.agent !== template.agent;
    if (blocking.length > 0 || clash)
      return stop('the file holds settings that differ from the template', [
        ...blocking,
        ...managedDifferences(want, managed(current, ours)),
      ]);
    if (!gathered)
      return {
        status: 'merge',
        target,
        template,
        raw,
        result: { ...current, ...template },
        ignore: ignoreState(root),
      };
    const { added } = split(current.permissions, rules);
    return {
      status: 'merge',
      gathered: true,
      target,
      template,
      raw,
      others,
      added,
      result: upgraded(current, template, ours, added),
      ignore: ignoreState(root),
    };
  }
  // Our settings are there: the user's own rules aside, they must be exactly the current template's, or exactly an
  // earlier version's. Never a merge.
  const { ours: ourPermissions, added } = split(current.permissions, rules);
  const have = managed({ ...current, permissions: ourPermissions }, ours);
  const differ = managedDifferences(want, have);
  if (differ.length === 0)
    return { status: 'done', target, template, others, added, ignore: ignoreState(root) };
  const isVersion = (version) => {
    const theirs = managed(version, ours);
    if (managedDifferences(theirs, have).length === 0) return true;
    // An earlier version without `agent`, in a file that has the template's own already, set by hand (Claude Code
    // 2.1.325 asks for `agent` in your own settings): still that version.
    return (
      theirs.agent === undefined &&
      have.agent === template.agent &&
      managedDifferences(theirs, { ...have, agent: undefined }).length === 0
    );
  };
  const from = past.findIndex(isVersion);
  if (from === -1) return stop('the file holds settings that differ from the template', differ);
  return {
    status: 'upgrade',
    target,
    template,
    raw,
    from: from + 1,
    to: past.length + 1,
    changes: changes(past[from], template),
    others,
    added,
    result: upgraded(current, template, ours, added),
    ignore: ignoreState(root),
  };
}

/**
 * v5.1: the same plan with the project's language added, for the --ru skills. Only where the file names no language: one
 * that is there is the user's and stays, whatever it is. It is no template setting: an upgrade or a plain setup keeps it
 * as it keeps every other setting.
 */
function withLanguage(p) {
  if (p.status === 'stop') return p;
  const now = p.status === 'done' ? JSON.parse(readFileSync(p.target, 'utf8')) : p.result;
  if (Object.hasOwn(now, 'language'))
    return { ...p, language: now.language === LANGUAGE ? 'there' : 'other' };
  const result = { ...now, language: LANGUAGE };
  if (p.status !== 'done') return { ...p, result, language: 'adds' };
  return { ...p, status: 'language', raw: readFileSync(p.target, 'utf8'), result, language: 'adds' };
}

function write(root, russian) {
  const p = russian ? withLanguage(plan(root)) : plan(root);
  if (p.status === 'stop' || p.status === 'done') return p;
  mkdirSync(dirname(p.target), { recursive: true });
  try {
    if (p.status === 'new') {
      writeFileSync(p.target, pretty(p.result), { flag: 'wx' }); // never over a file that appeared meanwhile
    } else {
      if (readFileSync(p.target, 'utf8') !== p.raw)
        return { ...p, status: 'stop', reason: 'the file changed meanwhile' };
      writeFileSync(p.target, pretty(p.result));
    }
  } catch {
    return { ...p, status: 'stop', reason: 'the file could not be written, or appeared meanwhile' };
  }
  if (p.ignore === 'add') {
    const file = join(root, '.gitignore');
    const before = existsSync(file) ? readFileSync(file, 'utf8') : '';
    appendFileSync(file, `${before && !before.endsWith('\n') ? '\n' : ''}${RELATIVE}\n`);
  }
  return { ...p, written: true };
}

function report(p, root, writing) {
  const lines = ['World of Agents project setup', `Settings file: ${p.target}`, ''];
  const kept = (others) =>
    others.length > 0 ? [`Every other setting stays exactly as it is: ${others.join(', ')}.`] : [];
  const yours = (added) =>
    added.length > 0
      ? ['Rules you added stay as they are:', ...added.map(({ list, rule }) => `- ${list} ${shown(rule)}`)]
      : [];
  if (p.language === 'adds')
    lines.push(
      `Language: ${writing ? 'set' : 'sets'} "language" to "${LANGUAGE}", so Claude answers in Russian.`,
      '',
    );
  if (p.language === 'there') lines.push('Language: already Russian.', '');
  if (p.language === 'other')
    lines.push('Language: the file already names another one, which stays as it is.', '');
  if (p.status === 'done') {
    lines.push('Already set up, nothing changed. The file already holds exactly the template settings.');
    lines.push(...yours(p.added), ...kept(p.others));
    if (p.ignore === 'add')
      lines.push(`.gitignore doesn't cover the file: add the line ${RELATIVE} by hand.`);
    return lines.join('\n');
  }
  if (p.status === 'stop') {
    lines.push(`Stopped: ${p.reason}. Nothing was written.`);
    if (p.keys.length > 0)
      lines.push(
        `Settings that differ from the template (missing, extra or changed): ${p.keys.join(', ')}.`,
        "Their values aren't shown: settings can hold secrets.",
      );
    lines.push('', 'The template the skill would have added:', pretty(p.template).trimEnd());
    lines.push('', 'To use it, add those keys to the file yourself.');
    return lines.join('\n');
  }
  if (p.status === 'language')
    lines.push(
      'The template settings are already there. Only the language is added.',
      ...yours(p.added),
      ...kept(p.others),
    );
  else if (p.status === 'new')
    lines.push('There is no settings file yet. It will hold:', pretty(p.result).trimEnd());
  else if (p.status === 'upgrade')
    lines.push(
      writing
        ? `Upgraded the settings from version ${p.from} of the template to version ${p.to}, the current one. The upgrade:`
        : `The file holds version ${p.from} of the template's settings. Writing upgrades them to version ${p.to}, the current one. The upgrade:`,
      ...p.changes.map((change) => `- ${change}`),
      ...yours(p.added),
      ...kept(p.others),
    );
  else if (p.gathered)
    // Never the whole file: it would show the user's rules unescaped.
    lines.push(
      'The file holds only what installing the plugin put there and permission rules gathered before it.',
      "The template's settings go in beside them:",
      pretty(p.template).trimEnd(),
      ...(p.added.length > 0 ? yours(p.added) : ['Every rule it holds is in the template already.']),
      ...kept(p.others),
    );
  else
    lines.push(
      'The file holds only what installing the plugin put there (enabledPlugins, extraKnownMarketplaces).',
      'Those stay exactly as they are. The whole file will read:',
      pretty(p.result).trimEnd(),
    );
  lines.push('');
  if (p.ignore === 'covered') lines.push('.gitignore: already covers the file.');
  else if (p.ignore === 'add')
    lines.push(
      `.gitignore: the line ${RELATIVE} ${writing ? 'was added to' : 'goes into'} ${join(root, '.gitignore')}.`,
    );
  else lines.push('.gitignore: this is not a git repository, so there is nothing to ignore.');
  lines.push(
    '',
    writing
      ? 'Written. The Lead/PM as the main agent, Manual mode and subagent depth 2 apply from the next new session in ' +
          'this project. In the desktop app, check the mode selector then: a mode picked for this folder wins over ' +
          'this file, and in our tests the app used this file only in a git repository.'
      : 'Nothing has been written.',
  );
  return lines.join('\n');
}

const args = process.argv.slice(2);
const russian = args[0] === '--ru';
const rest = russian ? args.slice(1) : args;
if (rest.length > 1 || (rest.length === 1 && rest[0] !== '--write')) {
  console.log('Usage: node setup.mjs [--ru] [--write]');
  process.exitCode = 1;
} else {
  const root = process.cwd();
  const writing = rest[0] === '--write';
  const planned = () => (russian ? withLanguage(plan(root)) : plan(root));
  const result = writing ? write(root, russian) : planned();
  console.log(report(result, root, writing && result.written === true));
}
