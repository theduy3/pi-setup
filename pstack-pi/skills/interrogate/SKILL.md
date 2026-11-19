---
name: interrogate
description: "Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Multiple LLM reviewers challenge changes from independent angles."
disable-model-invocation: true
---

# Interrogate

Spawn one reviewer per configured model to adversarially review code changes. The adversarial signal comes from model diversity, not assigned personas. The deliverable is a synthesized verdict. Do NOT auto-apply changes.

## Step 1, Scope

Identify what to review from context:

- If the user points at specific files or a diff, use that.
- If on a feature branch, run `git diff main...HEAD` (or the appropriate base branch) for the full changeset.
- If the user's message references recent work, gather the relevant files.

Package the diff or file contents with any surrounding context files the reviewers need to understand the code.

## Step 2, Intent

Before spawning reviewers, state the intent in one clear paragraph from the user's message, commit messages, the PR description if one exists, and the code. If you're unsure about the intent, ask the user before proceeding.

## Step 3, Spawn Reviewers

Launch reviewers with the calling seat's delegate tool (poteto-mode Subagents): native Codex uses `Agent`; Devin uses `run_subagent` with profile `subagent_explore` (the reviews are read-only). First resolve the agent dir once via bash: `AGENT_DIR="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"; echo "$AGENT_DIR"` (omp sets the env var; under a pi seat it is already `~/.pi/agent`). Then spawn one per entry on the `interrogate reviewers` line in the resolved `$AGENT_DIR/pstack-models.md` — pass the concrete absolute path to Read, file tools do not expand env vars — labeled Reviewer A, B, and so on to match the entry count. Delegates inherit the calling seat's model: entries matching the seat model run as delegates, and each entry on a different model goes to a fleet seat on that model via `herdr agent prompt <seat> "..." --wait` (judgment seats: pi-reviewer, pi-verifier). If no fleet seat covers an entry, run that reviewer on the seat model and note the panel ran partial single-model. If the file or that line is missing, use the table defaults.

| Subagent | Default model |
|----------|---------------|
| Reviewer A | `openai-codex/gpt-6.1-sol` with `thinking: "medium"` |
| Reviewer B | `devin/swe-2` with `thinking: "max"` |

Each reviewer gets a prompt that says the review is read-only and names its configured entry, or its table default when there is no configured line. An `auto` or `inherit-parent` entry runs on the calling seat's model.

If no seat or delegate can cover a configured entry, run that reviewer on the seat model and say so, and open a separate PR to update the default table. Do not block the review on the model issue. Never treat an alias entry as a rejected model or apply either fallback to it.

Read `references/reviewer-prompt.md` and fill in the same template for every reviewer with the stated intent, the diff or file contents, the rubric from `references/rubric.md`, and the code-quality lens from `references/code-quality-review.md`. Pick each subagent's reasoning level and fast or standard speed for the job, per the Subagents section of the **poteto-mode** skill.

## Step 4, Synthesize

As results come back, build a unified picture. Parse every reviewer's findings. Merge findings that describe the same issue differently, and note which models raised each one. Findings two or more models raised independently are the highest signal. Read a lone model's finding, but weight it accordingly. Note disagreements. If one model flags something and another explicitly says the opposite, that is context for the verdict.

## Step 5, Lead Judgment

You are the lead reviewer, a pragmatic senior engineer, not a neutral aggregator. Read `references/lead-judgment.md` for the full framework. Put every finding in one of four buckets, with the model(s) that raised it and a one-line rationale.

- **Act on**. Real issues affecting correctness, security, or maintainability given the actual goals. They would block a real PR.
- **Consider**. Legitimate, but you're not sure they outweigh the cost of addressing them now. Worth the user's attention.
- **Noted**. Technically valid but not actionable. Context-dependent, premature optimization, or low-impact at this stage.
- **Dismissed**. Wrong, nitpicky, or missing context, with a brief reason.

## Output Format

### Intent
> [The stated intent paragraph from Step 2]

### Reviewers
- Reviewer [label]: [model name], [N findings] (one bullet per reviewer)

### Act On
[Each: description, which models raised it, why it matters.]

### Consider
[Each: description, which models raised it, the tradeoff.]

### Noted
[Brief list.]

### Dismissed
[Each with a brief rationale.]

### Agreement Map
[Where models agreed and diverged, and what that pattern tells us.]
