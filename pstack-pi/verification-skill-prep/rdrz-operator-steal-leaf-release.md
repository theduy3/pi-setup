# rdrz: bounded operator-steal code leaf release

Release authority: pi-lead, within the existing operator-approved temporary worker4/rdrz assignment. This is a narrow source-writing release, NOT whole-design acceptance or live authority.

## Reviewed basis

Read the COMPLETE independent architecture report:
/Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-rdrz-architecture-v2-4de5ad1d707334dc.md

Its isolated-leaf section confirms architectural separability after inspecting immutable SalonX base86bec5c29b670dcfa95230d4015d6f2ff4d3e8ff. Whole design remains CHANGES. V3 plus mechanics addendum remain under independent review; no predicted acceptance.

## Assigned code

Use ONLY the existing pi-worker-4 claim, feat/salonx-rdrz and .worktrees/salonx-rdrz. No new claim/seat/repo assignment. Read the standing orders and both full skill files before implementation:
- /Users/theduy/Repo/pstack-pi/agents/poteto-agent.md
- /Users/theduy/.pi-pstack/agent/skills/poteto-mode/SKILL.md
Also honor the source skill path in standing orders. Match the smallest applicable playbook, copy its steps into the local todo, name the applied principles. Use the approved SWE-2 Max coding path; no new fleet actors.

Allowed paths: scripts/claim.mjs and a dedicated private scripts/claim.operator-steal.test.mjs (or an equivalently named dedicated leaf test). No unrelated refactor or package/dependency change.

1. Resolve the authoritative existing local/foreign prior READ-ONLY, following actual cmdCheck obsolete-local precedence. Reuse readClaim/loadLedgerClaims pure mode where appropriate. No write-mode reconciliation before refusal. If resolution cannot remain bounded, stop with the exact blocker rather than widening scope.
2. Check the UNION of known target/operator bindings: invocation slug/alias resolution, authoritative prior's recorded bean, and explicit --bean. ANY operator-gated binding refuses. A known nongated binding must NEVER shadow another gated one. The addendum's recorded-bean-over-slug precedence is superseded by this rule.
3. Refuse with exit1 and established gate:operator diagnostic BEFORE reconciliation, writeClaim, ledger/generation updates, live-service lookup or other mutations. Read any necessary prior before checking it; no impossible check-before-reading-prior ordering.
4. Nongated local/foreign control behavior stays scoped to current steal semantics. Its success is NOT takeover/stopped-writer/custody proof.

## Required tests and proof

TDD: observe genuine expected RED against the unchanged base using private fixtures; implement the minimal guard; observe GREEN and refactor only while green.

- Operator refusal by canonical id, bare id, filename slug.
- Differently named local claim bound to gated bean; equivalent foreign-ledger prior.
- Operator slug plus explicit known nongated --bean still refuses; explicit gated --bean also refuses.
- Superseded local vs authoritative foreign prior is resolved correctly.
- Every refusal snapshots complete private claim/ledger/generation state, unrelated records and temporary-file absence. Seed a reconciliation trap to expose late refusal after mutation.
- Nongated local/foreign controls preserve prior provenance and increment generation once, without unrelated loss.

Before execution prove a no-live boundary: private repos/HOME/config/TMP, strict child environment allowlist, private herdr/gh stubs and no live credentials or inherited Git/pane/session overrides. A throwaway cwd plus inherited process.env is NOT sufficient. Negative fixtures must prove no live-service lookup; controls use only stubs. No Docker/DB/UI, network fetch, real herdr, real gh or real claims/lanes.

Run ONLY the dedicated node --test leaf file after source/harness inspection. Do not run scripts/*.test.mjs, the whole claim suite or an unqualified full-unit suite. Static typecheck/lint are allowed after inspecting their command boundaries. Report any not-run required broader gates honestly; no aggregate GREEN claim. Observe signing/hooks without bypasses; stop if a hook would cross the no-live boundary.

## Return boundary

Return a signed LOCAL immutable commit/full SHA, precise diff, actual RED/GREEN/static commands/exits, source and raw receipt pointers, no-live-boundary evidence, failed/unrun gates. Freeze the leaf for independent source review. Do not call the entire bean DONE, READY or LANDABLE; no fleet-done/lane event for this partial leaf. Preserve main mixed-author staged/unstaged/untracked state and every other claim/worktree.

Forbidden: custody command/receipts, identity/takeover redesign, reap policy changes, shipping designation artifacts, fence/locks, supervisor installation/code, old actor/service changes, other repo edits, push/PR, queue consumption, claim transfer, runtime, closure or automation rearm. Every existing HOLD stays.
