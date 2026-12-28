# Threat model

Written for 5.0 (24 Dec 2026), with an attack on every door. [SAFETY.md](SAFETY.md) says what each part does; this says
who might attack it, what stops them, and what doesn't.

## What is worth protecting

1. **Your approval.** Nothing runs or changes a file that you, or a rule you accepted, didn't allow.
2. **Your code and secrets.** Nothing leaves this PC through World of Agents.
3. **The team's instructions.** Agents read their files, skills and notes as instructions, so planting text there lasts.
4. **What you believe you see.** The page and the pane must not be made to lie to you.

## Who attacks

| Who                                                                 | What they control                    | In scope     |
| ------------------------------------------------------------------- | ------------------------------------ | ------------ |
| Text an agent reads: a web page, a dependency's README, a file      | The agent's next words and calls     | Yes, first   |
| A website open in your browser                                      | Requests to 127.0.0.1, blind         | Yes          |
| A repository you cloned                                             | The project's files and settings     | Yes          |
| The author of a skill you add from GitHub                           | One SKILL.md, now and at each update | Yes          |
| Whatever Flint hears or reads                                       | One line of text                     | Yes          |
| Another program on the PC, without your user's rights               | A port on 127.0.0.1                  | Yes          |
| A program running as you                                            | Everything you can do                | No: it won   |
| Claude Code, the desktop app, Node or the browser being compromised | Everything                           | No: we trust |

## The doors

| Door                                 | What stops the attack                                                                                                                             | What is left                                                                |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Agent to your files and shell        | Claude Code's prompts; least-privilege tools; the guard, which only denies and fails closed                                                       | `npm test` and `npm run check` run what the project holds, unasked          |
| Agent to the team's folder           | The guard on Edit, Write and shell commands that name it, by path and by where it lands; the setup's denies                                       | A shell command that builds the path without naming it, once you approve it |
| Agent text to the page and pane      | Plain text only, no HTML, no links, flags from event types and never from words, a strict page policy                                             | An agent can still write something false in plain words                     |
| `/api/hook`, `ledger`, `key`, `stop` | A random token per hall, no Origin, the Host check, strict schemas and size caps                                                                  | Anything that can read the token file is you                                |
| The hall's port                      | A handshake proves the hall before anything is posted to it                                                                                       | A program that takes the port first keeps the hall from starting            |
| `/api/events`                        | No CORS header, the Host check, and from 5.0 no other site's page at all                                                                          | Any program on the PC can read the events, as it could always               |
| The Team page                        | A one-time key for 60 seconds, an HttpOnly SameSite cookie bound to one project, the exact Origin                                                 | The link is briefly visible in the browser's command line                   |
| Notes for the Lead (5.1)             | Only a note you approved after seeing it whole with its flags; one line, no hidden text; handed over as context, to the Lead's own session alone  | The Lead starts everyone: a wrong note you approve reaches the furthest     |
| Saved runs (5.1)                     | Only on your yes, one project's page sees only its own, ids not paths, no link followed, a strict schema on reading, agents kept out by the guard | Plain text on disk: it can quote code, for any program that runs as you     |
| A skill from GitHub                  | One fixed host, no redirect, a size cap, the whole text shown with its flags, saved exactly as shown                                              | You approve instructions someone else wrote. Read them                      |
| A cloned repository                  | Teams live outside the project; the setup never overwrites settings of its own accord                                                             | Its npm scripts, once you let them run                                      |
| Flint                                | Off by default, its own key, never sent; one visible line; you press a button, then Enter                                                         | A misheard task. Read it                                                    |
| The files an agent changed (5.1)     | A path inside the project only, checked in the hook, the hall and the page; no `.env` file, no hidden character                                   | What a shell command changed isn't listed: read the diff                    |
| Notifications                        | Our words and the roster's names only, never agent text                                                                                           | None known                                                                  |
| `~/.world-of-agents/port`            | Digits from 1024 to 65535 only, always 127.0.0.1; the guard keeps agents out of the folder                                                        | None known                                                                  |

## The attack, 24 Dec 2026

A script went at the built hall and the guard in a throwaway home, on a port of its own, 60 attempts: every route
without a token, with one but from a web page, and under another name (DNS rebinding); path traversal eleven ways; the
one-time key used twice and from another origin; skill links to other hosts; Flint's door with the wrong key, hidden text
and a flood; oversized headers and bodies; 300 half-open requests; and the guard with agents after the team's folder.

- **Found and fixed:** another site's page could hold `/api/events` open, as often as it liked. It could not read a word,
  but the hall would never have been idle, so never have stopped, and each stream cost memory. The hall now refuses a
  request the browser marks as another site's.
- **Found and fixed while adding the port setting:** a hall still running on the old port would have deleted the new
  hall's token when it stopped. A hall now deletes only its own.
- Everything else held.

**Not attacked:** Claude Code's own permission prompts, the desktop app, a real model under prompt injection (the real run
is the place to watch for it), and macOS or Linux. The same hands wrote the code and the attack: it is no outside review.
