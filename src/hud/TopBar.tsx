import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type Ref,
  type RefObject,
} from 'react';
import { agentById } from '../office/roster';
import { STATE_STYLE } from '../office/states';
import { STATUS_CHIP } from '../office/tasks';
import { TaskBar } from '../page/TaskBar';
import { doneCount, type OfficeState } from '../state/office';
import { activityLabel } from './activityLabel';
import { usePhone } from './phone';

export type RunStatus = 'playing' | 'paused' | 'ended';

/** The demo's controls, or null in Live. `onBackToLive` and `onGoLive` only where a hall answered. */
export type DemoControls = {
  status: RunStatus;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onRestart: () => void;
  /** Absent while a saved run replays (v5.1): it takes no task. */
  onSend?: (task: string) => void;
  onBackToLive?: () => void;
  onGoLive?: () => void;
};

type Props = {
  version: string;
  /** The mode chip: `kind` picks its colours. None while the health check is out. */
  mode: { kind?: string; label?: string };
  office: OfficeState;
  runText: string | null;
  /** Live only: the "This PC" line, already in words. */
  ledger: string | null;
  demo: DemoControls | null;
  /** Live: "Play demo" and "Team", where the page offers them today. */
  onPlayDemo?: () => void;
  onTeam?: () => void;
  /** A task's tile (v5.3): opens that task, or null for them all. */
  onTask?: (id: string | null) => void;
  /** The menu (rooms, light, view): the disclosure button that shows and hides the rail, at every width from v5.1. */
  rooms?: {
    open: boolean;
    controls: string;
    onToggle: () => void;
    buttonRef?: Ref<HTMLButtonElement>;
  };
  /** The drawer's handle, which on a phone lives here (Dima, 21 Nov): a disclosure, as Rooms is. */
  activity?: {
    open: boolean;
    unread: number;
    controls: string;
    onToggle: () => void;
    buttonRef?: Ref<HTMLButtonElement>;
  };
  /** A phone's open task input, where Rooms and Activity are hidden: what gives the focus back to them gives it this. */
  taskField?: RefObject<HTMLInputElement | null>;
};

/** Today's dashboard: up to 5 tiles, or 4 and "+N" when there are more. */
export const MAX_TILES = 5;

/** Demo in the thinking chip's colours, Live in the done chip's, Offline and Ended muted (the class's own). */
const MODE_CHIP: Record<string, { bg: string; text: string } | undefined> = {
  demo: STATE_STYLE.thinking,
  live: STATE_STYLE.done,
};

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

