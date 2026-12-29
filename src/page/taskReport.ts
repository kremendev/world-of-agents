import type { OfficeState } from '../state/office';

/**
 * What a task's agent told the Lead at its end (v5.3): its own last message from the task's start to
 * its end. Null while there is none. An agent's stop sends its report and its card's end at the same moment.
 */
export function reportOf(office: OfficeState, task: OfficeState['tasks'][number]): string | null {
  const time = office.times[task.id];
  if (!time) return null;
  const report = [...office.messages]
    .reverse()
    .find(
      (m) =>
        m.from === task.owner &&
        m.to === 'lead' &&
        m.at >= time.from &&
        (time.to === undefined || m.at <= time.to),
    );
  return report?.text ?? null;
}
