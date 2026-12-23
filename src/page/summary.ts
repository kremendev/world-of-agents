import { agentById } from '../office/roster';
import { STATUS_CHIP } from '../office/tasks';
import { doneCount, type OfficeState } from '../state/office';
import { clock } from './feed';
import { reviewLine, reviewsOf } from './review';

/** One line, whatever line breaks or runs of spaces the text holds: it can't start a heading or a list of its own. */
const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** Every line behind `>`: an agent's own headings and lists stay inside its quote. */
const quoted = (text: string) =>
  text
    .trim()
    .split(/\r\n|\r|\n/)
    .map((line) => (line.trim() ? `> ${line}` : '>'))
    .join('\n');

/**
 * What the team did, as Markdown to paste in a pull request or your notes (v4.1): the task, every card with its owner,
 * each review's verdict and findings, oldest first, and the Lead's last message to you. Only what the page already
 * shows; the text is the agents' and stays untrusted, so it goes to the clipboard through CopyButton (forCopy). A demo
 * says that it is one, so its summary can't pass for work that was done.
 */
export function runSummary(office: OfficeState, runText: string | null, demo = false): string {
  const parts = [`# ${runText?.trim() ? oneLine(runText) : 'World of Agents run'}`];
  if (demo) parts.push('Scripted demo of World of Agents: no AI ran and no code was written.');
  parts.push(
    [
      `## Tasks: ${doneCount(office)} of ${office.tasks.length} done`,
      '',
      ...office.tasks.map((t) => {
        const owner = agentById(t.owner).name;
        return t.status === 'done'
          ? `- [x] ${oneLine(t.title)} (${owner})`
          : `- [ ] ${oneLine(t.title)} (${owner}, ${STATUS_CHIP[t.status].label.toLowerCase()})`;
      }),
    ].join('\n'),
  );
  const reviews = reviewsOf(office.messages).reverse();
  if (reviews.length > 0) {
    parts.push(
      [
        '## Reviews',
        '',
        ...reviews.flatMap(({ message, review }) => [
          `- ${clock(message.at)}: ${review ? reviewLine(review) : 'a report outside the review format'}`,
          ...(review?.findings ?? []).map(
            ({ place, text }) => `  - ${place ? `\`${place.file}:${place.line}\` ` : ''}${oneLine(text)}`,
          ),
        ]),
      ].join('\n'),
    );
  }
  const last = [...office.messages].reverse().find((m) => m.from === 'lead' && m.to === 'you');
  if (last) parts.push(`## The Lead's last message\n\n${quoted(last.text)}`);
  return `${parts.join('\n\n')}\n`;
}
