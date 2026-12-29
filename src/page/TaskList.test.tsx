import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { AgentId, OfficeEvent } from '../events/schema';
import { INITIAL_OFFICE, officeReducer } from '../state/office';
import { TaskList } from './TaskList';
import { reportOf } from './taskReport';

const task = (taskId: string, status: 'in-progress' | 'done', at: number): OfficeEvent => ({
  type: 'task',
  taskId,
  title: `Task ${taskId}`,
  owner: 'frontend',
  status,
  at,
});
const says = (from: AgentId, text: string, at: number, to: AgentId | 'you' = 'lead'): OfficeEvent => ({
  type: 'message',
  from,
  to,
  text,
  at,
});
const office = (...events: OfficeEvent[]) => events.reduce(officeReducer, INITIAL_OFFICE);
const run = office(
  says('frontend', 'before any task', 1),
  task('a', 'in-progress', 10),
  says('backend', 'not mine', 15),
  says('frontend', 'halfway', 16),
  says('frontend', '<b>Report A</b>\nline two', 20),
  says('backend', 'mine came later', 20),
  task('a', 'done', 20),
  task('b', 'in-progress', 30),
  says('frontend', 'Report B', 40),
  task('b', 'done', 40),
  task('c', 'in-progress', 50),
);
const reports = run.tasks.map((t) => reportOf(run, t));

describe("a task's report (v5.3)", () => {
  it('is what its own agent told the Lead as it ended, one agent with two tasks kept apart', () => {
    expect(reports).toEqual(['<b>Report A</b>\nline two', 'Report B', null]);
  });

  it("falls back to the agent's last word while the task ran", () => {
    const o = office(task('a', 'in-progress', 10), says('frontend', 'late', 12), task('a', 'done', 20));
    expect(reportOf(o, o.tasks[0]!)).toBe('late');
  });

  it('opens the task asked for, whole and as plain text, with the focus on it, again if asked again', () => {
    const { container, rerender } = render(<TaskList office={run} />);
    const row = (id: string) => container.querySelector<HTMLDetailsElement>(`[data-task="${id}"]`)!;
    expect(row('a').open).toBe(false);
    rerender(<TaskList office={run} openTask={{ id: 'a', n: 1 }} />);
    expect([row('a').open, row('b').open]).toEqual([true, false]);
    expect(row('a').querySelector('summary')).toHaveFocus();
    expect(row('a')).toHaveTextContent('<b>Report A</b> line two');
    expect(container.querySelector('b')).toBeNull();
    row('a').open = false;
    rerender(<TaskList office={run} openTask={{ id: 'a', n: 2 }} />);
    expect(row('a').open).toBe(true);
    expect(screen.getByText('No report from the Frontend dev yet.')).toBeInTheDocument();
  });
});
