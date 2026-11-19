# rdrz Repair3 — bounded fixture correction release

Pi lead read the complete final independent40dd report and planv2 SHA256 f444d5917cf2d6796a15e2396c81664f7848a920a5abeadbb0db7cbe0750c1f6. Source40dd APPROVE and observed functional greens remain historical facts; independent verification remains CHANGES. This release authorizes only the following correction on existing worker4/rdrz generation1, not a new assignment or protocol implementation.

## Mandatory correction to planv2's T2 API

The plan's `mock.module(..., {syncBuiltinESMExports:true})` is NOT approved. Actual local Node documentation in node_modules/@types/node/test.d.ts:1611–1654 says module mocks do not affect references imported before mocking, require an experimental flag, and their options have no syncBuiltinESMExports field. node_modules/@types/node/module.d.ts:334–368 documents syncBuiltinESMExports as a FUNCTION that refreshes existing builtin ESM bindings from the CommonJS/default export object.

Use a narrowly scoped method mock on the actual default child_process export's execFileSync property, then CALL syncBuiltinESMExports() from node:module. The immutable40dd test actually imports named execFileSync, not spawnSync. Assert BEFORE calling makeFixture that the existing named binding equals the installed trap. Restore the mocked method and call syncBuiltinESMExports() again in finally; assert restoration. No mock.module, experimental module-loader flag or new dependency. Use the test's own scoped mock tracker and serial execution; do not reset unrelated tests.

The trap checks the ACTUAL env passed to the first `which`, `["git"]` call. Require a defined absolute GIT_TEMPLATE_DIR beneath the fixture's private TMP, an existing empty directory, and the existing null-global/system-config guards. Record the intercepted command/args/env. On valid setup throw a private intentional SetupAbort; the contract case recognizes only that abort. An environment assertion failure must remain the expected RED, not be swallowed as a generic expected throw. No delegation to real child_process, which, git, herdr or gh is permitted in this contract case.

If binding interception/restoration cannot be proved with those documented APIs, STOP before makeFixture, retain evidence and report. Do not experiment by letting known-noncompliant old setup run.

## Scope and corrective order

Apply /skill:correct order: first the architectural setup boundary; then supported API/tooling constraints; then deterministic regression and focused checks; documentation/receipts last. This repeat mistake class is already within the existing rdrz corrective bean; no extra product claim is assigned.

Only scripts/claim.operator-steal.test.mjs changes. scripts/claim.mjs MUST stay byte-identical to40dd, SHA256 e7b1ae17a92c2c8ea19c33a228cc0db44866462b6a13f954cd4fbd840b189740. No shared resolver, CLI policy, custody, fence, authority, installed-source, supervisor or runtime code changes.

1. Add the selected NO-SUBPROCESS contract test against the old helper, using the mandatory API correction above. Signed tests-first commit. Execute ONLY that uniquely named case on the test-first bytes, under the rebuilt private outer boundary. All previous cases must be skipped. NEW RED must be exactly the missing rebuilt GIT_TEMPLATE_DIR assertion, with zero real subprocess delegation. Do not run the old40dd whole harness or c00/bc94. Unsupported-mock/import errors are not valid RED.
2. Create the fixture's own empty join(tmp,'git-template') before discovery/init and put that exact path into baseEnv, so every setup and CLI child sees it. Keep it within existing tmp snapshot coverage. Retain full environment rebuilding, no inherited credentials/config/loaders. Add the planned real initialized-repository checks under that env. Signed fix commit; then freeze.
3. Extract the exact final frozen CLI/test blobs into a new private runner directory. Run focused GREEN only AFTER the fix commit, with ordinary and deliberately hostile PRIVATE outer environments. Inspect tools/config/templates first. Existing private leaf tests only; no real service calls, packages, Docker, DB, UI, application/aggregate suites or network. If a prerequisite fails, stop before candidate execution. No installed-default-template exception.
4. Retain unpiped complete stdout/stderr and direct exits for each named run. Record actual full rebuilt outer env with resolved paths, exact argv/cwd, actual node/git resolution and versions, final commit/parent identities, blob hashes and before/after owner/old-evidence observations. No placeholders, credentials or historical backfilling. New evidence paths only; never overwrite earlier failures or partial receipts. Parse-only ESLint remains parse-only if used.

Report actual changed paths, signatures/chain, expected missing-template NEW RED, new focused GREEN counts and all limits. Do not claim independent acceptance. Freeze final source pending fresh whole-leaf source and execution review.

Full protocol architecture is still CHANGES. Corrected mechanics tables are documentation only. Authentic authority provenance and bootstrap exclusion remain NOT ESTABLISHED; no private-key material access, credential setup or off-host signing action is authorized. Capacity remains separate BLOCKED. Keep all claims, original evidence, queues, 85mn HARD HOLD, non-executing parked work, standby-only Pi pusher, sole designated Devin pusher, HANDOFF HOLD, global services and disarmed await-drain unchanged. No push, PR, merge, family/custody switch, signal, retirement or closure.
