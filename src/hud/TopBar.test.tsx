import { useLayoutEffect, useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AgentId, TaskStatus } from '../events/schema';
import { INITIAL_OFFICE, officeReducer, type OfficeState } from '../state/office';
import { stubLayout } from '../test/fakeWorld';
import { TopBar, type DemoControls, type RunStatus } from './TopBar';

const withTasks = (tasks: [AgentId, TaskStatus, string][]): OfficeState =>
  tasks.reduce(
    (office, [owner, status, title], i) =>
      officeReducer(office, { type: 'task', taskId: `t${i}`, title, owner, status, at: i }),
    INITIAL_OFFICE,
  );

const controls = (status: RunStatus = 'playing'): DemoControls => ({
  status,
  onPlay: vi.fn(),
  onPause: vi.fn(),
  onNext: vi.fn(),
  onRestart: vi.fn(),
  onSend: vi.fn(),
});

const three = withTasks([
  ['designer', 'done', 'Sketch the layout'],
  ['frontend', 'in-progress', 'Build the cards'],
  ['backend', 'todo', 'Serve the numbers'],
]);

const bar = (props: Partial<Parameters<typeof TopBar>[0]> = {}) =>
  render(
    <TopBar
      version="4.0.0"
      mode={{ kind: 'demo', label: 'Demo' }}
      office={three}
      runText="Create a dashboard"
      ledger={null}
      demo={controls()}
      {...props}
    />,
  );

