---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report. Use for /skill:swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
disable-model-invocation: true
---

# Swarm

## Start

Resolve the agent dir once — every later path and every worker brief uses the concrete value only (substitute the resolved `$AGENT_DIR` path, never the literal env var, into any brief):

```bash
AGENT_DIR="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"
echo "$AGENT_DIR"
```

Open a todolist with one entry per phase before launching anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before spawning.
3. Set N from the user or derive it from the shape. N is total workers; there is no remote concurrency limit.
4. Pick the worker model from the `swarm workers` line in `$AGENT_DIR/pstack-models.md`. If the file or that line is missing, use `devin/swe-2` with `thinking: "max"`. Delegates inherit the calling seat's model, so a worker runs on the seat model; to honor a different configured model, send the worker's brief to a fleet seat on that model via `herdr agent prompt <seat> "..." --wait` (code seats: pi-worker-*), or run it on the seat model and say so. For `auto` or `inherit-parent`, the seat's own model is intended. For a model race, each arm goes to a fleet seat on its model; with no fleet, race the same seat model N times and note it. Match effort per the Subagents section of **poteto-mode**.
5. Give each worker its own writable output when it writes. When workers verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## Phase B: Fan out

Spawn all N workers in one message with the calling seat's delegate tool (poteto-mode Subagents): native Codex uses `Agent`, Devin uses `run_subagent` with profile `subagent_general`, in the background, and the step 4 routing. All workers run locally; give each its own git worktree or writable output path when it writes. Workers routed to other models go via `herdr agent prompt <seat> "<brief>" --wait` instead.

When a worker must start from a non-default pushed branch, name that branch and its base SHA in the brief.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

If a worker drops out, proceed with N-1 and note it.

## Phase C: Aggregate

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and respawn that worker once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## Phase D: Report

Return one consolidated in-chat report with the table, issue one-liners, gaps or dropouts, and the race rule when used.
