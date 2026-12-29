import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { AgentId } from './events/schema';
import { finalReport, shortLine, waitingAgents, whoIsWaiting, withoutMarkers } from './live/announce';
import { liveEnabled } from './live/hall';
import { useLiveHall, type LiveHall } from './live/useLiveHall';
import { AgentCard } from './hud/AgentCard';
import { AgentList } from './hud/AgentList';
import { Drawer, type DrawerTab } from './hud/Drawer';
import { HudStatus } from './hud/HudStatus';
import { BANNER_ROWS, NeedsYou, PHONE_ROWS } from './hud/NeedsYou';
import { drawerStartsOpen, saveDrawer } from './hud/drawerChoice';
import {
  LOW_KEY,
  MENU_KEY,
  SIMPLE_KEY,
  saveLight,
  saveOn,
  savedLight,
  savedOn,
  wasChosen,
} from './hud/keepChoices';
import { SimpleView } from './hud/SimpleView';
import { useInstall } from './hud/useInstall';
import type { Light } from './world/daylight';
import { NOTICE_KEY, askForNotices, useNotices } from './live/notices';
import { freeArea } from './hud/freeArea';
import { usePhone } from './hud/phone';
import { roomBadges, type View } from './hud/rooms';
import { RoomsRail } from './hud/RoomsRail';
import { TopBar, type RunStatus } from './hud/TopBar';
import { useBox } from './hud/useBox';
import { WorldLabels } from './hud/WorldLabels';
import type { FigureRooms, World } from './world/scene/world';
import { canDrawWorld } from './world/support';
import { WorldView } from './world/WorldView';
import { useStage } from './office/hall/useStage';
import { agentById } from './office/roster';
import { ActivityFeed } from './page/ActivityFeed';
import { ledgerText } from './page/ledgerText';
import { AgentPanel } from './page/AgentPanel';
import { reviewsOf } from './page/review';
import { ReviewBoard } from './page/ReviewBoard';
import { TaskBar } from './page/TaskBar';
import { TaskBoard } from './page/TaskBoard';
import type { OpenTask } from './page/TaskList';
import { TeamPage, type TeamSession } from './page/TeamPage';
import type { Replay } from './page/TeamRuns';
import type { Exchange } from './team/api';
import { replayScript } from './team/runs';
import { DEMO_TASK, KEEP_STEP_MS, STEP_MS, demoRun } from './script/demoRun';
import { createPlayer, type Player } from './script/player';
import { INITIAL_OFFICE, doneCount, officeReducer, type OfficeState } from './state/office';
import { VERSION } from './version';

/** The hosted demo (VITE_LIVE=false) has no hall to find, so it says where to go next. The last word is the link. */
const HOSTED_STATUS =
  'Demo · scripted run with no AI calls. To watch your own Claude Code sessions (Max or higher), see the';
const REPO_URL = 'https://github.com/kremendev/world-of-agents';
/** Live's generic line, the one the HUD leaves out while a run has tasks. */
const LIVE_NOTE = 'Live · Type your task in Claude Code. The hall only watches.';

/** The mode badge and what the status line says. No badge while the health check is out: a second at most. */
const isNarrow = () => window.matchMedia('(max-width: 70rem)').matches;

function modeOf(hall: LiveHall, demo: boolean, office: OfficeState, replay: boolean) {
  if (replay)
    return { kind: 'demo', label: 'Replay', status: 'Replay · a run you saved, its waits cut short' };
  if (demo) {
    const status = !liveEnabled()
      ? `${HOSTED_STATUS} README`
      : hall.status !== 'no-hall'
        ? 'Demo · the hall keeps watching Claude Code'
        : hall.hallFound
          ? 'Demo · the hall is running'
          : 'Demo · a scripted run';
    return { kind: 'demo', label: 'Demo', status };
  }
  if (hall.status === 'checking') return { status: 'Looking for the hall' };
  if (hall.status === 'offline') {
    return { kind: 'offline', label: 'Hall offline, reconnecting', status: 'Hall offline · reconnecting' };
  }
  if (office.sessionEnded) {
    return { kind: 'ended', label: 'Session ended', status: 'Session ended · waiting for the next one' };
  }
  // A restarted hall knows nothing of the run before it: said until the next prompt starts a run it has whole.
  const status = hall.restarted
    ? 'Live · Hall restarted. Earlier events are gone.'
    : office.awaitingPrompt
      ? 'Lead/PM is waiting for your next message in Claude Code'
      : LIVE_NOTE;
  return { kind: 'live', label: 'Live', status };
}

