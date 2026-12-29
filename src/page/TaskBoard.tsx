import { useId } from 'react';
import type { RunCosts } from '../events/schema';
import { doneCount, type OfficeState } from '../state/office';
import { CopyButton } from './CopyButton';
import { sessionText } from './costText';
import { TaskList, type OpenTask } from './TaskList';
import { fileLines, filesFull, FILES_NOTE } from './files';
import { commitMessage, runSummary, shortNote } from './summary';

/**
 * Every task in the run, in the order it was announced: status chip, title and owner. Once there are some, "Copy
 * summary" puts the run on the clipboard as Markdown (v4.1, runSummary()). v4.3: how long each finished task took and
 * what it cost, and the session's cost under the list. A demo's times are its script's, so it shows none.
 */
export function TaskBoard({
  office,
  runText = null,
  demo = false,
  costs = null,
  openTask = null,
}: {
  office: OfficeState;
  runText?: string | null;
  demo?: boolean;
  costs?: RunCosts | null;
  openTask?: OpenTask | null;
}) {
  const { tasks } = office;
  const files = fileLines(office.files);
  const shownCosts = demo ? null : costs;
  const headingId = useId();

  return (
    <section className="panel task-board" aria-labelledby={headingId}>
      <div className="panel-head">
        <h2 id={headingId}>Task board</h2>
        <span className="muted">
          {doneCount(office)} of {tasks.length} done
        </span>
        {tasks.length > 0 && (
          <CopyButton
            text={runSummary(office, runText, demo, costs)}
            label="Copy summary"
            className="board-copy"
          />
        )}
      </div>
      {tasks.length === 0 ? (
        <p className="muted">No tasks yet</p>
      ) : (
        <TaskList office={office} demo={demo} costs={costs} openTask={openTask} />
      )}
      {files.length > 0 && (
        <details className="board-files">
          <summary>
            Files changed: {files.length}
            {filesFull(office.files) && ' or more'}
          </summary>
          <ul>
            {files.map((f) => (
              <li key={f.path}>
                <code>{f.path}</code> <span className="muted">{f.who}</span>
              </li>
            ))}
          </ul>
          <p className="muted">{FILES_NOTE}</p>
        </details>
      )}
      {tasks.length > 0 && (
        <p className="board-copies">
          {!demo && <CopyButton text={commitMessage(office, runText)} label="Copy commit message" />}
          <CopyButton text={shortNote(office, runText, demo)} label="Copy short note" />
        </p>
      )}
      {shownCosts && tasks.length > 0 && <p className="muted board-session">{sessionText(shownCosts)}</p>}
    </section>
  );
}
