import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { parseEvent, type AgentId, type OfficeEvent } from '../events/schema';
import { INITIAL_OFFICE, MAX_FILES, officeReducer } from '../state/office';
import { fileLines, FILES_NOTE } from './files';
import { runSummary } from './summary';
import { TaskBoard } from './TaskBoard';

const file = (path: string, agent: AgentId, specialist?: string): OfficeEvent => ({
  type: 'file',
  path,
  agent,
  ...(specialist ? { specialist } : {}),
  at: 0,
});
const card: OfficeEvent = {
  type: 'task',
  taskId: 'a',
  title: 'API',
  owner: 'backend',
  status: 'done',
  at: 0,
};
const office = (...events: OfficeEvent[]) => events.reduce(officeReducer, INITIAL_OFFICE);

describe('files changed (v5.1)', () => {
  const run = office(
    card,
    file('src/b.ts', 'backend'),
    file('src/a.ts', 'frontend', 'react-dev'),
    file('src/b.ts', 'backend'),
    file('src/b.ts', 'frontend'),
  );

  it('one line per file, by path, with everyone who changed it once', () => {
    expect(run.files.map((f) => f.edits)).toEqual([2, 1, 1]);
    expect(fileLines(run.files)).toEqual([
      { path: 'src/a.ts', who: 'React dev for the Frontend dev' },
      { path: 'src/b.ts', who: 'Backend dev, Frontend dev' },
    ]);
  });

  it('keeps a guild lead and its specialist apart on one file', () => {
    const both = office(file('a.ts', 'frontend'), file('a.ts', 'frontend', 'react-dev'));
    expect(fileLines(both.files)[0]!.who).toBe('Frontend dev, React dev for the Frontend dev');
  });

  it('stops at MAX_FILES, keeps counting known ones, and a reset clears them', () => {
    const many = Array.from({ length: MAX_FILES + 5 }, (_, i) => file(`f${i}.ts`, 'backend'));
    const full = office(...many, file('f0.ts', 'backend'));
    expect(full.files).toHaveLength(MAX_FILES);
    expect(full.files[0]!.edits).toBe(2);
    expect(officeReducer(full, { type: 'reset', at: 1 }).files).toEqual([]);
    render(<TaskBoard office={officeReducer(full, card)} />);
    expect(screen.getByText(`Files changed: ${MAX_FILES} or more`)).toBeInTheDocument();
  });

  it('shows on the board, closed at first, with what it cannot know; none without files', () => {
    const { rerender } = render(<TaskBoard office={run} />);
    const box = screen.getByText('Files changed: 2').closest('details')!;
    expect(box.open).toBe(false);
    expect(within(box).getAllByRole('listitem', { hidden: true })).toHaveLength(2);
    expect(within(box).getByText(FILES_NOTE)).toBeInTheDocument();
    rerender(<TaskBoard office={office(card)} />);
    expect(screen.queryByText(/Files changed/)).toBeNull();
  });

  it('goes into the copied summary, a backtick in a name not ending its code', () => {
    const out = runSummary(office(card, file('src/b.ts', 'backend'), file('a`b.ts', 'backend')), 'Go');
    expect(out).toContain(
      `## Files changed\n\n- \`a'b.ts\` (Backend dev)\n- \`src/b.ts\` (Backend dev)\n\n${FILES_NOTE}`,
    );
  });

  it.each([
    '/etc/passwd',
    'C:/a.ts',
    'c:a.ts',
    '../a.ts',
    'src/../../a',
    './a',
    'a//b',
    'a\\b',
    '.env',
    'x/.env.local',
    'x/.ENVRC',
    `a${String.fromCodePoint(0x202e)}b`,
    'a\nb',
    'x'.repeat(301),
    '',
  ])('the event gate refuses %j', (path) => {
    expect(parseEvent(file(path, 'backend')).ok).toBe(false);
  });

  it.each(['a.ts', 'src/my file.ts', '.github/x.yml', 'src/env.ts', '.environment', 'docs/Привет.md'])(
    'and takes %j',
    (path) => expect(parseEvent(file(path, 'backend')).ok).toBe(true),
  );
});
