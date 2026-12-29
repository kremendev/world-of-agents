import { useEffect, useRef } from 'react';
import type { RunCosts } from '../events/schema';
import { agentById } from '../office/roster';
import { STATUS_CHIP } from '../office/tasks';
import type { OfficeState } from '../state/office';
import { AgentText } from './AgentText';
import { CopyButton } from './CopyButton';
import { costText, howLong } from './costText';
import { reportOf } from './taskReport';

/** The task to open, and a count so the same one can be asked for twice. */
export type OpenTask = { id: string; n: number };

/**
 * Every task as a row that opens (v5.3, Dima, 29 Dec: a finished task had nowhere to press, and its text ended in "…"):
 * who had it, how long it took and what it cost; open, what its agent reported, whole, as text to select or copy.
 */
export function TaskList({
  office,
  demo = false,
  costs = null,
  openTask = null,
}: {
  office: OfficeState;
  demo?: boolean;
  costs?: RunCosts | null;
  openTask?: OpenTask | null;
}) {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!openTask) return;
    const row = [...(list.current?.querySelectorAll('details') ?? [])].find(
      (d) => d.dataset.task === openTask.id,
    );
    if (!row) return;
    row.open = true;
    row.querySelector('summary')?.focus();
    row.scrollIntoView?.({ block: 'nearest' });
  }, [openTask]);
  return (
    <ul ref={list} className="board-list">
      {office.tasks.map((t) => {
        const chip = STATUS_CHIP[t.status];
        const time = demo ? undefined : office.times[t.id];
        const cost = demo ? undefined : costs?.tasks.find((c) => c.taskId === t.id);
        const facts = [
          t.status === 'done' && time?.to !== undefined && howLong(time.to - time.from),
          cost && costText(cost),
        ].filter(Boolean);
        const report = reportOf(office, t);
        const owner = agentById(t.owner).name;
        return (
          <li key={t.id}>
            <details className="board-task" data-task={t.id}>
              <summary className="board-row">
                <span className="chip status-chip" style={{ background: chip.bg, color: chip.text }}>
                  {chip.label}
                </span>
                <span className="board-title">{t.title}</span>
                <span className="muted board-facts">{[owner, ...facts].join(' · ')}</span>
              </summary>
              {report === null ? (
                <p className="muted">
                  {t.status === 'done' ? `The ${owner} left no report.` : `No report from the ${owner} yet.`}
                </p>
              ) : (
                <div className="board-report">
                  <AgentText text={report} />
                  <CopyButton text={report} what="the report" />
                </div>
              )}
            </details>
          </li>
        );
      })}
    </ul>
  );
}
