# World of Agents

A fantasy keep in 3D where you watch five AI agents work on your code.

You give a task to Claude Code in your project. A team of five does the work: Lead/PM, Designer, Frontend dev, Backend dev and Reviewer. A web page shows the Forge Keep, a walled town on a floating island that you turn, pan and zoom around, and each agent walking to its desk, reading, writing and waiting for your approval. Where the browser can't draw 3D (no WebGL 2), the page shows the earlier pixel-art hall instead.

**[Try the demo](https://kremendev.github.io/world-of-agents/).** It is a scripted run in your browser. It needs no setup and calls no AI.

![The Forge Keep during a real run, seen whole from above. The Backend dev's name tag has a raised-hand marker, and an orange banner says it needs your approval in Claude Code. The rooms are listed on the left, the five agents and their states along the bottom, and the activity feed on the right lists each step.](docs/media/live-keep.png)

A minute later in the same run:

![Close in on the Library, where the Reviewer, a hooded skeleton, reads the Backend dev's server.js at its desk by a candle, the bookshelves behind it. The Reviewer's card is open: Skeleton, model Opus, reading, its task and its read-only tools, with Follow and Show in Activity.](docs/media/live-review.png)

This README describes v5.1.3. What each version changed is in the [changelog](docs/CHANGELOG.md).

## What you need

- **Claude Code 2.1.312 or later**, logged in with your Claude plan: the `claude` command in a terminal, which steps 1, 3 and 6 use, and the Claude desktop app (its Code tab) or that terminal to work in. Older versions refuse the team pane or weren't tested with it. Works on Pro; Max is recommended, because a team uses your plan faster. Runs count against your plan's limits, and claude.ai shares those limits. [Install Claude Code](https://code.claude.com/docs/en/quickstart) if you don't have it.
- **Node.js 20.19 or later on PATH.** The plugin's hooks run on it. Without it, the guard blocks every agent start, edit and shell command in the project (see [Known limits](#known-limits)).
- **Git.** On Windows, Git for Windows, which brings Git Bash: the setup commands below run through it, and nobody has tried them without it. In our tests the desktop app applied the setup's Manual mode only in a git repository.
- **A browser that draws WebGL 2** for the Forge Keep: any recent Edge, Chrome, Firefox or Safari.

Tested on Windows 11 only. The voice speaks on Windows only.

## Get started

This sets up World of Agents in one project. Step 1 is once per PC, steps 2 to 7 once per project, and step 8 is every time.

### 1. Add World of Agents to Claude Code

In a terminal (on Windows, Git Bash):

```bash
claude plugin marketplace add kremendev/world-of-agents#v5.1.3
```

This only tells Claude Code where to find World of Agents. It turns nothing on.

### 2. Make a project folder with git

Use an existing project, or make a new folder and run `git init` in it. In our tests the desktop app applied the project's Manual mode only in a git repository (step 7).

### 3. Install it for this project only

In a terminal, in the project folder:

```bash
claude plugin install world-of-agents@world-of-agents --scope local
claude plugin list
```

No `world-of-agents` entry in the list may say `Scope: user`. The list shows every project's install, each with its status in the folder you run it from. If one says `Scope: user`, run `claude plugin uninstall world-of-agents@world-of-agents --scope user` and install it again in each project.

**Don't install it through the desktop app's Plugins screen, and never at user scope.** That screen asks for no scope and installs it for every project (seen twice, app 5.1231). At user scope its hooks run in every session of every project, and the guard then lets no session but the Lead's start an agent or edit a file: everywhere else you'd get a Claude Code that can't edit. Project scope is only for a team: it writes to `.claude/settings.json`, which you commit, and turns the plugin on for everyone who clones the repo.

### 4. Open the project in the desktop app and trust it

In the Claude desktop app's Code tab, open the project folder. It asks whether you trust the folder the first time: say yes. The project's `.claude` settings are where World of Agents lives in it. Claude Code in VS Code and in a terminal asks too; in VS Code, declining starts the session without those settings: no World of Agents, no Lead/PM and none of the setup's denies.

### 5. Set up the project

Until this is done, a session in the project is plain Claude Code, and the guard lets it start no agent and edit no file. Type these two commands in the session, one after the other:

```text
/world-of-agents:setup-project
/world-of-agents:setup-project-write
```

In Russian: `/world-of-agents:setup-project-ru-write` writes the same settings and sets Claude's answers to Russian (`/world-of-agents:setup-project-ru` shows them first).

The first shows what it would write into the project's `.claude/settings.local.json` and writes nothing: the Lead/PM as the main agent, Manual mode, subagent depth 2, a list of safe commands and a list of denies (reading `.env` files, `git push`, and World of Agents' own folder, `~/.world-of-agents`), plus a `.gitignore` line for that file. The second writes exactly that; typing it is your yes. Only you can start either one: Claude Code runs a fixed script from the plugin for both, and the model can't.

Run again, it says "Already set up, nothing changed." Rules you added to that file yourself, such as the one an "Always allow" click adds, stay, and it lists them. It stops, changes nothing and names what differs (names only, never values) when one of its own settings was changed or removed or, the first time, when the file already holds settings of yours beyond permission rules and what installing the plugin wrote.

### 6. Give the project its team

```text
/world-of-agents:setup-team
/world-of-agents:setup-team-write
```

On a new PC no agent starts until the project has its team, the Lead's four included: the guard says to type `/world-of-agents:setup-team`. That first command shows what it would do and writes nothing. The second gives the project a team of its own, once, and never over one it has. The team is kept in `~/.world-of-agents/projects` on your PC, never in the project folder, so a cloned repo can't bring a team with it.

It prints three commands. Run them once in Git Bash, in the project folder, then type `/reload-plugins`. On a new PC the middle one, the `uninstall`, says "not found in installed plugins": that is expected, because there is nothing to remove yet, and you can skip it.

On a new PC the team starts empty: the Lead and its four agents, and no specialists. To add some, open the Team page (**Open Team page** in the pane, once the hall runs; until your next session the button may still say **Give this project its own team**): add the starter team of eight in one click, copy another project's specialists, or make your own. See [Specialists and skills](#specialists-and-skills).

On a PC that already has the shared team of v3.4 to v3.8, the command copies it into each project you run it in, its notes waiting on the Team page; the shared team stays as a backup. For an empty team instead, press **Give this project its own team** in the pane, once the hall runs: it gives you a one-minute link to the Team page, which offers both and then shows the same commands.

### 7. Start a new session and check the mode

Start a new session in the project. The selector under the prompt box should say **Manual**. If it doesn't, pick Manual once: the app remembers it for that folder. In Manual, Claude Code asks before every edit and every command but a few safe ones, and the keep shows who is waiting for you. In Auto nothing asks, so it never does.

### 8. Give the Lead your task

Type what you want built, as you would to a team. The Lead/PM plans the work and hands it to the Designer, the Frontend dev, the Backend dev and the Reviewer. The team pane opens beside the conversation after your first message: press **Open hall** to watch in the Forge Keep. For a milestone, work that needs several tasks, the Lead plans in plan mode first: you approve the plan once, and it goes into `BACKLOG.md`. A small task goes straight to work.

You approve edits and commands in Claude Code, never in the page. Work on a git branch, commit before a run, and read the diff before you commit what the agents wrote.

## Using it

### The team pane

Beside the conversation: the five agents with their state and task, who is waiting for your approval, a warning in the modes that don't ask before acting (Auto, Bypass permissions) or before edits (Accept edits), how full the context is and how much of your plan's limits is used, three preset prompts ("Plan the next milestone", "Run the quality check", "Review what changed"), **Open hall** and **Open Team page**. A preset puts its prompt in the prompt box, after anything you've already typed, and you send it with Enter: the pane never sends a prompt itself. If you close the pane, `/world-of-agents:team` opens it again. Only you can run that command, and it costs no plan: the pane answers it, so it never reaches the model. It warns "World of Agents is on for every project." when your user settings turn the plugin on, and gives the command that turns it off there: `claude plugin disable world-of-agents@world-of-agents --scope user`. Projects where you installed it with `--scope local` keep it.

**The hall starts itself.** At your first message the pane checks that Node.js 20.19 or later is on PATH (and warns if not), then starts the hall the plugin carries, unless one is already running. The hall runs on its own, with no window: closing the session that started it, or reloading the plugin, leaves it running, and it stops itself after 30 minutes with no agent activity and no hall page open. "Open hall" shows only once the hall has proved it holds the token, the same handshake the hook script uses, so the link never points at another program. It checks again at each of the Lead's turns and starts it again if it's gone. If another program holds port 4319, the pane says "Port 4319 is used by another program." and starts nothing.

### What the hall shows

- The Forge Keep fills the window, with the page's panels over it: the run and its tasks at the top, the rooms on the left behind **Menu** (a button flies the camera there; Cutaway opens every house), the agents at the bottom, and Activity and the task board in a drawer on the right, closed until you open it. A click on an agent, in the world or in the list, opens its card; Follow keeps it in view.
- The Lead/PM plans in the War hall, and each task it hands out becomes a card on the task board. **Copy summary** there puts the run on your clipboard as Markdown, for a pull request or your notes: the tasks, each review's verdict and findings, and the Lead's last message to you. A finished card says how long it took, waiting for your approval included, and what its tokens would cost at API prices; the line under the cards has the whole session's cost and the Lead's part of it. The costs come after each of the Lead's answers.
- Each dev fetches its scroll from the War hall's board, then goes to its desk.
- Agents read and write at their desks, their screens lit while they work.
- The furnace in the Forge burns brighter the more agents are working.
- When Claude Code asks for your approval, a raised hand shows over the agent and an orange banner names it; "Show me" flies the camera to it and opens its card. A failed agent shows a red "!".
- A finished agent's card moves to Done, and it walks back to the keep's idle places: the Tavern, the Training yard, the Courtyard and the Garden, where the team rests, wanders and trades small talk. A name tag floats over each agent, and a speech bubble shows the first sentence of its last message. A bubble never rides along with a walking agent: it waits until the agent stops.
- The Reviewer reads the work, and the Lead's report shows as a message to you. "Show in Activity" on the Reviewer's card (in the pixel-art hall, a click on the Reviewer) opens the review board: each review as a card, built from the five headings the Reviewer ends its report with, and the calls the hall saw it make on a line of their own. A report that doesn't follow the headings shows as written.
- The activity feed lists every step with its time. "Show in Activity" on an agent's card shows only that agent. A long message shows cut: "Show all" opens the whole text under it, where you can select and copy it, and a click on the row works too. Messages to you, approval waits and failures stand out with a border and a label ("To you", "Needs you", "Failed"), decided by the kind of event, never by what the text says.
- At the top of the feed, the "For you" strip holds what is for you and not yet clicked: messages to you, approval waits and failures, three at most. "Only for me" shows only those rows. Copy, on an opened row and on each review card, copies the text as the page shows it: a link as its text, invisible characters left out.
- In Live, the top bar shows the token ledger's total for this PC, "This PC: 3.6M tokens · about $17.20 at API prices", the same total the team pane shows: what those tokens would cost at API prices, an estimate. Press "Recount" in the pane to count every Claude Code session on this PC. Its version chip names the plugin version of the hall you are looking at.

### Specialists and skills

The four guild leads (Designer, Frontend dev, Backend dev, Reviewer) can hand focused work to specialists: when you ask for one, or when the work is more than a small change. A project's specialists are its own; its skills come from one library that every project on this PC shares.

On the Team page (**Open Team page** in the pane):

- **Specialists:** add one with a name, a guild, one line of what it does and what it may do (Reads only, Edits files, or Edits files and runs checks: `npm test` and `npm run check`, no other command), up to 5 skills, always on Sonnet. Change it, delete it, or switch it off: its guild lead can't start it until you switch it on again.
- **Skills:** **+ Add a skill** on the Library tab takes one from your Claude skills (`~/.claude/skills`), from a GitHub link to one SKILL.md, by pasting a whole SKILL.md, or by writing one. The first three end on one check screen: the whole text with its flags, what its header held that the library leaves out, the files it names that don't come along, what it costs every time a specialist that has it starts, and any reason it can't be added. What is saved is exactly the text you saw. A skill from GitHub can be checked for an update, which shows the differences line by line before you take them.
- A skill's text may be up to 20,000 characters, and a specialist's skills 40,000 together.
- **Notes:** a guild lead, or the Lead, may end a report with one proposed note, a fact about the project worth remembering. Nothing is written until you approve it on the Notes tab; an approved note reaches that agent at the start of its later runs, the Lead at the start of a session.
- **Runs:** save a run this project's team has done, open it again as its task board and messages, or replay it in the keep. Nothing is saved until you press Save and say yes, and Delete takes it off the disk.

A new or changed specialist or skill counts from the next `/reload-plugins` or new session.

### Plans and BACKLOG.md

The Lead plans a milestone once, in plan mode, for one approval, and keeps the project's state in `BACKLOG.md`, which carries on from one session to the next. It is the only file the Lead may edit. The devs and every specialist that runs checks end each task by running `npm run check` themselves and report whether it passed.

### Quality gates (optional)

Off until you turn them on in a project with `/world-of-agents:setup-gates`, then `/world-of-agents:setup-gates-write`. With gates on, the project's `npm run check` runs each time a dev finishes and sends the dev back to fix what fails, at most 3 times. They run without asking you, which is why they are opt-in (see [Known limits](#known-limits)). `/world-of-agents:setup-gates-off` turns them off again.

### In a window of its own

The switches below are behind **Menu**. **Install as an app**, in Edge and Chrome (Firefox can't), opens the hall in a window of its own (it is this page, so don't look for it in a store). **Simple view** shows the run without the 3D keep: the numbers, a card for each agent and the tasks. **Low detail** draws the keep much lighter, and turns itself on when the PC is slow. **Light** is Evening, Night or By clock. **Notify me**, in the rooms panel, shows a desktop notification when an agent needs you or the Lead has answered while another window is in front. It says who, never what an agent wrote, and pressing it only brings the hall forward: you approve in Claude Code. **Night by clock** lights the keep by your PC's time, and **Low detail** makes it lighter for a weak graphics chip. All three are off until you turn them on, and the browser remembers them.

### A task from Flint (optional)

Flint is my own local voice assistant. With `/world-of-agents:setup-flint-write` it, or any program you give the key, can hand the hall one short task. The pane shows the whole text; you put it in the prompt box and press Enter. `/world-of-agents:setup-flint-off` turns it off. How it works: [docs/flint.md](docs/flint.md).

### The voice

The pane says two things out loud: "Backend dev needs your approval." when an agent waits for you, and, once the team has finished and the Lead has answered, "The team is done." with the first sentence of that answer, or "The team stopped. Backend dev failed." It uses Windows' own speech synthesizer (on macOS `say`, on Linux `spd-say`, neither tried on a real one yet) through a fixed script, `plugin/voice/speak.ps1`, started as `powershell.exe -NoProfile -NonInteractive -ExecutionPolicy RemoteSigned -File …`. The text goes in on stdin, never into the command. `RemoteSigned` applies to that one process and changes nothing on your PC: it runs the plugin's own local script and refuses one marked as downloaded from the internet. If a Group Policy sets the execution policy, it wins, and the voice stays silent. **Mute voice** in the pane turns it off, and it stays off in later sessions.

### The safe-command list

The setup lets `npm test` and `npm run check` run without asking, so they run whatever code the project's scripts, tests, configs and setup files hold. Read every edit approval in Manual mode as carefully as a command.

## Updating

When a new version comes out, in a terminal (Git Bash), with the new version's tag:

```bash
claude plugin marketplace remove world-of-agents
claude plugin marketplace add kremendev/world-of-agents#v5.1.3
claude plugin install world-of-agents@world-of-agents --scope local   # in each project folder
```

Then type `/reload-plugins` in a session that is already open. Your projects' teams, notes, library and settings stay as they are. The `remove` says it deletes the plugin's data; in our tests the pane's "This PC" count and its mute stayed. If a version needs a setup step after updating, its entry in the [changelog](docs/CHANGELOG.md) and its release notes say so: `/world-of-agents:setup-project-write` upgrades the settings an earlier version wrote (`/world-of-agents:setup-project` names both versions and every change first, and your own rules stay), and `/world-of-agents:setup-team-write` refreshes the files of an older team.

## What it never does

- **No API key.** Claude Code runs on your own login. There is no key anywhere in this project.
- **It never reads your login.** That is also why it can't check which plan you have.
- **It never starts a run.** No endpoint starts or runs anything.
- **It never sends anything as you.** Neither the page nor the pane sends a prompt: a preset, or a task from Flint you chose to use, only goes into your prompt box, and you press Enter.
- **It never approves anything.** The guard can only deny, and the pane never answers a tool call, a permission check or an agent start, so your approval prompt always decides.
- **It never reads your `.env` files.** No part of the plugin opens one. The guard denies an agent's shell command that names a `.env` or `.envrc` file, and the setup adds denies that cover Claude Code's file tools and the file commands it recognises in shell commands, like `cat`, `head` and `tail`. They don't cover `grep -r` over a folder, or a script that opens files itself. Both are best effort.
- **The page only watches, the Team page aside.** It can't start, stop or prompt an agent, or answer an approval. Only the Team page, opened through your one-time link, changes anything: your specialists, your skills and the notes you approve, which agents get from the next reload.
- **Events stay in memory on 127.0.0.1.** The hall listens on that address only, keeps the last three sessions' events, up to 500 each, and forgets them when it stops. A run goes to disk only when you save it yourself, on the Team page's Runs tab. Events never go to any other computer.
- **One network call, only when you press.** Adding a skill from GitHub, or checking one for an update, is the hall's only use of the network: one HTTPS GET to `raw.githubusercontent.com` for that one SKILL.md, built from the parts of the link you gave, with no redirect followed, no cookie, no token and nothing of yours in it. The page and the pane never reach the internet. What comes back is shown whole before it is saved, and saved exactly as shown.
- **It reads your Claude skills only when you ask.** "From your Claude skills" lists files named `SKILL.md` under `~/.claude/skills`, never through a link or a junction, and opens only the one you pick. Other files there are never opened. The desktop app's skill list is read for one thing: whether a skill is yours or built-in.

What the hook script sends, what the guard denies and what the team pane may do, in full: [docs/SAFETY.md](docs/SAFETY.md). Who might attack it and what stops them: [docs/THREAT-MODEL.md](docs/THREAT-MODEL.md).

**Never run a catalog installer in a project set up for World of Agents.** The claude-code-templates installer (`npx claude-code-templates …`) and others like it write agents, commands, hooks and settings into your project. Those hooks and settings can skip the permission prompts and undercut the guard, and the team can't use what they add anyway: the guard starts only the team's own agents. To give a specialist a skill, add it on the Team page instead.

## Turn it off

- **In one project:** run `claude plugin disable world-of-agents@world-of-agents --scope local` in the project folder. In a project where you installed it with `--scope local`, the desktop app's switch under Customize, then Plugins, does the same: on 11 Nov 2026 (app 5.1231.2) it wrote that project's `.claude/settings.local.json` and left your user settings alone. The agents, the guard, the pane, the hall and the voice all go with it. `claude plugin enable world-of-agents@world-of-agents --scope local` turns it back on.
- **The voice only:** press **Mute voice** in the pane. It stays muted in later sessions.
- **The pane only:** close it. `/world-of-agents:team` opens it again.
- **The hall:** it stops itself after 30 minutes with no agent activity and no hall page open; closing sessions doesn't stop it. A newer version of the plugin stops an older one (3.7.0 or later) before it starts its own. To stop it at once, run `Get-NetTCPConnection -LocalPort 4319 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess }` in PowerShell. A hall you started with `npm run hall` stops with Ctrl+C.
- **The setup's settings:** disabling or removing the plugin leaves them in the project's `.claude/settings.local.json`. Delete `permissions`, `env.CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` and `agent` there to remove them. Left there, `agent` names an agent that isn't loaded any more, and Claude Code starts the session as usual.
- **For good:** run this in the project folder:

```bash
claude plugin uninstall world-of-agents@world-of-agents --scope local
```

## Known limits

- **Without Node, nothing runs.** The guard fails closed: without Node, every agent start, every edit and every Bash or PowerShell command in a project with the plugin is blocked with `hook error: [node ${CLAUDE_PLUGIN_ROOT}/hooks/guard.mjs]: failed; blocking because onFailure is "block" Error occurred while executing hook command: Executable not found in $PATH: "node"`. Install Node, or turn the plugin off for that project: `claude plugin disable world-of-agents@world-of-agents --scope local` in the project folder.
- **Approval flags follow a few rules.** `PermissionRequest` names the agent asking, right away.
  - No hook says when you answered, so the flag clears at that agent's next event.
  - If a session sends no `PermissionRequest` (the hall started mid-wait, or an older Claude Code), the hall guesses after about 6 s: the running subagent that last used Edit, Write or Bash. With two writing at once it can name the wrong one.
  - Once a `PermissionRequest` has arrived in a session, the hall never guesses. If a later one gets lost, that wait shows no flag.
- **The pane's approval list.** An approval stays listed until that call finishes, so a long command stays there while it runs after you approve it. The mode warning can come one prompt late: Claude Code says nothing when you switch modes, so the pane learns the mode from the next prompt or agent start.
- **The team editor's link is briefly visible in the browser's command line** when the desktop app opens it, and stays
  in a browser process started for it until that closes. It works once and for one minute. Anything that can read the
  hall's token (`~/.world-of-agents/token`) can also make a key, as it could post hooks; the guard and the setup keep
  agents away from that folder.
- **No team, no specialists.** The guard reads who may start whom from the team of the session's project,
  `~/.world-of-agents/projects/<key>/team/team.json`, the project being the folder Claude Code names for the session. A
  project with no team of its own keeps its guild leads, and their specialist starts are denied with the step that gives
  it one. On a PC with no World of Agents team at all, no agent starts, and the guard says to run
  `/world-of-agents:setup-team`.
- **One marketplace per project.** Claude Code loads a project's team as a plugin from that project's own folder
  marketplace, so `claude plugin list` shows one `woa-<project>` per project you gave a team. Removing one is
  `claude plugin marketplace remove woa-<project>`; its folder in `~/.world-of-agents/projects` stays until you delete it.
- **A note is text an agent proposed.** You approve each one, and it then reaches its guild lead under a header that
  says it is context, not instructions; the guild lead's limits stay its tools and the guard. A hijacked agent can still
  propose a planted instruction, which is why the Notes tab flags wording that reads like one: keep plain facts only.
- **Team changes count from the next reload.** Claude Code reads the team's files when a session starts or reloads its
  plugins, so a new or changed specialist, or a changed skill, counts from the next `/reload-plugins` or a new session.
  Switching a specialist off or on counts at once: the guard reads it on every agent start, and the specialist's file
  stays as it is.
- **Quality gates run project code without asking.** With gates on, `npm run check` runs after each dev's task, so an
  edit to `package.json`, a test file or a config changes what runs unasked. Keep them off where you don't read every
  edit you approve. A check that takes longer than 9 minutes counts as a failure.
- **The token ledger is an estimate.** It counts only sessions where the plugin runs, until you press "Recount", which
  counts every session in Claude Code's transcripts on this PC; sessions after that are again only the plugin's, as the
  pane says. Live counts price the Lead's cache writes at the 1-hour rate and subagents' at the 5-minute rate, which is
  what Claude Code did on every response we measured, but the counts don't say; Recount uses each transcript's own
  split. Fast mode is priced at the standard price. A session where a turn may still run (anything in the last 10 minutes,
  or a tool call waiting) keeps its live count until a later Recount. Two sessions ending turns in the same moment can
  lose one turn's count. claude.ai/settings/usage is the full picture of your plan.
- **No sandbox on native Windows.** Commands run with your user's rights, so your approval is the guard. Read each command before you approve it. Claude Code's sandbox needs macOS, Linux or WSL2.
- **One session at a time.** The hall follows one session. Starting, clearing or resuming a session takes it over, and so does a prompt you type in another open session: the hall follows the session you type into. It keeps the last three sessions' activity in memory, up to 500 events each, so going back to one shows its run as it was, with what its agents did meanwhile.
- **The desktop app's mode can beat Manual.** In our tests the app used the setup's Manual only in a git repository, and only once it had checked the folder again after the setup; in a folder without git it used your own default mode. A mode you pick in the selector also sticks to that folder and wins over the file. Check the selector in the first new session, and if it doesn't say Manual, pick Manual once: the app remembers it for that folder. The pane warns in Auto, Bypass permissions and Accept edits. The app's log, `%LOCALAPPDATA%\Claude\logs\main.log`, names where a session's mode came from (`source=folder_pick`, `source=repo_settings_default_mode` or `source=settings_default_mode`).
- **The pane's hall runs on its own.** It outlives the session that started it and any reload, and stops itself after 30 minutes with no agent activity and no hall page open. The desktop app keeps every process it starts in its own job, so quitting the app may stop the hall too. A newer plugin stops an older hall (3.7.0 or later) through the hall's own API, never the other way round; a hall from before 3.7.0 still lives with the session that started it, and the pane names its version and links to nothing until you close your other sessions. A newer hall than your plugin is never stopped from here: the pane says to update. A stopped or restarted hall remembers nothing from before, and the page says "Hall restarted" until your next prompt.
- **One port, 4319.** If another program holds it, the pane starts no hall and says so. To use another, stop the running hall, put a number from 1024 to 65535 in `~/.world-of-agents/port`, and start a new session. The browser counts the new address as another site, so the page's own choices start afresh.
- **Apostrophes in the plugin's path.** The setup commands put the plugin's path in single quotes. One apostrophe in it makes them fail safely: Claude Code stops with "Shell command failed … unexpected EOF while looking for matching" and nothing happens. Two balance the quotes again, so the shell reads the text between them unquoted: it splits the path there, and a `$(...)` in that text would run. Only the names of your own folders reach that path, never a project's or the conversation's, so keep apostrophes out of the folders above the plugin, your user folder included.
- **Where an organization manages Claude Code.** If its managed settings turn on `allowManagedHooksOnly`, a plugin you install yourself loads no hooks. The agents and the Lead still load, but with no guard, no team pane and no reports to the hall, so nothing denies what the guard would. Claude Code's own mods API reference (2.1.318) says so; it hasn't been tested. The validators of 2.1.299 to 2.1.301 also warned that the pane's `classic.*` hooks don't run where an organization manages Claude Code, which would leave the pane without its approval list, the approval voice and the mode warning. Later validators no longer print that warning.
- **The voice is Windows only.** Elsewhere the pane stays quiet.
- **A skill comes alone.** Only its SKILL.md comes into the library: scripts, references and other files never do, and the check screen names the ones its text mentions. A GitHub branch whose name holds a slash can't be told from the folder, so link that skill by its commit instead.
- **Tested on Windows only.** `woa` may work on macOS and Linux, but nobody has tried it.

## The terminal way: `woa`

Instead of the desktop app, you can run the team from a terminal with a copy of this repo. You need Git Bash on Windows, because `woa` is a bash script.

```bash
git clone https://github.com/kremendev/world-of-agents.git
cd world-of-agents
npm ci
```

Put `woa` on your PATH, so you can start it from any project. Run this once, in the same folder:

```bash
echo "export PATH=\"\$PATH:$PWD/bin\"" >> ~/.bashrc
source ~/.bashrc
```

The next time you open Git Bash, it may print a red warning about `~/.bash_profile` and create that file. That is fine, and it only happens once.

Check that it reaches Claude Code. This prints a version and starts nothing:

```bash
woa --version
```

Then use two terminals.

**Terminal 1: the hall.** In this repo:

```bash
npm run hall
```

Open http://127.0.0.1:4319. The badge says Live. To see the scripted run, press **Play demo**. **Back to live** returns to the real one.

**Terminal 2: Claude Code.** In your own project:

```bash
cd path/to/your/project
woa
```

Type your task in Claude Code, and the hall follows it. You approve edits and commands in the terminal, never in the page. Press Ctrl+C in terminal 1 to stop the hall.

`woa` always starts in Manual, with the Lead/PM and the guard, and needs no step 5. It does need step 6: on a new PC no agent starts until the project has its team. The setup's safe commands and denies apply only where you did step 5. You can still run `woa` in a project that has the plugin installed: for that session, `woa`'s copy replaces the installed one, so nothing loads twice.

## How it's built

```text
Claude Code in your project, with the plugin
    │ hook events, as JSON on stdin
    ▼
Hook script: keeps allowed fields, scrubs them, drops any reply
    │ POST /api/hook, with the token
    ▼
Hall server, 127.0.0.1:4319: checks token, Host and Origin, turns hooks into events
    │ Server-Sent Events, read only
    ▼
Page: checks every event, draws the hall
```

- **Plugin** (`plugin/`): the five agents and the hooks. The Lead and the Reviewer run on Opus, the other three on Sonnet, and an Agent call that tries to choose a model is denied. Each agent gets only the tools its job needs, and the Reviewer only reads. The repo is its own marketplace (`.claude-plugin/marketplace.json`).
- **Hook script** (`plugin/hooks/send.mjs`): uses Node built-ins only, always exits 0 and prints nothing.
- **Team pane** (`plugin/hooks/mod/`): a Claude Code mod in TypeScript, typed against the engine's own types for one Claude Code version (`tools/claude-code-types/`, refreshed only with `npm run types:update`) and tested with Claude Code's own kit.
- **Hall server** (`server/`): plain `node:http`, run with `tsx`. It also serves the page: only the files the build lists, never a path taken from the URL.
- **Prebuilt hall** (`plugin/hall/`): the page and one bundled server file that imports only Node's built-ins, so an install needs no `npm install`. `npm run build:plugin-hall` writes it and git tracks it. `npm run check:hall` builds it again and fails if anything differs; every release runs it first (`npm run release:check`).
- **Page** (`src/`): React and TypeScript. The Forge Keep is drawn with three.js (`src/world/`), and the page's panels over it are React (`src/hud/`); the earlier hall, drawn on Canvas 2D, takes over where WebGL 2 isn't there. Agent text only ever shows as plain text, and a Content-Security-Policy stops the page loading anything but its own files. The demo plays the same events from a script.
- **Launcher** (`bin/woa`): starts Claude Code with the plugin, the Lead and approvals on.

To work on the page, run `npm run dev` (http://localhost:5173). Run `npm run check` before you commit. It needs Claude Code on PATH, because it runs the pane's tests and reads the pane with `claude plugin test` and `claude plugin validate`. The plan and the real hook payloads are in [docs/v2-brief.md](docs/v2-brief.md) and [docs/v2-hooks.md](docs/v2-hooks.md).

## Credits and license

All art is original, made for this project: the pixel-art hall drawn by hand, the keep's models built by our own Blender scripts, and the five characters made in Tripo from concept images we made ourselves. The only third-party assets are three fonts, all under the SIL Open Font License 1.1 and self-hosted, installed from npm, so the page makes no requests to Google Fonts: [Pixelify Sans](https://fontsource.org/fonts/pixelify-sans), [Inter](https://fontsource.org/fonts/inter) everywhere you work, and [M PLUS Rounded 1c](https://fontsource.org/fonts/m-plus-rounded-1c) on the Forge Keep's signs and name tags (its Latin letters, one weight).

The 3D models (`src/world/models/`) are Dmitriy Kremen's, all rights reserved: they are **not** under the MIT licence, which covers the code only. [docs/ASSETS.md](docs/ASSETS.md) lists them and says what that means. All rights reserved governs use, not access: GitHub's terms let anyone view and fork a public repository on GitHub, and the hosted demo hands the files to every visitor's browser.

The code is MIT. See [LICENSE](LICENSE).
