# Changelog

What each version brought from v3 on, newest first. Every release since then also has its full notes in
[release-notes](release-notes).
The [README](../README.md) describes the current version only.

## v5.4.0

Not released yet.

- **Sonnet or Opus for each specialist**, chosen on the Team page. Sonnet stays the start, and an Agent call still can't
  choose a model. A project with a specialist on Opus needs v5.4.0 or later: an earlier version reads its team as broken.
- **A specialist loads the project's own skill.** Its file now names each skill with the team's prefix, `woa-team:`. Without
  it, a skill of the same name in your Claude account could be loaded instead. After updating, type `/woa:start-write` in
  each project with a team: it rewrites only the generated files.

## v5.3.1

Came with v5.4.0, no tag of its own.

- **The plan shows in the approval window.** Claude Code keeps a plan in a file of its own, and the guard let the Lead write
  only `BACKLOG.md`, so the window was empty. In plan mode the Lead may now write that plan file, and nothing else new
  ([safety](SAFETY.md)).
- **A pasted task shows as you wrote it.** The run's title showed Claude Code's own `<pasted_content …>` tag.
- **A guild lead starts its specialist without naming a model**, which the guard denies: only the Lead's instructions said
  so. The guard's refusals now say how to put the call right, and name a specialist the project's team doesn't have.

## v5.3.0

Released 29 Dec 2026, one release for everything since v4.0.1: v4.1.0 to v5.2.0 below came with it and have no tag of
their own ([release notes](release-notes/v5.3.0.md)).

After the first real run (29 Dec). **"Needs you" goes when the approved tool is done**, the Lead's own
edits included; it used to stay until that agent's next tool, sometimes to the end of the run. **Every task opens**, on the
board, in Simple view and from its tile in the top bar, and shows its agent's whole report; an agent's cut message has "Show
all" in Simple view. **A laptop's window** gets the same panels closer together, the words the same size. Updating only:
nothing needs a new setup.

## v5.2.0

**An easier first launch:** one line in a terminal, then `/woa:start` and `/woa:start-write` in Claude Code
(`/woa:start-ru` and `/woa:start-ru-write` in Russian). They set up the project's settings and its team together, and run the
three `claude plugin` commands you typed by hand before. The commands are short now: a second small plugin, `woa`, holds them
and brings World of Agents with it: `/woa:team`, `/woa:gates`, `/woa:gates-on`, `/woa:gates-off`. The long names still work.
Updating: install `woa@world-of-agents` in each project. Its settings and team stay, so there is no setup to repeat.

## v5.1.3

The first house you open no longer stops the picture for half a second: every shader is made as the keep
starts, and again when Low detail is switched. Nothing needs a new setup.

## v5.1.2

The keep takes **a quarter of the drawing work** it took in v5.1.1, and looks the same: a closed house is
drawn as one, parts that differ in colour alone are merged, and all the flames are three drawings. In Low detail the airship's
shadow no longer stands still and jumps. Nothing needs a new setup.

## v5.1.1

**Smooth edges:** Low detail draws at the page's full size and gives up pixels only when that is still too
slow, a last pass smooths every edge, and far trees, grass and walls lose their bright specks. The rooms, the light and the
views are behind a **Menu** button, and Activity starts closed, so the keep is what you see first; what you leave open stays
open next time. In a browser that can't install the page, the menu says which can. Nothing needs a new setup.

## v5.1.0

The keep takes **about half the drawing work** and looks the same. **Simple view** shows the run without the 3D keep. **Low detail** draws the keep much lighter and turns
itself on when the PC is slow. The flames are slower, the moving grain and the colour fringe are gone, and the lines are
softer. **Light** is Evening, Night or By clock, and the clock follows a northern winter. **Install as an app** is a button.
The task board lists **the files each agent changed**. A run can be **saved and replayed**, only when you say so, from the
Team page's Runs tab. The Lead has **notes** you approve. `/world-of-agents:setup-project-ru-write` sets up a project with
Claude's answers in Russian. After updating, a project already set up needs nothing.

