import { useId } from 'react';
import { doneCount, type OfficeState } from '../state/office';
import { agentById } from '../office/roster';
import { STATUS_CHIP } from '../office/tasks';
import { CopyButton } from './CopyButton';
import { runSummary } from './summary';

/**
 * Every task in the run, in the order it was announced: status chip, title and owner. Once there are some, "Copy
 * summary" puts the run on the clipboard as Markdown (v4.1, runSummary()).
 */
export function TaskBoard({
  office,
  runText = null,
  demo = false,
}: {
  office: OfficeState;
  runText?: string | null;
  demo?: boolean;
}) {
  const { tasks } = office;
  const headingId = useId();

  return (
    <section className="panel task-board" aria-labelledby={headingId}>
      <div className="panel-head">
        <h2 id={headingId}>Task board</h2>
        <span className="muted">
          {doneCount(office)} of {tasks.length} done
        </span>
        {tasks.length > 0 && (
          <CopyButton text={runSummary(office, runText, demo)} label="Copy summary" className="board-copy" />
        )}
      </div>
      {tasks.length === 0 ? (
        <p className="muted">No tasks yet</p>
      ) : (
        <ul className="board-list">
          {tasks.map((t) => {
            const chip = STATUS_CHIP[t.status];
            return (
              <li key={t.id} className="board-row">
                <span className="chip status-chip" style={{ background: chip.bg, color: chip.text }}>
                  {chip.label}
                </span>
                <span className="board-title">{t.title}</span>
                <span className="muted">{agentById(t.owner).name}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
