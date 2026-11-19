# rdrz Repair3 — independent execution brief

Queue behind any active pi-verifier collection. Never interrupt or extend a running window. This brief is not dispatched or an execution grant until pi-lead explicitly sends it.

## Candidate

- Head `d3ae5d45c9f3a4642b352ff6d685083e248aa348` over signed tests-first parent `1a244cf445158a0cdeb709a8f65a2a5b256aba1e`, grandparent `40dd9d8808421d8ddf3a80919cf9ab2b61ce8cda`.
- `scripts/claim.mjs` must be byte-identical to 40dd: blob `aee36f21cd7d50e106348cef98bc2cde3c96456d`, SHA256 `e7b1ae17a92c2c8ea19c33a228cc0db44866462b6a13f954cd4fbd840b189740`.
- Only `scripts/claim.operator-steal.test.mjs` changed (+90/-3 per lead diff inspection).
- Author report `salonx-rdrz/operator-steal-leaf-repair3-report.md`; author receipts under `salonx-rdrz/repair3-repro/`. Author claims are not independent results.

## Hard requirements

Hard collection window 15 minutes from pickup; report actual start/deadline to pi-lead. Reuse the existing private runner pattern and the existing private recovered Git store. Read-only on owner trees and prior evidence. Preserve all earlier reports and failed/partial receipts — new evidence under new paths only.

1. Verify signatures and chain yourself (`git verify-commit` with explicit allowed-signers; record the no-signers failure first if it occurs). Confirm the whole diff vs 40dd touches only the test file and claim.mjs blob is byte-identical.
2. Inspect the new contract test in source BEFORE any run: it must intercept the actual imported `execFileSync` binding via a scoped `mock.method` on the child_process default export plus a real `syncBuiltinESMExports()` call — NOT `mock.module`, NOT an experimental flag. It must assert the first `which`, `["git"]` call's `opts.env.GIT_TEMPLATE_DIR` points inside the private tmp root at an existing EMPTY directory, plus the GIT_CONFIG_NOSYSTEM/GIT_CONFIG_GLOBAL guards, then throw the private SetupAbort without delegating. Confirm restoration is asserted in finally.
3. Execute the dedicated file from exact frozen extracted blobs in a new private runner directory, twice: ordinary rebuilt private outer env AND a hostile private outer env (GIT_DIR/GIT_WORK_TREE/GIT_COMMON_DIR/GIT_TEMPLATE_DIR/GIT_CONFIG_* sentinels). Require 29/29 (28 prior cases + 1 contract case) pass, exit 0, both runs. The released boundary now includes a fixture-owned empty GIT_TEMPLATE_DIR — verify the run actually enforces it (e.g. sentinel template dir populated with a marker must not leak into fixture .git).
4. Run the author's NEW RED reproduction yourself ONCE on extracted test-first-parent bytes `1a244cf4`: selected contract case via the test runner's name filter only, expecting the missing-GIT_TEMPLATE_DIR assertion failure and zero real subprocess launches. Do NOT run the old 40dd whole harness, c00, or bc94.
5. Run the retained independent refusal fixtures (the 16-case set plus the 2 nongated controls from the repair-2 audit) against extracted d3ae5d45 blobs — the leaf behavior must be unchanged: expected exit 1 with gate diagnostics, zero service-stub calls, identical namespaced snapshots.
6. Audit author receipts: repair3-repro/run-context.json must contain the FULL resolved outer env (literal paths, no placeholders), argv, cwd, resolved node+git paths with versions, and per-run direct exits. Hash and copy receipts; compare claimed RED/GREEN content against retained files. Do not backfill history.
7. Keep the outer service sentinels inert; assert zero herdr/gh calls. Snapshot targeted owner/old-evidence paths before and after; assert unchanged.

No real services, no packages, no Docker/DB/UI, no application or aggregate suites, no network, no lint beyond optional parse-only (labeled parse-only). No c00/bc94/40dd execution. No product, claim, lane, queue, family, custody, or authority action.

## Report

Write `operator-steal-leaf-repair3-independent-verification.md` under the verifier's owned dir with raw/ alongside. Bind every check to exact commit/blob/artifact hashes and actual argv/exit. Verdict PASS only if every hard requirement holds; otherwise CHANGES with the concrete gap. Distinguish observed results from author claims. All broader holds (85mn HARD HOLD, HANDOFF HOLD, parked work, standby-only pi-pusher, sole Devin shipping owner, disarmed await-drain, full-protocol source/authority/bootstrap gates) survive any leaf outcome.