## v5.0.0

**The hall in a window of its own**, installed from the browser, with **Notify me** for when an agent needs you or the Lead
has answered. Each finished task shows its time and cost, and two more buttons copy a commit message and a short note. In
the keep, apprentices stand by a guild lead whose specialists work, **Night by clock** follows your time, and **Low
detail** helps a weak graphics chip. The pane lists a new project's **first steps** and ticks them, says when a team didn't
load, and can take a task from **Flint**, off by default ([flint.md](flint.md)). The hall's port can be changed, and the
voice has a macOS and a Linux way. Specialists that run checks may run only `npm test` and `npm run check`. A security pass
closed one gap: another website could hold the event stream open, never read it ([threat model](THREAT-MODEL.md)). Nothing
needs a new setup. The details are in the [release notes](release-notes/v5.0.0.md).

## v4.1.0

**Copy summary** on the task board puts the run on the clipboard as Markdown, for a pull request or your notes: the task,
every card, each review's verdict and findings, and the Lead's last message. The demo's task input keeps your draft in a
wide window too, the focus is no longer lost on Play demo, Back to live, Go live, Play and Pause, and on a PC with no team
at all the pane and the team setup say that no agent can start. The token ledger prices the 5.6 models. The details are
in the [release notes](release-notes/v4.1.0.md).

## v4.0.1

Small changes to the HUD after v4.0.0. **A shorter Demo top bar on phones:** the title's row and one row of buttons,
Rooms and Activity as icons, Play and Pause as one button, and **New task** opening the task input in place of the
buttons, which keeps your draft and the focus until you close it. **Follow** looks like an ordinary button while it is
off, and orange "Following" while the camera follows. The README's second picture shows the Reviewer large. The details
are in the [release notes](release-notes/v4.0.1.md).

## v4.0

**The Forge Keep in 3D.** The hall's page is now a walled town on a floating island, nine areas joined by paths, where
the five agents walk to where their work is: a goblin Lead/PM, an elf Designer, two orc devs and a reaper Reviewer.
Turn it, pan it and zoom in; zoomed in, a house opens so you can see inside. Resting agents wander the keep's idle
places and talk, the furnace glows with the work, and an agent that needs you raises a hand over its name tag.

**A HUD you work in.** The run and its tasks along the top, the rooms on the left, the agents along the bottom with a
card for each (Follow, Show in Activity), the activity feed and the task board in a drawer on the right, and a banner
with **Show me** when an agent needs your approval. It works while the keep loads, on a phone, by keyboard, and with
reduced motion.

Where the browser can't draw WebGL 2, the page shows the pixel-art hall of v3. The keep's 3D models are Dmitriy
Kremen's, all rights reserved, not under the MIT licence (see [Credits and license](../README.md#credits-and-license)). Nothing changes in the
plugin, so updating needs no new setup. The details are in the [release notes](release-notes/v4.0.0.md).

## v3.10

**A team per project, one skill library.** Each project now has a team of its own: its own specialists and its own
notes. Skills live once in your library, which every project on this PC shares, and a project's skills are simply its
specialists' skills. A new project starts with no specialists: on the Team page you add the starter team (the eight you
know) in one click, copy another project's specialists, or add your own. A project's team lives in
`~/.world-of-agents/projects`, never in the project's folder, so a cloned repo can't bring a team of its own.

**Add skills three ways.** On the Team page's Library tab, **+ Add a skill** now offers four ways in: from your Claude
skills (the ones in `~/.claude/skills`, yours and the built-in ones), from a GitHub link to one SKILL.md, by pasting a
whole SKILL.md, or by writing one, as before. The first three end on one check screen: the whole text with its flags,
what its header held that the library leaves out (`allowed-tools` and `hooks` among them, with what they would have
done), the files it names that don't come along, its cost every time a specialist that has it starts, and any reason it
can't be added. What is saved is exactly the text you saw, with where it came from and its license. A skill from GitHub
can be checked for an update, which shows the differences line by line before you take them or keep what you have.

