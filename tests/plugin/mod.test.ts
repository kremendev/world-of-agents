import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// The mod's own source, as the engine loads it: every file under plugin/hooks/mod but the kit tests, comments out.
const MOD = join(import.meta.dirname, '../../plugin/hooks/mod');
const code = (name: string) => sources.find((s) => s.name === name)?.code ?? '';
const sources = readdirSync(MOD)
  .filter((name) => /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name))
  .map((name) => ({
    name,
    code: readFileSync(join(MOD, name), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|\s)\/\/.*$/gm, '$1'),
  }));
const using = (pattern: RegExp) => sources.filter((s) => pattern.test(s.code)).map((s) => s.name);

describe('the mod sends nothing as Dima', () => {
  it('reads the files the engine loads', () => {
    expect(sources.map((s) => s.name).sort()).toEqual([
      'hall.ts',
      'ledger.ts',
      'pane.tsx',
      'presets.ts',
      'register.tsx',
      'roster.ts',
      'team.ts',
      'text.ts',
      'types.d.ts',
      'voice.ts',
    ]);
  });

  it('submits no prompt: register.tsx only watches the prompt.submit event, which submits nothing', () => {
    expect(using(/\bsubmit\s*\(/)).toEqual([]);
    expect(using(/\bsubmit\b/)).toEqual(['register.tsx']);
    expect(sources.find((s) => s.name === 'register.tsx')?.code.match(/\bsubmit\b/g)).toEqual(['submit']);
    expect(sources.find((s) => s.name === 'register.tsx')?.code).toContain(
      "on('prompt.submit', async ($, e, next) => {",
    );
    expect(using(/\basUser\b/)).toEqual([]);
  });

  it("touches the prompt box only to append a preset or Flint's task, in presets.ts, and never reads it", () => {
    // $.prompt only as $.prompt.fill: no read (the whole draft, a pasted token with it), no destructured member.
    expect(using(/\$\.prompt\b(?!\.fill\()/)).toEqual([]);
    expect(using(/\$\.prompt\.fill\(/)).toEqual(['presets.ts']);
    expect(
      sources.find((s) => s.name === 'presets.ts')?.code.match(/[^\n]*\$\.prompt\.fill\([^\n]*/g),
    ).toEqual([
      // 5.0, Dima's written exception (docs/v3-brief.md): the task the pane shows whole, on his press
      "    return fillRefusal(await $.prompt.fill({ text: ` ${flintText(task)}`, mode: 'append' }));",
      "    return fillRefusal(await $.prompt.fill({ text: preset.text, mode: 'append' }));",
    ]);
    expect(code('pane.tsx')).toContain('<Text>{flintText(v.flint)}</Text>');
    // Neither the call nor a hook on another plugin's read, which would hand the mod the box too.
    expect(using(/\bprompt\s*(\.|\[\s*['"`])\s*read\b/)).toEqual([]);
  });

  it("reads a prompt's text in one place only: to ask which of its own runs a frame carries", () => {
    // prompt.submit and classic.UserPromptSubmit both see Dima's prompt. The text goes to heardRun(), which returns an
    // id the hook only compares with its own list; the user prompt hook reads permission_mode and nothing else.
    expect(using(/\be\.text\b/)).toEqual(['register.tsx']);
    expect(sources.find((s) => s.name === 'register.tsx')?.code.match(/[^\n]*\be\.text\b[^\n]*/g)).toEqual([
      '    const heard = entered.drop === undefined ? heardRun(e.text) : undefined;',
    ]);
    expect(using(/\be\.prompt\b/)).toEqual([]);
  });

  it('never sends to another session, and never draws Markdown', () => {
    expect(using(/\bsend\b/)).toEqual([]);
    expect(using(/\bMarkdown\b/)).toEqual([]);
  });
});

describe('the processes the mod starts', () => {
  it('starts a long-lived one in voice.ts only, and runs one-shot commands in hall.ts only', () => {
    // v3.5b: the hall starts detached through hall-start.mjs, a one-shot command, so no session holds it.
    expect(using(/\bprocess\.spawn\b/)).toEqual(['voice.ts']);
    expect(using(/\bprocess\.run\b/)).toEqual(['hall.ts']);
  });

  it('runs node with --version or a script in the plugin, and powershell.exe with -File and the fixed script only', () => {
    expect(code('hall.ts')).toContain("export const NODE_VERSION = ['node', '--version'] as const;");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/hall-check.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/hall-start.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/hall-stop.mjs`]");
    // Never a process ended by its id: an older hall stops only through its own API (v3.5b, H2).
    expect(using(/\b(kill|taskkill|Stop-Process|pid)\b/i)).toEqual([]);
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/ledger-post.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/ledger-past.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/hall-key.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/team-log.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/gate.mjs`, '--status']");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/setup-check.mjs`]");
    expect(code('hall.ts')).toContain("['node', `${root}/hooks/flint-task.mjs`]");
    expect(code('voice.ts')).toContain('`${root}/voice/speak.ps1`');
    // v4.5: macOS' and Linux' voices, fixed too, the text on stdin
    expect(code('voice.ts')).toContain("  ['say', '-f', '-'],\n  ['spd-say', '--wait', '--pipe-mode'],\n");
    // Never a command string: no -Command, no encoded command, no shell as a command or an option.
    expect(
      using(/-Command|-EncodedCommand|['"`](cmd|cmd\.exe|bash|sh|pwsh|pwsh\.exe)['"`]|\bshell\s*:/i),
    ).toEqual([]);
  });

  it("gives a process text only as the voice's input, and never an environment of its own", () => {
    expect(using(/\binput\s*:/)).toEqual(['voice.ts']);
    // v3.2: the ledger's numbers, on a one-shot command's stdin; from v4.3 with this session's costs by run (numbers,
    // the session's id and Claude Code's run ids, checked again by ledger-post.mjs). Nothing else.
    expect(using(/\bstdin\s*:/)).toEqual(['hall.ts']);
    expect(code('hall.ts').match(/[^\n]*\bstdin\s*:[^\n]*/g)).toEqual([
      '      stdin: JSON.stringify(run === null ? totals : { ...totals, run }),',
      // v3.4c: the team editor's one-time key, on stdin only (T8): never an argument or the environment. v3.9: with
      // the session's folder from the engine, as the two team scripts get it, so each answers for this project.
      '      stdin: await projectStdin($),',
      // v4.5: and setup-check.mjs
      '      stdin: await projectStdin($),',
      '      stdin: JSON.stringify({ key, project: await $.session.cwd() }),',
      '      stdin: await projectStdin($),',
    ]);
    expect(code('hall.ts')).toContain('return JSON.stringify({ project: await $.session.cwd() });');
    expect(using(/\benv\s*:/)).toEqual([]);
  });

  it("keeps what a child prints in five places only: Flint's task, node --version's digits, Recount's numbers, team-log's names, our hall's version", () => {
    expect(using(/\.stdout\b/)).toEqual(['hall.ts']);
    expect(code('hall.ts').match(/[^\n]*\.stdout\b[^\n]*/g)).toEqual([
      '    printed = run.stdout;',
      // v3.2c, L7 (per session since 3.2d): whole numbers per session and model, through recountOf().
      '    return recountOf(run.stdout);',
      // 5.0: Flint's task, one visible line, through flintOf().
      '    return run.exitCode === 0 ? flintOf(run.stdout) : null;',
      // v3.4c: the team's change log, names only, through changesOf().
      '    return changesOf(run.stdout);',
      // 3.2d: hall-check.mjs's version, digits and dots only, and v4.5 the port's digits, through hallPrinted().
      '    const { version, port } = hallPrinted(run.stdout);',
    ]);
    expect(using(/\.stderr\b/)).toEqual([]);
  });

  it("knows its own version, the one plugin.json states (3.2d): a hall that states another is another install's", () => {
    const plugin = JSON.parse(readFileSync(join(MOD, '../../.claude-plugin/plugin.json'), 'utf8')) as {
      version: string;
    };
    expect(code('hall.ts')).toContain(`export const PLUGIN_VERSION = '${plugin.version}';`);
  });

  it('reads the session id only to count a turn under it (3.2d)', () => {
    expect(using(/\bsession\.id\b/)).toEqual(['register.tsx']);
    expect(code('register.tsx').match(/[^\n]*\bsession\.id\b[^\n]*/g)).toEqual([
      "  const session = $.session.id().catch(() => '');",
    ]);
  });

  it('draws two links only: the hall, exactly, and the Team page with its key after a # (v3.4c, T8; named so in 3.6e)', () => {
    expect(using(/<Link\b/)).toEqual(['pane.tsx']);
    expect(code('pane.tsx').match(/<Link[^>]*>/g)).toEqual([
      '<Link href={hallUrl(v.hallPort)} label="Open hall" />',
      '<Link href={editorLink(hallUrl(v.hallPort), editorKey)} label="Open the Team page" />',
    ]);
    // v4.5: always localhost, on the port hall-check.mjs printed, digits from 1024 to 65535 only (hallPrinted())
    expect(code('pane.tsx')).toContain(
      'export const hallUrl = (port: number) => `http://localhost:${port}`;',
    );
    expect(code('team.ts')).toContain(
      'export const editorLink = (hall: string, key: string) => `${hall}/#k=${key}`;',
    );
    // The key: the engine's random bytes, and never kept in $.state or $.store.
    expect(code('team.ts')).toContain('crypto.getRandomValues(new Uint8Array(32))');
    expect(code('register.tsx')).toMatch(/^let editorKey: string \| null = null;$/m);
  });

  it('uses no network, no files and no environment variables', () => {
    expect(using(/\$\.(http|fs|env)\b/)).toEqual([]);
  });

  it("reads one setting only: enabledPlugins from the user's own settings, in register.tsx", () => {
    // A read of the whole settings, or of the merged ones, would hand the mod env values and every other key.
    expect(using(/\bsettings\s*(\.|\[)/)).toEqual(['register.tsx']);
    expect(code('register.tsx').match(/[^\n]*\bsettings\s*(\.|\[)[^\n]*/g)).toEqual([
      "  const enabled = await $.settings.read({ key: 'enabledPlugins', source: 'user' });",
    ]);
  });
});
