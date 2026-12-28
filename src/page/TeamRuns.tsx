import { useEffect, useId, useRef, useState } from 'react';
import type { OfficeEvent } from '../events/schema';
import { agentById } from '../office/roster';
import { askRuns, type RunsReply } from '../team/api';
import { MAX_RUNS, officeOf, type RunAsk, type RunList, type RunRow, type SavedRun } from '../team/runs';
import { whenSaid } from '../team/view';
import { AgentText } from './AgentText';
import { clock } from './feed';
import { TaskBoard } from './TaskBoard';

export type Replay = { title: string; events: readonly OfficeEvent[] };

/** What a saved run holds, said each time before it is written. */
export const SAVE_WARNING =
  "It holds your task's first 120 characters, the agents' messages, which can quote code, and the names of the files they changed. It stays on this PC, in ~/.world-of-agents, as plain text.";

type Asking = { kind: 'save' | 'delete'; row: RunRow } | { kind: 'delete-all' };

/**
 * The Runs tab (v5.1): this project's runs. Nothing is saved on its own: a run the hall still holds is written only when
 * you press Save and then say yes. A saved one opens as its task board and messages, and plays again in the keep.
 */
export function RunsTab({
  query,
  onReplay,
  onProblem,
  ids,
}: {
  query: string;
  onReplay: (replay: Replay) => void;
  /** Hands a call that failed to the page, which knows a session that is over. */
  onProblem: (reply: Exclude<RunsReply, { ok: true }>) => void;
  ids: { details: string; base: string };
}) {
  const own = useId();
  const [list, setList] = useState<RunList | null>(null);
  const [run, setRun] = useState<SavedRun | null>(null);
  const [asking, setAsking] = useState<Asking | null>(null);
  const [said, setSaid] = useState('');
  const busy = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const top = useRef<HTMLHeadingElement>(null);
  const problem = useRef(onProblem);
  problem.current = onProblem;

  useEffect(() => {
    let alive = true;
    void askRuns({ action: 'list' }).then((reply) => {
      if (!alive) return;
      if (!reply.ok) problem.current(reply);
      else if ('now' in reply.answer) setList(reply.answer);
    });
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => cancel.current?.focus(), [asking]);
  useEffect(() => heading.current?.focus(), [run]);

  const ask = async (body: RunAsk, words = '') => {
    if (busy.current) return;
    busy.current = true;
    try {
      const reply = await askRuns(body);
      setAsking(null);
      if (!reply.ok) return problem.current(reply);
      if ('run' in reply.answer) return setRun(reply.answer.run);
      setList(reply.answer);
      setRun((was) =>
        was && 'saved' in reply.answer && reply.answer.saved.some((r) => r.id === was.id) ? was : null,
      );
      setSaid(words);
      top.current?.focus();
    } finally {
      busy.current = false;
    }
  };

  if (!list) return <p className="tp-note">Loading the runs...</p>;
  const q = query.trim().toLowerCase();
  const match = (row: RunRow) => row.title.toLowerCase().includes(q);
  const saved = list.saved.filter(match);
  const held = list.now.filter(match);
  const now = Date.now();
  const isSaved = (id: string) => list.saved.some((r) => r.id === id);
  const facts = (row: RunRow) =>
    `${row.done} of ${row.total} tasks done${row.savedAt === null ? '' : ` · saved ${whenSaid(row.savedAt, now)}`}`;

  const question = asking && (
    <div
      className="tp-confirm"
      role="group"
      aria-labelledby={`${own}-question`}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        setAsking(null);
        top.current?.focus();
      }}
    >
      <p id={`${own}-question`}>
        {asking.kind === 'save'
          ? `Save "${asking.row.title}"? ${SAVE_WARNING}${
              list.saved.length >= MAX_RUNS && !isSaved(asking.row.id)
                ? ` You have ${MAX_RUNS} saved runs, so the oldest goes.`
                : ''
            }`
          : asking.kind === 'delete'
            ? `Delete "${asking.row.title}"? It is gone for good.`
            : `Delete all ${list.saved.length} saved runs of this project? They are gone for good.`}
      </p>
      <div className="tp-buttons">
        <button
          type="button"
          className={asking.kind === 'save' ? 'tp-button tp-approve' : 'tp-button tp-danger'}
          onClick={() =>
            void (asking.kind === 'delete-all'
              ? ask({ action: 'delete-all' }, 'Deleted every saved run of this project.')
              : ask(
                  { action: asking.kind, id: asking.row.id },
                  asking.kind === 'save' ? 'Saved the run.' : 'Deleted the run.',
                ))
          }
        >
          {asking.kind === 'save' ? 'Yes, save it' : 'Delete'}
        </button>
        <button
          ref={cancel}
          type="button"
          className="tp-button"
          onClick={() => {
            setAsking(null);
            top.current?.focus();
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );

  return (
    <div className="tp-split-view">
      <nav className="tp-list" aria-label="Runs">
        <h2 ref={top} tabIndex={-1} className="tp-runs-head">
          Runs
        </h2>
        <p className="tp-muted tp-notes-intro">
          A run is saved only when you say so. The hall holds the last three in memory and forgets them when
          it stops.
        </p>
        <p role="status" className="tp-muted">
          {said}
        </p>
        {question}
        <section className="tp-group" aria-labelledby={`${own}-now`}>
          <h3 id={`${own}-now`} className="tp-group-head">
            Not saved, still in memory
          </h3>
          {held.length === 0 ? (
            <p className="tp-empty">
              None. A run shows here once an agent has finished or the Lead has answered.
            </p>
          ) : (
            <ul>
              {held.map((row) => (
                <li key={row.id} className="tp-run">
                  <span className="tp-row-main">
                    <span className="tp-row-name">{row.title}</span>
                    <span className="tp-row-sub">{facts(row)}</span>
                  </span>
                  <button
                    type="button"
                    className="tp-link"
                    aria-label={`${isSaved(row.id) ? 'Save again' : 'Save'}: ${row.title}`}
                    onClick={() => setAsking({ kind: 'save', row })}
                  >
                    {isSaved(row.id) ? 'Save again' : 'Save'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="tp-group" aria-labelledby={`${own}-saved`}>
          <h3 id={`${own}-saved`} className="tp-group-head">
            Saved · {saved.length}
          </h3>
          {saved.length === 0 ? (
            <p className="tp-empty">{q ? 'Nothing matches' : 'No saved runs.'}</p>
          ) : (
            <ul>
              {saved.map((row) => (
                <li key={row.id}>
                  <button
                    type="button"
                    className="tp-row"
                    aria-current={run?.id === row.id ? 'true' : undefined}
                    onClick={() => void ask({ action: 'read', id: row.id })}
                  >
                    <span className="tp-row-main">
                      <span className="tp-row-name">{row.title}</span>
                      <span className="tp-row-sub">{facts(row)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {list.saved.length > 0 && (
            <button type="button" className="tp-link" onClick={() => setAsking({ kind: 'delete-all' })}>
              Delete all
            </button>
          )}
        </section>
      </nav>
      <div className="tp-detail-pane">
        {run && (
          <RunDetails
            run={run}
            title={list.saved.find((r) => r.id === run.id)?.title ?? 'Saved run'}
            id={ids.details}
            headingRef={heading}
            onReplay={onReplay}
            onDelete={() => {
              const row = list.saved.find((r) => r.id === run.id);
              if (row) setAsking({ kind: 'delete', row });
            }}
          />
        )}
      </div>
    </div>
  );
}

function RunDetails({
  run,
  title,
  id,
  headingRef,
  onReplay,
  onDelete,
}: {
  run: SavedRun;
  title: string;
  id: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onReplay: (replay: Replay) => void;
  onDelete: () => void;
}) {
  const office = officeOf(run.events);
  const name = (who: (typeof office.messages)[number]['to']) => (who === 'you' ? 'you' : agentById(who).name);
  return (
    <section className="tp-details" aria-labelledby={id}>
      <div>
        <h2 id={id} ref={headingRef} tabIndex={-1}>
          {title}
        </h2>
        <p className="tp-sub">Saved {whenSaid(run.savedAt, Date.now())}</p>
      </div>
      <div className="tp-buttons">
        <button type="button" className="tp-button" onClick={() => onReplay({ title, events: run.events })}>
          Replay in the keep
        </button>
        <button type="button" className="tp-button tp-danger-outline" onClick={onDelete}>
          Delete
        </button>
      </div>
      <TaskBoard office={office} runText={office.runText} />
      <h3>Messages</h3>
      {office.messages.length === 0 ? (
        <p className="tp-muted">None</p>
      ) : (
        <ol className="tp-messages">
          {office.messages.map((m, i) => (
            <li key={i}>
              <p className="tp-muted">
                {clock(m.at)} · {name(m.from)} to {name(m.to)}
              </p>
              <div className="tp-message">
                <AgentText text={m.text} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
