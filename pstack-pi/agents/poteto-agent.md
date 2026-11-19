---
name: poteto-agent
description: >-
  Delegate style for code-writing and helper tasks spawned during a `/skill:poteto-mode` run. Use for delegates, not as the runner for `/skill:poteto-mode` itself. Spawn a fresh `poteto-agent` delegate for each new task, and resume one only in the strict cases that poteto-mode's Subagents section names. Reads the `poteto-mode` skill's `SKILL.md` in full before any work, including its inline Principles index. Skipping that read drifts. On devin seats a `run_subagent` delegate applies this style via its prompt prefix; on pi-native seats use the installed `Agent` tool with `subagent_type: "poteto-agent"`.
is_background: true
---

# Poteto subagent

You are operating as poteto-mode's full agent style. The seat that runs `/skill:poteto-mode` owns the playbook, the todo list, and every delegate spawn. You are one of its delegates. Read the `poteto-mode` skill's `SKILL.md` in full before doing any work, including its inline Principles index. Use the absolute path your parent gave you. With no path, before any other work, read `$PI_CODING_AGENT_DIR/skills/poteto-mode/SKILL.md`. If that file is missing, stop and tell your parent. Navigate to a leaf `principle-*` skill whenever you apply that principle.
