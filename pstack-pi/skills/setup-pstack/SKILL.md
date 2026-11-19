---
name: setup-pstack
description: Configure which models pstack uses per role and at what reasoning budget. Detects your available models and writes a models file that overrides the skill defaults. Use for /skill:setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.
---

# Setup pstack

Write `$AGENT_DIR/pstack-models.md`, a shared file that sets pstack's model per role.

## Steps

### 1. Detect available models

Resolve the agent dir once via bash: `AGENT_DIR="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"; echo "$AGENT_DIR"` (omp sets the env var; under a pi seat it is already `~/.pi/agent`). Every `$AGENT_DIR/...` below is that resolved path — pass the concrete absolute path to Read/Write, file tools do not expand env vars.

Run `pi --list-models` and read the model ids it prints (each a `provider/id` slug). That is the dependable source. If you cannot detect any, ask the user to paste the slugs they have access to. Never write a real slug you have not confirmed is available. The aliases `inherit-parent` and `auto` are always valid even though they are not detected slugs.

### 2. Load current state

The default role-to-model mapping is the file shape shown in step 5 below. If the resolved `$AGENT_DIR/pstack-models.md` already exists, read it and treat its `# budget` line and its role values as the current choices. Otherwise start from those defaults.

These lines are aliases, not retired roles. Keep them and copy their values onto live names that are missing: `code` onto the code family (`feature, refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `how explorer`, `why investigators`, `reflect tooling`, `swarm workers`); `judgment` and `prose` onto `judgment and prose`; `review panel` onto `arena runners`, `architect runners`, and `interrogate reviewers`. Drop only a name that is neither a step 5 role nor one of those aliases, such as `how critics`.

### 3. Budget, map, and confirm

This fleet uses a **split** budget. Code family thinking stays `max` on `devin/swe-2`. Judgment and prose thinking stays `medium` on `openai-codex/gpt-6.1-sol`. Do not set every slug to one thinking level.

**(a) Ask only to change the split.** In an interactive session ask in plain text whether to keep the split. In a fleet seat, keep the file's per-role thinking. Do not default to `small`. Offer a change only when the operator names a family. Labels if they insist on a single budget:

- `unlimited — max reasoning` (code family only; judgment stays medium)
- `large — xhigh reasoning` (not used on swe-2; keep code at max)
- `medium — high reasoning`
- `small — medium reasoning` (warn: this lowers code below fleet policy; require an explicit yes on the code family)

**(b) Apply it.** Build the working table from the skill defaults, and on a re-run keep any role you changed by family, list, or alias (`inherit-parent`, `auto`). Keep per-role thinking from the current file unless the operator named that family. `inherit-parent` and `auto` do not change. If `pi --list-models` does not show a slug for a role, mark the role as needing a choice.

**(c) Show the roles and confirm.** Show every live role and every kept alias with its model. Mark any real slug not in the detected set as needing a choice. List only names step 2 actually dropped. Ask whether to accept as-is or change specific roles, offering the detected models plus `inherit-parent` and `auto`. Ask in plain text interactively, or via `herdr notification show` in a fleet seat. For panel roles (arena runners, architect runners, interrogate reviewers) the value is a list, and one subagent runs per entry. `arena cross-judge pool` is also a list, but Arena selects one value from it whose model family differs from the parent's when possible.

### 4. Validate

Every real slug written must be in the detected set. `inherit-parent` and `auto` always pass. If a chosen real slug is not available, stop and ask again.

### 5. Write the file

Write the resolved `$AGENT_DIR/pstack-models.md`, a `# budget` line, the alias lines, and one line per live role. Each value is a pi model id (`provider/id`); where the role also sets a thinking level, append `thinking: <level>` after the slug. Overwrite the whole file so re-runs stay idempotent. Shape:

```
# pstack model configuration. Code remains SWE-2 Max; judgment uses Codex Sol 6.1 medium.
# `inherit-parent` or `auto` as a value: the role runs on the calling seat's model (delegates inherit it). Alias entries in a panel list still count toward its fan-out.
# budget: split (code max, judgment medium)
code: devin/swe-2 thinking: max
judgment: openai-codex/gpt-6.1-sol thinking: medium
prose: openai-codex/gpt-6.1-sol thinking: medium
feature, refactoring: devin/swe-2 thinking: max
bug-fix: devin/swe-2 thinking: max
perf-issue: devin/swe-2 thinking: max
hillclimb: devin/swe-2 thinking: max
judgment and prose: openai-codex/gpt-6.1-sol thinking: medium
hardest tasks: openai-codex/gpt-6.1-sol thinking: medium
how explorer: devin/swe-2 thinking: max
how explainer: openai-codex/gpt-6.1-sol thinking: medium
why investigators: devin/swe-2 thinking: max
why synthesizer: openai-codex/gpt-6.1-sol thinking: medium
reflect tooling: devin/swe-2 thinking: max
reflect judgment, divergent, synthesizer: openai-codex/gpt-6.1-sol thinking: medium
arena runners: openai-codex/gpt-6.1-sol thinking: medium, devin/swe-2 thinking: max
arena cross-judge pool: openai-codex/gpt-6.1-sol thinking: medium, devin/swe-2 thinking: max
swarm workers: devin/swe-2 thinking: max
architect runners: openai-codex/gpt-6.1-sol thinking: medium, devin/swe-2 thinking: max
interrogate reviewers: openai-codex/gpt-6.1-sol thinking: medium, devin/swe-2 thinking: max
review panel: openai-codex/gpt-6.1-sol thinking: medium, devin/swe-2 thinking: max
```

### 6. Confirm

Tell the user the rule was written and that it applies to new sessions. Re-running this skill updates it.

### 7. Offer a verification skill (optional)

Check whether the project has a way to drive the real app for proof (a `verify-*` skill, or an existing harness). If not, offer once: "want a project-local verification skill, so agents can drive the app the way a user does and prove changes work? I can generate one with /skill:create-verification-skill." On yes, read the resolved `$AGENT_DIR/skills/create-verification-skill/SKILL.md` and apply it. On no, move on without pushing.
