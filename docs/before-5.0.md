# Before 5.0: what only Dima can do

**Released as v5.3.0 on 29 Dec 2026, on Dima's word.** What is still open below carries on after it.

5.0.0 is built and checked on this PC (24 Dec 2026). This is what is left, in the order I would do it.

## 1. Look at it

Run `npm.cmd run dev:refresh`, stop any running hall, then open a new session in `woa-m2-test` and press **Open hall**. The
pane and the badge must say 5.0.0. No agent has to run for most of this.

- [ ] **The rooms panel** has three new switches: Night by clock, Low detail, Notify me.
- [ ] **The keep:** the evening and night light, and the small apprentices beside a guild lead while a specialist works.
      You approved neither look. Night is off by default; the apprentices always show.
- [ ] **The task board:** time and cost on a finished card, the session's total, Copy commit message, Copy short note.
- [ ] **The pane:** "First steps" in a project that isn't set up. It goes once the setup and the team are done.
- [ ] **Its own window:** in Edge, "Install World of Agents" in the address bar. Then Notify me, and put another window in front.
- [ ] **Flint, if you want it:** `/world-of-agents:setup-flint-write`, then the Python in [flint.md](flint.md).
- [ ] **One thing I saw and left:** a name tag can cover another agent's speech bubble. It is older than 5.0, and moving
      it is a look change.

## 2. Your yes or no

Each one loosens a security rule you set, or adds a dependency, so none is built. "No" is a fine answer to all of them.

Dima's answers, 28 Dec: yes to the first four (saved runs only after asking him). They are 5.1's, on the branch `v5.1`,
so 5.0.0 stays as he tests it.

Where they stand on `v5.1` (28 Dec):

