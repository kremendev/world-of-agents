---
name: start-ru-write
description: Настраивает этот проект для World of Agents целиком, как показала /woa:start-ru. Запускает только пользователь; ввод команды и есть согласие.
disable-model-invocation: true
allowed-tools: Bash(node '${CLAUDE_PLUGIN_ROOT}/start.mjs' --ru --write)
---

# World of Agents: set this project up

Write your whole answer in Russian. Commands, setting names and rules stay exactly as they are.

Claude Code ran the setup script before you saw this, and its output is below. You run nothing yourself: no command, no
file edit, no agent. You decide nothing either.

!`node '${CLAUDE_PLUGIN_ROOT}/start.mjs' --ru --write`

Tell the user in a few plain sentences what happened in each of its three parts:

- If it ends with "All set.", say the next step: start a new session in this project, and check that the selector under
  the prompt box says Manual. A mode picked for this folder in the desktop app wins over the settings.
- If it says "Upgraded" or lists "Rules you added", name them exactly as listed.
- If it lists commands to type, repeat them exactly and say why they are left to the user.
- If it says notes wait on the Team page, pass that on.
- If it says "Stopped" or "Not done", say at which part and why, as it does. What came before it is done; running the
  command again is safe. Don't guess at values: the script shows only names.
- When all is set, add one sentence: quality gates are a separate choice, off until the user turns them on, and
  `/woa:gates` shows what they do.

If you explain the `.env` denies, say exactly this, and add nothing: they cover Claude Code's file tools and the file
commands it recognises in shell commands, like `cat`, `head` and `tail`. They don't cover `grep -r` over a folder, or a
script that opens files itself.

If it shows "[shell command execution disabled by policy]" instead, the script did not run, because a setting
(`disableSkillShellExecution`) turns off shell commands in skills. Nothing changed. The user can run
`node '${CLAUDE_PLUGIN_ROOT}/start.mjs' --ru --write` in a terminal, in the project folder, instead.
