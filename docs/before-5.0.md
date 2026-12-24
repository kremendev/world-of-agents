# Before 5.0: what only Dima can do

Claude builds up to 5.0 without asking (24 Dec 2026) and adds to this list. Nothing on it stops the building, except that
the items under "Your yes or no" stay unbuilt until you answer.

## Your yes or no

Each one loosens a security rule you set, so none is built.

- [ ] **File paths reach the hall** (4.3, "files changed, per agent"). Today `send.mjs` forwards no path. Proposal:
      relative paths inside the project only, never `.env` files, never contents.
- [ ] **Runs saved on disk** (4.3, "past runs" and "replay"). Today activity is in memory only. Proposal: off by default,
      in `~/.world-of-agents`, the last 50, with a delete button. Replay needs the run's events saved, not only its summary.
- [ ] **A review finding goes in the prompt box** (4.4). It would be the first agent text the pane puts there. Proposal:
      the whole text shown first, cleaned and capped, and you press Enter.

## Files only you have

- [ ] **The raised-hand clip** from Tripo for all five characters, in
      `D:\Dev\assets\world-of-agents\tripo\raise-hand\`. Without it 5.0 keeps the hand marker over the head.

## Check in the desktop app

- [ ] **4.1.0:** a new session in `woa-m2-test`, then **Open hall**. The pane and the badge say 4.1.0.
- [ ] **Copy summary** after a run: paste it somewhere. It is that run's.

## Release

- [ ] **Push `v3-next`.** Commits stay on this PC until you do. The first push also runs the new tests on GitHub, on Linux
      for the first time. Never push the cloud's `bc40d0e`: the same change is here as `6b214c2`.
- [ ] **Tag 4.1.0**, or skip it and release only 5.0.

## Last, on 5.0

- [ ] **The real run:** a real project from an empty folder to a finished app, by the whole team. A plan, all five agents, a
      specialist, a failed review and its fix, quality gates on. Write down the cost, the time and where you stepped in.
