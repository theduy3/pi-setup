# Forward-only Staff Game privacy and recovery repair

## Accepted baseline and evidence

Staff Game foundation salonx-mnv5 already merged through PR #2501 at 95014688de863a77978a75d36ecd6ec1eb38e2ca. Do not deliver it again. The stale local b308c51e11c50ec4741866d1a529cf1443c4c6b6 branch is CHANGES, not shippable.

Read the full independent report /Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-mnv5-b308c51e11c50ec4741866d1a529cf1443c4c6b6.md and its source probes. The report separates inherited current-main gaps from the residual visibility regression and useful truthiness correction. Original acceptance remains in canonical salonx-mnv5 and parent salonx-1cf8.

## Scope

Build only residual corrections on current origin/main in a new claimed worktree/branch. Preserve the original mnv5 worktree, branch, historical evidence and recovery patches. Never reset/delete it. Historical migration 20271010000001_staff_game_dormant_card.sql must remain byte-identical to accepted main. No rename, replacement foundation migration, down migration or replay of already merged feature.

Primary UI/RPC paths are src/components/staffgame/StaffGameCard.tsx, src/hooks/rpc/staffGame.rpc.ts and their tests/locales. Inspect src/lib/rpc/sessionToken.ts, src/lib/rpc/useRpcQuery.ts and the private-profile identity guard in src/components/profile/ProfileForm.tsx before deciding the smallest proper boundary fix. Shared helper changes require explicit caller-impact evidence and must not weaken other callers. Prefer the existing identity-bound gateway contract over a new framework.

If current main still lacks the useful truthiness activation fix, add a NEW forward-only migration above current accepted, bootstrap and in-flight watermarks. Retain original migration bytes and current accepted seed delegate chain/grants. Do not replace add_missing_store_settings with its old September body, inline seeding in place of the accepted private seeder, or delete accepted private helpers.

## Required behavior and proof

1. Bind private profile/history requests and query identities to the current tab employee/session, not an unrelated ambient storage token. Prevent B's XP/history appearing in stale A tab after B login. Invalidate in-flight stale results on employee/session/store change. Test through actual RPC callable boundaries and a real two-tab local browser journey when runtime slot is available.
2. Model history loading, error, empty and populated states separately. History failure must have localized recovery; failed-then-success must not remain empty. Do not let a successful profile conceal failed history.
3. Retain proven previously enrolled recovery on an off Store after refetch failure, scoped to the same employee/session/store. Never reveal the card on a never-enrolled dormant Store merely because a read failed. Reset retained knowledge on identity change and logout. Test the actual successful-enrolled read followed by failed refetch lifecycle, not only view props.
4. All error and retry user copy resolves through en/fr/vi/km i18n. Technical diagnostics remain separate. Test localized actual error shapes, not only mock happy-path labels.
5. Preserve forward SQL readiness refusal for every client-truthy permitted primitive, including numeric nonzero and string true, through singular/batch setting writers. Keep Staff Game enrollment disabled until readiness and specific operator activation approval. Test false/zero remains allowed. Preserve token self-only getters, zero-row reads, direct-table RLS and existing grants.
6. Tighten affected domain wording to preserve claimed/submitted/unapproved legacy cash promises as well as approved snapshots. Do not implement wallet/recovery/redemption descendants here.

## Execution and verification

Read /Users/theduy/Repo/pstack-pi/agents/poteto-agent.md and /Users/theduy/Repo/pstack-pi/skills/poteto-mode/SKILL.md in full first; code SWE-2 Max uses run_subagent and both absolute paths in every delegate prompt. Read how, relevant architecture/SQL/i18n instructions and choose the correction order: architecture and identity/state boundaries, types/lint/CI guards, behavioral tests, docs last. Reproduce each defect with a failing behavior test, minimally fix, and rerun fresh gates. Never weaken assertions or claim environment failures green without current baseline proof.

Run required typecheck, lint, full units, both i18n gates, migration quality/history/auth/seed/routine gates and safe isolated DB fresh-install plus upgrade checks when SQL changes. Report all failed/unrun gates honestly. Coordinate runtime slot through pi-lead; worker2 owns it currently, worker3 is next. No new DB/UI stacks without a grant. Use only verified project-owned cleanup and retain evidence after teardown.

Return a signed local exact head, current-base identity, changed-path delta, immutable historical-migration comparison, full fresh command/exit receipts, real runtime proof and external report for fresh independent review AND verification. Prior b308c51e1 verdicts do not transfer.

## Shipping and approvals

No push or PR creation unless a fresh successful GitHub query has literal ZERO total open Wylios-Dev/salonx PRs, no exceptions. Zero does not grant shipping ownership. Only current Devin shipping owner uses canonical fleet/lanes/pr-queue. No lane emissions before authorized cutover; reports go through herdr. No merge, production actions, activation, deployment, secret changes, real sends, data deletion, sibling cleanup or global family change.
