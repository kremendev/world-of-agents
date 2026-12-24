# Upgrades, 4.1 to 5.0

**Status, 24 Dec 2026:** all of it is built as 5.0.0 except what needs Dima: the raised hand, work animations, the video,
the types from a newer Claude Code, a tray icon, the four yes-or-no items and the real run ([before-5.0.md](before-5.0.md)).

A proposal from 24 Dec 2026, waiting for Dima. Nothing here is agreed or built, except 4.1.0, which is prepared.

**Where each item comes from:** **B** is already in a backlog or a known limit, **F** was found on 24 Dec while testing
4.1.0, **N** is a new idea. **Size:** S is one part, M a few parts, L a version of its own.

**The idea in one line:** 4.x makes a run easier to trust and to use afterwards, and 5.0 makes World of Agents an app
you leave open all day.

| Version | Theme                | What you get                                                     |
| ------- | -------------------- | ---------------------------------------------------------------- |
| 4.1.0   | Copy summary         | Prepared. Your short check in the desktop app, then the tag      |
| 4.1.1   | Upkeep               | Clean audit, tests on GitHub, current prices, a small CLAUDE.md  |
| 4.2     | The keep comes alive | Raised hand, apprentices, real work animations                   |
| 4.3     | Runs you can look at | Time and tokens per card, files changed, past runs               |
| 4.4     | Closing the loop     | A finding becomes a task, a team that says when it didn't load   |
| 4.5     | Anyone can run it    | macOS and Linux, a free port, a first-run guide                  |
| 5.0     | The desktop app      | Its own window, tray and notifications, Flint, the real run test |

## 4.1.1: upkeep (went into 4.1.0)

Do this first: it is small, and everything after it gets safer and cheaper. **Items 1 to 4 are done (24 Dec):** the audit is
at 0, with minimatch 11.0.10 and jsdom 29.1.1 in place of the bigger jumps below, and CLAUDE.md is at 97,000 characters.

1. **A clean `npm audit`** (F, S). 13 findings, 2 critical (vite, cross-spawn), all in dev tools; what ships has none.
   vite, cross-spawn, ws and semver have a plain fix. minimatch needs typescript-eslint 8.77, which may also let the
   `minimatch` override go. parse5 needs jsdom 31, a major: on its own.
2. **Tests on GitHub** (F, S). The only workflow is `pages.yml`, which builds the demo and runs no tests, so a broken
   push still goes to the public demo. Add typecheck, lint, format, Vitest and `check:hall` on every push, on Windows
   and Linux, `contents: read` only. The pane's kit tests need Claude Code, so they stay on your PC.
3. **Prices for the 5.6 models** (F, S). The ledger prices the 5.5 models and Fable 5.2, dated 13 Nov. The agents ran on
   5.5 on 24 Dec; once Claude Code moves them to 5.6, those tokens show as "Not priced".
4. **CLAUDE.md cut down** (F, M). It is 150,000 characters, and every session in this repo loads it. "Status and next
   steps" is 55,600 of them and is history: move it to `docs/HISTORY.md` and keep about 20 lines on where things stand.
   The security rules stay.
5. **The mods API types** (F, S). They are from Claude Code 2.1.318 and this PC runs 2.1.330. Refresh them, then look
   for a call that only sets the mode: "Switch to Manual" (B) waits for one.
6. **Small leftovers** (B, S). The focus after "Show in Activity" uses the pattern that lost the focus in 4.1.0's top
   bar; and one paragraph is in `v4-build-plan.md` twice.

## 4.2: the keep comes alive

