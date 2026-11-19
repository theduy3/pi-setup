---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /skill:arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Open a todolist with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Pick the runners. Resolve the agent dir once via bash: `AGENT_DIR="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"; echo "$AGENT_DIR"` (omp sets the env var; under a pi seat it is already `~/.pi/agent`), then use the `arena runners` line in the resolved `$AGENT_DIR/pstack-models.md` — pass the concrete absolute path to Read, file tools do not expand env vars. If the file or that line is missing, default to one each on `openai-codex/gpt-6.1-sol` with `thinking: "medium"` and `devin/swe-2` with `thinking: "max"`. An `auto` or `inherit-parent` entry in this line or the cross-judge line means the calling seat's model. Delegates inherit the seat model: a runner on the seat's model spawns with the calling seat's delegate tool (native Codex `Agent`, Devin `run_subagent`), and each runner on a different model goes to a fleet seat on that model via `herdr agent prompt <seat> "..." --wait` (judgment seats: pi-reviewer, pi-verifier; code seats: pi-worker-*). With no fleet seat for a model, run that arm on the seat model and note the arena ran partial single-model. Spawn more runners when the arena covers multiple designs.
4. Give each candidate its own output location (a git worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Spawn all N runners in one message: calling-seat delegate tool in the background for seat-model arms (`Agent` on native Codex, `run_subagent` on Devin), `herdr agent prompt <seat> "<brief>" --wait` for fleet-seat arms. Each brief carries the task, the path to the shared grounding, its own output path, and instructions to produce the artifact and a short rationale naming the alternatives it considered and what it rejected.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After all Phase B candidates complete, choose one model from the `arena cross-judge pool` line in the resolved `$AGENT_DIR/pstack-models.md`. If the file or that line is missing, choose from `openai-codex/gpt-6.1-sol` with `thinking: "medium"` and `devin/swe-2` with `thinking: "max"`. Prefer a different model family from the parent's. Spawn one read-only judge — a fleet seat on that model via `herdr agent prompt <seat> "..." --wait` when the model differs from the seat's, else a `run_subagent` delegate with profile `subagent_explore`. It sees the rubric and the candidates by path label, scores each criterion, and recommends a base with rationale. It runs in parallel with your reading in Phase D. Don't spawn it while candidates are still writing.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.
