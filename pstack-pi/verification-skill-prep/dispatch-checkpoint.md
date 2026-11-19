# Parked program dispatch checkpoint

## Observed assignments

herdr agent prompt accepted all three worker dispatches. A subsequent herdr agent list showed pi-worker-1, pi-worker-2, and pi-worker-3 working in their recorded native pi sessions.

- pi-worker-1 owns the dispatched salonx-mnv5 preflight and preserved implementation task. Existing worktree is /Users/theduy/Repo/salonx/.worktrees/salonx-mnv5, branch feat/salonx-mnv5. Before dispatch, git status --porcelain=v1 had zero entries. Prior claim generation was 1, seat omp-coder. The recorded owner PID 23845 is still a live OMP process and the seat was done. This does not by itself prove transfer safe. Worker must prove the old session is not writing before supported transfer.
- pi-worker-2 owns the dispatched salonx-nfkv preflight and preserved implementation task. Existing worktree is /Users/theduy/Repo/salonx/.worktrees/salonx-nfkv, branch feat/salonx-nfkv. Before dispatch, git status --porcelain=v1 had 83 entries. Prior claim generation was 2 and owner was theduy@MacBook-Air.local:devin-resume, without seat/session metadata. Worker must trace the prior writer, preserve and hash WIP, and prove all twelve merged prerequisites before implementation.
- pi-worker-3 owns canonical salonxzhmy. Worker must acquire through claim.mjs, create isolated .worktrees/salonxzhmy, generate and execute the real verification skill, and preserve runtime evidence. No claim/worktree receipt has arrived at this checkpoint.

Both parked-claim transfers are verified below. Runtime feature verification remains pending. Each worker must return an immediate preflight receipt through herdr, not fleet-done or lanes.

## Verification worker claim receipt

Worker reported salonxzhmy claimed and its isolated worktree live. Lead independently ran claim.mjs check salonxzhmy and worktree git rev-parse HEAD and branch --show-current. Observed claim generation 1, seat pi-worker-3, pane w1W:p4, owner theduy@MacBook-Air.local:10586, status in-progress, and the recorded pi-worker-3 session. Observed branch feat/salonxzhmy at 8e42c5de8fafc4650d71817e3949aa1c0e5947a7 in /Users/theduy/Repo/salonx/.worktrees/salonxzhmy. The held program row now records preparing-claimed. Runtime feature proof remains pending. The cutover hold remains unchanged.

## Staff Game claim transfer receipt

Worker reported old-writer inactivity from herdr done status, sleeping acquisition process, an old terminal session ending FIX COMPLETE, no worktree process cwd/handles, and a clean worktree. Evidence is in /Users/theduy/.pi-pstack/fleets/salonx/mnv5-takeover/.

Lead independently checked claim.mjs check salonx-mnv5. Observed generation 2, seat pi-worker-1, pane w1W:p2, recorded worker session, owner theduy@MacBook-Air.local:47966, and stolen_from omp/theduy@MacBook-Air.local:23845 with the inactivity evidence in steal_reason. HEAD remains 903152d4fca8bb8edfddeb9fd3fc0b291fcbbdec and tree remains dd199d64d29fcfd26915c14f4b1f4b408830ad2b. git status --porcelain=v1 was empty. cmp of pre-steal-tree.txt and post-steal-tree.txt passed. Approved visual SHA-256 independently matched 8ff36937770dffea9ae89fc3a7042a9c228eb114849104229df2eab68fb3ac46. Evidence directory contains before/after claim and state/tree receipts and the six-commit patch.

The generated claim scope still contains historical supervised-pilot restrictions inherited by supported steal. Current canonical bean and explicit dispatch release that old planning hold. The pre-cutover shipping hold and production-enrollment restriction remain. Worker is preparing implementation; no feature completion or shipping is claimed.

## Appearance claim transfer receipt

Worker reported the prior adaptive-stage Devin session was interrupted on 2026-10-04, its PID 4806 was dead, no process held the worktree, and no writer owned it in herdr. Inactivity, claim, and preservation artifacts are in /Users/theduy/.pi-pstack/fleets/salonx/nfkv-takeover/.

