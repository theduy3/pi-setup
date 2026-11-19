---
name: reflect
description: Spawn three parallel review subagents over the active transcript, surface learnings, and route each to a concrete edit on an existing skill. Use when the user says reflect.
disable-model-invocation: true
---

# Reflect

Mine the current conversation for durable learnings, then route them into skill edits.

Invoke when the user says "reflect" or "/skill:reflect". Skip when the conversation is trivial, off-topic, or already covered by an existing skill the parent followed correctly. One-offs are not learnings.

## 1. Locate the active transcript

Resolve the agent dir once — the paths below and every reviewer prompt use the concrete value only (substitute the resolved `$AGENT_DIR` path, never the literal env var, into any prompt):

```bash
AGENT_DIR="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"
echo "$AGENT_DIR"
```

Before fanning out, find this conversation's transcript. Pi stores one `.jsonl` per session under `$AGENT_DIR/sessions/<dir>/` for the workspace. Do not glob across `~/.pi/agent/sessions/*/`. That crosses workspace boundaries and reads private sessions from unrelated projects.

```bash
ls -t "$AGENT_DIR/sessions/<workspace-dir>"/*.jsonl 2>/dev/null | head -10
```

For each candidate, read the first JSONL line. Take the file whose first user message contains the conversation's opening prompt. If none matches, pass a tight digest of the session instead.

## 2. Spawn three reviewers in parallel

One message, three `run_subagent` calls, profile `subagent_general` with full tool access (a read-only delegate would strip MCP access). Reviewers need MCP access to look up the tickets, chat threads, and observability traces the transcript references.

Each reviewer and the synthesizer names a role line in the `$AGENT_DIR/pstack-models.md` file and a default. Delegates inherit the calling seat's model, so a role on a different configured model goes to a fleet seat on that model via `herdr agent prompt <seat> "..." --wait` (judgment seats: pi-reviewer, pi-verifier), or runs on the seat model with a note that the panel ran partial single-model. `auto` or `inherit-parent` means the seat's own model.

| Lens | Role line | Default `model` | Prompt template |
|---|---|---|---|
| Judgment | `reflect judgment, divergent, synthesizer` | `openai-codex/gpt-6.1-sol` with `thinking: "medium"` | `references/judgment-reviewer.md` |
| Tooling | `reflect tooling` | `devin/swe-2` with `thinking: "max"` | `references/tooling-reviewer.md` |
| Divergent | `reflect judgment, divergent, synthesizer` | `openai-codex/gpt-6.1-sol` with `thinking: "medium"` | `references/divergent-reviewer.md` |

Pass each template verbatim, substituting the transcript path or digest and the resolved agent dir (`<AGENT_DIR>`) where marked. Reviewers return findings in the delegate's or seat's reply.

## 3. Synthesize

One `run_subagent` call, profile `subagent_general`, routed per the `reflect judgment, divergent, synthesizer` line (default `openai-codex/gpt-6.1-sol` with `thinking: "medium"`; a different model means a fleet seat via `herdr agent prompt <seat> "..." --wait`), full tool access. It spot-verifies citations through MCP, and a read-only delegate strips MCPs. Pass `references/synthesizer.md` verbatim, with each reviewer's full output inlined where marked. It returns an Accepted / Rejected / Backlog list.

## 4. Structural enforcement check

Move any Accepted item that a lint rule, script, metadata flag, or runtime check would enforce more reliably to Backlog. See the **encode-lessons-in-structure** principle skill.

## 5. Apply

Present the synthesizer's full Accepted / Rejected / Backlog output and wait for explicit approval before applying any Accepted edit. The user picks the subset and may redirect routings. Skill changes affect every future agent in the org. Do not auto-apply.

File each Backlog item to your team's devex or backlog tracker without waiting. Only the Accepted list waits for approval.

Follow each approved row's Routing exactly:

- Trivial existing-skill edit (a one-line bullet, a tightened sentence, a stale fact corrected): the parent does it directly.
- Substantive existing-skill edit (a new section, a new pattern table, more than ~10 lines): author it per the pi skills docs (SKILL.md with `name` and `description` frontmatter, `name` lowercase-hyphen matching the directory) and run a draft / test / iterate loop.
- `tune description: <skill path>` (the skill exists but didn't trigger when it should have): rewrite its frontmatter `description` and re-check that it triggers.
- `new skill: <kebab-name>`: create the skill per the pi skills docs (a directory named for the kebab `name`, holding a SKILL.md). Do not invent the shape ad hoc.

If your environment ships a SKILL.md validator, run it on every touched skill before declaring done.

## 6. Summarize for the user

Short list, no preamble:

- Edits applied: `<skill path>`. What changed, one line each.
- New skills created: `<skill path>`. One line each (rare).
- Backlog filed to the devex tracker: `<issue title>` (`<tags>`). One line each.
- Dropped: one line per rejected finding + reason from the synthesizer.
