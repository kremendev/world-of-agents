# History

How World of Agents was built, version by version, up to v4.1.0: what was done, what was found, and what Dima decided.
It was CLAUDE.md's "Status and next steps" until 24 Dec 2026, moved here word for word because every session loaded it.
What each version brought is in `CHANGELOG.md`; the rules that hold today are in `CLAUDE.md`.

Done: project setup, event schema, sprite pipeline, the full Forge Hall, and:

1. The "Create a dashboard" demo run. `App` creates a player for `DEMO_RUN` (9 steps of 8 s, about 66 s);
   every entry goes through `parseEvent()` (rejects are `console.warn`ed in dev only), then
   `officeReducer()` (tasks capped at 20, messages at 100). The dashboard shows "No tasks yet", up to 5
   tiles (4 + "+N" when there are more), done count and progress bar; the furnace label says "cold" or
   "N working". Play / Pause / Restart buttons: Pause stops the script only (walks finish, chat goes on);
   Restart puts every agent back at its rest spot at once.
2. Walking. Agents start in the rest room and walk to where their state says (`destinationFor()`, rules
   in destination.test.ts). The script sends no `walking` events, and a test checks that every walk ends
   before the next step. Walking hops 1px every 150 ms, a seated orc writing jitters and shakes its keyboard
   with "!!", and busy agents bob. State bubbles over every agent (none while the state is `walking`),
   message speech bubbles (since 2d the first sentence only, cleaned of Markdown as the voice cleans it, at most 90
   chars, up 4 s plus 60 ms per shown character and at most 10 s, never while the agent walks, and an agent's next bubble
   waits for the one it shows), and rest-room small talk every 3 s.
3. Lights and the page (docs/step3-brief.md). The furnace mouth goes `#5a2a10` / `#f08a3c` / `#ffb15a`
   with 0 / 1 / 2+ working, with a glow that grows up to 4; candles, braziers, the fire and every halo
   flicker (off with reduced motion). The task bar (Send trims, ignores empty, caps at 500, labels the run and
   restarts it, and the Lead's first line quotes it: `On it: <task>. Planning the work first.`; v1 sends nothing
   anywhere). Under the hall: the task board, and the agent panel for the
   agent picked with the buttons over the sprites (Lead/PM by default): race, look, state, task, v2
   model and tools, waiting note. The reducer keeps a `log` of state changes and messages (200 max) for the
   activity feed. An `aria-live` region reads out messages sent to you.
4. v2 (docs/v2-brief.md): observer mode, no Agent SDK and no API key. A Claude Code plugin (`plugin/`: the
   five agents and hooks) reports to a hall server on 127.0.0.1, which sends the same events to the page over
   Server-Sent Events. Milestone 1 (plugin and payload capture) is done; real payload fields are in
   docs/v2-hooks.md. Milestone 2 (the hall server, `server/`) is done: `npm run hall` builds the page and
   serves it with the API on 127.0.0.1:4319. The token in ~/.world-of-agents/token is new at every start and
   deleted on Ctrl+C or when the terminal closes. The hall adopts the first session it hears from; after
   that a new, cleared or resumed session switches it, and from 3.4g so does a prompt typed in another session (never a
   frame): the session you type into is the one you watch. From 3.5c it keeps the runs of the last 3 sessions (the one it
   follows included, 500 events each, memory only): going back to one sends `replaying`, its run as it stood, then
   `replayed` with the same start id, and a kept session's own hooks keep its run up to date. A resume of the session it already follows keeps the run
   (2d): the desktop app resumes a session in a fresh process after a focus change, and that wiped the Lead's answer
   from the feed. A card goes Done at its agent's SubagentStop; a
   `<task-notification>` status other than completed reopens it. Claude Code frames (any prompt that starts
   with a tag) never reach the hall as text. `PermissionRequest` names the agent asking, at once; a
   `permission_prompt` 6 s later names nobody and only guesses (the running subagent that last used Edit, Write or
   Bash) in a session where no `PermissionRequest` has arrived. `idle_prompt` is not an approval wait: `awaiting-prompt`, calm text in
   the status line. Fixtures: run 1 (`-p`), run 2 (interactive, `auto`), run 3 and run 4 (interactive, `default`). Milestone 3 (Live mode in the page) is done: the page checks
   `/api/health` on load (1 s), follows the hall over SSE, and rebuilds from the replay on reconnect, so agents stay
   put while it is offline. `VITE_LIVE=false` skips all of it. In Demo it re-checks every 5 s and offers "Go live",
   never switching on its own. An always-there status line turns into the needs-you banner, so nothing below it
   moves. After the first real run: the whole hall fits the first screen, the team's activity feed takes the rest of
   the width (under the hall when narrow; clicking an agent filters it), and the task bar is Demo only, at the top of that
   column. The status line has no box until someone waits for approval: in a box it looked like a disabled input. `public/favicon.svg` is the
   banner's anvil and flame at 16x16. In Live a dev fetches its scroll from the Lead's room before its desk, and a waiting Lead stands on the dev
   room carpet. `SessionEnd` sends all five idle, then `session-end`. There are no token counts in either mode.
   Tests stub `VITE_LIVE`, `fetch` and `EventSource` (src/test/fakeEventSource.ts). Milestone 4 is done: `bin/woa`, the
   README (written so a fresh clone works by following it alone), the MIT license, the roster test and the Pages
   workflow. The hosted demo is built with `VITE_LIVE=false` and the base path `/world-of-agents/`, and it needs the
   repo's Settings, Pages, Source set to GitHub Actions. Its status line says it calls no AI and links to the README,
   and may wrap, because an ellipsis could hide the link. The unused `tokens` event is gone, and the dev proxy no longer
   prints an error every 5 s when no hall is running (a hall dying mid-stream still prints).

5. v3 (docs/v3-brief.md). Milestone 0: v2 is released as the `v2.0.0` tag and GitHub release. The repo is its own
   marketplace, so the plugin installs as `world-of-agents@world-of-agents` from `kremendev/world-of-agents#v2.2.0`, and
   its `settings.json` makes the Lead the main agent. `v2.1.0` is the first release with a marketplace file; `v2.0.0` has
   none, so it can't be pinned. `v2.2.0` is the first with the handshake. The desktop test passed: installed at local
   scope with `claude plugin install` in the project, then run in the desktop app's Code tab, the Lead answered and the
   hall followed the whole run (2 of 2 cards). That run was almost certainly in Auto: a new session in `woa-test`, whose
   local settings set no mode, starts in Auto from the user settings. `woa-test` now runs the `v2.2.0` install.
   Milestone 1 (the spike) is done: `docs/v3-spike.md` has the answers, and the brief follows from them. Its throwaway mod
   is on the local `spike/mods` branch, never pushed: it is unreviewed and the repo is public.

