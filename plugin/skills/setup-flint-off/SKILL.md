---
name: setup-flint-off
description: Stops taking tasks from Flint, the user's own voice assistant, and deletes its key. Only the user starts it.
disable-model-invocation: true
allowed-tools: Bash(node '${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' --off)
---

# World of Agents and Flint: turn off

Claude Code ran the script before you saw this, and its output is below. You run nothing yourself: no command, no file
edit, no agent. You decide nothing either, and you never read or show the key file it names.

!`node '${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' --off`

Tell the user in one or two plain sentences what it says. It counts at once.

If it shows "[shell command execution disabled by policy]" instead, the script did not run, because a setting
(`disableSkillShellExecution`) turns off shell commands in skills. Nothing changed. The user can run
`node '${CLAUDE_PLUGIN_ROOT}/skills/setup-flint-write/flint.mjs' --off` in a terminal instead.
