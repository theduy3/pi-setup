# rdrz operator-steal leaf. Repair 1 release.

Existing worker4 assignment/claim/worktree only. Base candidate bc94a00ebb59c106ef0b1a21e24e3f9c1a85c955 stays preserved; do not amend or overwrite it. Full custody/fence/shipping/supervisor work remains held.

## Established failure

Read the COMPLETE independent report:
/Users/theduy/.pi-pstack/fleets/salonx/evidence/salonx-rdrz/operator-steal-leaf-independent-verification.md
Retained counterexample:
/Users/theduy/.pi-pstack/fleets/salonx/evidence/salonx-rdrz/operator-steal-leaf-independent-raw/counterexample-observed.json

Independent direct dedicated run:13/13, exit0. Additional private counterexample: gated steal exits1, but unrelated rendered-generation marker with missing ledger row causes one inert herdr lookup before refusal. Private claims/directories unchanged. The leaf is CHANGES, not accepted.

Exact source chain read by lead: operatorGateForSteal -> loadLedgerClaims({pure:true}) -> loadLedgerClaimsLocked missing-row sweep -> claimSeatProtected(c), whose eager default evaluates herdrAgentList before the foreign-host test. Shared missing-row protection deliberately uses liveness to avoid destroying active locks. A read-only persistence mode is not a no-service mode.

## Allowed repair

Paths remain scripts/claim.mjs and scripts/claim.operator-steal.test.mjs ONLY.

- Decouple the operator-gate's target-prior lookup from whole-ledger reconciliation/sweeping. Resolve target LOCAL/FOREIGN metadata read-only using actual generated-ledger parsing and newerClaim/obsolete-local precedence. No herdr/gh/liveness/seat/process observation or mutation before the union gate. Preserve authoritative newer foreign prior behavior; do not let obsolete local metadata incorrectly shadow it.
- Prefer a bounded target-only metadata resolution seam. Merely moving claimSeatProtected's default below its foreign-host guard fixes only the observed foreign case, not the required no-lookup boundary when other rendered rows have local seat identity. Do not weaken or rewrite the shared live-seat/reaper protection, pass fake-dead observations, or treat unavailable identity as confirmed absence.
- Missing-row state that cannot establish liveness without a query must not authorize action. Conservatively reject a known operator binding without claiming that a real owner is dead or eligible. Keep nongated local/foreign behavior and all known-binding union checks; no explicit nongated --bean shadowing.
- If metadata-only target resolution cannot stay small without changing global claim semantics, return the exact blocker instead of widening into the full protocol.

## Required regression/proof

Use the existing strict no-live private fixture boundary. Reproduce the retained missing-row counterexample on bc94 before repair and observe the actual unwanted stub call. Add regression cases for invocation-gated AND differently-named stored/foreign-gated targets with unrelated rendered/missing-row records, including local seat-bearing metadata as well as the reported foreign host. Every refused case must assert zero herdr/gh calls and unchanged complete file AND directory snapshots, generation state, unrelated records and private TMP. Seed empty directories so their removal would actually fail the test. Snapshot symlinks without following them outside the private world.

Retain existing aliases, explicit binding union, authoritative foreign supersession and successful nongated controls. Strengthen the dedicated snapshot helper's actual coverage, not just its comment. Capture full direct Node command/output/exit, source hashes and case evidence. Do not pipe away the tested command's exit or backfill missing original history. The new counterexample RED is a NEW explicitly labeled execution against bc94, not a reconstruction of the original base RED.

Run ONLY the dedicated file after inspecting the altered harness. No broad claim/scripts/vitest suite, Docker/DB/UI, real herdr/gh, network/package installs or unqualified npx. Report static lint coverage honestly; the independent verifier did not credit a potentially rule-empty imported config as useful .mjs coverage.

Return a NEW local signed full SHA, exact diff, genuine new RED/GREEN command/exit/raw receipts and remaining failed/unrun gates. Freeze for fresh independent source+execution review. No whole-bean DONE/READY/LANDABLE or fleet-done/lane event. No source/claim/lane/family/owner/service/installation/queue/ship/closure changes elsewhere.

Read the full standing orders and /Users/theduy/Repo/pstack-pi/agents/poteto-agent.md plus /Users/theduy/.pi-pstack/agent/skills/poteto-mode/SKILL.md first. Match playbook and copy its steps into the local todo. This repair addresses the accepted no-lookup boundary, not a new architecture ceremony. Keep the current two signed commits, all author captures, independent failing fixture and owner artifacts intact.
