// World of Agents: the Lead's approved notes (v5.1, Dima, 28 Dec; plan B in docs/v3.7-plan.md). Claude Code runs it when a
// session starts, is cleared or is compacted, and pipes the hook payload as JSON on stdin. An agent running as the main
// thread never preloads a skill, so the Lead's notes can't reach it the way the guild leads' do.
//
// It answers only a session whose main agent is the Lead, in a project with a team of its own, and only with the notes
// you approved on the Team page, read through team.mjs's strict schema, under a header that says they are context and
// not instructions. No notes, another agent, a broken file or any error: it prints nothing. It never decides anything,
// writes nothing, starts nothing and uses no network.

import { realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leadNotes, projectOf, projectTeamDir, readNotes, readProject } from '../team/team.mjs';

const LEAD = 'world-of-agents:lead';
const MAX_STDIN = 1024 * 1024;

/** What to hand Claude Code for this payload, or null for nothing. Never throws. */
export function contextFor(payload, home = homedir(), folder = process.env.CLAUDE_PROJECT_DIR) {
  try {
    if (payload?.hook_event_name !== 'SessionStart' || payload.agent_type !== LEAD || payload.agent_id)
      return null;
    const project = projectOf(folder);
    if (!project || readProject(home, project.key) === null) return null;
    const text = leadNotes(readNotes(projectTeamDir(home, project.key)));
    return text === null
      ? null
      : { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } };
  } catch {
    return null;
  }
}

async function main() {
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > MAX_STDIN) return;
    chunks.push(chunk);
  }
  const answer = contextFor(JSON.parse(Buffer.concat(chunks).toString('utf8')));
  if (answer) await new Promise((done) => process.stdout.write(JSON.stringify(answer), done));
}

/**
 * True only when Node was started on this very file: the real path of process.argv[1] is this module's own. A name check
 * (endsWith) also fires for any file whose name ends the same, such as xguard.mjs importing guard.mjs.
 */
function runAsScript() {
  try {
    const script = process.argv[1];
    if (typeof script !== 'string' || script === '') return false;
    const own = pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href;
    return pathToFileURL(realpathSync(script)).href === own;
  } catch {
    return false;
  }
}

// Run only as a script, so tests can import its functions. Exit 0 always: notes must never stop a session.
if (runAsScript()) {
  process.on('uncaughtException', () => process.exit(0));
  process.on('unhandledRejection', () => process.exit(0));
  main().then(
    () => process.exit(0),
    () => process.exit(0),
  );
}
