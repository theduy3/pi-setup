# Worker2. Bounded shared-source integration release

GOAL. Integrate only the reviewed a984 shared Auth/RPC corrections into nfkv, preserve its color-mode work and poll regression, and return a freshly signed head for independent whole-head source review.

SCOPE. Resume existing salonx-nfkv claim generation3 on pi-worker-2, feat/salonx-nfkv, .worktrees/salonx-nfkv. Read docs/fleet/worker.md and the canonical nfkv bean. Do not acquire/release another claim or create/rebase a worktree. Candidate base f82e1adf7ac26f135015340472d0da2edbd00f3a is signed and source-approved only. Its untracked report.md must be preserved. This brief explicitly releases only its local edit freeze for the approved import and necessary integration tests.

CONTEXT. Read both exact-head reviews in full. They are upstream acceptance evidence, not runtime/shipping approval:
- /Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-85mn-a984ea5061f64fa998477759436ebac062a54469.md
- /Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-nfkv-f82e1adf7ac26f135015340472d0da2edbd00f3a.md
- /Users/theduy/.pi-pstack/fleets/salonx/evidence/reviewer-a984-f82-evidence-notes.md

AUTHORIZED SOURCE. a984ea5061f64fa998477759436ebac062a54469 only. Not8c,3232 or an unreviewed worker branch head. Read immutable Git objects. No whole-branch cherry-pick.

AUTHORIZED PATH SET.
- src/contexts/AuthContext.tsx. Shared reviewed blob4c6a444331f98f9912f8567210af9809be1ec319.
- src/contexts/__tests__/AuthContext.test.tsx. Merge reviewed event/pending-writer additions, never replace target tests wholesale. Keep nfkv's60-second poll regression.
- src/lib/rpc/types.ts.
- src/lib/rpc/engine.ts.
- src/lib/rpc/useRpcQuery.ts.
- src/lib/rpc/__tests__/engine.sessionOwnership.test.ts.
- src/lib/rpc/__tests__/engine.sessionToken.test.ts.
- scripts/lint/session-token-optin.mjs.
- tests/unit/session-token-optin-guard.test.ts.

The lead explicitly includes all seven reviewed RPC adjunct paths above. Preserve any target-specific regressions when merging tests. sessionToken.ts has only comment differences and is excluded. No StaffGameCard or its tests, SQL/migrations, CONTEXT, unrelated files, other beans or fleet machinery may be copied from85mn. Worker1 retains that root/claim. Minimal integration-test additions may use src/pages/__tests__/ConfigurationPage.saveBoundary.test.tsx and src/contexts/__tests__/SettingsContext.test.tsx, without weakening any f82 cases. Do not change Settings/Configuration/ColorModeRoot production behavior to accommodate an integration failure; return the concrete conflict.

ACCEPTANCE.
1. Reconcile source and target diffs explicitly before edits. Return the per-path provenance and explain retained target-only changes. No competing session/recovery store or fallback.
2. Preserve actual AuthProvider poll, StorageEvent, same-act direct login/logout pending-writer cases and latest-session preference writes. Preserve all f82 late-A Save/pending-B capture, adoption-generation, first-B-hint and root publication cases.
3. Preserve explicit app provenance plus response-time current-token equality for expiry dispatch and latch rearming. Equal-string kiosk tokens must not gain app recovery authority.
4. Extend an actual Settings/Save/root boundary fixture to compose with the real AuthProvider storage/session transition where feasible within the two allowed integration-test paths. Clearly label mocked transports and jsdom limits. No context-rerender spy can be relabeled real Auth integration.
5. Sign a new local head, freeze it, preserve all receipts and request fresh source/gate review. The f82/a984 approvals do not approve the resulting head automatically.

VERIFY. Audit the exact invocation boundary first. Run explicit AuthContext, RPC engine ownership/token, opt-in guard and nfkv ownership/Save/Settings/contrast focused paths, typecheck, lint, lint:arch and i18n checks/gate as applicable. Capture full stdout/stderr, command, real exit, exact pre/post source/head identity and any working changes before signing. No raw ledger, unqualified full unit aggregate, Docker/DB/UI/browser, network delivery or runtime. Historical aggregate RED remains RED. No install. Stop on a source-scope conflict rather than expanding the patch.

TIMEBOX. One bounded integration round, about60minutes. Return precise partial findings if blocked; no plan rewrite or architecture round.

FORBIDDEN. No push/PR, rebase, force-push, new claim, lane/fleet-done event, source copying outside this set, shared-branch change, deployment, activation, cleanup or live acquisition. PR2568 currently blocks all pushes/opens independently of other holds.

REPORT. Full signed SHA, branch/worktree, changed paths, source provenance, actual commands/exits/raw evidence, retained regression inventory, failure/unrun gates and exact conflicts. Report pointer to pi-lead only. The next action is independent review, not READY or shipping.
