# SalonX verification skill preparation

## Scope

Create and execute the project-local SalonX verification skill and seed feature map. This is the only preparation authorized before cutover. Do not duplicate salonx-e76n.

Worker is pi-worker-3 on devin/swe-2 with thinking max. Independent review and verification occur after cutover on the operator-configured native openai-codex/gpt-6.1-sol judgment seats with thinking medium.

## Worker brief

Read $PI_CODING_AGENT_DIR/skills/poteto-mode/SKILL.md in full first. Match the playbook and copy its steps into your todo list. Read docs/fleet/worker.md and $PI_CODING_AGENT_DIR/skills/create-verification-skill/SKILL.md directly in full. Devin ACP does not expand slash skills.

After an authorized claim and isolated worktree exist, work only in that worktree. Generate .pi/skills/verify-salonx/SKILL.md with Launch, Doctor, Drive, Evidence, Cleanup, Helpers, and .pi/skills/verify-salonx/features/README.md plus the top three to five mapped features. Follow the generator's feature-map example files.

Inspect the real local startup, authentication, seed data, and existing verification helpers before choosing commands. Use graph tools first when available. Missing graph coverage permits direct source inspection. Use existing dependencies and local authentication contracts. Do not fabricate credentials or bypass authentication.

Execute the generated instructions end to end. Launch a separate local instance, run doctor, drive one real mapped feature through its user interface, capture action and resulting-state evidence, inspect relevant side effects, clean up only processes and scratch state started by this run, and confirm evidence survives cleanup. A login screen does not prove a mapped authenticated feature. Missing credentials, test data, a broken baseline, or unavailable infrastructure are exact blockers. Do not fix product code to unblock this task.

Permitted authored paths are .pi/skills/verify-salonx/**, the preparation bean in the isolated worktree once authorized, and a per-bean report. Keep sensitive runtime artifacts, credentials, and local evidence out of commits. Record evidence in an external durable directory and report its absolute path.

Hold completed work and evidence for independent review after cutover. Do not open a PR, merge, start the pusher, change fleet family, invoke fleet-done, write fleet lanes, dispatch product work, deploy, or touch production data. The hold survives a family change until the lead explicitly releases this preparation into review.

Report branch, exact head SHA, worktree path, changed files, executed commands and exit statuses, local instance identity, feature driven, observed results, evidence paths, cleanup proof, remaining blockers, and deviations. Return the report through the seat transcript only. Do not emit fleet state.

## Preparation authority

The operator authorized canonical .beans writes and generated claim/coordination state writes. Main checkout product-code edits remain forbidden. This bean is migrated once from the external staging store to the canonical repository store. Use only the canonical bean thereafter. Read the current /Users/theduy/Repo/pstack-pi/salonx-cutover-plan.md. Acquire this bean through node scripts/claim.mjs on pi-worker-3 before creating its isolated worktree. Do not use a separate clone or modified claim tool to bypass the shared lock.

## Todo

Matched playbook is Orchestrate for the standing cutover program. Its numbered steps remain in /Users/theduy/.pi-pstack/agent/skills/poteto-mode/playbooks/orchestrate.md.

- Frame. One preparation bean, one worker, one executed mapped feature, preserved evidence, independent review held until cutover.
- Install the runtime. Skip additional orchestration infrastructure. Existing beans, claims, fleet seats, and the guarded watcher own the program. Store this preparation outside the main checkout.
- Pilot. Execute the skill on the real isolated local app and preserve evidence. No merge is authorized before cutover and independent review.
- Scale. Skip. Only pi-worker-3 is authorized for this preparation.
- Drain. Read the worker's report on arrival. Do not poll or emit lanes before cutover.
- Land. Skip until cutover and independent review. Lead never merges or creates PRs.
- Close. Report verified artifact paths and observed evidence. Preserve the worktree and evidence for review.

Separate Before Serializing Shared State applies. One worker owns one isolated worktree. The canonical shared claim remains mandatory rather than replaced with an invisible private claim.
