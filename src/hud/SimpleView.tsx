import { useState } from 'react';
import type { AgentId, RunCosts } from '../events/schema';
import { ROSTER, specialistWords } from '../office/roster';
import { STATE_STYLE } from '../office/states';
import { AgentText } from '../page/AgentText';
import { costText } from '../page/costText';
import { TaskList, type OpenTask } from '../page/TaskList';
import { linksAsText, shorten } from '../page/shorten';
import { doneCount, workingCount, type OfficeState } from '../state/office';
import { agentLabel } from './agents';

/** How much of an agent's last message its card shows until "Show all". */
const MAX_SAID = 160;

/**
 * Simple view (v5.1, Dima, 28 Dec): the run with no graphics, for a PC that draws the keep slowly or a day you only want
 * the facts. It takes the world's place, so three.js isn't even loaded: what the run comes to in numbers, the tasks,
 * each opening its agent's report (v5.3), and a card for each agent, whose last message opens in place.
 */
export function SimpleView({
  office,
  costs,
  selected,
  onAgent,
  demo = false,
  openTask = null,
}: {
  office: OfficeState;
  costs: RunCosts | null;
  /** Whose activity the drawer shows, or null for everyone's. */
  selected: AgentId | null;
  onAgent: (id: AgentId) => void;
  demo?: boolean;
  /** The task picked in the top bar. */
  openTask?: OpenTask | null;
}) {
  const [open, setOpen] = useState<Partial<Record<AgentId, boolean>>>({});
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
      {office.tasks.length === 0 ? (
        <p className="muted simple-none">No tasks yet. Type one in Claude Code.</p>
      ) : (
        <section className="simple-tasks" aria-label="Tasks">
          <TaskList office={office} demo={demo} costs={costs} openTask={openTask} />
        </section>
      )}
      <div className="simple-agents" role="group" aria-label="Agents">
        {ROSTER.map((a) => {
          const { state, taskId, copies } = office.agents[a.id];
          const chip = STATE_STYLE[state];
          const task = office.tasks.find((t) => t.id === taskId);
          const said = [...office.messages].reverse().find((m) => m.from === a.id)?.text;
          const flat = linksAsText(said ?? '')
            .replace(/\s+/g, ' ')
            .trim();
          const short = shorten(flat, MAX_SAID);
          // the lines it lost count too: a report is a list more often than a sentence
          const cut = short !== flat || /\n/.test((said ?? '').trim());
          const whole = cut && open[a.id] === true;
          const helped = a.id === 'lead' ? [] : office.specialists[a.id];
          const alert = state === 'needs-you' ? ' needs' : state === 'error' ? ' error' : '';
          return (
            <article key={a.id} className={`simple-agent${alert}`} data-agent={a.id}>
              <h3 className="simple-agent-head">
                <span className="simple-agent-name">{a.name}</span>{' '}
                <span className="hud-chip" style={{ background: chip.bg, color: chip.text }}>
                  {chip.label}
                </span>
              </h3>
              {task && <p className="simple-agent-task">{task.title}</p>}
              {copies !== undefined && <p className="muted">{copies} copies running</p>}
              {helped.length > 0 && <p className="muted">With {helped.map(specialistWords).join(' and ')}</p>}
              {said && (
                <p className={`simple-agent-said${whole ? ' whole' : ''}`}>
                  <AgentText text={whole ? said : short} />
                </p>
              )}
              <p className="simple-agent-more">
                {said && cut && (
                  <button
                    type="button"
                    className="link"
                    aria-expanded={whole}
                    aria-label={`${whole ? 'Show less' : 'Show all'} of the ${a.name}’s last message`}
                    onClick={() => setOpen((was) => ({ ...was, [a.id]: !whole }))}
                  >
                    {whole ? 'Show less' : 'Show all'}
                  </button>
                )}
                <button
                  type="button"
                  className="link"
                  aria-pressed={selected === a.id}
                  aria-label={`Activity of the ${agentLabel(office, a.id)}`}
                  onClick={() => onAgent(a.id)}
                >
                  Activity
                </button>
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