Lead independently checked claim.mjs check salonx-nfkv. Observed generation 3, seat pi-worker-2, pane w1W:p3, recorded worker session, owner theduy@MacBook-Air.local:99274, and stolen_from devin/theduy@MacBook-Air.local:devin-resume. HEAD remains 6bc1e26ff3c9c5d74cf6ffb11f49a96689be64b4. cmp of pre-steal-tree.txt and post-steal-tree.txt passed. Evidence includes before/after claims and generations, state/tree receipts, wip-tracked.patch, and untracked file copies. Worker reports the receipts cover all 83 porcelain entries and seven new files.

Lead independently ran git merge-base --is-ancestor against origin/main for all twelve reported prerequisite merge commits. All passed: u9sc 39437036, el9c 6bc1e26f, hd9z c3ff6b9c, ybi3 9d0c562d, ts37 4e4790ca, ho25 dd163821, 5fpv 98229748, z98v 6760464e, 4jd6 022f3c8d, os96 b3e243b4, 4a3f c6f2c4ba, a7hr 29c41ea0. Stored blocker edges remain unchanged.

Historical test counts and gates reported from the interrupted session are not fresh verification. The reported resume issue is that the My Profile Appearance radiogroup did not render during the real Playwright drive. Worker must diagnose the real route/auth/data/selector versus app behavior before fixing the drive, not weaken assertions to conceal a product failure. Fresh gates, real browser proof, corrected desktop/mobile Light/Dark operator approval, independent review, and the cutover shipping hold remain.

## Verification skill preparation receipt

Worker completed and held signed head a1efe2dd359aa9615ad74187b1655dc04f2e4020 on feat/salonxzhmy. Lead independently observed signature status G, clean git status, and a diff confined to eight Markdown files: the skill, feature-map README, five feature entries, and report.md. Claim generation 1 still belongs to pi-worker-3.

Lead read report.md and the external Playwright drive-report.json, db-delta.txt, and rows-client-created.txt. Report JSON shows one passed manager PIN sign-in and create-client test, duration 38787 ms, no unexpected, flaky, skipped, or error results. DB receipts show clients 0 to 1 and the corresponding local VerifyClient row. Worker reports launch, doctor 10/10, evidence and cleanup commands all exited 0, with email_outbox remaining 0.

External evidence is /Users/theduy/.pi-pstack/fleets/salonx/evidence/salonxzhmy-20261012T203926/. Lead independently counted 32 retained files, confirmed git-refs.before and git-refs.after byte-identical, observed no salonxzhmy containers in docker ps -a, and no listeners on ports 5673 or 54921. Cleanup therefore left the retained external proof accessible. Worker reports no other stacks stopped. This spot-check is not independent review or a fresh verifier run.

Full typecheck/lint/unit gates were explicitly not run for the Markdown-only authored change. New-ticket stock-fixture limitations and approvals extra-fixture prerequisites are recorded in the feature map. Only create-client is claimed runtime-proved. The worktree, claim, commit and evidence remain held for independent post-cutover review and verification. No PR or lane emission was requested.

## Staff Game held completion receipt

Worker reports completion held for independent post-cutover review. Lead independently verified signed head b308c51e11c50ec4741866d1a529cf1443c4c6b6 with signature G, clean status, and generation-2 pi-worker-1 claim. Final report, branch.patch and changed-hashes.txt are retained in /Users/theduy/.pi-pstack/fleets/salonx/mnv5-takeover/final/. Runtime artifacts remain in the existing worktree at .verify-salonx/evidence/20261012T222524/. Lead observed no salonxverifymnv5 or mnv5-pgtap containers remaining.

Lead read the final report. Worker-reported fresh proof includes focused units 76/76, visual 16/16, Staff Game pgTAP 39/39, full DB battery 501/501 with no quarantine, and targeted architecture/session/migration gates. The report binds tests to ancestors 651777a6e or 31d894580, marks several ESLint/i18n/database gates pre-fix, and reports aggregate unit 15926 pass with three timeout failures. Standalone reruns reportedly passed. Aggregate bun run gates was not run. These are not collapsed into a fully green fresh aggregate verdict.

Worker reports actual isolated Staff Game UI proof for dormant-hidden and enabled empty 0/0/Level-1 states, token rejection, activation-not-ready rejection, RLS write rejection, and zero rows created by reads. Stock create-client wrote its row but failed the modal-close assertion. Persisted DB state is not proof that the whole stock UI test passed. Review must examine the runtime evidence and test environment before accepting the environmental-cause explanation.

