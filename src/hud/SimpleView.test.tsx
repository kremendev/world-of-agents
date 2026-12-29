import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { OfficeEvent } from '../events/schema';
import { INITIAL_OFFICE, officeReducer } from '../state/office';
import { SimpleView } from './SimpleView';

const events: OfficeEvent[] = [
  { type: 'task', taskId: 'a', title: 'API', owner: 'backend', status: 'in-progress', at: 1000 },
  { type: 'state', agent: 'backend', state: 'needs-you', taskId: 'a', at: 2000 },
  { type: 'message', from: 'backend', to: 'lead', text: '<img src=x> see [this](javascript:1)', at: 3000 },
  { type: 'task', taskId: 'b', title: 'Logo', owner: 'designer', status: 'in-progress', at: 0 },
  { type: 'task', taskId: 'b', title: 'Logo', owner: 'designer', status: 'done', at: 65_000 },
  { type: 'file', agent: 'backend', path: 'a.ts', at: 1 },
  { type: 'file', agent: 'frontend', path: 'a.ts', at: 2 },
];
const office = events.reduce(officeReducer, INITIAL_OFFICE);
const value = (label: string) => screen.getByText(label).nextElementSibling?.textContent;

describe('Simple view (v5.1)', () => {
  it('says the run in numbers, a file two agents changed counted once', () => {
    render(<SimpleView office={office} costs={null} selected={null} onAgent={() => {}} />);
    expect(value('Need you')).toBe('1');
    expect(value('Tasks done')).toBe('1 of 2');
    expect(value('Files changed')).toBe('1');
    expect(screen.queryByText('Cost at API prices')).toBeNull();
  });

  it("shows each agent's state, task and last words as text alone, and a press names it", () => {
    const onAgent = vi.fn();
    const { container } = render(
      <SimpleView office={office} costs={null} selected={null} onAgent={onAgent} />,
    );
    const backend = container.querySelector('[data-agent="backend"]')!;
    expect(backend).toHaveClass('needs');
    expect(backend).toHaveTextContent('needs you');
    expect(backend).toHaveTextContent('<img src=x> see this');
    expect(backend).not.toHaveTextContent('javascript');
    expect(container.querySelector('img, a')).toBeNull();
    // a short message has nothing more to show
    expect(within(backend as HTMLElement).queryByRole('button', { name: /^Show all/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Activity of the Backend dev, Needs you/ }));
    expect(onAgent).toHaveBeenCalledWith('backend');
  });

  it('opens a cut message in place, whole, and closes it (v5.3)', () => {
    const text = `First line.\n${'word '.repeat(60)}\nTHE END`;
    const long = officeReducer(office, { type: 'message', from: 'designer', to: 'lead', text, at: 70_000 });
    render(<SimpleView office={long} costs={null} selected={null} onAgent={() => {}} />);
    expect(screen.queryByText(/THE END/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Show all of the Designer/ }));
    expect(screen.getByText(/THE END/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Show less of the Designer/ }));
    expect(screen.queryByText(/THE END/)).toBeNull();
  });

  it('lists the tasks with how long the finished ones took', () => {
    render(<SimpleView office={office} costs={null} selected={null} onAgent={() => {}} />);
    const rows = within(screen.getByRole('region', { name: 'Tasks' })).getAllByRole('listitem');
    expect(rows.map((r) => r.querySelector('summary')?.textContent)).toEqual([
      'In progressAPIBackend dev',
      'DoneLogoDesigner · 1 min 5 s',
    ]);
  });
});
