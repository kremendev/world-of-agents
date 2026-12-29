import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { OfficeEvent } from '../events/schema';
import { MAX_RUNS, REPLAY_GAP_MS, replayScript, rowOf, type RunList } from '../team/runs';
import { RunsTab, SAVE_WARNING } from './TeamRuns';

afterEach(() => vi.unstubAllGlobals());

const A = 'aaaaaaaaaaaaaaaa';
const B = 'bbbbbbbbbbbbbbbb';
const row = (id: string, title: string, savedAt: number | null) => ({
  id,
  title,
  done: 1,
  total: 2,
  savedAt,
});
const events: OfficeEvent[] = [
  { type: 'reset', at: 5 },
  { type: 'task', taskId: 't', title: 'API', owner: 'backend', status: 'done', at: 1000 },
  { type: 'message', from: 'backend', to: 'lead', text: '<img src=x> [a](javascript:1) done', at: 2000 },
  { type: 'message', from: 'lead', to: 'you', text: 'Bye', at: 900_000 },
  { type: 'session-end', at: 900_001 },
];

function show(first: RunList, onReplay = vi.fn()) {
  const sent: unknown[] = [];
  let list = first;
  vi.stubGlobal(
    'fetch',
    vi.fn((_url: string, init: { body: string }) => {
      const ask = JSON.parse(init.body) as { action: string; id?: string };
      sent.push(ask);
      if (ask.action === 'read')
        return Promise.resolve(Response.json({ run: { version: 1, id: ask.id, savedAt: 9, events } }));
      if (ask.action === 'save') list = { ...list, saved: [row(ask.id!, 'Shop', 9), ...list.saved] };
      if (ask.action === 'delete') list = { ...list, saved: list.saved.filter((r) => r.id !== ask.id) };
      if (ask.action === 'delete-all') list = { ...list, saved: [] };
      return Promise.resolve(Response.json(list));
    }),
  );
  render(<RunsTab query="" onReplay={onReplay} onProblem={vi.fn()} ids={{ details: 'd', base: 'b' }} />);
  return { sent, onReplay };
}

describe('the Runs tab (v5.1)', () => {
  it('asks before it saves, says what the file holds, and Cancel or Esc sends nothing', async () => {
    const { sent } = show({ now: [row(A, 'Shop', null)], saved: [] });
    fireEvent.click(await screen.findByRole('button', { name: 'Save: Shop' }));
    expect(screen.getByRole('group').textContent).toContain(SAVE_WARNING);
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save: Shop' }));
    fireEvent.keyDown(screen.getByRole('group'), { key: 'Escape' });
    expect(screen.queryByRole('group')).toBeNull();
    expect(sent).toEqual([{ action: 'list' }]);
    fireEvent.click(screen.getByRole('button', { name: 'Save: Shop' }));
    fireEvent.click(screen.getByRole('button', { name: 'Yes, save it' }));
    expect(await screen.findByText('Saved the run.')).toBeInTheDocument();
    expect(sent.at(-1)).toEqual({ action: 'save', id: A });
    expect(screen.getByRole('button', { name: 'Save again: Shop' })).toBeInTheDocument();
  });

  it('says when a save takes the place of the oldest', async () => {
    const saved = Array.from({ length: MAX_RUNS }, (_, i) =>
      row(`r${String(i).padStart(15, '0')}`, `R${i}`, 9),
    );
    show({ now: [row(A, 'Shop', null)], saved });
    fireEvent.click(await screen.findByRole('button', { name: 'Save: Shop' }));
    expect(screen.getByRole('group').textContent).toContain('the oldest goes');
  });

  it('opens a saved run as text, replays it, and deletes only after asking', async () => {
    const { sent, onReplay } = show({ now: [], saved: [row(B, 'Shop', 9)] });
    fireEvent.click(await screen.findByRole('button', { name: /^Shop/ }));
    const details = await screen.findByRole('region', { name: 'Shop' });
    expect(within(details).getByRole('heading', { name: 'Shop' })).toHaveFocus();
    expect(within(details).getByText('API')).toBeInTheDocument();
    expect(details.querySelector('img, a')).toBeNull();
    fireEvent.click(within(details).getByRole('button', { name: 'Replay in the keep' }));
    expect(onReplay).toHaveBeenCalledWith({ title: 'Shop', events });
    fireEvent.click(within(details).getByRole('button', { name: 'Delete' }));
    expect(sent.at(-1)).toEqual({ action: 'read', id: B });
    // the question, not one of the board's tasks, which open and so are groups too
    const question = screen.getAllByRole('group').find((g) => !g.matches('details'))!;
    fireEvent.click(within(question).getByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Deleted the run.')).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Shop' })).toBeNull();
  });
});

describe('replayScript and rowOf', () => {
  it('starts at 0, cuts the waits, and leaves out what ends or empties an office', () => {
    expect(replayScript(events).map((e) => [e.type, e.at])).toEqual([
      ['task', 0],
      ['message', 1000],
      ['message', 1000 + REPLAY_GAP_MS],
    ]);
    const back = replayScript([events[2]!, events[1]!]);
    expect(back.map((e) => e.at)).toEqual([0, 0]);
  });
  it('names a run with no task text, and counts its cards', () => {
    expect(rowOf(A, events, null)).toEqual({
      id: A,
      title: 'A run with no task text',
      done: 1,
      total: 1,
      savedAt: null,
    });
  });
});
