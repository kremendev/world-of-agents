import { LIGHTS, type Light } from '../world/daylight';
import { roomLabel, type RoomBadge, type View } from './rooms';

type Props = {
  /** For the narrow window's Rooms button (D15): its id, and whether that menu shows it. */
  id?: string;
  open?: boolean;
  /** Until the world is ready there is no camera to send: every button shows, disabled. */
  disabled?: boolean;
  badges: readonly RoomBadge[];
  /** The view the camera was last sent to; null once it moved by hand or follows an agent. */
  view: View | null;
  onView: (view: View) => void;
  cutaway: boolean;
  onCutaway: () => void;
  /** The light (v5.1): early evening, night, or by the viewer's clock; a press goes to the next. */
  light: Light;
  onLight: (next: Light) => void;
  /** 4.2: lighter drawing, for a PC with weak graphics. */
  low: boolean;
  onLow: () => void;
  /** 5.0: desktop notifications, on or off; null in the demo, which has none. */
  notices?: boolean | null;
  onNotices?: () => void;
  /** v5.1: the run without the 3D keep. While it is on, what only the keep has goes. */
  simple: boolean;
  onSimple: () => void;
  /** v5.1: installs the hall as an app; only while the browser offers it. */
  onInstall?: () => void;
  /** This browser never can (Firefox, Safari): the menu says which can. */
  installElsewhere?: boolean;
};

const LIGHT_WORDS: Record<Light, string> = { evening: 'Evening', night: 'Night', clock: 'By clock' };

/**
 * The rooms rail (4d.3): a button per view, "Whole keep" first and then the rooms in the map's order, the one in view
 * pressed. A room's badge says how many agents are in it, in the needs-you colours when one of them needs you; the
 * badge is for the eye, and the button's name says the same in words. Under them, the Cutaway toggle. A space between
 * a room and its badge, never drawn between flex items, keeps them two words where text is read whole (WCAG 2.5.3;
 * Dima's axe scan, 21 Nov, read "War hall4").
 */
export function RoomsRail({
  id,
  open = false,
  disabled = false,
  badges,
  view,
  onView,
  cutaway,
  onCutaway,
  light,
  onLight,
  low,
  onLow,
  notices = null,
  onNotices,
  simple,
  onSimple,
  onInstall,
  installElsewhere,
}: Props) {
  return (
    <nav
      id={id}
      className={open ? 'hud-panel hud-rail open' : 'hud-panel hud-rail'}
      aria-label={simple ? 'View' : 'Rooms'}
    >
      {!simple && (
        <>
          <h2 className="hud-rail-head">Rooms</h2>
          <ul className="hud-rooms">
            <li>
              <button
                type="button"
                className="hud-room"
                aria-pressed={view === 'overview'}
                disabled={disabled}
                onClick={() => onView('overview')}
              >
                Whole keep
              </button>
            </li>
            {badges.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  className="hud-room"
                  aria-pressed={view === b.id}
                  aria-label={roomLabel(b)}
                  disabled={disabled}
                  onClick={() => onView(b.id)}
                >
                  <span>{b.name}</span>
                  {b.agents > 0 && (
                    <>
                      {' '}
                      <span className={b.needsYou > 0 ? 'hud-badge needs' : 'hud-badge'} aria-hidden="true">
                        {b.agents}
                      </span>
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="hud-rule" aria-hidden="true" />
          <button
            type="button"
            className="hud-room"
            aria-pressed={cutaway}
            disabled={disabled}
            onClick={onCutaway}
          >
            <span>Cutaway</span>
            <span className="hud-onoff" aria-hidden="true">
              {cutaway ? 'On' : 'Off'}
            </span>
          </button>
          <button
            type="button"
            className="hud-room"
            disabled={disabled}
            onClick={() => onLight(LIGHTS[(LIGHTS.indexOf(light) + 1) % LIGHTS.length] ?? 'evening')}
          >
            <span>Light</span> <span className="hud-onoff">{LIGHT_WORDS[light]}</span>
          </button>
          <button type="button" className="hud-room" aria-pressed={low} disabled={disabled} onClick={onLow}>
            <span>Low detail</span>
            <span className="hud-onoff" aria-hidden="true">
              {low ? 'On' : 'Off'}
            </span>
          </button>
        </>
      )}
      <button type="button" className="hud-room" aria-pressed={simple} onClick={onSimple}>
        <span>Simple view</span>
        <span className="hud-onoff" aria-hidden="true">
          {simple ? 'On' : 'Off'}
        </span>
      </button>
      {notices !== null && (
        <button type="button" className="hud-room" aria-pressed={notices} onClick={onNotices}>
          <span>Notify me</span>
          <span className="hud-onoff" aria-hidden="true">
            {notices ? 'On' : 'Off'}
          </span>
        </button>
      )}
      {onInstall && (
        <button type="button" className="hud-room" onClick={onInstall}>
          Install as an app
        </button>
      )}
      {installElsewhere && (
        <p className="hud-rail-note">To install this page as an app, open it in Edge or Chrome.</p>
      )}
    </nav>
  );
}