**Bigger skills, one cap per specialist.** A skill's text may be up to 20,000 characters (it was 8,000), and what it's
for one line of up to 1,024. A specialist's skills may come to 40,000 characters together; its page shows what they
cost every time it starts.

**After updating from v3.8**, every project you set up keeps its guild leads, but its specialists can't start until it
has a team of its own. Type `/world-of-agents:setup-team-write` in it, or press **Give this project its own team** in
the pane: it copies your shared team once, its notes waiting on the Notes tab for you to keep or drop one by one, and
gives you three commands to run once in Git Bash. The shared team stays as an unused backup. The details are in the
[release notes](release-notes/v3.10.0.md).

## v3.8

**The project names the Lead.** Claude Code 2.1.325 warns that a plugin setting a session's main agent will stop
working, so the plugin no longer does: the project setup writes it into `.claude/settings.local.json` with the rest of
its settings. After updating, type `/world-of-agents:setup-project-write` in each project (it upgrades the settings and
keeps the rules you added), then start a new session. Until then a session there is plain Claude Code, and the guard
tells it to run the setup when it tries to edit a file or start an agent. `woa` needs nothing. The setup also drops a
rule Claude Code said matches nothing, `Write(~/.world-of-agents/**)`: the `Edit` rule beside it covers writes too. The
details are in the [release notes](release-notes/v3.8.0.md).

## v3.7

v3.7.0 brings three steps at once: v3.5.0 and v3.6.0 were never released on their own. The details are in the
[release notes](release-notes/v3.7.0.md).

**Notes for the guild leads, only with your approval.** The Designer, the Frontend dev, the Backend dev and the
Reviewer may end a report with one proposed note: a fact about the project worth remembering, such as where something
lives or how it is tested. The hall holds it in memory and the feed says one came; nothing is written until you approve
it on the Team page's new **Notes** tab, where you see each one whole, flagged for links, commands and wording that
reads like an instruction. An approved note reaches that guild lead at the start of its later runs; you can remove it
at any time. No agent writes notes itself, and the Lead keeps none: it keeps a project's state in `BACKLOG.md`.

**The Team page.** **Open Team page** in the pane (until now **Change skills**) opens the hall's Team page, its own view with the hall kept
running behind it: search, a Specialists tab and a Skills tab. Add specialists of your own (a name, a guild, one line of
what it does, Reads only, Edits files or Edits files and runs checks, up to 5 skills, always on Sonnet), change them,
delete them, or switch one off: its guild lead can't start it until you switch it on again, and the guard says why.
Take a skill off with Undo at hand. After an update the pane says when your team's specialist files come from an older
plugin, and `/world-of-agents:setup-team-write` refreshes only those. The page you work in has a new, plainer look; the
hall stays pixel art.

**The hall runs on its own.** Closing the session that started it, or reloading the plugin, no longer stops it, and it
stops itself after 30 minutes with no agent activity and no hall page open. From now on a newer plugin replaces an
older hall through the hall's own API. The hall keeps the last three sessions' activity in memory, so going back
to a session shows its run as it was. The devs and every specialist with a shell run `npm run check` themselves as their
last step, always, and never `cd` first. TypeScript 6, ESLint 10, `npm audit` clean.

## v3.4

**After updating, no agent starts until you type `/world-of-agents:setup-team`** (then `-write`), which creates the
team in `~/.world-of-agents/team` and prints the two commands that add it to a project. Guilds: the four guild leads
hand focused work to 8 specialists (React designer, Motion designer, React dev, Test writer, API dev, Database dev,
Security warden, QA tester), each with a few short skills, when you ask for one or when the work is more than a small
change; the guard reads who may start whom from the team, and the setup's new version keeps agents out of that folder.
Agent memory is off. **Change skills** (from v3.7 **Open Team page**)
in the pane opens the hall's Team panel through a one-time link, to add, change and delete skills and give them to
specialists, each change a line in the pane. The details are in the [release notes](release-notes/v3.4.0.md).