/** `teamSession`: the team editor's key from the address, exchanged before React rendered (main.tsx), or null. */
export default function App({ teamSession = null }: { teamSession?: Promise<Exchange> | null } = {}) {
  const hall = useLiveHall();
  const [watchingDemo, setWatchingDemo] = useState(false);
  // The scripted run: the whole page when no hall answered, or on request while one does.
  const demo = hall.status === 'no-hall' || watchingDemo;

  // v5.1: a saved run played in the demo's place, with its controls; null for the scripted run.
  const [replay, setReplay] = useState<Replay | null>(null);
  const [demoOffice, setDemoOffice] = useState(INITIAL_OFFICE);
  const [runStatus, setRunStatus] = useState<RunStatus>('playing');
  // Goes up on every restart; the hall puts everyone back at their rest spots when it changes.
  const [run, setRun] = useState(0);
  const [task, setTask] = useState(DEMO_TASK);
  // Where the browser can draw the Forge Keep, the page is a HUD over it from its first paint (Dima, 20 Nov); the
  // classic layout and its 2D hall come back only when the world fails to load or loses its context for good.
  const [drawsWorld] = useState(canDrawWorld);
  const [fellBack, setFellBack] = useState(false);
  const hud = drawsWorld && !fellBack;
  // v5.1: the run without the 3D keep (SimpleView), the viewer's choice; the world is never loaded while it is on
  const [simple, setSimple] = useState(() => savedOn(SIMPLE_KEY));
  // the demo's pace: the Forge Keep's walks are long, so where it can draw, each step lasts long enough for them
  const [stepMs] = useState(() => (drawsWorld && !simple ? KEEP_STEP_MS : STEP_MS));
  // the demo's "Next step" (Dima, 18 Nov): the figures land where they are going, and the run moves on a step
  const [skips, setSkips] = useState(0);
  const [selected, setSelected] = useState<AgentId>('lead');
  const [feedAgent, setFeedAgent] = useState<AgentId | null>(null);
  // The review board: closed, or open at a review (`at`) or at its heading (null). `n` counts openings, and the board
  // mounts anew for each, so each opening puts the focus where it asks.
  const [board, setBoard] = useState<{ at: number | null; n: number } | null>(null);
  // What opened it, for the focus to go back to, and whether a close asked for that (another agent's click doesn't).
  const opener = useRef<HTMLElement | null>(null);
  const focusBack = useRef(false);
  // The Team page (v3.6): its own view, at once when the address carried a key (v3.4c), and where the page stands with
  // the hall. The hall view stays mounted behind it, hidden, so the walks, the feed and the hall's connection carry on.
  const [teamOpen, setTeamOpen] = useState(teamSession !== null);
  const [teamState, setTeamState] = useState<TeamSession>(teamSession ? 'checking' : 'none');
  const sideOpen = board !== null;
  const activityHeading = useRef<HTMLHeadingElement>(null);
  const player = useRef<Player | null>(null);
  const stage = useStage();
  // The Forge Keep once it is on screen (4d). Until then the HUD works but for what needs the world: the rooms, Cutaway,
  // Follow and the name tags.
  const [world, setWorld] = useState<World | null>(null);
  const ready = world !== null;
  const box = useBox(stage.ref, hud);
  // where the world says each figure is (or is going), idle life included, for the rooms rail's counts
  const [figureRooms, setFigureRooms] = useState<FigureRooms | null>(null);
  useEffect(() => world?.onRooms(setFigureRooms), [world]);
  // The view the rooms rail shows as pressed (4d.3): the camera starts on the whole keep; a hand move clears it.
  const [view, setView] = useState<View | null>('overview');
  const [cutaway, setCutaway] = useState(false);
  // the light by the viewer's clock, and lighter drawing for weak graphics (4.2): their last choices, told to each world
  const [light, setLight] = useState(savedLight);
  useEffect(() => world?.setLight(light), [world, light]);
  const chooseLight = (next: Light) => {
    saveLight(next);
    setLight(next);
  };
  // desktop notifications (5.0), Live only: a press asks the browser first, and a refusal leaves them off
  const [notices, setNotices] = useState(() => savedOn(NOTICE_KEY));
  useNotices(hall.office, { on: notices && !demo, hushed: hall.hushed });
  const toggleNotices = async () => {
    const on = !notices && (await askForNotices());
    saveOn(NOTICE_KEY, on);
    setNotices(on);
  };
  const [low, setLow] = useState(() => savedOn(LOW_KEY));
  useEffect(() => world?.setLow(low), [world, low]);
  const toggleLow = () => {
    saveOn(LOW_KEY, !low);
    setLow(!low);
  };
  // v5.1: a keep that draws too slowly turns Low detail on by itself, unless you chose one way before, and says so once
  // with Simple view beside it. That switch isn't kept: the next visit measures again.
  const [slow, setSlow] = useState(false);
  useEffect(
    () =>
      world?.onSlow(() => {
        if (!wasChosen(LOW_KEY)) setLow(true);
        setSlow(true);
      }),
    [world],
  );
  const slowSaid = useRef(false);
  const dismissSlow = () => {
    slowSaid.current = true;
    setSlow(false);
  };
  const install = useInstall();
  const toggleSimple = () => {
    saveOn(SIMPLE_KEY, !simple);
    setSimple(!simple);
    setCard(null);
    setFollowing(null);
    setCutaway(false);
    setView('overview');
    dismissSlow();
  };
  // a room or the whole keep stops Follow, as Show me does: else the camera went back to the figure after the flight
  const showView = (next: View) => {
    setView(next);
    if (roomsOpen && isNarrow()) closeRooms();
    setFollowing(null);
    world?.follow(null);
    world?.flyToRoom(next);
  };
  // The rail is a menu behind the top bar's Menu button, at every width from v5.1 (Dima, 28 Dec). In a narrow window
  // (D15) it lies over the world: a choice or Esc closes it. In a wide one it stands beside it until you close it.
  const [roomsOpen, setRoomsOpen] = useState(() => !isNarrow() && savedOn(MENU_KEY));
  const toggleRooms = () => {
    if (!isNarrow()) saveOn(MENU_KEY, !roomsOpen);
    setRoomsOpen(!roomsOpen);
  };
  const roomsButton = useRef<HTMLButtonElement>(null);
  const railId = useId();
  // On a phone the open task input hides Rooms and Activity: the focus that would go back to one goes to it (2 Dec).
  const taskField = useRef<HTMLInputElement>(null);
  const closeRooms = () => {
    setRoomsOpen(false);
    (roomsButton.current ?? taskField.current)?.focus();
  };
  // a phone's width (48rem): the drawer's handle in the top bar (Dima, 21 Nov)
  const phone = usePhone();
  const drawerId = useId();
  // The top bar wraps in a narrow window; what sits under it starts where it ends (--hud-top), measured.
  const topBar = useRef<HTMLElement>(null);
  const topBox = useBox(topBar, hud);
  // On a phone the banner (or the status line) spans the window under the top bar, and the drawer starts under it
  // (--hud-under: its height and an edge, or nothing; Dima, 20 Nov), measured.
  const under = useRef<HTMLDivElement>(null);
  const underBox = useBox(under, hud);
  const toggleCutaway = () => {
    world?.setOpenHouses(!cutaway);
    setCutaway(!cutaway);
  };
  // What the camera looks at goes to the middle of the world the panels leave free (Dima, 20 Nov), measured after each
  // render, so a card or the drawer opening or closing, the banner and a resize all count. Under 70rem the drawer and
  // the card lie over the world and the rooms are a menu: no offset there.
  useEffect(() => {
    const el = stage.ref.current;
    if (!world || !el) return;
    if (isNarrow()) {
      world.setFreeArea(null);
      return;
    }
    const edges = (selector: string) =>
      el.parentElement?.querySelector(selector)?.getBoundingClientRect() ?? null;
    world.setFreeArea(
      freeArea(el.getBoundingClientRect(), {
        left: [edges('.hud-rail'), edges('.hud-card')],
        right: [edges('.hud-drawer')],
        top: [edges('.hud-top'), edges('.hud-under > *')],
        bottom: [edges('.hud-agents')],
      }),
    );
  });

  // The agent card (4d.4), open for one agent or none. A list button opens it or closes it again; a click on a figure
  // opens it. Close and Esc close it, and the focus goes back to what opened it (or to the agent's list button).
  const [card, setCard] = useState<AgentId | null>(null);
  const [following, setFollowing] = useState<AgentId | null>(null);
  const cardOpener = useRef<HTMLElement | null>(null);
  const cardFocusBack = useRef<AgentId | null>(null);
  const cardHeading = useRef<HTMLHeadingElement>(null);
  const focusCardHeading = useRef(false);
  const openCard = (id: AgentId, toggle: boolean) => {
    const active = document.activeElement;
    if (!(active instanceof HTMLElement && active.closest('.hud-card'))) {
      cardOpener.current = active instanceof HTMLElement && active !== document.body ? active : null;
    }
    // the 2D hall shows the same agent, should it take over
    setSelected(id);
    setCard((was) => (toggle && was === id ? null : id));
    // on a phone the card takes the list's place (Dima, 21 Nov): the focus goes to its heading, not away with the list
    if (phone && card !== id) focusCardHeading.current = true;
  };
  const closeCard = () => {
    cardFocusBack.current = card;
    setCard(null);
  };
  useEffect(() => {
    const was = cardFocusBack.current;
    if (card !== null || was === null) return;
    cardFocusBack.current = null;
    const back = cardOpener.current;
    (back?.isConnected
      ? back
      : document.querySelector<HTMLElement>(`.hud-agent[data-agent="${was}"]`)
    )?.focus();
  }, [card]);
  // a click on a figure in the world, through the latest openCard
  const pick = useRef((id: AgentId) => openCard(id, false));
  pick.current = (id: AgentId) => openCard(id, false);
  useEffect(() => world?.onPick((id) => pick.current(id)), [world]);
  // Follow: on until a hand move or a second press; while on, no room is the one in view
  // Show me (4d.7, D17): the camera to the agent, its card open, the focus on the card's heading. On a phone the drawer
  // would lie over the card, so it closes (not the viewer's choice, so not kept).
  const showMe = (id: AgentId) => {
    // Simple view has no camera and no card: the agent's activity
    if (simple) return showActivity(id);
    if (world) {
      world.flyToAgent(id);
      setFollowing(null);
      setView(null);
    }
    if (phone) setDrawerOpen(false);
    openCard(id, false);
    if (card === id) cardHeading.current?.focus();
    else focusCardHeading.current = true;
  };
  useEffect(() => {
    if (!focusCardHeading.current || card === null) return;
    focusCardHeading.current = false;
    cardHeading.current?.focus();
  }, [card]);
  const toggleFollow = (id: AgentId) => {
    const next = following === id ? null : id;
    world?.follow(next);
    setFollowing(next);
    if (next) setView(null);
  };
  useEffect(
    () =>
      world?.onHandMove(() => {
        setView(null);
        setFollowing(null);
      }),
    [world],
  );
  // "Show in Activity": the feed filtered to that agent, the focus on its heading. The Reviewer's opens the review board
  // over it too, as a click on the Reviewer does in the 2D hall (v3.1, D9).
  const focusActivity = useRef(false);
  // A task's tile in the top bar (v5.3): Simple view has the tasks in view, else the drawer's board; that one open
  const [openTask, setOpenTask] = useState<OpenTask | null>(null);
  const showTask = (id: string | null) => {
    if (!simple || id === null) {
      setDrawer(true);
      setTab('tasks');
    }
    setOpenTask((was) => (id === null ? null : { id, n: (was?.n ?? 0) + 1 }));
  };
  const showActivity = (id: AgentId) => {
    setFeedAgent(id);
    setDrawer(true);
    setTab('activity');
    if (id === 'reviewer') {
      openBoard(null);
      return;
    }
    setBoard(null);
    focusActivity.current = true;
  };
  // A phone's banner shows two agents, then "and N more" (Dima, 25 Nov): the drawer on Activity, the review board off
  // it, so its "For you" strip, which lists everyone waiting, is in view; the focus on Activity's heading.
  const showWaiting = () => {
    setDrawer(true);
    setTab('activity');
    setBoard(null);
    focusActivity.current = true;
  };
  useLayoutEffect(() => {
    if (!focusActivity.current) return;
    focusActivity.current = false;
    activityHeading.current?.focus();
  });
  // The drawer (4d.5): open from the start in a wide window or as the viewer last left it (D5), on one of two tabs.
  // Closed, its handle opens it again; the focus goes to the handle when it closes from inside, to its tab when it opens.
  const [drawerOpen, setDrawerOpen] = useState(drawerStartsOpen);
  const [tab, setTab] = useState<DrawerTab>('activity');
  const [unread, setUnread] = useState(0);
  const handleRef = useRef<HTMLButtonElement>(null);
  const drawerFocus = useRef<'handle' | 'tab' | null>(null);
  const setDrawer = (open: boolean) => {
    saveDrawer(open);
    setDrawerOpen(open);
  };
  // its own Close button was where the focus was: the handle takes it
  const closeDrawer = () => {
    drawerFocus.current = 'handle';
    setDrawer(false);
  };
  const openDrawer = () => {
    drawerFocus.current = 'tab';
    setDrawer(true);
  };
  useEffect(() => {
    const to = drawerFocus.current;
    drawerFocus.current = null;
    if (to === 'handle') (handleRef.current ?? taskField.current)?.focus();
    if (to === 'tab')
      document.querySelector<HTMLElement>('.hud-drawer [role="tab"][aria-selected="true"]')?.focus();
  }, [drawerOpen]);

  // Esc in the HUD (D19): the review board closes first (its own handler), then the narrow window's rooms menu, then
  // the card, then the drawer.
  useEffect(() => {
    if (!hud || teamOpen || sideOpen || (card === null && !drawerOpen && !roomsOpen)) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (roomsOpen && isNarrow()) {
        closeRooms();
        return;
      }
      if (card !== null) {
        cardFocusBack.current = card;
        setCard(null);
        return;
      }
      if (document.activeElement?.closest('.hud-drawer')) drawerFocus.current = 'handle';
      saveDrawer(false);
      setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [hud, teamOpen, sideOpen, card, drawerOpen, roomsOpen]);

  useEffect(() => {
    if (!demo) return;
    const p = createPlayer(replay ? replayScript(replay.events) : demoRun(DEMO_TASK, stepMs), {
      // A script's `at` is when it plays. In the office it is the time of day, as in a real run.
      onEvent: (event) => setDemoOffice((state) => officeReducer(state, { ...event, at: Date.now() })),
      onRestart: () => {
        setDemoOffice(INITIAL_OFFICE);
        setRun((n) => n + 1);
      },
      onEnd: () => setRunStatus('ended'),
    });
    player.current = p;
    // restart(), not play(): Fast Refresh keeps state but re-runs effects, so each run starts from a clean office.
    p.restart();
    return () => {
      p.pause();
      player.current = null;
    };
  }, [demo, stepMs, replay]);

  // Status first: play() and restart() can end the run straight away, and that must win.
  const control = (next: RunStatus, action: (p: Player) => void) => () => {
    setRunStatus(next);
    if (player.current) action(player.current);
  };
  const restart = control('playing', (p) => p.restart());
  const nextStep = () => {
    setSkips((n) => n + 1);
    player.current?.next(stepMs);
  };

  // v1 sends nothing anywhere: the typed task labels the run and goes into the Lead's first line,
  // and the scripted run starts over with it (Restart then replays that run).
  const send = (text: string) => {
    setTask(text);
    control('playing', (p) => p.restart(demoRun(text, stepMs)))();
  };

  const playReplay = (saved: Replay) => {
    setReplay(saved);
    setTask(saved.title);
    setRunStatus('playing');
    setWatchingDemo(true);
    closeTeam();
  };

  const playDemo = () => {
    setReplay(null);
    setTask(DEMO_TASK);
    setRunStatus('playing');
    setWatchingDemo(true);
  };

  const backToLive = () => {
    setReplay(null);
    setWatchingDemo(false);
    setRun((n) => n + 1);
  };

  const goLive = () => {
    setReplay(null);
    hall.goLive();
    setRun((n) => n + 1);
  };

  const openBoard = (at: number | null) => {
    // Opened from inside the board (the Reviewer clicked again): keep what opened it first. Nothing focused: no opener.
    const active = document.activeElement;
    if (!(active instanceof HTMLElement && active.closest('.review-board'))) {
      opener.current = active instanceof HTMLElement && active !== document.body ? active : null;
    }
    setBoard((was) => ({ at, n: (was?.n ?? 0) + 1 }));
  };

  // The Team page takes the whole page; "Back to the hall" puts the focus back on what opened it.
  const teamOpener = useRef<HTMLElement | null>(null);
  const openTeam = () => {
    const active = document.activeElement;
    teamOpener.current = active instanceof HTMLElement && active !== document.body ? active : null;
    setTeamOpen(true);
  };
  const teamFocusBack = useRef(false);
  const closeTeam = () => {
    teamFocusBack.current = true;
    setTeamOpen(false);
  };
  useEffect(() => {
    if (teamOpen || !teamFocusBack.current) return;
    teamFocusBack.current = false;
    const back = teamOpener.current;
    (back?.isConnected ? back : activityHeading.current)?.focus();
    // the Activity heading can't take it while the drawer is closed, as on a phone: the top bar's first button does (v5.1)
    if (document.activeElement === document.body)
      document.querySelector<HTMLElement>('.hud-top button:not(:disabled)')?.focus();
  }, [teamOpen]);

  useEffect(() => {
    if (!teamSession) return;
    let alive = true;
    void teamSession.then((answer) => alive && setTeamState(answer));
    return () => {
      alive = false;
    };
  }, [teamSession]);

  // Esc or Close: the focus goes back to what opened the board, or to the Activity heading if that is gone.
  const closeBoard = () => {
    focusBack.current = true;
    setBoard(null);
  };

  // After the render that closed it: until then the feed is still inert, and a browser won't focus inside it.
  useEffect(() => {
    if (sideOpen || !focusBack.current) return;
    focusBack.current = false;
    const back = opener.current;
    (back?.isConnected ? back : activityHeading.current)?.focus();
  }, [sideOpen]);

  useEffect(() => {
    if (!sideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      focusBack.current = true;
      setBoard(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sideOpen]);

  // Clicking the Reviewer selects it and filters the feed, as for anyone, and opens the review board too (D9).
  // Another agent closes the board, leaving the focus on that agent.
  const select = (id: AgentId) => {
    setSelected(id);
    setFeedAgent(id);
    if (id === 'reviewer') openBoard(null);
    else setBoard(null);
  };

  const office = demo ? demoOffice : hall.office;
  const reviews = reviewsOf(office.messages);
  const live = !demo;
  const hosted = !liveEnabled();
  const mode = modeOf(hall, demo, office, demo && replay !== null);
  // From the real run even during a demo: Claude Code is still waiting for you.
  const waiting = hall.status === 'no-hall' ? [] : whoIsWaiting(hall.office);
  const waitingIds = hall.status === 'no-hall' ? [] : waitingAgents(hall.office);
  const status = waiting.length > 0 ? waiting.join(' · ') : mode.status;
  const runText = demo ? task : office.runText;
  // The demo says everything to you, as in v1. A real run only its final report: updates would talk over the work.
  const said = demo ? [...office.messages].reverse().find((m) => m.to === 'you') : finalReport(office);

  // The run's header and the status line: the classic page's top, or the HUD's top bar while the world is on screen.
  const header = (
    <>
      <div className="brand">
        <h1>World of Agents</h1>
        <span className="badge forge-badge">Forge Hall · v{hall.version ?? VERSION}</span>
        {mode.label && <span className={`badge mode-${mode.kind}`}>{mode.label}</span>}
      </div>
      <div className="run-info">
        {runText && (
          <span className="run-task" title={runText}>
            Run: {runText}
          </span>
        )}
        <span>
          Tasks done: {doneCount(office)} of {office.tasks.length}
        </span>
        {live && hall.ledger && <span className="run-ledger">{ledgerText(hall.ledger)}</span>}
      </div>
      {demo && (
        <div className="run-controls" role="group" aria-label="Demo run">
          <button
            type="button"
            onClick={control('playing', (p) => p.play())}
            disabled={runStatus !== 'paused'}
          >
            Play
          </button>
          <button
            type="button"
            onClick={control('paused', (p) => p.pause())}
            disabled={runStatus !== 'playing'}
          >
            Pause
          </button>
          <button type="button" onClick={nextStep} disabled={runStatus !== 'playing'}>
            Next step
          </button>
          <button type="button" onClick={restart}>
            Restart
          </button>
          {hall.status !== 'no-hall' && (
            <button type="button" onClick={backToLive}>
              Back to live
            </button>
          )}
          {hall.hallFound && (
            <button type="button" onClick={goLive}>
              Go live
            </button>
          )}
        </div>
      )}
      {live && hall.status !== 'checking' && (
        <div className="run-controls">
          <button type="button" onClick={playDemo}>
            Play demo
          </button>
          <button type="button" onClick={openTeam}>
            Team
          </button>
        </div>
      )}
    </>
  );

  // What the status line says; the hosted demo's ends in a link to the README.
  const statusWords = hosted ? (
    <>
      {HOSTED_STATUS}{' '}
      <a href={REPO_URL} rel="noreferrer">
        README
      </a>
    </>
  ) : (
    status
  );
  const statusLine = (
    <p
      className={waiting.length > 0 ? 'status-line needs-you' : hosted ? 'status-line hosted' : 'status-line'}
      title={status}
    >
      {statusWords}
    </p>
  );

  // The activity column: the review board covers it only, never the hall. What it covers is inert while it is open.
  const activity = (
    <div className="side">
      <div className="side-content" inert={sideOpen}>
        {demo && !replay && !hud && <TaskBar onSend={send} />}
        <ActivityFeed
          office={office}
          agent={feedAgent}
          onShowEveryone={() => setFeedAgent(null)}
          onOpenReview={openBoard}
          headingRef={activityHeading}
          readScope={demo ? null : hall.start}
          onUnread={setUnread}
        />
      </div>
      {board && <ReviewBoard key={board.n} reviews={reviews} at={board.at} onClose={closeBoard} />}
    </div>
  );

  // Three slots, whatever the layout, so the world under them never mounts again: what is above the stage, the stage,
  // and what is below it. Their order is the HUD's tab order too: top bar, status, rooms, the world, agents, card, drawer.
  return (
    <>
      <main
        className={
          hud
            ? ['app keep', !drawerOpen && 'drawer-closed', !roomsOpen && 'menu-closed', card && 'card-open']
                .filter(Boolean)
                .join(' ')
            : 'app'
        }
        hidden={teamOpen}
        style={
          hud && topBox
            ? ({
                '--hud-top': `calc(${topBox.height}px + 2rem)`,
                '--hud-under': underBox?.height ? `calc(${underBox.height}px + var(--hud-edge))` : '0px',
              } as CSSProperties)
            : undefined
        }
      >
        {hud ? (
          <>
            <header ref={topBar} className="hud-panel hud-top">
              <TopBar
                version={hall.version ?? VERSION}
                mode={mode}
                office={office}
                runText={runText}
                ledger={live && hall.ledger ? ledgerText(hall.ledger) : null}
                demo={
                  demo
                    ? {
                        status: runStatus,
                        onPlay: control('playing', (p) => p.play()),
                        onPause: control('paused', (p) => p.pause()),
                        onNext: nextStep,
                        onRestart: restart,
                        onSend: replay ? undefined : send,
                        onBackToLive: hall.status !== 'no-hall' ? backToLive : undefined,
                        onGoLive: hall.hallFound ? goLive : undefined,
                      }
                    : null
                }
                onPlayDemo={live && hall.status !== 'checking' ? playDemo : undefined}
                onTeam={live && hall.status !== 'checking' ? openTeam : undefined}
                onTask={showTask}
                rooms={{
                  open: roomsOpen,
                  controls: railId,
                  onToggle: toggleRooms,
                  buttonRef: roomsButton,
                }}
                activity={{
                  open: drawerOpen,
                  unread,
                  controls: drawerId,
                  onToggle: drawerOpen ? closeDrawer : openDrawer,
                  buttonRef: handleRef,
                }}
                taskField={taskField}
              />
            </header>
            <div ref={under} className="hud-under">
              {waitingIds.length > 0 ? (
                <NeedsYou
                  waiting={waitingIds}
                  onShowMe={showMe}
                  rows={phone ? PHONE_ROWS : BANNER_ROWS}
                  onMore={phone ? showWaiting : undefined}
                />
              ) : slow && !slowSaid.current ? (
                <p className="hud-status wraps" role="status">
                  This PC draws the keep slowly.{low && ' Low detail is on.'}{' '}
                  <button type="button" className="hud-status-button" onClick={toggleSimple}>
                    Use Simple view
                  </button>{' '}
                  <button type="button" className="hud-status-button" onClick={dismissSlow}>
                    Dismiss
                  </button>
                </p>
              ) : (
                // while a run has tasks the top bar says it all, so Live's generic line goes; the Lead waiting for your
                // next message is your cue, and offline, ended and restarted are news: those stay (Dima, 20 Nov)
                !(mode.status === LIVE_NOTE && office.tasks.length > 0) && (
                  <HudStatus title={status} wraps={hosted}>
                    {statusWords}
                  </HudStatus>
                )
              )}
            </div>
            <RoomsRail
              id={railId}
              disabled={!ready}
              open={roomsOpen}
              badges={roomBadges(office, ready ? figureRooms : null)}
              view={view}
              onView={showView}
              cutaway={cutaway}
              onCutaway={toggleCutaway}
              light={light}
              onLight={chooseLight}
              low={low}
              onLow={toggleLow}
              notices={demo ? null : notices}
              onNotices={() => void toggleNotices()}
              simple={simple}
              onSimple={toggleSimple}
              onInstall={install.now}
              installElsewhere={install.elsewhere}
            />
          </>
        ) : (
          <>
            <header className="app-header">{header}</header>
            {statusLine}
          </>
        )}

        <div ref={stage.ref} className={!hud && stage.fit?.stacked ? 'stage stacked' : 'stage'}>
          <section aria-label="Forge Hall office" className="scene">
            {hud && simple ? (
              <SimpleView
                office={office}
                costs={live ? hall.costs : null}
                selected={feedAgent}
                onAgent={showActivity}
                demo={demo && !replay}
                openTask={openTask}
              />
            ) : (
              <WorldView
                office={office}
                run={run}
                selected={selected}
                onSelect={select}
                live={live}
                hushed={live && hall.hushed}
                room={hud ? box : stage.fit}
                skips={skips}
                onWorld={setWorld}
                onFallback={() => setFellBack(true)}
              />
            )}
          </section>
          {!hud
            ? activity
            : world && (
                <WorldLabels
                  world={world}
                  office={office}
                  card={card}
                  run={run}
                  hushed={live && hall.hushed}
                  width={box?.width ?? 0}
                  height={box?.height ?? 0}
                />
              )}
        </div>

        {hud ? (
          <>
            {!simple && <AgentList office={office} card={card} onToggle={(id) => openCard(id, true)} />}
            {card && (
              <AgentCard
                office={office}
                agent={card}
                following={following === card}
                canFollow={ready}
                onFollow={() => toggleFollow(card)}
                onShowActivity={() => showActivity(card)}
                onClose={closeCard}
                headingRef={cardHeading}
              />
            )}
            <Drawer
              open={drawerOpen}
              tab={tab}
              onTab={setTab}
              onOpen={openDrawer}
              onClose={closeDrawer}
              unread={unread}
              activity={activity}
              tasks={
                <TaskBoard
                  office={office}
                  runText={runText}
                  demo={demo && !replay}
                  costs={live ? hall.costs : null}
                  openTask={simple ? null : openTask}
                />
              }
              handleRef={handleRef}
              drawerId={drawerId}
              handle={!phone}
            />
          </>
        ) : (
          <div className="lower">
            <TaskBoard
              office={office}
              runText={runText}
              demo={demo && !replay}
              costs={live ? hall.costs : null}
            />
            <AgentPanel office={office} agent={selected} />
          </div>
        )}
      </main>

      {teamOpen && <TeamPage session={teamState} onBack={closeTeam} onReplay={playReplay} />}

      {/* The bubbles are hidden from screen readers; this reads out what they must not miss, the Team page open or not. */}
      <div className="sr-only" aria-live="polite">
        <p>{said ? shortLine(`${agentById(said.from).name}: ${withoutMarkers(said.text)}`) : ''}</p>
        <p>{waiting.join('. ')}</p>
        <p>{hall.office.sessionEnded ? 'Session ended' : ''}</p>
      </div>
    </>
  );
}
