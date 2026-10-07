# Local Pi startup packaging fix

Source: npm:@tintinweb/pi-subagents@0.19.0
Registry tarball SHA-1: 2af9a4b49d362d7c1e8e3769b4398b1a5b267ca6
Original tarball: ~/.pi/agent/backups/startup-cleanup/tintinweb-pi-subagents-0.19.0.tgz

Only package.json was changed; source and dist files remain upstream originals.
- Move @sinclair/typebox and typebox from dependencies to peerDependencies with "*" ranges; retain development versions in devDependencies.
- Set host Pi peer dependency ranges to "*".
- Install only croner and nanoid using npm install --omit=dev --omit=peer --ignore-scripts --no-audit --no-fund.
- No physical host-provided modules are installed under this package's node_modules.

User settings now load this local package instead of the npm source. Local sources do not receive automatic upstream updates. When upstream corrects its packaging, verify its release, then replace this source in ~/.pi/agent/settings.json with the corrected npm version.

Verification (no provider calls):
node ~/.pi/agent/backups/startup-cleanup/verify-extension.mjs ~/.pi/agent/local-packages/pi-subagents-0.19.0-patched

Settings backup before changes:
~/.pi/agent/backups/startup-cleanup/20261004-000609/settings.json

Rollback: replace only the local package source with npm:@tintinweb/pi-subagents@0.19.0 and remove quietStartup if desired. The original npm installation was retained. Avoid blindly restoring the complete backup if other settings have changed since this fix.