describe("the HUD's top bar (4d.2)", () => {
  it('names the page, the version and the mode', () => {
    bar();
    expect(screen.getByRole('heading', { level: 1, name: 'World of Agents' })).toBeInTheDocument();
    expect(screen.getByText('v4.0.0')).toBeInTheDocument();
    expect(screen.getByText('Demo')).toBeInTheDocument();
  });

  it('takes no task while a saved run replays (v5.1), wide or on a phone', () => {
    const replaying = { ...controls(), onSend: undefined };
    const { unmount } = bar({ office: INITIAL_OFFICE, demo: replaying });
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByRole('button', { name: 'Pause' })).toBeEnabled();
    unmount();
    const undo = stubLayout(390, 800);
    bar({ office: INITIAL_OFFICE, demo: replaying });
    expect(screen.queryByRole('button', { name: 'New task' })).toBeNull();
    undo();
  });

  it('says the run on one line: its task and how many tasks are done, the whole line in its title', () => {
    bar();
    const line = screen.getByText('Run: Create a dashboard · Tasks done: 1 of 3');
    expect(line).toHaveAttribute('title', 'Run: Create a dashboard · Tasks done: 1 of 3');
  });

  it('adds the "This PC" line when it is given one (Live), and has none without', () => {
    bar({
      demo: null,
      mode: { kind: 'live', label: 'Live' },
      ledger: 'This PC: 48K tokens · about $0.62 at API prices',
    });
    expect(
      screen.getByText(
        'Run: Create a dashboard · Tasks done: 1 of 3 · This PC: 48K tokens · about $0.62 at API prices',
      ),
    ).toBeInTheDocument();
  });

  it('shows the tiles in the order the tasks came, owner and status, each titled with its task', () => {
    bar();
    const tiles = within(screen.getByRole('list', { name: 'Tasks' })).getAllByRole('listitem');
    expect(tiles.map((t) => t.textContent)).toEqual([
      'Designer · Done',
      'Frontend dev · In progress',
      'Backend dev · Todo',
    ]);
    expect(tiles.map((t) => t.getAttribute('title'))).toEqual([
      'Sketch the layout',
      'Build the cards',
      'Serve the numbers',
    ]);
  });

  it('shows five tiles at most: with more, four and "+N"', () => {
    const tasks = (n: number) =>
      withTasks(
        Array.from({ length: n }, (_, i): [AgentId, TaskStatus, string] => ['frontend', 'todo', `Task ${i}`]),
      );
    const { unmount } = bar({ office: tasks(5) });
    expect(within(screen.getByRole('list', { name: 'Tasks' })).getAllByRole('listitem')).toHaveLength(5);
    expect(screen.queryByText(/^\+\d/)).toBeNull();
    unmount();
    bar({ office: tasks(7) });
    const tiles = within(screen.getByRole('list', { name: 'Tasks' })).getAllByRole('listitem');
    expect(tiles).toHaveLength(5);
    expect(tiles.at(-1)?.textContent).toBe('+3');
  });

  it('shows the task input in the demo until the run has its tasks, and sends what is typed', () => {
    const demo = controls();
    const { rerender } = bar({ office: INITIAL_OFFICE, demo });
    const input = screen.getByRole('textbox', { name: 'Task for the Lead/PM' });
    expect(screen.queryByText(/Tasks done/)).toBeNull();
    fireEvent.change(input, { target: { value: 'Build a login page' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(demo.onSend).toHaveBeenCalledWith('Build a login page');
    rerender(
      <TopBar
        version="4.0.0"
        mode={{}}
        office={three}
        runText="Build a login page"
        ledger={null}
        demo={demo}
      />,
    );
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByText('Run: Build a login page · Tasks done: 1 of 3')).toBeInTheDocument();
  });

  describe('nothing is lost when what you were using goes (v4.1)', () => {
    const top = (props: Partial<Parameters<typeof TopBar>[0]> = {}) => (
      <TopBar
        version="4.1.0"
        mode={{ kind: 'demo', label: 'Demo' }}
        office={INITIAL_OFFICE}
        runText={null}
        ledger={null}
        demo={controls()}
        {...props}
      />
    );
    const field = () => screen.queryByRole('textbox');
    const focus = (el: HTMLElement) => act(() => el.focus());

    it('the wide input keeps its draft and the focus when the first task arrives, and still sends', () => {
      const { rerender } = render(top());
      const input = field()!;
      focus(input);
      fireEvent.change(input, { target: { value: 'Build a lo' } });
      const demo = controls();
      rerender(top({ office: three, demo }));
      expect(field()).toBe(input);
      expect(input).toHaveValue('Build a lo');
      expect(input).toHaveFocus();
      act(() => fireEvent.click(screen.getByRole('button', { name: 'Send' })));
      expect(demo.onSend).toHaveBeenCalledWith('Build a lo');
      expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
      expect(field()).toBeNull();
    });

    it('text alone holds it, and so does the focus alone, on Send too', () => {
      const { rerender } = render(top());
      fireEvent.change(field()!, { target: { value: 'a' } });
      rerender(top({ office: three }));
      expect(field()).toHaveValue('a');
      focus(field()!);
      fireEvent.change(field()!, { target: { value: '' } });
      expect(field()).not.toBeNull();
      focus(screen.getByRole('button', { name: 'Send' }));
      expect(field()).not.toBeNull();
      focus(screen.getByRole('button', { name: 'Restart' }));
      expect(field()).toBeNull();
      expect(screen.getByText(/Tasks done: 1 of 3/)).toBeInTheDocument();
    });

    it('stays while the whole window loses the focus, the field still the active element', () => {
      const { rerender } = render(top());
      focus(field()!);
      rerender(top({ office: three }));
      fireEvent.blur(field()!);
      expect(field()).not.toBeNull();
    });

    it('Esc lets it go once there are tasks, the focus to the run; before, Esc is not its business', () => {
      const { rerender } = render(top());
      focus(field()!);
      fireEvent.change(field()!, { target: { value: 'a' } });
      // true: nobody called preventDefault
      expect(fireEvent.keyDown(field()!, { key: 'Escape' })).toBe(true);
      expect(field()).toHaveValue('a');
      rerender(top({ office: three }));
      act(() => void fireEvent.keyDown(field()!, { key: 'Escape' }));
      expect(field()).toBeNull();
      expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
    });

    it('not touched, it goes with the first task and does not come back, and moves no focus', () => {
      const { rerender } = render(top());
      rerender(top({ office: three }));
      expect(field()).toBeNull();
      expect(document.body).toHaveFocus();
    });

    it.each([360, 1440])('"Play demo" gives the focus to Pause, at %i px', (width) => {
      const undo = stubLayout(width, 800);
      const live = { demo: null, onPlayDemo: vi.fn() };
      const { rerender } = render(top(live));
      const play = screen.getByRole('button', { name: 'Play demo' });
      focus(play);
      fireEvent.click(play);
      expect(live.onPlayDemo).toHaveBeenCalledOnce();
      rerender(top());
      expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
      undo();
    });

    it.each([
      ['Back to live', 360],
      ['Back to live', 1440],
      ['Go live', 360],
      ['Go live', 1440],
    ] as const)('"%s" gives the focus to "Play demo" once it is there, at %i px', (name, width) => {
      const undo = stubLayout(width, 800);
      const pressed = vi.fn();
      const demo = { ...controls(), [name === 'Go live' ? 'onGoLive' : 'onBackToLive']: pressed };
      const { rerender } = render(top({ demo }));
      focus(screen.getByRole('button', { name }));
      fireEvent.click(screen.getByRole('button', { name }));
      expect(pressed).toHaveBeenCalledOnce();
      // the hall is asked first: no button yet
      rerender(top({ demo: null }));
      rerender(top({ demo: null, onPlayDemo: vi.fn(), onTeam: vi.fn() }));
      expect(screen.getByRole('button', { name: 'Play demo' })).toHaveFocus();
      undo();
    });

    it('"Go live" leaves the focus alone when you moved on while the hall was asked', () => {
      const demo = { ...controls(), onGoLive: vi.fn() };
      const rooms = { open: false, controls: 'rail', onToggle: vi.fn() };
      const { rerender } = render(top({ demo, rooms }));
      fireEvent.click(screen.getByRole('button', { name: 'Go live' }));
      rerender(top({ demo: null, rooms }));
      focus(screen.getByRole('button', { name: 'Rooms' }));
      rerender(top({ demo: null, rooms, onPlayDemo: vi.fn() }));
      expect(screen.getByRole('button', { name: 'Rooms' })).toHaveFocus();
    });

    // Seen now and then in Chromium with the keep drawing (23 Dec): the press came after a render had committed and
    // before its effects ran, and those took the focus request while Pause was still there.
    it('hands it over on a busy page too, a press landing right after another render', async () => {
      const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
      let again = () => {};
      const pressed = vi.fn();
      function Page() {
        const [n, setN] = useState(0);
        const [status, setStatus] = useState<RunStatus>('playing');
        again = () => setN(1);
        useLayoutEffect(() => {
          if (n === 0) return;
          queueMicrotask(() => {
            pressed();
            screen.getByRole('button', { name: 'Pause' }).click();
          });
        }, [n]);
        return top({ demo: { ...controls(status), onPause: () => setStatus('paused') } });
      }
      render(<Page />);
      screen.getByRole('button', { name: 'Pause' }).focus();
      act.IS_REACT_ACT_ENVIRONMENT = false;
      try {
        again();
        await vi.waitFor(() => expect(screen.getByRole('button', { name: 'Pause' })).toBeDisabled());
        await new Promise((done) => setTimeout(done, 20));
      } finally {
        act.IS_REACT_ACT_ENVIRONMENT = true;
      }
      expect(pressed).toHaveBeenCalledOnce();
      expect(screen.getByRole('button', { name: 'Play' })).toHaveFocus();
    });

    it('Play and Pause, each dead once pressed, hand the focus to the other', () => {
      const { rerender } = render(top());
      focus(screen.getByRole('button', { name: 'Pause' }));
      fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
      rerender(top({ demo: controls('paused') }));
      expect(screen.getByRole('button', { name: 'Play' })).toHaveFocus();
      fireEvent.click(screen.getByRole('button', { name: 'Play' }));
      rerender(top());
      expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
    });
  });

  it('has no task input in Live, even before there are tasks', () => {
    bar({ demo: null, office: INITIAL_OFFICE, runText: null });
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('has no run line with nothing to say, and counts the tasks only once there are some (Dima, 20 Nov)', () => {
    const live = { demo: null, office: INITIAL_OFFICE, mode: { kind: 'live', label: 'Live' } };
    const { container, unmount } = bar({ ...live, runText: null });
    expect(container.querySelector('.hud-run-line')).toBeNull();
    expect(screen.queryByText(/Tasks done/)).toBeNull();
    unmount();
    // a run the Lead is still planning: its task, and no count yet
    const planning = bar({ ...live, runText: 'Build a login page' });
    expect(planning.container.querySelector('.hud-run-line')).toHaveTextContent(/^Run: Build a login page$/);
    planning.unmount();
    // the "This PC" line says something even before a run
    bar({ ...live, runText: null, ledger: 'This PC: 48K tokens · about $0.62 at API prices' });
    expect(screen.getByText('This PC: 48K tokens · about $0.62 at API prices')).toHaveClass('hud-run-line');
    expect(screen.queryByText(/Tasks done/)).toBeNull();
  });

  describe('on a phone (under 48rem, Dima, 20 Nov)', () => {
    let undo: () => void = () => {};
    afterEach(() => undo());
    const before = (a: Node, b: Node) =>
      expect(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const rooms = { open: false, controls: 'rail', onToggle: vi.fn() };

    it('has no tiles, the run line counting the tasks first, and the run after the buttons, as on screen', () => {
      undo = stubLayout(400, 800);
      bar({
        demo: null,
        mode: { kind: 'live', label: 'Live' },
        onPlayDemo: vi.fn(),
        onTeam: vi.fn(),
        rooms,
      });
      expect(screen.queryByRole('list', { name: 'Tasks' })).toBeNull();
      // the count first, so the line's cut never takes it
      const line = screen.getByText('Tasks done: 1 of 3 · Run: Create a dashboard');
      before(screen.getByRole('heading', { level: 1 }), screen.getByRole('button', { name: 'Rooms' }));
      before(
        screen.getByRole('button', { name: 'Rooms' }),
        screen.getByRole('button', { name: 'Play demo' }),
      );
      before(screen.getByRole('button', { name: 'Team' }), line);
    });

    it('has the task input behind "New task", which opens it in place of the controls (4.0.1)', () => {
      undo = stubLayout(400, 800);
      const demo = controls();
      bar({ office: INITIAL_OFFICE, demo, rooms });
      expect(screen.queryByRole('textbox')).toBeNull();
      const group = screen.getByRole('group', { name: 'Demo run' });
      const newTask = within(group).getByRole('button', { name: 'New task' });
      // the last of the controls, after Restart
      before(within(group).getByRole('button', { name: 'Restart' }), newTask);
      fireEvent.click(newTask);
      // the controls make room: the field, Send and its close button, the focus in the field
      const input = screen.getByRole('textbox', { name: 'Task for the Lead/PM' });
      expect(input).toHaveFocus();
      expect(screen.queryByRole('group', { name: 'Demo run' })).toBeNull();
      expect(screen.queryByRole('button', { name: 'Rooms' })).toBeNull();
      before(input, screen.getByRole('button', { name: 'Send' }));
      before(
        screen.getByRole('button', { name: 'Send' }),
        screen.getByRole('button', { name: 'Close the task input' }),
      );
      // Esc closes it, and the focus goes back to "New task"
      fireEvent.keyDown(input, { key: 'Escape' });
      expect(screen.queryByRole('textbox')).toBeNull();
      expect(screen.getByRole('button', { name: 'New task' })).toHaveFocus();
      // and so does its close button
      fireEvent.click(screen.getByRole('button', { name: 'New task' }));
      fireEvent.click(screen.getByRole('button', { name: 'Close the task input' }));
      expect(screen.queryByRole('textbox')).toBeNull();
      expect(screen.getByRole('button', { name: 'New task' })).toHaveFocus();
      // sending sends it and closes the field
      fireEvent.click(screen.getByRole('button', { name: 'New task' }));
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Build a login page' } });
      fireEvent.click(screen.getByRole('button', { name: 'Send' }));
      expect(demo.onSend).toHaveBeenCalledWith('Build a login page');
      expect(screen.queryByRole('textbox')).toBeNull();
      // the focus on the run's own button (2 Dec): New task goes when the run's first task arrives
      expect(screen.getByRole('button', { name: 'New task' })).not.toHaveFocus();
      expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
    });

    describe('the open task input (Dima, 2 Dec)', () => {
      const top = (props: Partial<Parameters<typeof TopBar>[0]> = {}) => (
        <TopBar
          version="4.0.1"
          mode={{ kind: 'demo', label: 'Demo' }}
          office={INITIAL_OFFICE}
          runText={null}
          ledger={null}
          demo={controls()}
          rooms={rooms}
          {...props}
        />
      );
      /** A phone, "New task" pressed before the run has its tasks, a draft typed. */
      const writing = () => {
        undo = stubLayout(360, 800);
        const { rerender } = render(top());
        fireEvent.click(screen.getByRole('button', { name: 'New task' }));
        fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Build a lo' } });
        return rerender;
      };

      it("stays open when the run's first task arrives, the draft and the focus with it, and still sends", () => {
        const rerender = writing();
        const input = screen.getByRole('textbox');
        const demo = controls();
        rerender(top({ office: three, demo }));
        expect(screen.getByRole('textbox')).toBe(input);
        expect(input).toHaveValue('Build a lo');
        expect(input).toHaveFocus();
        expect(screen.queryByRole('group', { name: 'Demo run' })).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'Send' }));
        expect(demo.onSend).toHaveBeenCalledWith('Build a lo');
        expect(screen.queryByRole('textbox')).toBeNull();
      });

      it.each(['Esc', 'its close button'])(
        'closed by %s with tasks there, stays closed after Restart',
        (by) => {
          const rerender = writing();
          const demo = controls();
          rerender(top({ office: three, demo }));
          if (by === 'Esc') fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
          else fireEvent.click(screen.getByRole('button', { name: 'Close the task input' }));
          expect(screen.queryByRole('textbox')).toBeNull();
          fireEvent.click(screen.getByRole('button', { name: 'Restart' }));
          expect(demo.onRestart).toHaveBeenCalledOnce();
          // the restarted run has no tasks yet: "New task" is there again, its input isn't
          rerender(top({ demo }));
          expect(screen.getByRole('button', { name: 'New task' })).toBeInTheDocument();
          expect(screen.queryByRole('textbox')).toBeNull();
        },
      );

      it.each([
        ['playing', 'Pause'],
        ['paused', 'Play'],
        // Play is disabled then, so it can't take the focus
        ['ended', 'Restart'],
      ] as const)('closed with tasks there and the run %s, gives the focus to %s', (status, name) => {
        const rerender = writing();
        rerender(top({ office: three, demo: controls(status) }));
        fireEvent.click(screen.getByRole('button', { name: 'Close the task input' }));
        expect(screen.queryByRole('button', { name: 'New task' })).toBeNull();
        expect(screen.getByRole('button', { name })).toHaveFocus();
      });

      it('sent, gives the focus to Pause, which keeps it when the first task arrives', () => {
        const rerender = writing();
        fireEvent.click(screen.getByRole('button', { name: 'Send' }));
        expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
        rerender(top({ office: three }));
        expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
      });

      it.each([
        ['playing', 'Pause'],
        ['paused', 'Play'],
        ['ended', 'Restart'],
      ] as const)(
        'New task, focused when the first task takes it away, the run %s, gives the focus to %s',
        (status, name) => {
          const rerender = writing();
          fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
          expect(screen.getByRole('button', { name: 'New task' })).toHaveFocus();
          // an update that keeps it leaves the focus on it
          rerender(top());
          expect(screen.getByRole('button', { name: 'New task' })).toHaveFocus();
          rerender(top({ office: three, demo: controls(status) }));
          expect(screen.queryByRole('button', { name: 'New task' })).toBeNull();
          expect(screen.getByRole('button', { name })).toHaveFocus();
        },
      );

      it('New task, not focused when the first task takes it away, moves no focus', () => {
        const rerender = writing();
        fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
        screen.getByRole('button', { name: 'Rooms' }).focus();
        rerender(top({ office: three }));
        expect(screen.getByRole('button', { name: 'Rooms' })).toHaveFocus();
      });

      it("goes with the demo, and doesn't come back with it", () => {
        const rerender = writing();
        rerender(top({ demo: null }));
        expect(screen.queryByRole('textbox')).toBeNull();
        rerender(top());
        expect(screen.getByRole('button', { name: 'New task' })).toBeInTheDocument();
        expect(screen.queryByRole('textbox')).toBeNull();
      });

      it("goes with the phone's layout, and doesn't come back with it", () => {
        const rerender = writing();
        undo();
        undo = stubLayout(800, 800);
        rerender(top({ office: three }));
        expect(screen.queryByRole('textbox')).toBeNull();
        undo();
        undo = stubLayout(360, 800);
        rerender(top());
        expect(screen.getByRole('button', { name: 'New task' })).toBeInTheDocument();
        expect(screen.queryByRole('textbox')).toBeNull();
      });
    });

    it('has no "New task" once the run has its tasks, nor in a wider window, where the input shows as before', () => {
      undo = stubLayout(400, 800);
      const { unmount } = bar({ rooms });
      expect(screen.queryByRole('button', { name: 'New task' })).toBeNull();
      unmount();
      undo();
      undo = stubLayout(800, 800);
      bar({ office: INITIAL_OFFICE, rooms });
      expect(screen.queryByRole('button', { name: 'New task' })).toBeNull();
      expect(screen.getByRole('textbox', { name: 'Task for the Lead/PM' })).toBeInTheDocument();
    });

    it('has Play and Pause as one button, the one that works now (4.0.1)', () => {
      undo = stubLayout(320, 480);
      const playing = controls('playing');
      const { unmount } = bar({ demo: playing, rooms });
      expect(screen.queryByRole('button', { name: 'Play' })).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
      expect(playing.onPause).toHaveBeenCalledOnce();
      unmount();
      const paused = controls('paused');
      const second = bar({ demo: paused, rooms });
      expect(screen.queryByRole('button', { name: 'Pause' })).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Play' }));
      expect(paused.onPlay).toHaveBeenCalledOnce();
      second.unmount();
      // a run that has ended can't play on: Restart starts it again
      bar({ demo: controls('ended'), rooms });
      expect(screen.getByRole('button', { name: 'Play' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Restart' })).toBeEnabled();
    });

    it('has Rooms as an icon there, named, and in words in a wider window (4.0.1)', () => {
      undo = stubLayout(320, 480);
      const { unmount } = bar({ rooms });
      const icon = screen.getByRole('button', { name: 'Rooms' });
      expect(icon).toHaveTextContent(/^$/);
      expect(icon).toHaveAttribute('title', 'Rooms');
      expect(icon).toHaveAttribute('aria-expanded', 'false');
      expect(icon.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      unmount();
      undo();
      undo = stubLayout(800, 800);
      bar({ rooms });
      expect(screen.getByRole('button', { name: 'Rooms' })).toHaveTextContent(/^Rooms$/);
    });

    it('keeps the tiles and the run before the controls in a wider window', () => {
      undo = stubLayout(800, 800);
      bar({ demo: null, onPlayDemo: vi.fn(), rooms });
      expect(screen.getByRole('list', { name: 'Tasks' })).toBeInTheDocument();
      before(screen.getByText(/^Run: /), screen.getByRole('button', { name: 'Play demo' }));
    });

    it('shows "Back to live" and "Go live" as "Live" in the title\'s row, still named in full (Dima, 21 Nov; 4.0.1)', () => {
      undo = stubLayout(320, 480);
      const onBackToLive = vi.fn();
      const onGoLive = vi.fn();
      bar({ demo: { ...controls(), onBackToLive, onGoLive }, rooms });
      for (const [name, run] of [
        ['Back to live', onBackToLive],
        ['Go live', onGoLive],
      ] as const) {
        const button = screen.getByRole('button', { name });
        // the words on it are part of its name, so speaking what is seen works
        expect(button).toHaveTextContent(/^Live$/);
        expect(button).toHaveAttribute('title', name);
        // the word alone: the icon left the title's row no room
        expect(button.querySelector('svg')).toBeNull();
        // in the title's row, so before Rooms on screen and for the focus
        before(screen.getByRole('heading', { level: 1 }), button);
        before(button, screen.getByRole('button', { name: 'Rooms' }));
        fireEvent.click(button);
        expect(run).toHaveBeenCalledOnce();
      }
    });

    it("has the drawer's handle after Rooms, a disclosure saying what waits for you (Dima, 21 Nov)", () => {
      undo = stubLayout(320, 480);
      const onToggle = vi.fn();
      const { rerender } = bar({ rooms, activity: { open: false, unread: 2, controls: 'drawer', onToggle } });
      const handle = screen.getByRole('button', { name: 'Activity, 2 for you' });
      expect(handle).toHaveAttribute('aria-expanded', 'false');
      expect(handle).toHaveAttribute('aria-controls', 'drawer');
      // an icon and its count (4.0.1), the count a badge its name already says
      expect(handle.textContent).toBe('2');
      expect(handle.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(handle.querySelector('.hud-badge')).toHaveAttribute('aria-hidden', 'true');
      expect(handle).toHaveAttribute('title', 'Activity, 2 for you');
      before(screen.getByRole('button', { name: 'Rooms' }), handle);
      before(handle, screen.getByRole('group', { name: 'Demo run' }));
      fireEvent.click(handle);
      expect(onToggle).toHaveBeenCalledOnce();
      // open, it says so and stays, to close the drawer again
      rerender(
        <TopBar
          version="4.0.0"
          mode={{ kind: 'demo', label: 'Demo' }}
          office={three}
          runText="Create a dashboard"
          ledger={null}
          demo={controls()}
          rooms={rooms}
          activity={{ open: true, unread: 0, controls: 'drawer', onToggle }}
        />,
      );
      expect(screen.getByRole('button', { name: 'Activity' })).toHaveAttribute('aria-expanded', 'true');
    });

    it("has no handle of the drawer's in a wider window, where the drawer keeps its own", () => {
      undo = stubLayout(800, 800);
      bar({ rooms, activity: { open: false, unread: 2, controls: 'drawer', onToggle: vi.fn() } });
      expect(screen.queryByRole('button', { name: /^Activity/ })).toBeNull();
    });

    it('keeps "Back to live" and "Go live" in words in a wider window', () => {
      undo = stubLayout(800, 800);
      bar({ demo: { ...controls(), onBackToLive: vi.fn(), onGoLive: vi.fn() }, rooms });
      expect(screen.getByRole('button', { name: 'Back to live' })).toHaveTextContent(/^Back to live$/);
      expect(screen.getByRole('button', { name: 'Go live' })).toHaveTextContent(/^Go live$/);
    });
  });

  it("names the demo's four icon buttons, and disables them as the page does today", () => {
    const states: [RunStatus, boolean[]][] = [
      // Play, Pause, Next step, Restart: disabled?
      ['playing', [true, false, false, false]],
      ['paused', [false, true, true, false]],
      ['ended', [true, true, true, false]],
    ];
    for (const [status, disabled] of states) {
      const { unmount } = bar({ demo: controls(status) });
      const group = screen.getByRole('group', { name: 'Demo run' });
      const buttons = within(group).getAllByRole('button');
      expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual([
        'Play',
        'Pause',
        'Next step',
        'Restart',
      ]);
      expect(buttons.map((b) => b.getAttribute('title'))).toEqual(['Play', 'Pause', 'Next step', 'Restart']);
      expect(
        buttons.map((b) => (b as HTMLButtonElement).disabled),
        status,
      ).toEqual(disabled);
      unmount();
    }
  });

  it('runs each control it is given', () => {
    const demo = { ...controls('paused'), onBackToLive: vi.fn(), onGoLive: vi.fn() };
    bar({ demo });
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    fireEvent.click(screen.getByRole('button', { name: 'Restart' }));
    fireEvent.click(screen.getByRole('button', { name: 'Back to live' }));
    fireEvent.click(screen.getByRole('button', { name: 'Go live' }));
    expect(demo.onPlay).toHaveBeenCalledOnce();
    expect(demo.onRestart).toHaveBeenCalledOnce();
    expect(demo.onBackToLive).toHaveBeenCalledOnce();
    expect(demo.onGoLive).toHaveBeenCalledOnce();
  });

  it('offers "Back to live" and "Go live" only where it is given them', () => {
    bar();
    expect(screen.queryByRole('button', { name: 'Back to live' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Go live' })).toBeNull();
  });

  it('in Live, "Play demo" and "Team" where it is given them, and no demo controls', () => {
    const onPlayDemo = vi.fn();
    const onTeam = vi.fn();
    bar({ demo: null, mode: { kind: 'live', label: 'Live' }, onPlayDemo, onTeam });
    expect(screen.queryByRole('group', { name: 'Demo run' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Play demo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Team' }));
    expect(onPlayDemo).toHaveBeenCalledOnce();
    expect(onTeam).toHaveBeenCalledOnce();
  });

  it('in a narrow window, a Rooms button that shows and hides the rooms, where it is given one', () => {
    const onToggle = vi.fn();
    const { rerender } = bar();
    expect(screen.queryByRole('button', { name: 'Rooms' })).toBeNull();
    rerender(
      <TopBar
        version="4.0.0"
        mode={{}}
        office={three}
        runText={null}
        ledger={null}
        demo={null}
        rooms={{ open: true, controls: 'rail', onToggle }}
      />,
    );
    const rooms = screen.getByRole('button', { name: 'Rooms' });
    expect(rooms).toHaveAttribute('aria-expanded', 'true');
    expect(rooms).toHaveAttribute('aria-controls', 'rail');
    fireEvent.click(rooms);
    expect(onToggle).toHaveBeenCalledOnce();
  });
});