1. **The raised hand** (B, S). Waits for your Tripo files in `tripo\raise-hand\`. If they aren't there when 4.2 starts,
   drop the item: it has moved through three releases.
2. **Apprentices** (B, M). One small figure per guild beside its lead while a specialist works. Today a specialist is
   only a "+ React dev" on a name tag, so your own team is the least visible part of the keep.
3. **Work animations** (B, M). Reading, the orcs' keyboard smash, hammering, drinking, sparring. The models
   already take 15.67 of their 16 MB (8.34 of 9 MB compressed), so either clips are shared or the budget goes up.
4. **Evening and night** (N, S). The keep's light follows your clock, with a switch to hold it. It is a look change, so
   a picture for you first.
5. **Frame time on weak graphics** (B, S). Only your RTX 5070 was measured. Measure the integrated Radeon, then add a
   "Low" setting if it needs one.

## 4.3: runs you can look at

The most useful version of the five. Today a run is gone once the hall stops.

1. **Time and tokens per card** (N, M). Which agent took how long and used how much. On 24 Dec one small run cost $0.58,
   and Opus was $0.53 of it: you should see that without asking.
2. **Files changed, per agent** (B, M). **Needs your yes:** `send.mjs` forwards no path today, by your rule. My proposal:
   paths inside the project only, relative, never `.env` files, never contents.
3. **Past runs** (N, L). A list of finished runs with their summaries. **Needs your yes:** the hall keeps activity in
   memory only today. My proposal: off by default, summaries only, in `~/.world-of-agents`, the last 50, with a delete
   button.
4. **Replay** (N, M). Play a past run in the keep at 4x. It is also the best portfolio demo: a real run, not a script.
   It would need the run's events saved too, so decide it together with item 3.

## 4.4: closing the loop

1. **A finding becomes a task** (N, M). A button on a review finding puts "Fix server.js:20 …" into the prompt box, and
   you press Enter. **Needs your yes:** it would be the first agent text the pane puts there. The whole text shown
   first, cleaned and capped, never sent for you.
2. **The Lead's words for a pull request** (N, S). Copy summary in two more shapes: a commit message and a short note.
3. **"The team didn't load"** (B, S). The pane says so when the team plugin fails, instead of leaving you to wonder.
4. **A tighter shell for specialists** (B, S). "Edits files and runs checks" gives a whole Bash today. If agent files
   accept `Bash(npm test)` as a pattern, the preset can be exactly that. A probe first.
5. **Notes for the Lead** (B, M). Only the guild leads have approved notes now. Your plan B from v3.7; a probe first.

## 4.5: anyone can run it

1. **macOS and Linux** (B, L). "Tested on Windows only" is the biggest limit for anyone who finds the repo. 4.1.1's
   Linux tests come first, then real installs. The voice needs its own answer on each system.
2. **A port of your choice** (B, M). 4319 is fixed in 11 files, and if another program holds it there is no hall.
3. **A first-run guide** (N, M). Trust, setup, team and first task as one checklist in the pane that ticks itself.
   Today that is a README, three skills and three pasted commands.
4. **A 60-second video** (N, S) at the top of the README, recorded from a replay.

## 5.0: the desktop app

1. **Its own window** (B, L). The hall as an app that only watches: a tray icon, and a notification when an agent needs
   you or the team is done. No API key and no cost. It never approves anything: that stays in the Claude app.
2. **Flint** (B, L). "Hey Flint, ask the Lead to…". Its own key, off by default, capped, the text shown whole in the
   pane, and you press Enter. The rules are already written in `v3-brief.md`.
3. **A security pass** (N, M). A written threat model, then an attack on every door: the hall's API, the one-time key,
   the guard, skills from GitHub, Flint's endpoint. It fits where you are heading, and it is good portfolio material.
4. **The real run** (Dima, 24 Dec). Before the 5.0 tag, a real project from an empty folder to a finished app, by the
   whole team: a plan, all five agents, a specialist, a failed review and its fix, quality gates on. Write down the
   cost, the time, and every place you had to step in.

Not in 5.0: an app you chat in. It needs an API key, paid per token. The ledger already has the numbers to price it.

## Leave out

- **Approving from the hall page:** rejected for good (13 Nov).
- **The project's backlog on the hall's dashboard:** "not now" (12 Nov); the hall can't read project files.
- **three.js 0.188, Vite 8, TypeScript 7:** no gain for you yet, and each is a task of its own.

## Decisions for Dima

1. The order: is 4.3 before 4.2 better? I think so if the raised-hand files aren't ready: it is the more useful one.
2. 4.3: may file paths reach the hall?
3. 4.3: may run summaries be saved on disk?
4. 4.4: may a review finding be put into the prompt box?
