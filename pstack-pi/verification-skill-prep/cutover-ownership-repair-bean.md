# Guarded all-work handover, not drain-by-deletion

## Goal and observed failure

Support the operator's requested lossless Devin-to-PI transfer with one designated shipping owner, preserved halt/queue/WIP/claims, and independently proved routing before later workspace closure. The current protocol refuses intentional safety bytes, cannot carry parked work, misses live old writers labeled claude and treats an inactive OMP pusher as the active owner. Do not bypass those guards or empty protected state to satisfy them.

Read full source-bound report /Users/theduy/.pi-pstack/fleets/salonx/evidence/pi-transfer-preflight/report.md and command-reference.md. E76n merged as PR2530 f567d1249bda90dd9349f5fb865e7710691ee125. Await-drain has been disarmed and independently confirmed stopped; never rearm it.

## Scope and implementation readiness

This is a DRAFT single-root fleet-ownership protocol correction. No writer or execution is dispatched yet. Architecture and exact repo/file boundaries need independent review. A future code owner uses a claimed isolated worktree; if SalonX and pstack-pi both need changes, split implementation into separate repo/branch/worktree units rather than editing the external main checkout or borrowing another claim.

Relevant observed surfaces are pstack-pi/cutover-to-pi, SalonX scripts/fleet-lib.sh, active-owner selection in scripts/fleet-pr-gate, claim drain/recipient handling, and the launchd supervisor's literal-lead alert route. Preserve native/ACP gates and intended PRODUCTION-HALT behavior. Do not blindly restore live fleet-lib to origin/main over the safety addition; reconcile the actual uncommitted payload through a reviewed change.

## Acceptance contract

1. Model explicit handoff authority, active designated family/pusher and stopped old writers. Actor name/prefix or idle status alone is not proof. Cover legacy agent=claude records, actual seat/session bindings, acknowledged relinquishment and live writer refusal. Preserve original branch/head/worktree/index/untracked content and claim generations/history through supported operations.
2. Support a reviewed queue-preserving parked-work handoff, or report why the old drain-only protocol cannot meet the operator request. No deleting/relocating rows, weakening blocked_by, removing operator gates or manufacturing literal-zero.85mn row is operator-removed: never restore it or ship without explicit approval.9mdy gate:operator/t1ul blocker remains binding.
3. Preserve PRODUCTION-HALT and mixed-author source/index safety changes. Any safety-byte convergence change must be reviewed, not treated as a check bypass. No fetch or write-mode claim reconciliation may be described as inspection-only.
4. Designated active pusher selection ignores acknowledged inactive standby OMP for ownership without activating, retiring or changing OMP. Refuse two active owners or an unacknowledged ambiguous owner. Preserve exactly one authoritative queue and serial opening at fresh ZERO TOTAL PRs plus all readiness gates.
5. PR2568 has no existing adoption escape hatch. Keep it a legitimate guard until separately authorized terminal state; do not close/merge to clear transfer. Any protocol extension requires explicit reviewed semantics, not a guessed command flag.
6. Dynamic old/new workspace and role identities, safe partial-failure checkpoints and recovery must be explicit. Verify fixed lead/pusher/watcher/reviewer/verifier and worker sessions, native/ACP gates, family-neutral watcher continuity and active-family supervisor alerts. No blanket devin kill or loss of PI ACP helpers.
7. Final closure is separate and conditional on complete verified transcript/WIP/recovery exports, accepted handoffs, successful guarded cutover, routing/one-owner/service proof and a fresh old-workspace identity/process audit. No closure from an empty queue or workspace-absence test alone.

## Correction order and proof

Use /skill:correct ordering: architecture/ownership model, types/lint/CI constraints, executable regression tests, documentation last. Reproduce actual false predicates with private fixtures. Test old claude-bound writers, active/parked pusher distinction, parked canonical rows and operator holds, stale/missing handoff authority, ambiguity, failed side effects and recovery retention. Positive cases must target synthetic resources. No live actor exit, real family change, PR creation, runtime or closure as a test. New immutable implementation heads need independent review before live script convergence or execution.

## Holds

Draft/capacity and review pending. Current three pi workers retain their existing claims; do not silently reassign, release or stack a second claim on them. Existing Devin actors remain in handoff hold. No new runtime, deployment, secret/external-message/production authority. Coordinator never authors product/tooling code. This bean does not clear any existing gate.
