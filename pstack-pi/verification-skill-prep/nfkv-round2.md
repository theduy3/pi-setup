# nfkv second bounded correction round

Source CHANGES binds 994fb4f79c700c6988c1918f14403933f5c36db4. Full authority is /Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-nfkv-994fb4f79c700c6988c1918f14403933f5c36db4.md. Preserve that signed head, reports and receipts. No architecture rewrite or competing Auth implementation.

Lead releases DB-free source changes in worker2's existing nfkv worktree for these four groups only. Shared AuthContext/engine/sessionToken stays with worker1; no shared patch import before review and explicit authorization.

## C1. Capture cannot be canceled by an ordinary refresh

In src/contexts/SettingsContext.tsx, separate appearance-boundary capture validity from the generic settings-refresh sequence. An ordinary refresh must neither silently discard the only valid current-session boundary capture nor capture a new appearance default itself. Preserve generic stale-read protection. Reject obsolete ConfigurationPage Save continuations BEFORE their refresh can interfere with replacement-session capture, not only at final adoption.

Use actual SettingsProvider, Configuration Save and root with controlled promises. Reproduce pending B capture interrupted by subscribed/visibility/manual refresh, and pending B capture interrupted by A's late Save continuation. Assert B ultimately obtains B's own Dark default, no obsolete adoption, ordinary refresh does not become a new appearance boundary, and current-session successful Save still works. Do not substitute an adoption spy.

## C2. Synchronous snapshot ownership

Tag the snapshot with its originating session/identity and gate exposure synchronously during render. Passive clearing/epoch effects are not ownership proof for the first replacement-session render. Preserve the explicitly permitted retention of the previous mode during an authenticated same-session Store switch; do not solve this by blindly clearing every Store transition or changing product policy.

Test the first committed actual root resolution and any boot-hint publication for Dark-A to replacement B, not only eventual post-act state. Neither a stale A default nor an A-owned cache hint may be attributed to B. Pending capture and identity ownership must have a coherent state shape. Shared Auth remains unchanged until approved integration.

## C3. Actual hover composition

Correct the orange multi-service hover combination in TicketDailyGridView: raised surface, palette-remapped20% hover fill and actual subtle foreground on9px names/prices. Existing tests of stock blue/resting10%/primary text are insufficient. Add all-five-palette representative hover/resting assertions using actual foregrounds and alpha composition. Normal text requires4.5:1. No general redesign.

## C4. Actual pulse foregrounds

Correct Light red quality-pulse composition in WeeklyCalendarView/index.css for small customer-tip figures using success foreground. Check all foregrounds actually present in the animated total cell at endpoints and midpoint, both modes and applicable palettes. The original success-on-red midpoint ratio is source-calculated about3.76:1. Record pre-fix failing and fixed positive declaration proofs; declaration/jsdom evidence remains distinct from future rendered AA.

## Verification safety and receipts

The full unit suite includes a Docker-capable legacy launch-ledger shell test. A unit label or prior timeout does not prove DB-free execution. Do not rerun that test or the full aggregate until its invocation is demonstrated to enforce no live acquisition, or an appropriate runtime lease is separately granted. Run only audited DB-free targeted regression tests plus typecheck/lint/i18n and other proved non-runtime gates now. Do not silently exclude the unsafe gate and call the full suite green. Report the full aggregate as pending or RED as applicable.

Preserve raw command, exit, source head/base, output and exact case counts outside scratch. Reproduce C1-C4 before fixes using safe boundary fixtures. Fix metadata mismatch between9files and10suite wording. Existing three-failure aggregate remains RED; historical dirty-tree gate receipts do not bind a new signed source automatically.

Return a signed new frozen head, bounded diff and raw receipts. Shared approved integration and fresh review of the resulting whole head remain separate. Rendered palettes/AA/first paint/print/compatibility/no-send checks require a later explicitly leased nfkv author/verifier run, not worker3's generic harness run. No Docker/DB/UI, old cleanup/raw ledger, push, PR, lane, activation, production query or deployment is authorized.
