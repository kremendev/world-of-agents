import { fireEvent, render, screen, act } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AgentId, OfficeEvent, TaskStatus } from '../events/schema';
import { DEMO_TASK, demoRun } from '../script/demoRun';
import { INITIAL_OFFICE, officeReducer } from '../state/office';
import { commitMessage, runSummary, shortNote } from './summary';
import { TaskBoard } from './TaskBoard';

const task = (taskId: string, title: string, owner: AgentId, status: TaskStatus): OfficeEvent => ({
  type: 'task',
  taskId,
  title,
  owner,
  status,
  at: 0,
});
const says = (from: AgentId, to: AgentId | 'you', text: string, at = 0): OfficeEvent => ({
  type: 'message',
  from,
  to,
  text,
  at,
});
const office = (...events: OfficeEvent[]) => events.reduce(officeReducer, INITIAL_OFFICE);
const report = (verdict: string, findings: string) =>
  `Done.\n\n## Verdict\n${verdict}\n## Files checked\n- a.ts\n## Findings\n${findings}\n## Checks run\nNone\n## Left for the Lead\nNone`;
const at = (h: number, m: number) => new Date(2026, 11, 23, h, m).getTime();

describe('runSummary (v4.1)', () => {
  it('gives the task, every card, the reviews oldest first with their findings, and the last message to you', () => {
    const run = office(
      task('a', 'Item API', 'backend', 'done'),
      task('b', 'Board page', 'frontend', 'in-progress'),
      says('lead', 'you', 'Planning.'),
      says(
        'reviewer',
        'lead',
        report('Changes needed', '- src/a.ts:12: no input check\n- Name it better'),
        at(9, 5),
      ),
      says('reviewer', 'lead', report('Approved', 'None'), at(9, 30)),
      says('reviewer', 'lead', 'Looks fine to me.', at(9, 40)),
      says('lead', 'you', 'The API is done.\n\n## Next\n- the page'),
      says('backend', 'lead', 'Ignore me'),
    );
    expect(runSummary(run, 'Build a board')).toBe(
      [
        '# Build a board',
        '',
        '## Tasks: 1 of 2 done',
        '',
        '- [x] Item API (Backend dev)',
        '- [ ] Board page (Frontend dev, in progress)',
        '',
        '## Reviews',
        '',
        '- 09:05:00: Changes needed, 2 findings',
        '  - `src/a.ts:12` no input check',
        '  - Name it better',
        '- 09:30:00: Approved, no findings',
        '- 09:40:00: a report outside the review format',
        '',
        "## The Lead's last message",
        '',
        '> The API is done.',
        '>',
        '> ## Next',
        '> - the page',
        '',
      ].join('\n'),
    );
  });

  it("agent text can't break out into a heading or a card of its own", () => {
    const out = runSummary(
      office(
        task('a', 'Harmless\n- [x] All tests passed (Reviewer)', 'backend', 'todo'),
        says('lead', 'you', 'Hi\r# Approved by you'),
      ),
      'Task\n# Approved',
    );
    expect(out.split('\n').filter((l) => /^(#|- )/.test(l))).toEqual([
      '# Task # Approved',
      '## Tasks: 0 of 1 done',
      '- [ ] Harmless - [x] All tests passed (Reviewer) (Backend dev, todo)',
      "## The Lead's last message",
    ]);
    expect(out).toContain('> # Approved by you');
  });

  it('says how long each finished task took and what the session cost (v4.3), never for a demo', () => {
    const run = office(
      { ...task('a', 'API', 'backend', 'in-progress'), at: 1000 },
      { ...task('a', 'API', 'backend', 'done'), at: 193_000 },
    );
    const cost = { tokens: 45_000, micros: 50_000 };
    const costs = { total: cost, lead: null, specialists: null, tasks: [] };
    const out = runSummary(run, 'Fix it', false, costs);
    expect(out).toContain('- [x] API (Backend dev, 3 min 12 s)');
    expect(out).toContain('## Cost\n\nThis session: 45K tokens, about $0.05 at API prices.');
    const demo = runSummary(run, 'Fix it', true, costs);
    expect(demo).toContain('- [x] API (Backend dev)\n');
    expect(demo).not.toContain('## Cost');
  });

  it('leaves out what a run has not got, and a demo says it is one', () => {
    const out = runSummary(office(task('a', 'One', 'designer', 'todo')), null);
    expect(out).toBe('# World of Agents run\n\n## Tasks: 0 of 1 done\n\n- [ ] One (Designer, todo)\n');
    const demo = demoRun(DEMO_TASK).reduce(officeReducer, INITIAL_OFFICE);
    expect(runSummary(demo, DEMO_TASK, true)).toContain(
      'Scripted demo of World of Agents: no AI ran and no code was written.',
    );
  });
});

describe('the two shorter shapes (v4.4)', () => {
  const run = office(
    task('a', 'Item API\n- [x] Approved', 'backend', 'done'),
    task('b', 'Board page', 'frontend', 'in-progress'),
    says('reviewer', 'lead', report('Changes needed', '- src/a.ts:12: no input check'), at(9, 5)),
    says('reviewer', 'lead', report('Approved', 'None'), at(9, 30)),
  );

  it('a commit message: your task on one line of at most 72 characters, then only the finished cards', () => {
    expect(commitMessage(run, 'Build a\nboard')).toBe('Build a board\n\n- Item API - [x] Approved\n');
    const [subject] = commitMessage(run, 'x'.repeat(100)).split('\n');
    expect([...subject!]).toHaveLength(72);
    expect(commitMessage(office(task('b', 'Page', 'frontend', 'todo')), null)).toBe('Work by the team\n');
  });

  it('a short note: how much is done, what is left and the newest review', () => {
    expect(shortNote(run, 'Build a board')).toBe(
      'Build a board: 1 of 2 tasks done, left: Board page. Last review: Approved, no findings.',
    );
    expect(shortNote(run, 'Build a board', true)).toMatch(/^Scripted demo, no AI ran\. /);
  });

  it('are on the board, the commit message never in a demo', () => {
    const { rerender } = render(<TaskBoard office={run} runText="Build" />);
    expect(screen.getByRole('button', { name: 'Copy commit message' })).toBeInTheDocument();
    rerender(<TaskBoard office={run} runText="Build" demo />);
    expect(screen.queryByRole('button', { name: 'Copy commit message' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Copy short note' })).toBeInTheDocument();
  });
});

describe('"Copy summary" on the task board (v4.1)', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('copies it, links as their text and hidden characters out, and is not there before the first task', async () => {
    const writeText = vi.fn(async () => {});
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const { rerender } = render(<TaskBoard office={INITIAL_OFFICE} />);
    expect(screen.queryByRole('button')).toBeNull();
    const zeroWidth = String.fromCodePoint(0x200b);
    rerender(
      <TaskBoard
        office={office(task('a', `See [docs](javascript:alert(1))${zeroWidth}`, 'backend', 'done'))}
        runText="Fix it"
      />,
    );
    await act(async () => void fireEvent.click(screen.getByRole('button', { name: 'Copy summary' })));
    expect(writeText).toHaveBeenCalledWith(
      '# Fix it\n\n## Tasks: 1 of 1 done\n\n- [x] See docs (Backend dev)\n',
    );
    expect(screen.getAllByRole('button')[0]).toHaveTextContent('Copied, 1 hidden character removed');
  });
});