Next: milestone 2 in four parts (docs/v3-m2-plan.md, approved 6 Nov). 2a (the guard hook and the setup skills) is done.
2b (the team pane: the mod, its toolchain and kit tests) is done, desktop-checked on 7 Nov. 2c (processes: the prebuilt
hall, its start, the Node check, voice) is done, desktop-checked on 8 Nov with 2b's leftovers; that check found the
Auto "needs you" bug and the double "team is done" (plan decisions 16 to 20). 2d (hall fixes, `dev:refresh`, Zod's
locales out of the bundle, the temporary query measurement) is built and checked by tests and planted bugs (10 Nov). Its
desktop check (10 Nov) passed the desk time, the hurrying and the feed after a session switch, and changed the bubbles
and the feed: the first sentence in a bubble, whole reports in rows that expand, flagged rows (plan, "What 2d's desktop
check changed"), and its re-check passed. The setup skill's upgrade path from older templates (plan decision 26)
passed its desktop check in `woa-m2-test`. `v3.0.0` is released (10 Nov): the minimum Claude Code version measured as
2.1.299 (plan decision 27), the notes in docs/release-notes/v3.0.0.md. The install check (11 Nov, step 7 of the plan's
"Releasing v3.0.0") found the Plugins screen installs at user scope without asking, and the desktop app took the setup's
mode only in a git repository; the README, the notes and the release page (edited, no new tag) say so. `v3.0.1` (the
plan's "v3.0.1: small fixes", desktop-checked 11 Nov) is released (11 Nov, tag `v3.0.1` on `bba6710`): the setup keeps
the user's rules, in a first setup too, the pane warns when the plugin is on for every project, "Written." promises no
mode, and the minimum Claude Code version is 2.1.312, the oldest measured with the pane's `$.settings.read`.
`woa-test` and `woa-v3-test` run it from GitHub at local scope; `woa-m2-test` stays on `woa-dev`, whose copy needs
`npm run dev:refresh` before the next desktop check (the plan's "Releasing v3.0.1", step 6).

6. The long run, v3.1.0 to v3.4.0 (Dima's brief of 11 Nov), on the branch `v3-next`, built alone and tested by Dima at the
   end. Commits go on `v3-next` only, one per finished part, pushed there: never `main`, never a tag or a release. After
   each part: `npm run check` from `D:\`, `check:hall` when the hall changes, planted bugs for the new logic, and this
   status. Each version gets a desktop checklist for Dima in docs/release-notes/<version>-check.md. Real model runs only
   where nothing else can prove a fact, tiny, in throwaway folders under D:\Dev\scratch\woa-*, deleted after use.
   Done: 3.1a (the Reviewer's report format, its parser, the hall's Read/Grep/Glob counts on the Reviewer's report).
   3.1b (the Reviewer on Opus, the guard denies an Agent call with `model`; a terminal run showed Opus follows the format,
   its report is a parser case). v3.1.0's desktop checklist has steps for both.
   3.1c (the Review board: review rows in the feed, the Reviewer's button opens it, "and reviews" in its label).
   3.1d (the "For you" strip: unread To you, Needs you and Failed rows above the feed, whatever the agent filter, read
   marks kept per hall start; "Only for me"; useLiveHall now gives the page the hall's start id).
   3.1e (Copy on an opened row and each review card; it removes every Cc and Cf character, tag characters included,
   wider than the plan drafted). 3.1f (the review's fixes, 12 Nov: the guard denies `isolation` other than none or
   "worktree"; every plugin script's run check compares real paths, never a name). v3.1.0 is built; its desktop
   checklist is docs/release-notes/v3.1.0-check.md.
   v3.1.0 is released (13 Nov, after Dima's desktop test): tag `v3.1.0` on `703f135`, main fast-forwarded to it, the
   GitHub release from docs/release-notes/v3.1.0.md.
   v3.2.0 (docs/v3.2-plan.md): 3.2a done (every turn's usage, the Lead's and each subagent's, from turn.complete, added
   per model to `ledger` in $.store, one count at a time; the pane's "This PC" line with the value at the dated API
   prices).
   3.2b done (the total in the hall's page header: hooks/ledger-post.mjs; POST /api/ledger; a named `ledger` SSE event
   through parseLedger()). 3.2c done (12 Nov, Dima's L7: the pane's "Count past sessions" runs hooks/ledger-past.mjs,
   which prints a ledger of whole numbers from the transcripts before the live ledger began; pastOf() keeps only that,
   as `ledger-past` in $.store, and the pane and the hall show one total).
   3.2d done (13 Nov, after Dima's desktop check of v3.2.0, docs/v3.2-plan.md "3.2d"): a hall the mod starts itself
   gets the total as it answers; the hall states its plugin version (handshake, /api/health, the page's badge) and the
   pane names another install's hall instead of linking to it; the ledger is per session, the Lead's cache writes priced
   at 1 hour, Recount replaces each settled session's count with its transcript's, exact; billions as "1.18B".
   The v3.2.0 checklist is docs/release-notes/v3.2.0-check.md.
   v3.2.0 is released (14 Nov, after Dima's re-check): tag `v3.2.0` on `62124fa`, main fast-forwarded to it, the GitHub
   release from docs/release-notes/v3.2.0.md. His re-check's one note, free port 4319 before step 9, is in the checklist.
   v3.3.0 (docs/v3.3-plan.md): 3.3a done (the quality gate, its switch skills, the hall's gate verdicts, the pane's gate
   lines; three real runs: the send-back loop and the pass path work, an agent fixing from the gate's output not seen).
   3.3b done (BACKLOG.md and plan once, approve once: the Lead
   has Edit, Write, EnterPlanMode and ExitPlanMode; the guard denies the Lead any edit but BACKLOG.md). 3.3c done (the
   review's fixes, 12 Nov: the guard lstats BACKLOG.md and denies a link, a junction, a folder or a second name; the two
   devs run npm run check last and report its exit code; G11 is "not now", in the plan's backlog). 3.3d done (14 Nov,
   Dima's decision after a real run: Claude Code shows no exit code on a pass, so the devs report "npm run check: passed",
   or "failed (exit N)" with a code they saw, and never run a command just to read one; the Lead says "checked, passed";
   and a card whose gate failed stays open when the Lead's Agent call comes back "completed"). The v3.3.0 checklist
   is docs/release-notes/v3.3.0-check.md. v3.3.0 is released (14 Nov, after Dima's desktop run): tag `v3.3.0` on `cfc4200`, main fast-forwarded to it, the
   GitHub release from docs/release-notes/v3.3.0.md.
   v3.4.0 (docs/v3.4-plan.md): the local-plugin approach is proven (a folder marketplace, local scope, loaded in place,
   `woa-team:<id>`; no model run). 3.4a done (plugin/team/, setup-team). 3.4b done (the guard's team rows from team.json, every start denied
   without it, the folder rule; template version 3 denies Read/Edit/Write on ~/.world-of-agents/**, versions/2.json the
   v3.0 one; guild leads have Agent and memory: local, the Lead memory: local (memory off since 3.4f); from the review, Edit and Write into
   ~/.world-of-agents denied for every caller, as written and as resolved). 3.4d done (a `specialist` event; the hall
   shows a guild lead's specialists at work in its name plate and screen-reader label, the pane under the lead; names from
   the agent type's shape only). 3.4c done (12 Nov, Dima's T8: the pane's "Change skills" makes a one-time key, hands
   it to the hall through hall-key.mjs's stdin and shows the link with it after a #; the page takes it out of the address
   bar at once and exchanges it once, within 60 s, for an HttpOnly, SameSite=Strict cookie; the Team panel adds,
   changes, deletes and gives skills through POST /api/team, with a full preview, flags and refusals; every change is a
   line in the pane through team-log.mjs). 3.4e done (14 Nov: the specialists report the check as the devs do since
   3.3d, and the ones that edit change only their task's files and leave no backup copies). 3.4f done (14 Nov, Dima's
   decisions after the self-check: the Designer changes only its task's files; the Lead passes a request for a
   specialist on to its guild lead, naming it, and guild leads hand work over when asked or when it is more than a small
   change; the Lead's `Agent` is bare, because its list became the whole session's and hid the specialists from the
   guild leads; agent memory is off, and the guard denies a write into any of the three agent memory folders with its own reason;
   the devs and the specialists run exactly `npm run check`, nothing added; a real run saw the Frontend dev start its
   React dev; the engine has no pattern for an `Agent(...)` list, so the Lead's `Agent` stays bare). 3.4g done (14 Nov,
   Dima's desktop test of v3.4.0: a prompt typed in another session takes the hall over, because a newer session had
   taken it and the older one, still open, sent no SessionStart, so its run never reached the page; the devs and the
   specialists run tests only as `npm test` or `npm run check`; the Lead's hand-off says who, not how, so "the React
   dev" is no reason to use React or to rule it out). 3.4h done (14 Nov, Dima's re-check: the older-hall line says
   "Close your other sessions, here and in other projects.", because after an update another session in the same
   project can keep the old hall; the README says a hall stops when its session closes or reloads an updated plugin,
   and a `/reload-plugins` that brings nothing new keeps it). The v3.4.0 checklist is docs/release-notes/v3.4.0-check.md. v3.4.0 is
   released (14 Nov, after Dima's re-check): tag `v3.4.0` on `ee78885`, main fast-forwarded to it, the GitHub release
   from docs/release-notes/v3.4.0.md.

7. The review's fixes (12 Nov, Dima's review of `v3-next`), folded into the versions they belong to, `v3-next` rebuilt
   once with `--force-with-lease`: 3.1f (Agent `isolation` none or "worktree" only; every plugin script's run check by
   real path), 3.2c (past sessions, L7), 3.3c (BACKLOG.md looked at with lstat; the devs run npm run check last), 3.4b's
   folder rule (Edit and Write into ~/.world-of-agents denied for every caller, as written and as resolved), 3.4c (the
   skill buttons, T8), the specialists' prompts in 3.4a. G11 is "not now". What waits for Dima: his desktop checks in
   order (v3.1.0 to v3.4.0), then the tags, one version at a time, on `main`.

8. Dima's desktop checks (13 Nov). v3.1.0 passed and is released. v3.2.0's failed step 6 (no total in the hall's header
   after an app restart) and he decided the self-check's findings: 3.2d (docs/v3.2-plan.md, L10 to L16) fixes the cause
   and adds the hall's version, the per-session ledger with Recount, the 1-hour cache-write price and "1.18B". `v3-next`
   was rebuilt a second time with `--force-with-lease`: 3.2d and the amended prepare commit, then v3.3 and v3.4 replayed
   on top (3.4c's change-log read moved into the same "the hall became ours" step as the ledger's push, fixing the same
   race there). What waits for Dima: v3.3.0's and v3.4.0's checks, then their tags (v3.2.0 passed its re-check and is released, 14 Nov).

9. v3.3.0's self-check (14 Nov), before Dima's part. Real runs in a throwaway project found the devs' report had no
   `npm run check: exit 0` (Claude Code shows no exit code on a pass), and a card whose gate failed going Done when the
   Lead's Agent call came back. Dima decided the report (3.3d: "passed", or "failed (exit N)" with a code seen), the card
   fix went in with it, and 3.4e gives the specialists the same rule. A later run had the dev chain the check with
   another command, which asked for approval; Dima decided they run it as one command on its own (3.3d, 3.4e), and the
   next run showed `npm run check: passed`, passed on by the Lead. `v3-next` was rebuilt a third, a fourth and a fifth time with
   `--force-with-lease` (all on 14 Nov); v3.3.0 is `cfc4200` (v3.4.0 then `6d97400`). Dima's desktop run of v3.3.0
   passed (in Auto); its one finding, a dev that broke another agent's file to prove its test could fail, became the
   rule that the devs and the specialists change only their task's files and leave no backup copies. Steps 6, 7 and 12 ran for real (docs/v3.3-plan.md,
   "3.3d"); woa-m2-test lost its two "Always allow" echo rules (Dima). What waits for Dima: v3.4.0's checks, then its tag (v3.3.0 is released, 14 Nov).

10. v3.4.0's self-check (14 Nov). Without a person: the team setup, the guard's rows and folder rules, the settings
    upgrade and the team editor in Edge (19 of 20, the one failure the script's own). Three small real runs never saw a
    specialist start, and agent memory clashed with the guard. Dima decided 3.4f: the Designer's files rule, the Lead
    passing a request for a specialist on, the guild leads handing work over, and memory off with the guard's own
    reason; and checklist steps 7, 10, 20 and 21 reworded. The next real run found why no specialist had ever started:
    the Lead's `Agent(...)` list became the whole session's list, which the guild leads inherit. Dima chose a bare
    `Agent` for the Lead, and a run then saw the Frontend dev start its React dev and the hall show "+ React dev".
    `v3-next` was rebuilt a sixth, a seventh, an eighth and a ninth time with `--force-with-lease` (14 Nov); v3.4.0 is `ee78885`. The
    seventh, Dima's three follow-ups: the engine has no pattern for an `Agent(...)` list (exact names only), so the bare
    `Agent` stays; the devs and the specialists run exactly `npm run check`, nothing added; the memory deny covers all
    three agent memory folders. woa-m2-test lost the
    two "Always allow" rules of Dima's v3.3.0 run, and an empty memory folder a v3.4 session had left. The eighth, 3.4g,
    after Dima's desktop test of v3.4.0 (the team setup, the deny without a team, the upgrade, the React dev's counter
    and the missing memory folder passed): the hall follows the session you type into, the devs and the specialists run
    tests only as `npm test` or `npm run check`, and the Lead's hand-off says who, not how. The ninth, 3.4h, after
    Dima's re-check (step 7 again and the new step 22 passed): the older-hall line names every other session, and the
    README says which reloads stop the hall. v3.4.0 is released (14 Nov). Next: v3.5.0, written only, in
    docs/v3.4-plan.md ("v3.5.0, written only"); nothing of it is built, and the editor's redesign waits for Dima's
    review of a mockup.

11. Long run 2, v3.5.0 to v3.7.0 (Dima's brief of 14 Nov), on `v3-next`, alone until a version is ready for his test.
    Same rules as the first long run: one commit per finished part, pushed to `v3-next`; never `main`, a tag or a
    release; `--force-with-lease` only on `v3-next`, only to fold fixes into a version. After each part: `npm run check`
    from `D:\`, `check:hall` when the hall changes, planted bugs, and this status. Dima's real team is
    `~/.world-of-agents/team`: tests use a throwaway HOME. Stop for Dima on a rule to loosen, new art, or Pro limits.
    v3.5.0 (docs/v3.5-plan.md): 3.5a done (TypeScript 6.0.3, typescript-eslint 8.72.2, ESLint 10.15.0, `npm audit` clean
    through the minimatch override; the hooks plugin keeps its two classic rules). 3.5b done (the hall starts detached
    through hall-start.mjs, stops itself after 30 idle minutes, and a newer pane stops an older one from 3.5.0 on
    through POST /api/stop; proven end to end in the terminal CLI on port 4329; the desktop app keeps its processes in
    its package job, which is for Dima's checklist). 3.5c done (the hall keeps the last 3 sessions' runs in memory, 500
    events each; going back to one sends it as one replay with the same start id; a kept session's own hooks keep it up
    to date; checked in Edge on the built page). 3.5d done (the check always, by every specialist with a shell, and
    never a `cd` first or anything chained; one real run, $0.26, saw both run exactly `npm run check`). v3.5.0 is prepared, not tagged (plugin.json 3.5.0,
    docs/release-notes/v3.5.0.md, README pins on `#v3.5.0`). v3.5.0 is `ed42ec6`; its checklist is
    docs/release-notes/v3.5.0-check.md. docs/v3.6-plan.md and docs/v3.7-plan.md are written. Stopped (15 Nov) for
    Dima: his v3.5.0 check (then its tag), and the approved Team panel mockup before anything of v3.6.0 is built.

12. v3.6.0 (docs/v3.6-plan.md), after Dima approved the Team page mockup and sent its spec (15 Nov); the plan follows the
    spec. Nothing is tagged until Dima says v3.5.0 passed. 3.6a done (team.json version 2: `preset`, `on`, `generator`;
    a version 1 team reads as version 2 with every tool it had, the 8 defaults' agent files byte for byte as 3.5.0's; 5
    per guild; no shell preset in the Design guild; the guard denies a specialist that is off, its file kept; the
    generated text pinned to `GENERATOR` by a hash in team.test.ts). 3.6b done (POST /api/team takes `add-specialist`,
    `change-specialist`, `delete-specialist` and `switch`; the page and team.mjs make the same ids, tested in step; the
    pane's lines say "Specialist added: Form builder (Frontend)", "React dev (Frontend) switched off"). 3.6c done (the
    Team page as the approved mockup shows it, its own view with the hall kept running behind it; the token set and Inter;
    search, tabs with arrow keys, the switch, chips with Undo, "+ Add skill", both forms with live refusals and a live
    preview; in Edge on a throwaway hall, keyboard only, every change and the tab order passed, no console errors, and
    the check found the hall view never hid behind the page: `.app[hidden]`). 3.6d done (team-check.mjs answers by exit
    code; the pane says when the team's files are older; `/world-of-agents:setup-team-write` refreshes only the generated
    files of an older team, a version 1 one included, and stops at a SKILL.md changed by hand). v3.6.0 is prepared, not
    tagged (plugin.json 3.6.0, docs/release-notes/v3.6.0.md, README pins on `#v3.6.0`). 3.6e done (Dima's review, 15 Nov:
    every frontmatter value from the team's data quoted, since Claude Code dropped a whole frontmatter, tools included,
    for a role starting with ' or -, seen with `claude plugin validate` and a no-login run; GENERATOR 2; tests parse it
    with the `yaml` package under YAML 1.2 and 1.1; Undo puts a skill back where it was; "Change skills" is "Open Team
    page"). 3.6f done (the guard holds the shell to the roles that have one, as it holds Edit and Write: the two devs
    and `edits-and-checks` specialists; the main thread unchanged; Dima's `!` commands, driven through ConPTY in an
    interactive session, reach no hook at all). Waits for Dima: v3.5.0's desktop
    check and its tag first, then v3.6.0's check (docs/release-notes/v3.6.0-check.md, on 377bfbb) and its tag.

13. v3.7.0 (docs/v3.7-plan.md): 3.7a, the spike, done (15 Nov, six real Haiku runs, $0.011): a main-thread agent, the
    Lead's case, never preloads its `skills:` (by `--agent` or `settings.json`, any plugin, prefixed or not); a subagent
    preloads another plugin's skill (`woa-team:<name>`), so the guild leads can have notes as planned; a missing skill
    is one `[WARN]` in the debug log and the agent starts. Stopped for Dima: notes for the Lead (A guild leads only, B a
    `SessionStart` context hook, C the Lead reads its file). Dima chose A (15 Nov): notes for the four guild leads only; B is in the plan's backlog, C is out.
    3.7b done (the four guild leads' prompts may end a final report with one line `Proposed note: <fact>`; `proposalIn()`
    in map.ts takes it only from a guild lead's own `SubagentStop`, never a gate retry, and the feed shows an ordinary
    `note` row; src/team/note.ts reads the line; the review parser sets it aside). 3.7c done (the hall keeps proposals in memory, 20 at most; POST /api/team takes
    `note-approve`, `note-reject` and `note-delete` by id only, the text written being the hall's own copy; team.mjs
    writes notes.json under a strict schema, 20 notes of 300 characters a guild lead, and one skill per guild lead with
    notes, `notes-<agent>`, ids no team skill may take; the four guild leads' agent files preload
    `woa-team:notes-<agent>`; the refresh rewrites those skills, never notes.json; the pane says "Note approved for the
    Frontend dev"). 3.7d done (the Notes tab, as mockup pages 1 and 6 show it: "Waiting for you" and "Kept", a note
    whole with its link, command-like and instruction-like flags, Approve and Reject, Remove this note after a question;
    search finds notes by text and guild lead; in Edge, keyboard only, every change landed on disk). v3.7.0 is prepared, not tagged (plugin.json 3.7.0,
    docs/release-notes/v3.7.0.md, README pins on `#v3.7.0`).

14. Dima's change of plan (15 Nov): Claude runs the desktop checks it can; Dima tests once, on v3.7.0. v3.5.0 and
    v3.6.0 are never tagged (their notes and checklists stay in docs as history); v3.7.0's notes and README cover 3.5
    and 3.6, updating from v3.4.0. The guard's agent start got its test for an agent id that is no string (458484b).
    docs/release-notes/v3.7.0-check.md merges the three checklists, each step marked "Claude: passed" or "failed" with
    what was seen (throwaway copies on ports 4391 and 4339, Edge, no-login sessions, three real runs, $0.71, and the real
    30-minute idle stop), and ends with Dima's short list, on ab54fc5. The first real run failed twice, fixed in 3.7e (docs/v3.7-plan.md):
    the guild leads never tell a specialist to skip its own check, and a note is proposed only as the last line, the
    Lead passing one on in the user's words. Claude Code 2.1.325 warns about the plugin setting the main agent and the
    template's `Write(~/.world-of-agents/**)` deny: Dima's decisions, unchanged. v3.7.0 is released (16 Nov, after Dima's
    test): tag `v3.7.0` on `d89cdf2`, main fast-forwarded to it, the GitHub release from docs/release-notes/v3.7.0.md.

15. v3.8.0 (docs/v3.8-plan.md, Dima's brief of 16 Nov): template version 4, for those two warnings. 3.8a done (the
    probe on 2.1.325 and 2.1.318 with the desktop app's own setting sources; the setup writes `agent`, the plugin's
    settings.json is gone, the Write deny is gone; the guard's own reason for a main thread that isn't the Lead; nine
    planted bugs caught; a real run, $0.003, saw the Edit deny stop the Write tool). v3.8.0 is prepared, not tagged
    (plugin.json 3.8.0, docs/release-notes/v3.8.0.md, README pins on `#v3.8.0`). The desktop app couldn't be driven or
    its code unpacked (auto mode refused that), so its step is first on Dima's list in docs/release-notes/v3.8.0-check.md,
    and a stop. Commits carry no Claude trailer (Dima, 16 Nov). Then the plans Dima asked for, not built, each waiting
    for his review and, for the Team page, the page and the art, a mockup from Claude (design) first: v3.9-plan.md (A, a
    team per project and one skill library; probed: a registered marketplace per project keeps `woa-team:` names, a
    project-declared one is ignored), v3.10-plan.md (B, three ways to add a skill; probed: his Claude skills are on disk
    in `~/.claude/skills/synced`, a 40,000-character preloaded skill loads whole at about 3.7 characters a token, and
    the description never reaches the agent), v3.11-plan.md (C) and v4.0-plan.md (D).
    Dima's review (16 Nov): the guard's reason, yes. 3.8b done (68cb1d4): `woa` sets subagent depth 2 like the template,
    held together by `woa.test.ts` (at 1 Claude Code takes the Agent tool from every subagent, so no specialist could start
    under `woa`; a real run through a copy of `woa`, $0.172, saw the Frontend dev start its React dev), and the README
    warns against catalog installers. His answers are worked into the plans: the library holds skills only, specialists
    per project; no fallback to the shared team, a one-time copy per project on his command, specialist starts denied
    until then with a reason naming the step, the guild leads working, the shared folder kept as an unused backup; notes
    per project, the shared ones reviewed one by one at each copy, none from a copied team or the starter team; caps of
    1,024, 20,000 and 40,000 characters with each specialist's total in tokens on its page; his skills from
    `~/.claude/skills` only, labelled mine or built-in from the app's manifest; `yaml` 2.9.1 for headers (core schema,
    unique keys, alias limit, no custom tags); C with a mockup first; D is v4.0.0. Mockups come from Claude in his review
    chat: the Team page one for A and B, then C's, then D's style. Nothing of A to D is built until he sends the approved
    mockup. v3.8.0 is released (16 Nov, after Dima's test): tag `v3.8.0` on `08084f2`, main fast-forwarded to it.

16. v3.9.0 and v3.10.0 (docs/v3.9-plan.md, docs/v3.10-plan.md), built to the Team page mockup Dima approved on 16 Nov
    (he described it, since Claude Code can't open it), in order, each self-checked, then his short list. 3.9a done (the
    probes: `CLAUDE_PROJECT_DIR` is the project folder for every caller, a worktree agent's included, and the pane's
    `$.session.cwd()` is the same folder). 3.9b done (team.mjs: the project key from the folder's real path, team.json
    version 3 per project with its own marketplace `woa-<key>`, the library with each skill's source, giveOwnTeam() for
    the one-time copy or an empty team, changeProject() for the starter team, a copy, the library and the shared notes'
    review; the shared team only read; six planted bugs, all caught after two tests were sharpened). 3.9c done (the
    guard reads the session's project team by `CLAUDE_PROJECT_DIR`, the one environment variable it reads, never the
    hook's cwd; a project not moved yet keeps its guild leads and its specialist starts name the step; five planted bugs
    caught, and the self-check found the Lead's start failing closed there, fixed before the commit). 3.9d done (the
    setup per project: /world-of-agents:setup-team-write gives the project in its folder its own team once, a copy of
    the shared team with its notes for review or an empty one, refreshes an older project team's files only, and prints
    the three commands Dima runs once; team-check.mjs and team-log.mjs take {"project"} on stdin; five planted bugs).
    3.9e done (the hall, the mod and the Team page per project: the key and the session bound to the pane's project, a
    stop's project key so a proposal shows and is approved only in its own project, the pane's "no team of its own"
    line and button, the Team page to the mockup: project chip, banner, empty panel, starter team, copy, Library tab,
    shared notes to review; eight planted bugs caught, and the pane's every-project line, wrong since v3.8, fixed).
    v3.9.0 is prepared, not tagged (plugin.json 3.9.0, docs/release-notes/v3.9.0.md, README pins on `#v3.9.0`). 3.9f done
    (the self-check, docs/v3.9-plan.md: the setup skills, the three commands, twenty marketplaces, two real runs, $0.24,
    and the Team page in Edge on the plugin's own hall; it found that hall answering 409 for every project, because the
    bundled `defaults()` looked for the starter team in `plugin/hall`; fixed with `teamFiles`, two planted bugs caught).
    Its checklist is docs/release-notes/v3.9.0-check.md, with Dima's short list.

17. v3.10.0 (docs/v3.10-plan.md), built to the same approved mockup, after v3.9.0's self-check. 3.10a done (the probes:
    the skill format's 1,024-character description, which Claude Code itself doesn't enforce; the header keys of 30
    catalog skills; raw.githubusercontent.com sends gzip, 404s a folder or a missing file, and answers an old owner's name
    with 200; the synced folder now has a manifest of its own, a question for Dima). 3.10b done (team.mjs: a text up to
    20,000 characters, a library description one printable line up to 1,024, a specialist's skills up to 40,000
    characters together, checked in this project and every other before anything is written; each library skill's
    source with its facts (GitHub owner, repository, ref, path and license; a Claude skill's label and file; a pasted
    one's license); the specialist's page says what its skills cost every start, with a bar that turns amber past 85%,
    and "+ Add from library" leaves out what no longer fits; eleven planted bugs caught after two tests were sharpened).
    3.10c done (`server/skill-check.ts`: a SKILL.md from outside, its header parsed with `yaml` 2.9.1, now a dependency,
    core schema, unique keys, at most 5 aliases, any tag refused whole; name, description and license kept, every other
    key named and dropped, allowed-tools and hooks with what they would have done; the files its text names that don't
    come along; on the page, a skill's lines flagged "overrides your rules?" by their own rule, a note's by its own;
    fourteen of fifteen planted bugs caught, the fifteenth a second lock no input can reach). 3.10d done (the hall's
    side of the three ways in: `POST /api/team/skill`, which only reads, a pasted SKILL.md, Dima's Claude skills with
    their labels, a GitHub link through the hall's one network call; each check kept in memory per project and taken once
    by `take-skill`, which saves the hall's copy; Check for update's hall side came with it, `recheck` and `update-skill`;
    the bundle takes yaml's ES module build; seventeen planted bugs in a throwaway worktree, fifteen caught after two tests
    were sharpened and one bounded, two second locks no input can reach. The first try planted with `sed -i` in the working
    tree, and the size-cap test's endless stream crashed VS Code twice: Testing notes has the rules that came of it).
    3.10e done (Check for update on the page: a GitHub skill's link fetched again through the hall, the differences line
    by line with the added lines' flags, a new license, the refusals, then "Take the update" by the check's id or "Keep
    what I have"; fifteen planted bugs, all caught once one test was sharpened). 3.10f's page done ("+ Add a skill" as
    the approved mockup shows it: four ways in, your Claude skills in Yours and Built-in, and a third group, Not labelled,
    only when the app's list couldn't label some, since an unlabelled one may be Anthropic's; From GitHub with the three
    shapes; Paste; one check screen with the name and what it's for to edit, the facts and cost against 20,000, the amber
    boxes, the red refusals and the whole text, whose Add sends the check's id; the library's facts box gets Repository
    and ref, File and License; an answer that comes after a step was left is dropped; seventeen planted bugs, all caught).
    v3.10.0 is prepared, not tagged (plugin.json 3.10.0, docs/release-notes/v3.10.0.md, README pins on `#v3.10.0`, and
    in "What it never does" the hall's one network call and the Claude skills read only when asked). The self-check, 29
    of 29 in Edge on the plugin's own bundled hall with a real GitHub skill, is docs/release-notes/v3.10.0-check.md.
    Dima's review (16 Nov, docs/v3.10-plan.md): Not labelled as its own group, yes; labels stay with the desktop app's
    manifest (`creatorType` says who made a skill); one tag, v3.10.0, as with v3.7.0: v3.9.0 is never tagged, its notes
    and checklist stay in docs as history, v3.10.0's notes update from v3.8.0 with the per-project move, the README has
    one "New in v3.10", and the two checklists are merged into v3.10.0-check.md, with the move of his projects
    (`woa-test` and `woa-v3-test`, on v3.0.1 from GitHub) after the tag. The throwaways are deleted. His answers, the
    same day: a personal skill outside `synced/` is Not labelled, always (8838fcf: only the app's manifest saying
    `user` makes a skill Yours); and folder trust: in VS Code, Claude Code 2.1.325 asks before the first session in an
    untrusted folder, and declining starts it with `--ignore-persisted-trust` and without the project setting source, so
    without World of Agents (its settings hold the plugin's switch, the Lead and the denies). Started as the desktop app
    starts it, Claude Code read the project's settings with no trust record (no-login probe); the app itself is a step on
    his list. The README's setup has "4. Trust the project", and both parts of the list a trust step. v3.10.0 is
    released (17 Nov, on Dima's report that his list passed): tag `v3.10.0` on `a323dea`,
    main fast-forwarded to it, the GitHub release from docs/release-notes/v3.10.0.md. `release:check` passed split in
    two: in a throwaway worktree its `check:hall` failed only on the bundle's path comments, which named the modules
    through the `node_modules` junction (every changed line a comment), so `check:hall` ran in the repo, whose code is
    a323dea's, and `check` in the worktree; under the PowerShell tool `bash` isn't on PATH, so woa.test.ts
    and setup-skill's bash tests skip, and they ran again with Git Bash first on PATH. The traces read after the tag
    showed that list ran v3.7.0: `npm run dev:refresh` hadn't run (the dev install still 3.7.0, 15 Nov), `woa-m2-test`
    kept template 3 and the shared team, and no project had a team of its own; check the traces before a tag next
    time. v3.10.0's own desktop test then ran on the GitHub install (17 Nov): step 3 in `woa-trust-check2` (the app
    asked for trust on opening the folder, yes recorded the trust Claude Code reads, the session after the setup was
    the Lead with the pane, but in Auto from the user settings, now in the README's trust step), and part 2 in
    `woa-test` and `woa-v3-test` (template 4, each its own team enabled). Dima reports the React dev started in both
    (17 Nov), which closes the list. The traces can't show it either way: the desktop app removes a deleted session's
    transcript (woa-test's one session after its setup, 22:55, was deleted), and the hall replays only the session it
    follows. `woa-trust-check` and `woa-trust-check2` are gone.

18. v4.0.0 changes direction (Dima, 16 Nov): the Forge Keep in 3D. three.js, pinned and bundled; an anime style with
    cel shading, ink outlines and chibi proportions; nine areas joined by paths; states mapped to places; idle life
    that never shows work that isn't happening; and the page as a HUD over the world in the Team page's tokens. The 2x
    pixel redraw is dropped, and v3.11.0 (C) folds into the HUD part, 4d; its plan stays as history. docs/v4.0-plan.md
    is a plan only (parts 4a to 4f, with Dima's decisions, Claude's proposals and the questions marked apart). It waits
    for his review, and nothing of it is built before he approves. His question on where project specialists appear
    comes before 4b, as do Claude's on the 3 s desk hold and the places that depend on the task. Packed GLB images need
    `blob:`, which the CSP doesn't allow, so models carry none. Dima's notes of 17 Nov: the Forge Keep already exists as
    a prototype on the branch `forge-keep` (`town/`, three r160, Tripo characters, Blender scenery); 4a and 4b port its
    layout, assets and logic into `src/world`, never grey boxes and never a merge of `town/`, and its models come into
    main once. The plan has what Claude checked there (b11020a), and Dima's answers the same day, all Decided: under
    16 MB of files and 9 MB compressed, a character under 2 MB with its texture; three's newest release, proven by a
    real-render comparison against r160; the 2D hall frozen as the fallback; no chibi, the Tripo cast as made; idle
    never in a work place, the Forge counted as one (agents still walk through it); the desk hold seated with the
    screen dark at once; the Reviewer at the dev's desk, a Lead reading a dev's task in the Workshop, a waiting Lead in
    the War room; specialists A for 4b, B later; a raised-hand clip made in Tripo for all five before 4c. Open: the
    HUD mockup and the label font (before 4d). Tripo's terms are
    answered (Dima, 17 Nov): the models are his, the characters made on a paid plan, all rights reserved and outside
    the MIT licence (docs/ASSETS.md, in the words of `town/models/LICENSE.md` at 89ae8b1); the README's licence section
    says it once models land, with use, not access, and the build writes the notice beside the plugin's copy. The clips
    are Tripo's presets and the concept images our own. Dima approved the plan (17 Nov) and 4a started, in five
    steps: the foundation, the map in `src/world/`, the scene, the camera and the React side, the checks. Step 1 is
    done: three 0.187.0 pinned; the 17 keep models as GLB in src/world/models (7.04 MB, every buffer view byte for
    byte as on forge-keep and the same geometry through three 0.187's GLTFLoader); `.glb` served as
    `model/gltf-binary`; tools/models with the runner's allowlist (tested with Blender's Python and a stand-in bpy,
    a planted job refused, and the check planted out let it run); tests/models.test.ts; docs/ASSETS.md's list; the
    README's credits; eleven planted bugs in a throwaway worktree, all caught. The notice beside the plugin's copy
    comes with the step that bundles the models. Dima starts the runner only from tools/models/blender, his old copies
    in Documents\WoA-models deleted (17 Nov). Step 2 is done: src/world/map.ts, the town's world.js in strict
    TypeScript, identical in every room, spot, road line, graph node and all 420 routes (both run and compared), with
    map.test.ts; six planted bugs caught, once a test was sharpened (a terrace is reached from outside its house).
    Step 3 is done: src/world/scene/, the town's scene modules in its build order (the seeded random numbers depend on
    it), on the path where every model is there, with no agents (4b). The real-render comparison passes view by view
    (docs/v4.0-plan.md, Tech, "Checked"): eleven views at most 0.044% of pixels and 0.19/255 off. It found what a render
    alone hid: the line and grade passes reading an empty depth (fixed: the real one), and 0.187's bloom (r160's put
    back, bloom.ts). What is left is written down: 0.187's new PCF shadows (gone with shadows off in both), the signs'
    font, the particles. Three look questions for Dima from it: bloom, crease lines, the signs' font. models.test.ts
    unpacks two models and finds every vertex where it was; six planted bugs, all caught.
    Step 4 is done: camera.ts (the limits and the town's room framing as numbers; camera.test.ts holds every room,
    from nine sides, to the limits; the port renders pixel for pixel as before the move), WorldView in App's stage
    (the WebGL 2 probe, the 2D hall while it loads and as the fallback, the hidden-tab pause, the context's grace;
    WorldView.test.tsx), and the plugin's hall carrying the 17 models with MODELS-LICENSE.md beside them
    (install.test.ts). Twenty planted bugs (twelve in WorldView, five in the camera, three in the notice), all caught.
    Until 4b the world has no agents and until 4d there is no agent list, so on v3-next the stage's agent buttons go
    once the world is ready (the canvas's label already names the HUD's list, as the plan has it).
    Step 5 is done, and with it 4a (docs/v4.0-plan.md, Security and Tech, "Checked"): under the hall's header a GLB's
    packed image is refused (connect-src blob, the model drawn without it) and a plain one loads, a control without the
    policy loading both; the Pages build shows the world with no violation (no eval) and so does the plugin's own page
    under the header; a frame takes 9 ms at 100%, 125% and 150% on this PC's RTX 5070 (the integrated Radeon not
    measured); three and the scene are an 860 KB chunk (235 KB gzipped).
    Dima's answers (18 Nov, docs/v4.0-plan.md): r160's bloom; the town's look, so no crease lines (a side-by-side
    render for him to judge later, outside the repo); M PLUS Rounded 1c on the signs and the task board, self-hosted,
    Latin 800 only (install.test.ts holds the bundle to that one file; three planted bugs caught); the checks' scripts
    in tools/world-check/ with playwright-core and pngjs pinned; no release before 4d brings back agent selection for
    the keyboard and screen readers. 4b in four steps (docs/v4.0-plan.md, Parts). Step 1 is done: the five characters
    as GLB with their JPEGs beside them (8.64 MB together, 1.66 to 1.84 MB each, the models 15.67 MB in all, under the
    budget), each in docs/ASSETS.md with its ProduceID; textureUrl() looks a texture up in the bundle's own table;
    the hall serves .jpg as image/jpeg; the plugin's hall carries all 27 files and its notice names the textures;
    eight planted bugs caught.
    Step 2 is done: scene/cast.ts (the town's m6b-glb.js with its rigs' heights and groundY(): loaded, toon, clips,
    the seats with two-bone IK) and places.ts (START, idle areas only); the render comparison with the figures in, 20
    views, passes, and with shadows off only outline pixels differ; it found the Reviewer's lantern belongs on its root
    (Dima: so for 4b, ask again in 4c whether it follows the hand) and 4a's light pass missing the town's figure's-light
    clause; seats.mjs: 40 of 40 with reduced motion in both, without it 38 of 40 in both (the Backend dev's toes 5 cm up
    at two seats, as in the town); 16 planted bugs caught after three tests were sharpened. After 4b, its own part: the
    tests' temp folders (docs/v4.0-plan.md, Parts). Step 3 is done: placeFor() in places.ts, the 2D hall's rules on
    the keep's spots with Dima's answers (a waiting Lead in the War room in Live too, a Lead checking in the Workshop,
    the Reviewer beside the desk), seven new spots in map.ts (the scrolls at the War hall's board, the visits, the
    check); places.test.ts against the 2D hall's kinds over 2,160 cases; spots.mjs: all 20 standing spots and their
    walks on clear floor; ten planted bugs caught. Step 4 is done: walkers.ts (the turn mid-path, the hurry, the desk
    hold, reduced motion), world.update() and restart() through WorldView, the dev screens and the sparks only while
    their dev works at its desk; walk.mjs plays the demo into the world with no fault in either mode; 13 planted bugs
    caught. With it 4b is done. Dima's answers (18 Nov): the demo plays slower in the keep (KEEP_STEP_MS, 40 s a step,
    the least for every walk 38; the 2D hall keeps 8 s; App takes the keep's pace where it can draw; pace.test.ts),
    and the walk clip speeds up with the hurry up to the town's 2.6x; five planted bugs caught. Then (his review of the
    six-minute run) a Next step button in Demo: the player's next(stepMs), the walkers' landed() through WorldView's
    `skips` and world.land(), so the figures land, then the run moves on a step; walk.mjs with NEXT=6 finds no fault;
    six planted bugs caught. The tests' temp folders done: the sweep before every Vitest run (213 leftovers on its
    first), guard.test.ts's leaked folder fixed, the browser checks closing Edge in finally; eight planted bugs caught.
    The lantern (Dima, 18 Nov): the town's light on the root, the town's green flame in the hand with a 0.25 m halo, lit
    with the light; six planted bugs caught. Next: 4c, which waits for the raised-hand clip from Tripo.

19. The v4.0.0 build plan (docs/v4-build-plan.md, Dima, 19 Nov): fast, the heavy checks in its phase T, every open
    question answered (D1 to D23), the order 4d, 4c, 4f; a step's commit ticks it, and a question the plan doesn't answer
    is decided by its rule and logged at its end. 4d is done (19 and 20 Nov, 4d.1 to 4d.10): the HUD over the world,
    tested by React and Vitest tests only; its Edge checks wait for T (docs/v4.0-plan.md, Parts, 4d). 4c is done (20 Nov,
    4c.1 to 4c.7): idle life, small talk, the furnace, the markers and the screens, tested the same way, not waiting for
    the raised-hand clip (D7). 4f is done (20 Nov). Then Dima's three changes (20 Nov): the HUD from the first paint, no
    tag over another, and the card's look line from the keep's models; and T's half without him (docs/v4-build-plan.md,
    T): the world checks, 31 planted bugs, the screenshots, and seven fixes (an idle test, the rooms rail's counts after
    idle life, the world to the window's right edge, the tiles in a narrow window, the walk checks taught idle life, the
    beer garden out of idle life, never two agents resting on one spot). Then Dima's six fixes after his look at the shots
    (20 Nov): framing in the free area (setViewOffset), the Library's and the Courtyard's views with spots.mjs's view
    check, empty lines, the phone top bar, tags inside the window, a leader line; and a room chosen while following.
    Then his three changes (20 Nov): only Live's generic status line hides while a run has tasks, the view eases to a
    new free area (250 ms, at once with reduced motion), and on a phone the banner spans the window, the drawer under it.
    Then Dima's half of T (21 Nov): the scalings fine, the look approved, the Narrator pass replaced by an axe-core scan
    (tools/world-check/axe.mjs, passing in six states after its one finding); his four fixes (the phone at 320 x 480, the
    card's model line, the skull trophies as one piece, the scan); the README's pictures (D22). T is done. The raised-hand
    clip wasn't there, so it is 4.0.1's. R is done (21 Nov): v4.0.0 prepared, not tagged (plugin.json 4.0.0,
    docs/release-notes/v4.0.0.md, README's "New in v4.0" and pins on #v4.0.0). Then the skull poles as one piece too
    (21 Nov), and the banner's Show me on one line at every width (21 Nov). On 25 Nov the traces showed his list hadn't
    run on 4.0.0 (the dev install still 3.10.0), so Claude ran it on throwaway copies; it found Show me missing a walking
    agent, now kept in view until it stands (Dima's decision A; reduced motion cuts to where the walk ends); on a phone
    the banner shows two rows, then "and N more" opens Activity (his decision 2); and his desktop pass found the review
    board transparent in the drawer, now on a ground of its own. Claude's run of the nine steps, again from nothing on
    that build, is in docs/release-notes/v4.0.0-check.md; the dev install is refreshed. Dima's desktop pass passed (26
    Nov, woa-m2-test): the pane and the badge at 4.0.0, the voice, the banner, Show me on the Backend dev, the review
    board on a solid panel. v4.0.0 is released (26 Nov): `release:check` passed, tag `v4.0.0` on `88be4a6`, main
    fast-forwarded to it, the GitHub release from docs/release-notes/v4.0.0.md; an install from the README's pinned
    `#v4.0.0` line in a throwaway config reports 4.0.0 and its cache is `plugin/` as tagged, and the Pages demo shows
    v4.0.0. His projects woa-test and woa-v3-test moved to it (26 Nov). 4.0.1 (his brief, 26 Nov, in the plan's log):
    item 1 done, the phone's Demo top bar in one row of controls under the title, 7.34rem; item 2 done, Follow an
    ordinary button while off; item 3 done, README picture 2 close in on the Reviewer at its Library desk; the
    raised-hand clip's files weren't there, so it moves to 4.0.2. v4.0.1 is prepared, not tagged (plugin.json 4.0.1,
    docs/release-notes/v4.0.1.md, its checklist v4.0.1-check.md, README pins on #v4.0.1). On 2 Dec the phone's New task
    was fixed (it closed by itself, draft lost, when the run's first task arrived, and opened again after Restart), and
    the phone's focus, which fell on the body (Send gives it to Play or Pause, the drawer and the Rooms menu to the
    open input); the desktop bar's input is 4.0.2's, and Play demo and Back to live dropping the focus to the body too.
    Its check passed (3 Dec): step 1 on Dima's PC, steps 2 to 5 on Claude's run (Chromium in the cloud, b1f85a0's bundled
    hall). v4.0.1 is released (3 Dec): `release:check` passed, tag `v4.0.1` on `3fd4f12`, main fast-forwarded to it, the
    GitHub release from docs/release-notes/v4.0.1.md; an install from the README's pinned `#v4.0.1` line in a throwaway
    config reports 4.0.1 and its cache is `plugin/` as tagged, and the Pages demo shows v4.0.1. His projects woa-test
    and woa-v3-test moved to it (3 Dec). The README was reworked for new users (3 Dec, Dima's draft, its facts checked
    against the code and real runs): Get started near the top, the version history in docs/CHANGELOG.md, the safety
    details in docs/SAFETY.md; main fast-forwarded to it, docs only. v4.1.0 is prepared, not tagged (23 Dec, built in the
    cloud; plugin.json 4.1.0, docs/release-notes/v4.1.0.md, README pins on #v4.1.0): "Copy summary" on the task board
    (src/page/summary.ts), and 4.0.2's three fixes (the plan's Later). The pane's kit tests couldn't run there: run
    `release:check` on Dima's PC first (docs/release-notes/v4.1.0-check.md).

20. v5.3.0, released on 29 Dec 2026 on Dima's word, one tag for 4.1.0 to 5.3.0. 5.0.0 was built on 24 Dec; its first test on
    his laptop (28 Dec, integrated graphics) ran at 10 frames a second, and 5.1.0 to 5.1.3 cut the drawing work to about an
    eighth, then smoothed Low detail. He approved four loosenings that day (changed files, saved runs, a review finding in
    the prompt box, notes for the Lead); all but the third are built. 5.2.0 is the `woa` plugin and its short commands
    (29 Dec), and 5.3.0 what the first real run found. He checked 5.3.0 in the desktop app the same day. `release:check` ran
    in the cloud as root: all passed but `dev-refresh.test.ts`'s unwritable file, which root can write, and the kit tests,
    which couldn't run there. GitHub's Checks, on Windows and Linux, passed in full. The release notes say what isn't proven.

21. v5.3.1, prepared on 29 Dec 2026. The dashboard's first plan came up empty in the approval window: plan mode keeps the
    plan in `~/.claude/plans`, and the guard denied the Lead that file. Dima said yes to the loosening. The permission mode
    in the hook's input ties it to planning, so in every other mode the rule is as it was.

22. v5.4.0, prepared on 30 Dec 2026 while the dashboard was being built with 5.3.1. Dima doubted Sonnet for the React
    designer; its first design was plain mostly because it had the three short starter skills and none of the new ones.
    With them it did much better, so the model is a choice to compare, not a new default.
    The same day its `wada-colors` stayed old after he had replaced it in the library: the path it reported was the desktop
    app's own folder of his account's skills. The agent file named the skill without `woa-team:`; generator 3 adds it.
    Seen in his run that evening: the React designer named `woa-team:wada-colors` and the project's own team folder.
