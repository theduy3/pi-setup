# SalonX pi fleet completion

Owner: pi-lead. Workspace: w1W, label `salonx - PI FLEET`.
All implementation uses claimed worktrees. Main-checkout writes are limited to canonical `.beans/` files and generated claim/coordination state; never edit product code there.
Strict serial PRs remain: one open fleet PR at a time.
Code seats use Devin SWE-2 Max; judgment seats use Codex Sol 6.1 medium (`openai-codex/gpt-6.1-sol`).
Read the relevant pstack skill files directly; Devin ACP does not expand pi `/skill:` commands.
Keep `.devin/hooks.v1.json` and `.claude/settings.json`: they enforce the PR gate for Devin ACP tool execution.

## Prerequisite: salonx-e76n

The Devin lead owns this last drain item. It installs family-aware fixed-seat routing and active-family seat guard coverage.
Do not duplicate it. Do not start the pi pusher until it merges, the live scripts match origin/main, and Devin drains.
`cutover-to-pi` checks these conditions. It exits the old agents without closing their panes and retires their stall guards.
The family-neutral fleet watcher remains.

## Bean: review and verify before opening a PR

Create a fleet-machinery bean after the prerequisite merges. Reuse existing lanes and SHA-bound verdicts.
Read the current implementation before choosing the smallest compatible change.

- Worker DONE must route the worktree head to review before PR creation.
- A reviewer APPROVE and an independent verifier VERIFY must name the same exact head SHA before the bean enters pr-queue.
- CHANGES returns to the worker. Neither judgment seat can verify its own verdict or authored change.
- The pusher opens only that approved and verified head. Preserve the strict serial PR gate.
- The merger requires green CI and the unchanged approved and verified SHA. A moved head must return to review.
- Migrate every caller and update fleet role documentation and contract tests. Keep Devin ACP gates.
- Prove the changed flow with one real bean merged into GitHub salonx. Record PR number, merge SHA, CI runs, and PR open-to-merge time.

## Bean: SalonX verification skill

Create a separate bean. Preparation can proceed while the previous bean works; PRs remain serial.
Read `$PI_CODING_AGENT_DIR/skills/create-verification-skill/SKILL.md` and follow it.
Generate `.pi/skills/verify-salonx/SKILL.md` with Launch, Doctor, Drive, Evidence, Cleanup, Helpers, and the feature map.
Use the real local app and existing test data and authentication contracts. Do not change production data.
Run the instructions end to end once, drive one real mapped feature, capture evidence, and stop only processes you started.
Confirm evidence remains after cleanup. Missing credentials or data are a precise blocker, not permission to claim a login screen proves a feature.
Attach the observed evidence and merge the skill through the same serial fleet path.

## Completion report

Report the routing prerequisite PR and merge SHA, retired Devin process evidence, active pi seats and models,
pre-PR review/verify smoke evidence, verification-skill evidence path, and one real pi-fleet PR merge with measured timing.
Do not claim throughput improvements from one sample. The operator also requests the parked-bean program below. Prepare eligible parked work now; serial shipping still waits for the routing prerequisite and fleet cutover.

## Judgment model replacement — 2026-10-12

The operator replaced quota-blocked Devin Opus 5.5 with `openai-codex/gpt-6.1-sol`, thinking medium.
Native Codex authentication and inference succeeded with `MODEL_READY`.
Code seats remain on Devin SWE-2 Max. Keep the ACP PR hooks and the native pi PR gate.
Use native `Agent` with `subagent_type: "poteto-agent"` on Codex seats; use `run_subagent` on Devin seats.
The routing worker adopted the patch and committed signed commit `ba9ca1321` on `feat/salonx-pifam`.
The guarded cutover must still wait for salonx-e76n to merge, live scripts to converge, and the Devin drain to finish.

## Operator parked-bean program

Owner: pi-lead. All named beans below stay in scope; never remove `blocked_by` edges to make a bean appear ready.
Read each complete bean and parent specification before dispatch. Use SWE-2 Max workers and independent Codex Sol 6.1 medium review/verification.

### Resume held parent implementations

- `salonx-mnv5`: the operator releases the old supervised-pilot shipping hold. Adopt the existing `.worktrees/salonx-mnv5` and claim only after proving the recorded owner/session is no longer writing. Preserve all WIP and planning artifacts. Keep production Staff Game enrollment disabled.
- Ship the Staff Game chain in dependency order: `mnv5 → 5lsi → t1ul → 9mdy → w9fk`. Each child starts only after its stored blockers merge. No production activation without specific operator authorization.
- `salonx-nfkv`: the operator releases the stale resume/planning hold, not the fresh rendered-approval requirement. Adopt `.worktrees/salonx-nfkv` without reset or deletion; preserve its substantial dirty WIP. Verify all twelve stored blockers merged to origin/main. Obtain corrected desktop/mobile Light/Dark approval before final shipping as the bean requires.
- Ship Messaging in dependency order: `nfkv → 8mpv → prtb → wmct → 454x → n83z`. `n83z` retains all four explicit predecessors. Keep messaging disabled until its defined release gate and real isolated verification pass.
- Stale claims are ownership records, not permission to delete work. Use the existing supported claim transfer/recovery path, bind the new worker session, and record the transfer. Never steal a still-live writer's claim.

### Operator-dependent program

- `eozd`: rollout and tier walk-through; `04uv` follows only after real rollout evidence.
- `ro47`: read-only VPS/control-plane/Stripe audit; `4wqc` follows `ro47` and `l58m`.
- `ed50`: stack repair and Stripe test wiring, after every stored prerequisite including `ro47`, `4wqc`, and `l58m`.
- `mp9z`: backup/restore drill, after `ed50`; preserve isolated restore and deletion approvals.
- `vj6o`: external watchdog, after `04g0` and `ed50`; preserve real run evidence.
- `xqxu`: live-mode UAT after `11y4`; `v4vs` follows `xqxu`, `mp9z`, and `vj6o`.
- The operator chose **Pi executes with approval checks**. The four former `gate:operator` beans (`eozd`, `ro47`, `ed50`, `xqxu`) now use `lane:hitl`; pi owns preparation and execution, but must obtain specific approval before each sensitive action. Original dependencies and completion evidence remain binding.
- Independently of fleet ownership, require explicit approval for production repair/restarts, credential changes, real external sends/transactions, live Stripe creation/update/cancellation, and real backup deletion. Never infer those approvals from the general request to use pi.

### Execution now

Finish the existing verification-skill preparation using canonical `.beans/` and generated claim-state writes; those coordination writes are authorized.
Do not use the external staging bean store as the fleet's source of truth. Migrate the staged verification bean once, then use the canonical repo store.
Prepare `mnv5` and `nfkv` in separate adopted worktrees on idle code seats. No product PR or lane emission before cutover.
Carry updated bean directives through the next suitable serial fleet PR. Do not commit planning beans directly from this operator session.
Report worker assignments, claim-transfer evidence, WIP preservation, remaining approvals, and exact blockers. Do not report mere queueing as implementation or merge completion.
