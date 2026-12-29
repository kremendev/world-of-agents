import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { AgentId, OfficeEvent, TaskStatus } from '../events/schema';
import { INITIAL_OFFICE, officeReducer } from '../state/office';
import { TaskBoard } from './TaskBoard';

const task = (taskId: string, owner: AgentId, status: TaskStatus): OfficeEvent => ({
  type: 'task',
  taskId,
  title: `Task ${taskId}`,
  owner,
  status,
  at: 0,
});

describe('TaskBoard', () => {
  it('says "No tasks yet" when the board is empty', () => {
    render(<TaskBoard office={INITIAL_OFFICE} />);
    expect(screen.getByRole('heading', { name: 'Task board' })).toBeInTheDocument();
    expect(screen.getByText('0 of 0 done')).toBeInTheDocument();
    expect(screen.getByText('No tasks yet')).toBeInTheDocument();
  });

  it('shows one row per task: status chip, title and owner', () => {
    const office = [
      task('a', 'designer', 'done'),
      task('b', 'backend', 'in-progress'),
      task('c', 'reviewer', 'todo'),
    ].reduce(officeReducer, INITIAL_OFFICE);
    render(<TaskBoard office={office} />);
    expect(screen.getByText('1 of 3 done')).toBeInTheDocument();
    const rows = within(screen.getByRole('list'))
      .getAllByRole('listitem')
      .map((li) => [...li.querySelector('summary')!.children].map((c) => c.textContent));
    expect(rows).toEqual([
      ['Done', 'Task a', 'Designer'],
      ['In progress', 'Task b', 'Backend dev'],
      ['Todo', 'Task c', 'Reviewer'],
    ]);
  });

  it('shows how long a finished task took, what it cost, and the session (v4.3); a demo shows neither', () => {
    const office = [
      { ...task('a', 'backend', 'todo'), at: 500 },
      { ...task('a', 'backend', 'in-progress'), at: 1000 },
      { ...task('a', 'backend', 'in-progress'), at: 5000 },
      { ...task('a', 'backend', 'done'), at: 193_000 },
      { ...task('b', 'frontend', 'in-progress'), at: 2000 },
    ].reduce(officeReducer, INITIAL_OFFICE);
    const costs = {
      total: { tokens: 100_000, micros: 580_000 },
      lead: { tokens: 55_000, micros: 530_000 },
      specialists: null,
      tasks: [{ taskId: 'a', tokens: 45_000, micros: 50_000 }],
    };
    const { rerender } = render(<TaskBoard office={office} costs={costs} />);
    const facts = () => [...document.querySelectorAll('.board-facts')].map((f) => f.textContent);
    expect(facts()).toEqual(['Backend dev · 3 min 12 s · 45K tokens, about $0.05', 'Frontend dev']);
    expect(screen.getByText(/^This session: 100K tokens/)).toBeInTheDocument();
    rerender(<TaskBoard office={office} costs={costs} demo />);
    expect(facts()).toEqual(['Backend dev', 'Frontend dev']);
    expect(screen.queryByText(/^This session/)).toBeNull();
  });
});