Lead conveyed the pstack 0.15.21 resolved absolute-path notice to worker-1 at its completion safe checkpoint. No restart, new product task, PR, push, lane emission, merge, or production activation was authorized. Claim, worktree, code and evidence remain held. Staff Game descendants still wait for actual predecessor merge.

## Canonical migration and held queue

The staged bean file was moved once to /Users/theduy/Repo/salonx/.beans/salonxzhmy--prepare-real-local-salonx-verification-skill-and-f.md. Its body was updated through beans update to remove the resolved coordination authorization blocker. The old staging file is absent. migration-receipt.json records the paths.

/Users/theduy/Repo/salonx/fleet/pi-parked-program.tsv records the three assignments, nine product descendants, five operator-dependent descendants, and four untouched gate:operator beans. Every stored blocked_by edge was copied from canonical beans without modification. This is a held lead-owned program queue, not a fleet lane emission or pre-cutover automatic-dispatch request. Full descendant bean snapshots are retained in parked-bean-snapshot.json. Actual dispatch waits for stored blockers to merge and relevant approvals.

## Standing holds

No PRs or lane emissions before e76n merge and fleet cutover. No global family change or pusher start. No production data, deployments, activation, real sends/transactions, credential changes, live Stripe mutations, production repair/restarts or real backup deletion under this general request.

The operator chose Pi executes with approval checks. Lead read the revised cutover plan and complete canonical eozd, ro47, ed50, xqxu bodies, plus ce3t parent and bl2m audit predecessor. The operator already removed the four gate:operator tags and added lane:hitl. Lead updated those four held program rows to supervised states without altering canonical tags or blocker edges. Validation confirmed all 21 program rows match canonical blocked_by lists.

ro47 is ready for a read-only audit once a claim-safe worker is available. GitHub reports bl2m PR #2431 merged as 84da8391de3a49a3d380ffd2f6e4d496158c89ca, and lead independently verified that commit is ancestral to origin/main. ro47 currently has no claim. No code worker is free under the one-bean-per-seat rule: worker-1 and worker-2 are working and hold mnv5/nfkv; worker-3 is done but retains the held salonxzhmy claim pending post-cutover review. Idle or done does not mean claim-free. Do not release that held claim early or assign a second bean to the same seat.

Current supported claims independently still bind mnv5 generation 2 to pi-worker-1 and nfkv generation 3 to pi-worker-2. Both original worktree paths remain registered. The nfkv worktree was observed detached at 8e42c5de8 during worker execution. Worker subsequently returned a settled safe-update receipt. Lead independently verified branch feat/salonx-nfkv at e10db8aef540b0ab0af328c627ff7c992bcd084b, empty porcelain status, merge-base f567d1249bda90dd9349f5fb865e7710691ee125, and unchanged generation-3 pi-worker-2 claim. External pre/post-steal recovery artifacts and added mid/post-rebase state files remain present. Worker reports preserving all 83 original artifacts through commit cc6aa2352 and conflict-aware rebases, renumbering the new color-mode migration to 20271013030000, and retaining both staff-game and color-mode seed delegations in the current carrier. These code-resolution claims still require independent review; a clean tree alone is not proof of semantic preservation. Historical tests remain stale, fresh gates and real browser verification are pending, and approve salonx-nfkv is still required. Inclusion of e76n code in the base does not itself release the cutover hold.

First pending product approval checkpoint is fresh corrected nfkv desktop/mobile Light/Dark rendered review and its specific approve salonx-nfkv verdict, after fresh evidence is ready. ro47 read-only evidence gathering needs no sensitive-action approval, only genuinely unavailable access. Any later sensitive action must stop for target-specific operation/effect/recovery/cleanup approval. eozd vendor-setting/demo mutations, ed50 repair/restarts/credential changes/baseline/deploy activation, and xqxu live Stripe/fixture/alert/cleanup steps are not preapproved.

Staff Game enrollment stays disabled. Messaging stays disabled until its release gate and isolated real verification pass. All product PR/lane emissions remain held before e76n merge and cutover; one open fleet PR at a time remains mandatory.

## Principles applied

Separate Before Serializing Shared State keeps each implementation in its own existing or new isolated worktree and leaves canonical claim transfer to the owning worker session. A live old acquisition process does not justify an unsafe steal. The lead authored briefs and coordination only, not product code.
