import type { AgentId, RunCosts } from '../events/schema';
import { ROSTER, agentById, specialistWords } from '../office/roster';
import { STATE_STYLE } from '../office/states';
import { STATUS_CHIP } from '../office/tasks';
import { AgentText } from '../page/AgentText';
import { costText, howLong } from '../page/costText';
import { linksAsText, shorten } from '../page/shorten';
import { doneCount, workingCount, type OfficeState } from '../state/office';
import { agentLabel } from './agents';

/** How much of an agent's last message its card shows; Activity has the whole of it. */
const MAX_SAID = 160;

/**
 * Simple view (v5.1, Dima, 28 Dec): the run with no graphics, for a PC that draws the keep slowly or a day you only want
 * the facts. It takes the world's place, so three.js isn't even loaded: what the run comes to in numbers, a card for
 * each agent, and the tasks. It shows nothing the page didn't have. A card shows that agent's activity.
 */
export function SimpleView({
  office,
  costs,
  selected,
  onAgent,
}: {
  office: OfficeState;
  costs: RunCosts | null;
  /** Whose activity the drawer shows, or null for everyone's. */
  selected: AgentId | null;
  onAgent: (id: AgentId) => void;
}) {
  const waiting = ROSTER.filter((a) => office.agents[a.id].state === 'needs-you').length;
  const files = new Set(office.files.map((f) => f.path)).size;
  const numbers: [label: string, value: string][] = [
    ['Working now', String(workingCount(office))],
    ['Need you', String(waiting)],
    ['Tasks done', `${doneCount(office)} of ${office.tasks.length}`],
    ['Files changed', String(files)],
    ...(costs ? [['Cost at API prices', costText(costs.total)] as [string, string]] : []),
  ];
  return (
    <div className="simple">
      <dl className="simple-numbers">
        {numbers.map(([label, value]) => (
          <div key={label} className={label === 'Need you' && waiting > 0 ? 'needs' : undefined}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="simple-agents" role="group" aria-label="Agents">
        {ROSTER.map((a) => {
          const { state, taskId, copies } = office.agents[a.id];
          const chip = STATE_STYLE[state];
          const task = office.tasks.find((t) => t.id === taskId);
          const said = [...office.messages].reverse().find((m) => m.from === a.id)?.text;
          const helped = a.id === 'lead' ? [] : office.specialists[a.id];
          const alert = state === 'needs-you' ? ' needs' : state === 'error' ? ' error' : '';
          return (
            <button
              key={a.id}
              type="button"
              className={`simple-agent${alert}`}
              data-agent={a.id}
              aria-pressed={selected === a.id}
              aria-label={`${agentLabel(office, a.id)}${task ? `, ${task.title}` : ''}. Show its activity`}
              onClick={() => onAgent(a.id)}
            >
              <span className="simple-agent-head">
                <span className="simple-agent-name">{a.name}</span>{' '}
                <span className="hud-chip" style={{ background: chip.bg, color: chip.text }}>
                  {chip.label}
                </span>
              </span>
              {task && <span className="simple-agent-task">{task.title}</span>}
              {copies !== undefined && <span className="muted">{copies} copies running</span>}
              {helped.length > 0 && (
                <span className="muted">With {helped.map(specialistWords).join(' and ')}</span>
              )}
              {said && (
                <span className="simple-agent-said">
                  <AgentText text={shorten(linksAsText(said).replace(/\s+/g, ' ').trim(), MAX_SAID)} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      {office.tasks.length === 0 ? (
        <p className="muted simple-none">No tasks yet. Type one in Claude Code.</p>
      ) : (
        <table className="simple-tasks">
          <caption className="sr-only">Tasks</caption>
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">Agent</th>
              <th scope="col">Status</th>
              <th scope="col">Time</th>
            </tr>
          </thead>
          <tbody>
            {office.tasks.map((t) => {
              const chip = STATUS_CHIP[t.status];
              const time = office.times[t.id];
              return (
                <tr key={t.id}>
                  <td>{t.title}</td>
                  <td>{agentById(t.owner).name}</td>
                  <td>
                    <span className="hud-chip" style={{ background: chip.bg, color: chip.text }}>
                      {chip.label}
                    </span>
                  </td>
                  <td>{time?.to === undefined ? '' : howLong(time.to - time.from)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
