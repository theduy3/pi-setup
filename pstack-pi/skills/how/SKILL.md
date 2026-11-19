---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation."
disable-model-invocation: true
---

# How

Explore the codebase to answer "how does X work?" questions. Produce architectural explanations at the level of a senior engineer onboarding onto a subsystem, enough to build a working mental model, not so much that it reads like annotated source code.

Resolve the agent dir once — the paths below and any delegate brief use the concrete value only (substitute the resolved `$AGENT_DIR` path, never the literal env var, into any brief):

```bash
AGENT_DIR="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"
echo "$AGENT_DIR"
```

Use the calling seat's delegate tool (poteto-mode Subagents). Native Codex seats use `Agent`. Devin seats use `run_subagent` with profile `subagent_explore`. The prompt says the work is read-only. Delegates inherit the calling seat's model. Explorers use the `how explorer` line in the `$AGENT_DIR/pstack-models.md` file (default `devin/swe-2` with `thinking: "max"`), and every explainer uses the `how explainer` line (default `openai-codex/gpt-6.1-sol` with `thinking: "medium"`). A configured model other than the seat's means routing that spawn's brief to a fleet seat on that model via `herdr agent prompt <seat> "..." --wait` (judgment seats: pi-reviewer, pi-verifier), or running it on the seat model and noting the panel ran single-model. `auto` or `inherit-parent` means the seat's own model.

## 1. Assess complexity

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

- **Simple** (a single module, a small utility, a narrow question such as "how does function X work"): no explorers. Spawn one explainer that explores and explains in one pass, built from `references/explainer-prompt.md` without the explorer-findings section. Go to step 4.
- **Complex** (a subsystem spanning multiple files or services, a cross-cutting feature, a full architectural overview): go to step 2.

When in doubt, take the simple path.

## 2. Explore (complex only)

Decompose the question into 2 to 4 angles, each a distinct slice of the subsystem. Spawn all explorers in a single message, each with `references/explorer-prompt.md` and its angle filled in.

## 3. Synthesize (complex only)

Once all explorers have returned, spawn one explainer with `references/explainer-prompt.md` and every explorer's findings filled in.

## 4. Present

Present the explainer's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.

## Output format

The explanation uses the sections defined in `references/explainer-prompt.md`, dropping any that do not apply: Overview, Key Concepts, How It Works, Where Things Live, Gotchas.