- Built: the files each agent changed; saved runs with replay (the Team page's Runs tab); notes for the Lead.
- Built after Dima's laptop test (28 Dec), his words behind each: Simple view (the run with no 3D), a Low detail that
  drops the second drawing of the scene, the effects, most lights and most of the shadows, turned on by itself on a slow
  PC; slower flames, no moving grain, no colour fringe, softer lines; the light as Evening, Night or By clock, the clock
  following a northern winter; "Install as an app" as a button; `/world-of-agents:setup-project-ru` and `-ru-write`.
- His Firefox profile of 5.0.0 (28 Dec, i5-10210U): 10.2 frames a second, 95 ms a frame, the page's main thread full, about
  5,900 draw calls a frame. `scene/bake.ts` now merges each roof, upper floor and folding wall inside itself and works the
  matrices out once a frame: about 3,150 calls, 1,270 with Low detail, the picture the same (at most 0.15% of pixels differ,
  a torch flame at a roof's edge). To measure again on his laptop.
- His second profile (5.1.0, the same laptop, Firefox, Low detail): a steady 29.9 frames a second, the cap, 17 ms of work a
  frame. But the picture was ragged: Low detail drew at 0.75 of the page's size and stretched it. 5.1.1 draws it whole
  (steps down to 0.8 and 0.65 only under 24 frames a second), adds a last FXAA pass, eases the cel tones' edges and fades
  the rim light with distance. The rooms panel is behind Menu and the drawer starts closed (his words: not to be smothered
  by panels at first). His laptop has to show that the frames hold.
- His third profile (5.1.1, 44 s): 28 frames a second and 29 ms of work a frame, near the limit again, about a frame in ten
  late. And the airship's shadow stood and jumped: Low detail redrew the shadows every twentieth frame, and each redrawing
  cost most of a frame. 5.1.2: 3,158 draw calls a frame become 787, with Low detail 1,268 become about 430, the shadows
  redrawn every second frame (`asOne()`, `mergedParts()`, `flames.ts`; at most 0.16% of pixels differ). To measure again.
- His fourth profile (5.1.2, Low detail, clicking around): a steady 30, 12 ms of work a frame (29 before), the airship and
  its shadow smooth. Full detail is too much for this laptop, so Low detail stays its mode. One stop of 473 ms after a
  click: the first house to open asked for five new shaders. 5.1.3 makes them all beforehand (`warmShaders()`), and a run
  through opened houses and six rooms asks for none.
- His ask, an easier first launch with short names (29 Dec): 5.2.0, the `woa` plugin. Proven here with the real
  `claude plugin` commands in a throwaway home; `/woa:start-write` typed in the desktop app is his to check.
- The first real run on 5.2.0 (29 Dec, `woa-todo`, his laptop): a to-do page from an empty folder in about ten minutes, all
  five agents, a bug the Reviewer found and the Frontend dev fixed, about $1.88 at API prices, 31 of 31 tests passing here
  too. What it found is 5.3.0: "needs you" stuck after his approval, tasks that didn't open, panels too big for a laptop.
- Not built: a review finding in the prompt box. It lives in the team pane, whose tests run only on Dima's PC, and it puts
  agent text there for the first time, so it isn't built blind.
- Still to prove on Dima's PC (v5.3.0 was released without it, and its notes say so): that a plugin's `SessionStart` context reaches the Lead as the main agent
  (approve a note with a made-up code word, open a new session, ask the Lead for it); and the pane's kit tests, since the
  pane's change log now names Lead/PM too.

- [x] **File paths reach the hall** ("files changed, per agent"). Today `send.mjs` forwards no path. Proposal: relative
      paths inside the project only, never `.env` files, never contents.
- [x] **Runs saved on disk** ("past runs" and "replay"). Today activity is in memory only. Proposal: off by default, in
      `~/.world-of-agents`, the last 50, with a delete button. Replay needs the run's events saved, not only its summary.
- [x] **A review finding goes in the prompt box.** It would be the first agent text the pane puts there. Proposal: the
      whole text shown first, refused if anything in it is hidden, and you press Enter, as with Flint.
- [x] **Approved notes for the Lead**, through a `SessionStart` hook (plan B in [v3.7-plan.md](v3.7-plan.md)). Today only
      the guild leads get notes. The Lead starts everyone, so a planted note there reaches furthest.
- [ ] **A tray icon.** A browser's app window can't have one: it needs Electron or Tauri, a program of its own to build,
      sign and update. I would skip it: Notify me does the useful part.

## 3. Files only you have

- [ ] **The raised-hand clip** from Tripo for all five characters, in `D:\Dev\assets\world-of-agents\tripo\raise-hand\`.
      Without it 5.0 keeps the hand marker over the head.
- [ ] **Work animations** (4.2). They need new clips, and the models are at 15.67 of their 16 MB budget: say if it may grow.
- [ ] **The video for the README** (4.5). The real run is the best moment to record it.

## 4. On this PC

- [ ] **Update the `claude` command.** The one on PATH is 2.1.330, the desktop app runs 2.1.355, and the mods API types in
      the repo are from 2.1.318. After `claude update`, type `/plugin-authoring` in a `claude` session of the new version,
      then run `npm.cmd run types:update`. 2.1.355 still has no call that only sets the mode, so "Switch to Manual" stays unbuilt.

## 5. The real run

- [ ] A real project from an empty folder to a finished app, by the whole team: a plan, all five agents, a specialist, a
      failed review and its fix, quality gates on. Write down the cost, the time and every place you stepped in. Watch
      whether a specialist gets stuck on the new rule (only `npm test` and `npm run check`), and whether the costs on the
      cards look right: until now they have only been fed test numbers.

## 6. Release

- [x] **Commit the 5.0 work.** Done on 24 Dec, on `v3-next`, after 4.1.0 (`6b214c2` and `53b1b69`).
- [ ] **Push `v3-next`.** The first push also runs the tests on GitHub, on Linux for the first time, so expect something
      there to need a fix. Never push the cloud's `bc40d0e`: the same change is here as `6b214c2`.
- [x] **Tag 4.1.0 first, or go straight to 5.0.** One tag, v5.3.0 (Dima, 29 Dec). I would go straight to 5.0 after the real run. If you tag 4.1.0, tag
      `53b1b69`.
- [ ] **Not tried anywhere:** macOS, Linux, and the voice on either. The release notes say so.
