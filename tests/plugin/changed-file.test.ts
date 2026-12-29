import { join, resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { allowlist, changedFile, MAX_PATH } from '../../plugin/hooks/send.mjs';
import { hookInputSchema } from '../../server/hook-input';
import { INITIAL_MAP, mapHook } from '../../server/map';

const PROJECT = resolve('/work/demo');
const post = (file_path: unknown, more: Record<string, unknown> = {}) => ({
  hook_event_name: 'PostToolUse',
  session_id: 's',
  agent_type: 'world-of-agents:backend',
  agent_id: 'run-1',
  tool_name: 'Edit',
  tool_input: { file_path, old_string: 'SECRET_OLD', new_string: 'SECRET_NEW', content: 'SECRET_BODY' },
  tool_response: { filePath: file_path, originalFile: 'SECRET_FILE' },
  ...more,
});

describe('changedFile() (v5.1, Dima, 28 Dec): the one path send.mjs forwards', () => {
  it('is the path inside the project, and never what was written', () => {
    const out = allowlist(post(join(PROJECT, 'src', 'a.ts')), undefined, PROJECT);
    expect(out.changed_file).toBe('src/a.ts');
    expect(JSON.stringify(out)).not.toMatch(/SECRET|work/);
    expect(changedFile(post(join('src', 'b.ts'), { tool_name: 'Write' }), PROJECT)).toBe('src/b.ts');
  });

  it.each([
    ['outside', resolve('/work/other/a.ts')],
    ['a neighbour whose name starts the same', `${PROJECT}-2${join('/a.ts')}`],
    ['up and out', join(PROJECT, '..', 'a.ts')],
    ['the project itself', PROJECT],
    ['.env', join(PROJECT, '.env')],
    ['.env.local, deeper', join(PROJECT, 'api', '.env.local')],
    ['.ENVRC', join(PROJECT, '.ENVRC')],
    ['a folder named .env', join(PROJECT, '.env', 'a')],
    ['a bidi mark', join(PROJECT, `a${String.fromCodePoint(0x202e)}st.ts`)],
    ['a line break', join(PROJECT, 'a\nb.ts')],
    ['something key-shaped', join(PROJECT, 'AKIAABCDEFGHIJKLMNOP.ts')],
    ['too long', join(PROJECT, 'x'.repeat(MAX_PATH + 1))],
    ['no string', 7],
    ['empty', ''],
  ])('nothing for %s', (_, file) => expect(changedFile(post(file), PROJECT)).toBeUndefined());

  it('nothing before the call has run, for another tool, or with no project', () => {
    const file = join(PROJECT, 'a.ts');
    for (const hook_event_name of ['PreToolUse', 'PermissionRequest', 'SubagentStop']) {
      expect(allowlist(post(file, { hook_event_name }), undefined, PROJECT)).not.toHaveProperty(
        'changed_file',
      );
    }
    for (const tool_name of ['Bash', 'Read', 'Agent', 'NotebookEdit']) {
      expect(changedFile(post(file, { tool_name }), PROJECT)).toBeUndefined();
    }
    expect(changedFile(post(file), undefined)).toBeUndefined();
    expect(changedFile(post('a.ts'), 'demo')).toBeUndefined();
  });

  it('the hook that sends it runs after Edit and Write, async', () => {
    const { hooks } = JSON.parse(
      readFileSync(join(import.meta.dirname, '../../plugin/hooks/hooks.json'), 'utf8'),
    ) as { hooks: Record<string, { matcher: string; hooks: { async: boolean }[] }[]> };
    expect(hooks.PostToolUse).toHaveLength(1);
    expect(hooks.PostToolUse![0]).toMatchObject({
      matcher: 'Agent|Edit|Write|Bash|PowerShell|ExitPlanMode',
      hooks: [{ async: true }],
    });
  });
});

describe('the hall maps it (v5.1)', () => {
  const state = { ...INITIAL_MAP, session: 's' };
  const hook = (more: Record<string, unknown> = {}) =>
    hookInputSchema.parse(allowlist(post(join(PROJECT, 'src', 'a.ts'), more), undefined, PROJECT));

  it('to a file event for the agent, the Lead and a specialist, changing nothing else', () => {
    const own = mapHook(state, hook(), 5);
    expect(own.events).toEqual([{ type: 'file', agent: 'backend', path: 'src/a.ts', at: 5 }]);
    expect(own.state).toEqual(state);
    const lead = mapHook(state, hook({ agent_type: 'world-of-agents:lead', agent_id: undefined }), 5);
    expect(lead.events).toEqual([{ type: 'file', agent: 'lead', path: 'src/a.ts', at: 5 }]);
    const stopped = {
      ...state,
      specialists: { 'run-1': { lead: 'frontend' as const, name: 'react-dev', stopped: true } },
    };
    expect(mapHook(stopped, hook({ agent_type: 'woa-team:frontend-react-dev' }), 5).events).toEqual([
      { type: 'file', agent: 'frontend', specialist: 'react-dev', path: 'src/a.ts', at: 5 },
    ]);
  });

  it('to nothing from another session or an agent that is not ours', () => {
    expect(mapHook(state, hook({ session_id: 'other' }), 5).events).toEqual([]);
    expect(mapHook(state, hook({ agent_type: 'Explore' }), 5).events).toEqual([]);
  });
});
