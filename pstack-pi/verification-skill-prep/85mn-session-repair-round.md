# 85mn bounded second repair round

## Binding

CHANGES at signed 5c0db19f947af2a45b2ac766acd5453ee430bb8a. Full review is /Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-85mn-5c0db19f947af2a45b2ac766acd5453ee430bb8a.md. Historical findings are source-derived until reproduced through the actual boundaries. Preserve the old head and all receipts.

Lead releases DB-free repair of these five groups in the existing 85mn claim/worktree. No new feature, wallet, recovery adapter, redemption or numeric infrastructure work. Runtime and shipping remain held. No further full architecture-plan rewrite is required.

## Shared-root ownership

The token-only AuthContext transition defect also affects nfkv's session-bound Appearance repair. Group this root cause under worker1/85mn. Worker1 owns the minimal shared AuthContext/session reconciliation and authenticated recovery correction. Worker2 continues SettingsContext/Configuration/contrast/help corrections but does not independently implement a competing AuthContext fix. A reviewed shared commit can be integrated locally by worker2 with authorization and fresh review of its resulting head. This is not permission to merge, push or copy unreviewed code.

Apply correction order. Establish the actual shared session ownership architecture, then executable constraints/types and boundary regressions, minimal implementation, SQL coverage and docs. A comment or allowlist entry cannot establish session ownership.

## R1 to R3. Real session and RPC boundaries

Primary paths are src/contexts/AuthContext.tsx, src/components/staffgame/StaffGameCard.tsx, src/lib/rpc/engine.ts, src/lib/rpc/sessionToken.ts, src/lib/rpc/sessionRecovery.ts and existing tests. Change shared RPC machinery only if an established identity-bound app-session contract cannot solve the caller problem. Do not create a second session store/cache.

Name the state shape. A verified app request belongs to an employee/session identity and relevant transition, not simply any token string. Kiosk/prelogin explicit-token calls are a distinct ownership class and retain their existing no-global-logout protection. Tokens never appear in saved logs or artifacts.

- Real AuthProvider reconciliation must observe a same-employee T1 to T2 transition. Preserve verified identity, replace the actual credential, invalidate old results and issue the next real callable with T2. Do not fake this with direct context replacement.
- Current authenticated Staff Game requests must preserve existing expiry recovery. A canonical NOT_AUTHENTICATED from the still-current app session must reach its handler. A stale A response must NOT log out replacement B. Kiosk explicit-token failures must NOT trigger app-session logout. Do not fix this by enabling blanket recovery for all explicit tokens or removing identity binding.
- A settled card must react to the actual cross-tab storage/logout observable boundary without a test-forced rerender or waiting for the 60-second poll. Hide stale private content and invalidate in-flight work on divergence. Preserve current-account recovery, enrollment proof isolation, history loading/error/empty/populated distinctions and all four locales.

Failing tests must traverse actual AuthProvider reconciliation and the real RpcDef.call/engine/recovery path, mocking the network/transport beneath them. Cover same-employee token replacement, cross-employee storage login, storage logout with already settled DOM, in-flight A then B, current-session auth expiry, stale expiry after replacement and unaffected kiosk behavior. Include valid current response and localized history failure/retry. Test actual storage events, not just storage writes followed by explicit rerender.

Factor the minimal shared AuthContext/session correction into an independently reviewable signed local commit if practical. Return its exact head and raw regression receipts promptly, so nfkv can consume reviewed shared work rather than rediscover the same root cause. No unreviewed cherry-pick authority.

## R4. Both-writer readiness regression matrix

Extend supabase/tests/staff_game_dormant_card_test.sql with bounded representatives through BOTH singular and batch writers. Rejected enables include boolean true, mixed-case string true, positive/negative/fractional nonzero numbers. Assert the expected readiness refusal AND unchanged persisted state. Permitted disables include false, string false and zero; assert the actual stored values, not lives_ok alone. Preserve auth/role/grants/getter proofs.

The inspected helper and unchanged batch delegation are credited. No actual batch bypass was found. Avoid unrelated coercion rewrites. Preserve historical migration blob59503876488a34930362f3502f92399e5d634216, current seed helpers/delegates/grants and dormant readiness marker. Do not rename accepted/applied migrations. DB-free source checks are not pgTAP execution; execute only after a separate grant.

## R5. Bounded legacy-cash definition

Update only the affected CONTEXT.md definition around line191. Preserve claimed/submitted/unapproved preactivation cash promises, existing snapshots and claim-time resolution, not approved snapshots alone. No cash accounting implementation belongs in this round.

## Evidence and gates

Add history-error to actual driven visual cases and prove localized failure/retry without conflating a harness fixture with coverage. Report actual engines. The previous eight visuals were Chromium-only; WebKit was absent.

Retain /Users/theduy/.pi-pstack/fleets/salonx/evidence/85mn-5c0db19f947af2a45b2ac766acd5453ee430bb8a/raw/PROVENANCE.md. It locates raw pre-fix output, isolated results and a partial aggregate stream. The aggregate-unit.log file itself is an authored summary. The reported aggregate remains exit1 with16430 passed,7 failed,20 skipped; standalone passes do not waive it. Distinguish raw-tail proof from a complete aggregate stdout file and do not overclaim exact commands when locators disagree.

Fresh regression/typecheck/lint/architecture/i18n and relevant migration/SQL source gates require durable raw command, exit, head/base and output receipts. Full aggregates with failures remain RED. Preserve historical missing/unrun evidence, including pgTAP/fresh-upgrade/two-tab runtime. Worker3 remains next for independently validated harness runtime; worker1 may not start DB/UI or raw ledger/cleanup tools.

Return new signed exact heads, bounded diffs, RED/GREEN regression evidence and honest failed/unrun gates. Freeze each proposed review head. Independent source and runtime verdicts do not transfer from5c or from shared intermediate commits. No push, PR, lane, merge, activation, deployment, production access or family change is authorized.
