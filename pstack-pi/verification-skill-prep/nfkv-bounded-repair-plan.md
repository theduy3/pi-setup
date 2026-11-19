# Bounded nfkv repair and proof plan

## Authority and freeze

Candidate 28533cbaf3cde1201e94ab24e3c6df5e940017f4 is CHANGES. Full source review is /Users/theduy/.pi-pstack/fleets/salonx/evidence/review-salonx-nfkv-28533cbaf3cde1201e94ab24e3c6df5e940017f4.md. Evidence review is /Users/theduy/.pi-pstack/fleets/salonx/evidence/nfkv-independent-28533cbaf3cde1201e94ab24e3c6df5e940017f4/report.md.

Worker2 retains this bean/claim/worktree. Preserve signed head, report.md and every raw historical artifact. Source remains frozen until lead explicitly releases this bounded plan. Preparation now is external and DB-free. No further architecture ceremony is required unless a concrete conflict with these requirements is found.

The seven source findings are source-derived, not executable reproductions. Establish failing behavioral tests before claiming reproduction or repair. Current migration ordering, accepted seed delegate preservation and the Auto useSyncExternalStore repair are credited and must remain intact. Do not rename migration history or rewrite seed carriers to fix these UI issues.

## One ownership correction for R1 and R2

Affected implementation boundaries are src/pages/ConfigurationPage.tsx, src/contexts/SettingsContext.tsx and, only if necessary for the existing ownership contract, src/contexts/AuthContext.tsx. Observe results through the actual SettingsProvider and src/components/theme/ColorModeRoot.tsx, not a replacement adoption spy.

Data shape first. A request origin must carry employee identity, session identity, Store identity and the relevant transition generation. Never put session tokens in logs or artifacts. A current non-null employee at the same Store is insufficient. A Store round trip must invalidate an old request even when its final employee/Store values match again.

- Capture request origin before category Save starts. Its successful continuation may publish a default only if that originating session/Store transition is still current. Keep authorization/write identity separate from UI publication; this is not a finding that A's write executes as B.
- Session replacement at an unchanged Store must invalidate the previous snapshot AND schedule a fresh capture for the new session. Old capture completions must not publish. Preserve the intended draft/Save behavior, no staging-time adoption, failed-Save isolation, logout reset, Auto media-query behavior, boot/cache and first-paint contracts.
- Prefer one existing provider-owned identity/generation guard for save adoption and asynchronous capture. Do not invent a second settings cache/framework or add caller-specific fallbacks.

Failing probes use controllable promises through real providers/callable boundaries. Cover A Save pending then B login at same Store; A pending capture then B; session-token replacement at same employee/Store; logout; Store S to T to S; new B Store-default capture at a Dark Store; valid current Save; failed Save. Assert literal final rendered mode/default and rejected stale publication. Spy transport if needed, not the ownership boundary being tested. Record pre-fix failures and fixed passes externally.

## Bounded visual fixes R3 to R5

- R3. src/components/WeeklyCalendarView.tsx period totals, src/components/TicketDailyGridView.tsx hovered cards, and the affected quality-alert pulse styles in src/index.css must pair foreground/background in both modes. Replace opaque light background plus near-white semantic text with existing appropriate mode-aware tokens, or preserve a deliberate readable fixed plate. Include hover and animation endpoints. No wholesale visual redesign.
- R4. src/components/TechnicianQueue.tsx selected editable status names need readable foregrounds on yellow/green status fills. Keep status meaning and selected-state semantics. Require normal-text AA on the actual composed pairs, not just presence of dark: classes.
- R5. src/components/LogoUploadField.tsx transparent-logo preview must retain a fixed paper/light plate while controls remain mode-safe. Do not change the uploaded image or invent image transformations.

DB-free probes must fail for current offending states, then prove the intended background/foreground/plate behavior using existing semantic-token and ownership test infrastructure. Declare whether each proof is a source/color calculation, jsdom assertion or real browser measurement. None substitutes for later computed-style/rendered AA, all-five-palette, hover/selected/pulse and transparent-logo checks under an authorized runtime lease.

## Executable empty allowlist R6

scripts/color-mode/light-only-colors-allowlist.json must remain literally empty. Update tests/unit/color-mode/ownership.test.ts, the existing allowlist generator and eslint.config.js only as needed to eliminate the temporary exclusion-growth path. The generator may not regenerate exceptions. Use the simplest permanent rule; remove obsolete exemption plumbing rather than preserving a no-longer-needed compatibility route.

Reproduce the current loophole in an isolated fixture, not by dirtying sibling or shared product files. A raw light-only color plus an added allowlist entry must fail. Empty ownership with compliant files must pass. Assert literal emptiness and exercise the generator/lint integration, not just a comment about shrink-only enforcement.

## Localized Appearance help R7

At the real ConfigurationPage to SettingHelpPopover boundary, resolve the new color_mode description/help through the existing en/fr/vi/km translation path. Do not show raw English SQL descriptions for French, Vietnamese or Khmer. needsReview is not translated coverage. Prefer the existing UI localization mechanism; do not change the current migration solely for presentation copy.

Test opening Appearance help for every supported locale through the actual boundary. Preserve technical DB values and unrelated help behavior. Run both i18n gates. Shared pre-existing accessibility copy is not a new separate work item unless required by this exact control's accepted contract.

## Order and acceptance receipts

1. Read both resolved pstack instruction files and original nfkv/parent/ADR authority. Confirm actual existing test/generator paths and minimal ownership architecture externally before source release. Use a fresh SWE-2 delegate for independently reviewable work, with the full absolute instruction paths.
2. Architecture/identity and permanent executable constraints first, failing behavior tests followed by minimal fixes, visual/localization corrections, docs/report last. Record observed RED then GREEN for each regression. Do not weaken assertions or expectations to manufacture green.
3. Fresh typecheck, lint, full units, both i18n gates, affected semantic/color/ownership/generator tests and existing migration quality/lineage gates. Log exact head, base, command/args, start/end, raw stdout/stderr path and exit status outside disposable scratch. Full aggregate with any failure stays RED. Explain baseline attribution only with paired raw proof; no implicit waiver.
4. Keep evidence gaps separate. Supply existing 521-suite/817 replay/paired-unit/drive/teardown receipt locators or mark missing. Do not reconstruct successful receipts. Existing names-only snapshots and PNGs cannot become immutable identity or full runtime proof. Correct desktop viewport wording and stale environment notes.
5. Return a signed new full 40-hex head with bounded diff, regression receipts and all failed/unrun gates. Freeze for independent source review and evidence verification. Old verdicts and screenshot approval do not transfer.
6. Runtime remains reserved next for worker3's repaired verification machinery. Worker2 may NOT reacquire it. Any later nfkv DB/UI rerun needs a separate explicit grant and an independently validated safe harness. Preserve all missing acceptance items, including palettes/AA/print, bundle compatibility, boot/storage/session boundaries and no-real-send proof, for that run.

No push, PR, lane, production activation, deployment, family change, sibling cleanup or production access is authorized. Literal-zero all-open-PR precondition and Devin shipping ownership remain independent gates. Prior screenshot approval was visual-only.