## v3.3

Big-project tools. **Quality gates**, off until you turn them on per project (`/world-of-agents:setup-gates`), run the
project's `npm run check` each time a dev finishes and send the dev back to fix what fails, at most 3 times. They run
without asking you, which is why they are opt-in and the pane warns about them in Auto and Accept edits. The Lead keeps
a **`BACKLOG.md`** that carries on from one session to the next, and **plans a milestone once** in plan mode for one
approval. The devs end each task by running `npm run check` themselves and report whether it passed. The details are in the
[release notes](release-notes/v3.3.0.md).

## v3.2

The token ledger. The team pane counts every turn of every agent, per session, and shows the total for this PC with
what those tokens would cost at API prices ("about": it is an estimate), and the hall's header shows the same total.
Only numbers are kept, in the plugin's own store. Every other Claude Code session on this PC counts too once you press
"Recount": a fixed script reads only the token counts in Claude Code's transcripts, and each session it covers takes the
transcript's exact count. The hall's badge names its plugin version, and the pane says so when another install's hall
holds the port. The details are in the [release notes](release-notes/v3.2.0.md).

## v3.1

Better reviews. Click the Reviewer, or "Open review" on a review in the activity feed, and a **review board** opens
beside the hall: the verdict, the files checked, the findings with file and line, what the Reviewer says it ran and,
on its own line, the Read, Grep and Glob calls the hall saw it make. The Reviewer now runs on Opus and ends its report
with fixed headings, and the guard denies an Agent call that tries to choose a model or to run an agent remotely. A
**"For you" strip** keeps
messages to you, approval waits and failures at the top of the feed until you click them, with an **"Only for me"**
filter, and **Copy** copies a long message or a review as the page shows it, hidden characters left out. The details
are in the [release notes](release-notes/v3.1.0.md).

## v3.0.1

Small fixes. The setup keeps the permission rules you added yourself, in an upgrade and in a first setup, the pane warns
when the plugin is on for every project, and "Written." no longer promises Manual mode. It needs Claude Code 2.1.312 or
later. The details are in the [release notes](release-notes/v3.0.1.md).

## v3

v3 brings the team into the Claude desktop app. Installed as a plugin in one project, it adds:

- **The guard.** A hook that can only deny: an agent start outside the team's table, Claude Code's own agents included, and a shell command that names a `.env` or `.envrc` file.
- **The setup skills.** `/world-of-agents:setup-project` shows, and `/world-of-agents:setup-project-write` writes, the Lead/PM as the main agent (from v3.8), Manual mode, subagent depth 2 and a safe-command list for that project. A project set up by an earlier version is upgraded.
- **The team pane.** Beside the conversation: what each agent is doing, who waits for your approval, a warning when nothing asks before acting or when the plugin is on for every project, your context and plan limits, three preset prompts and the link to the hall.
- **A hall that starts itself.** The plugin carries a prebuilt hall and starts it at your first message: no `npm run hall`, no clone and no `npm install`.
- **A voice on Windows.** "Backend dev needs your approval." and "The team is done." out loud, muted with one click.

The guard now denies Claude Code's built-in agents, which v2 never checked. That change in behaviour is why this is a major version. The details are in the [release notes](release-notes/v3.0.0.md), and the [README](../README.md) describes each part as it is now.

## Tested versions

Tested on Windows 11 with Node.js 24.22.0. Claude Code 2.1.312 and 2.1.319 load the plugin and pass the pane's own tests (`claude plugin validate` and `claude plugin test`), and the desktop app was checked with its engine at 2.1.321. v3.0.0 also ran on 2.1.299, but from v3.0.1 the pane reads one setting with a call nobody has tried on versions before 2.1.312; 2.1.295 and 2.1.296 refuse the pane.