const ICONS = {
  play: <path d="M4 2.5v11l9-5.5z" fill="currentColor" />,
  pause: (
    <>
      <rect x="3.5" y="2.5" width="3" height="11" fill="currentColor" />
      <rect x="9.5" y="2.5" width="3" height="11" fill="currentColor" />
    </>
  ),
  next: (
    <>
      <path d="M2.5 2.5v11l8-5.5z" fill="currentColor" />
      <rect x="11" y="2.5" width="2.5" height="11" fill="currentColor" />
    </>
  ),
  restart: (
    <path
      d="M8 2.5a5.5 5.5 0 1 1-5.2 3.7M2.5 2.5v3.8h3.8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // a phone's own (4.0.1): the menu, the activity as a list, a new task, and closing its input
  menu: (
    <path
      d="M2.5 4h11M2.5 8h11M2.5 12h11"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  ),
  activity: (
    <>
      <path
        d="M6 4h7.5M6 8h7.5M6 12h7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="2.8" cy="4" r="1.1" fill="currentColor" />
      <circle cx="2.8" cy="8" r="1.1" fill="currentColor" />
      <circle cx="2.8" cy="12" r="1.1" fill="currentColor" />
    </>
  ),
  add: (
    <path d="M8 2.5v11M2.5 8h11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  ),
  close: (
    <path
      d="M3.5 3.5l9 9M12.5 3.5l-9 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  ),
};

/**
 * "Back to live" and "Go live": on a phone the word "Live" alone, in the title's row, still named in full (Dima, 21 Nov:
 * the word and the full name; 4.0.1: no icon, which left the title's row no room at 320 and 400 px).
 */
function LiveButton({ label, phone, onClick }: { label: string; phone: boolean; onClick: () => void }) {
  return phone ? (
    <button type="button" className="hud-button hud-live" aria-label={label} title={label} onClick={onClick}>
      Live
    </button>
  ) : (
    <button type="button" className="hud-button" onClick={onClick}>
      {label}
    </button>
  );
}

function IconButton({
  label,
  icon,
  onClick,
  disabled,
  buttonRef,
}: {
  label: string;
  icon: keyof typeof ICONS;
  onClick: () => void;
  disabled?: boolean;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="hud-button hud-icon"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
    >
      <Icon>{ICONS[icon]}</Icon>
    </button>
  );
}

/**
 * The HUD's top bar (4d.2): the title and its chips, then the run (its line and tiles, or before a demo run has its
 * tasks the task input), then the controls. The run line is one line: what it can't show it cuts, and says whole in its
 * title. It counts the tasks only once there are some, and isn't there when it has nothing to say (Dima, 20 Nov: no
 * "Tasks done: 0 of 0"). Tiles keep the order the tasks came in; each one's title is its task's. On a phone (under
 * 48rem, Dima, 20 Nov) the title and chips are row one, then Rooms, the drawer's Activity button (21 Nov) and the
 * controls, wrapping as they need, and the run last, with no tiles (the run line counts the tasks, the drawer's board
 * has them); the run comes last in the page too, so what a screen reader reads, and the order the focus takes, is the
 * order on screen.
 */
export function TopBar({
  version,
  mode,
  office,
  runText,
  ledger,
  demo,
  onPlayDemo,
  onTeam,
  onTask,
  rooms,
  activity,
  taskField,
}: Props) {
  const { tasks } = office;
  const phone = usePhone();
  const said = runText ? `Run: ${runText}` : null;
  const count = tasks.length > 0 ? `Tasks done: ${doneCount(office)} of ${tasks.length}` : null;
  // on a phone the count comes first, so the line's cut never takes it
  const line = (phone ? [count, said, ledger] : [said, count, ledger]).filter(Boolean).join(' · ');
  const shown = tasks.length > MAX_TILES ? tasks.slice(0, MAX_TILES - 1) : tasks;
  const more = tasks.length - shown.length;
  const chip = mode.kind ? MODE_CHIP[mode.kind] : undefined;
  const playing = demo?.status === 'playing';
  // On a phone the demo's task input waits behind "New task" and opens in place of the controls (4.0.1, Dima's brief:
  // the bar at 7.5rem or less). Its button, Esc and sending close it, never the run's first task arriving (Dima, 2 Dec).
  const canWrite = phone && demo?.onSend !== undefined;
  const asking = canWrite && tasks.length === 0;
  const [writing, setWriting] = useState(false);
  // it goes with the phone's layout or the demo, and doesn't come back with them
  if (writing && !canWrite) setWriting(false);
  const open = writing && canWrite;
  // Wider than a phone the input is in the bar until the run has its tasks, and then as long as it holds text or the
  // focus (Dima, 2 Dec; v4.1): a draft never goes because a task arrived. Esc lets it go, and so does sending.
  const [holding, setHolding] = useState(false);
  const inBar = demo?.onSend !== undefined && !phone && (tasks.length === 0 || holding);
  // Where the focus goes when what had it goes (Dima, 2 Dec), never nowhere: closing the input gives it to "New task" if
  // it is there, else to the run: Play or Pause, or Restart once the run has ended (Play is disabled then and can't take
  // it). Sending gives it to the run at once, and so does "New task" when the run's first task takes it away.
  const newTask = useRef<HTMLButtonElement | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const focusNext = useRef<'new-task' | 'run' | 'live' | null>(null);
  // "Play demo", "Back to live" and "Go live" go when pressed (v4.1): the run's button takes the focus, or "Play demo",
  // which "Go live" waits for until the hall has answered.
  const playDemo = useRef<HTMLButtonElement>(null);
  const newTaskRef = useCallback((button: HTMLButtonElement) => {
    newTask.current = button;
    return () => {
      newTask.current = null;
      if (document.activeElement === button) focusNext.current = 'run';
    };
  }, []);
  const closeWriting = () => {
    setWriting(false);
    focusNext.current = 'new-task';
  };
  // a layout effect, in the same commit: an earlier render's effect, still waiting on a busy page, took the request before
  // the buttons had changed, and the focus was lost now and then (seen in Chromium, 23 Dec)
  useLayoutEffect(() => {
    const to = focusNext.current;
    if (to === 'live' && !demo && !playDemo.current) return;
    focusNext.current = null;
    if (!to) return;
    if (to === 'live') {
      // only a focus that fell on nothing: you may have moved on while the hall was asked
      if (document.activeElement === document.body) playDemo.current?.focus();
      return;
    }
    const run = toggle.current?.disabled ? restart.current : toggle.current;
    ((to === 'new-task' && newTask.current) || run)?.focus();
  });

  const toLive = (action: () => void) => () => {
    focusNext.current = 'live';
    action();
  };
  const backToLive = demo?.onBackToLive && toLive(demo.onBackToLive);
  const goLive = demo?.onGoLive && toLive(demo.onGoLive);

  const run = (
    <div className="hud-run">
      {inBar ? (
        <TaskBar
          onSend={(task) => {
            demo.onSend?.(task);
            setHolding(false);
            focusNext.current = 'run';
          }}
          compact
          onHold={setHolding}
          onCancel={
            tasks.length > 0
              ? () => {
                  setHolding(false);
                  focusNext.current = 'run';
                }
              : undefined
          }
        />
      ) : (
        <>
          {line && (
            <p className="hud-run-line" title={line}>
              {line}
            </p>
          )}
          {tasks.length > 0 && !phone && (
            <ul className="hud-tiles" aria-label="Tasks">
              {shown.map((t) => {
                const status = STATUS_CHIP[t.status];
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      className="hud-chip hud-tile"
                      title={t.title}
                      aria-label={`${agentById(t.owner).name}, ${status.label}: ${t.title}. Open the task`}
                      style={{ background: status.bg, color: status.text }}
                      onClick={() => onTask?.(t.id)}
                    >
                      {agentById(t.owner).name} {t.status === 'done' ? '✓' : `· ${status.label}`}
                    </button>
                  </li>
                );
              })}
              {more > 0 && (
                <li>
                  <button
                    type="button"
                    className="hud-chip hud-more hud-tile"
                    aria-label={`${more} more tasks. Open the task board`}
                    onClick={() => onTask?.(null)}
                  >
                    +{more}
                  </button>
                </li>
              )}
            </ul>
          )}
        </>
      )}
    </div>
  );

  return (
    <>
      <div className="hud-brand">
        <h1>World of Agents</h1>
        <span className="hud-chip hud-version">v{version}</span>
        {mode.label && (
          <span
            className="hud-chip hud-mode"
            style={chip ? { background: chip.bg, color: chip.text } : undefined}
          >
            {mode.label}
          </span>
        )}
        {/* on a phone, at the title row's end */}
        {phone && backToLive && <LiveButton label="Back to live" phone onClick={backToLive} />}
        {phone && goLive && <LiveButton label="Go live" phone onClick={goLive} />}
      </div>
      {rooms && !open && (
        <button
          ref={rooms.buttonRef}
          type="button"
          className={phone ? 'hud-button hud-icon hud-rooms-button' : 'hud-button hud-rooms-button'}
          aria-expanded={rooms.open}
          aria-controls={rooms.controls}
          aria-label={phone ? 'Menu' : undefined}
          title={phone ? 'Menu' : undefined}
          onClick={rooms.onToggle}
        >
          <Icon>{ICONS.menu}</Icon>
          {!phone && 'Menu'}
        </button>
      )}
      {phone && activity && !open && (
        // an icon, its unread count a badge on its corner (4.0.1)
        <button
          ref={activity.buttonRef}
          type="button"
          className="hud-button hud-icon hud-activity"
          aria-expanded={activity.open}
          aria-controls={activity.controls}
          aria-label={activityLabel(activity.unread)}
          title={activityLabel(activity.unread)}
          onClick={activity.onToggle}
        >
          <Icon>{ICONS.activity}</Icon>
          {activity.unread > 0 && (
            <span className="hud-badge needs" aria-hidden="true">
              {activity.unread}
            </span>
          )}
        </button>
      )}
      {!phone && (
        <>
          <span className="hud-divider" aria-hidden="true" />
          {run}
        </>
      )}
      {demo && !open && (
        <div className="hud-controls">
          <div className="hud-group" role="group" aria-label="Demo run">
            {phone ? (
              // Play and Pause as one button on a phone (4.0.1): the one of the two that works now
              <IconButton
                label={playing ? 'Pause' : 'Play'}
                icon={playing ? 'pause' : 'play'}
                onClick={playing ? demo.onPause : demo.onPlay}
                disabled={demo.status === 'ended'}
                buttonRef={toggle}
              />
            ) : (
              // each goes dead when pressed: the focus goes to the other one (v4.1)
              <>
                <IconButton
                  label="Play"
                  icon="play"
                  onClick={() => {
                    demo.onPlay();
                    focusNext.current = 'run';
                  }}
                  disabled={demo.status !== 'paused'}
                  buttonRef={playing ? undefined : toggle}
                />
                <IconButton
                  label="Pause"
                  icon="pause"
                  onClick={() => {
                    demo.onPause();
                    focusNext.current = 'run';
                  }}
                  disabled={demo.status !== 'playing'}
                  buttonRef={playing ? toggle : undefined}
                />
              </>
            )}
            <IconButton
              label="Next step"
              icon="next"
              onClick={demo.onNext}
              disabled={demo.status !== 'playing'}
            />
            <IconButton label="Restart" icon="restart" onClick={demo.onRestart} buttonRef={restart} />
            {asking && (
              <IconButton
                label="New task"
                icon="add"
                onClick={() => setWriting(true)}
                buttonRef={newTaskRef}
              />
            )}
          </div>
          {!phone && backToLive && <LiveButton label="Back to live" phone={false} onClick={backToLive} />}
          {!phone && goLive && <LiveButton label="Go live" phone={false} onClick={goLive} />}
        </div>
      )}
      {open && demo && (
        <div className="hud-run hud-writing">
          <TaskBar
            onSend={(task) => {
              demo.onSend?.(task);
              setWriting(false);
              focusNext.current = 'run';
            }}
            compact
            autoFocus
            onCancel={closeWriting}
            fieldRef={taskField}
          />
          <IconButton label="Close the task input" icon="close" onClick={closeWriting} />
        </div>
      )}
      {(onPlayDemo || onTeam) && (
        <div className="hud-controls">
          {onPlayDemo && (
            <button
              ref={playDemo}
              type="button"
              className="hud-button"
              onClick={() => {
                focusNext.current = 'run';
                onPlayDemo();
              }}
            >
              Play demo
            </button>
          )}
          {onTeam && (
            <>
              <span className="hud-divider" aria-hidden="true" />
              <button type="button" className="hud-button" onClick={onTeam}>
                Team
              </button>
            </>
          )}
        </div>
      )}
      {phone && !open && run}
    </>
  );
}
