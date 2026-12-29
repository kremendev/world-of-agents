---
name: start
description: Shows the whole World of Agents setup of this project, its settings, its team and the three commands that load it. Changes nothing. Only the user starts it.
disable-model-invocation: true
allowed-tools: Bash(node '${CLAUDE_PLUGIN_ROOT}/start.mjs')
---

# World of Agents: what the setup would do in this project

Claude Code ran the setup script before you saw this, and its output is below. You run nothing yourself: no command, no
file edit, no agent. You decide nothing either.

!`node '${CLAUDE_PLUGIN_ROOT}/start.mjs'`

Tell the user in a few plain sentences what each of its three parts would do, then the next step:

- If it ends with "Nothing has been changed.", the next step is `/woa:start-write`, which does exactly what is shown.
  Typing it is the yes. Name the three commands of part 3 exactly as listed: they are run for the user.
- If it says "Already set up" or that the project has its own team, that part is done already.
- If it lists "Rules you added" or an upgrade's changes, name them exactly as listed.
- If it says "Stopped", nothing after that part would happen. Say why and name the settings it lists. Don't guess at
  values: the script compared them and shows only names.

If you explain the `.env` denies, say exactly this, and add nothing: they cover Claude Code's file tools and the file
commands it recognises in shell commands, like `cat`, `head` and `tail`. They don't cover `grep -r` over a folder, or a
script that opens files itself.

If it shows "[shell command execution disabled by policy]" instead, the script did not run, because a setting
(`disableSkillShellExecution`) turns off shell commands in skills. Nothing changed. The user can run
`node '${CLAUDE_PLUGIN_ROOT}/start.mjs'` in a terminal, in the project folder, instead.
