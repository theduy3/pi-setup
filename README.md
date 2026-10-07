# pi-setup

Backup of my [Pi coding agent](https://github.com/earendil-works/pi) setup (`~/.pi`), taken 2026-10-06.

## Layout

| Path | Contents |
|---|---|
| `agent/` | `~/.pi/agent` — settings, extensions, skills, prompts, themes, keybindings, MCP config, model store, local packages, helper binaries |
| `fleets/` | `~/.pi/fleets` — fleet rosters and prompt files |
| `devin-acp/` | `~/.pi/devin-acp` — Devin ACP model catalog |
| `config.json` | `~/.pi/config.json` |

## Excluded (on purpose)

- `agent/auth.json` — credentials. Never committed.
- `agent/sessions/`, `fleets/*/sessions/` — session transcripts.
- `agent/logs/`, `agent/backups/`, `agent/fff/` — transient state.
- `**/node_modules/`, `**/.git/` — regenerable.
- `~/.pi/agent.bak.*`, `~/.pi/pi-execution-backup.*`, `~/.pi/stack-cleanup.*` — old backups/tmp dirs.

## Notes

- `agent/skills/` is mostly **symlinks into `~/.agents/skills/`**. Back that directory up separately; the links only resolve if it exists at the same path.
- Packages recorded in `agent/settings.json` (reinstalled by `pi update` / `pi install`):
  - `git:github.com/shitianfang/jev-use@541c86caabf1eeb0af929256649d460f2708cb42` (checkout kept under `agent/git/`)
  - `agent/local-packages/pi-subagents-0.19.0-patched` (patched local package, vendored here)
  - `npm:@tian.zuo/pi-devin-acp`
- `agent/npm/package.json` documents npm-installed packages; run `npm install` there to restore `node_modules`.
- `agent/bin/` holds helper binaries (`fd`, `rg`) used by Pi.

## Restore

```sh
# review first, then:
rsync -a agent/ ~/.pi/agent/
rsync -a fleets/ ~/.pi/fleets/
rsync -a devin-acp/ ~/.pi/devin-acp/
cd ~/.pi/agent/npm && npm install
# re-auth: pi auth login / /login per provider
```
