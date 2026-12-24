---
name: setup-flint-write
description: Lets Flint, the user's own voice assistant, send a task to the team pane, on this PC. Only the user starts it, and typing it is the yes.
disable-model-invocation: true
allowed-tools: Bash(node '${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' --on)
---

# World of Agents and Flint: turn on

Claude Code ran the script before you saw this, and its output is below. You run nothing yourself: no command, no file
edit, no agent. You decide nothing either, and you never read or show the key file it names.

!`node '${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' --on`

Tell the user in one or two plain sentences what it says. When it is on, a task from Flint shows in the team pane, and only the user can put it in the prompt box and send it.

If it shows "[shell command execution disabled by policy]" instead, the script did not run, because a setting
(`disableSkillShellExecution`) turns off shell commands in skills. Nothing changed. The user can run
`node '${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' --on` in a terminal instead.
