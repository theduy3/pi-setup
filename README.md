# pi-setup

Backup of my [Pi coding agent](https://github.com/earendil-works/pi) configuration (`~/.pi`).

## Layout

| Path | Contents |
|---|---|
| `agent/` | `~/.pi/agent` — settings, extensions, skills, prompts, themes, keybindings, MCP config, model store, local packages, helper binaries |
| `fleets/` | `~/.pi/fleets` — fleet rosters and prompt files |
| `devin-acp/` | `~/.pi/devin-acp` — Devin ACP model catalog |
| `pstack-pi/` | `~/Repo/pstack-pi` — pstack skill library + pi fleet role contracts (no remote of its own; `.git/` excluded) |
| `config.json` | `~/.pi/config.json` |

## Excluded (on purpose)

- Magpie is local to the source computer. Sync omits its extension, provider, MCP entry, and local snapshots. The restored profile and fleet review seats use native Codex.
- `agent/auth.json*` — credentials and backups. Never committed.
- `*oauth*.json` — OAuth token dumps. Never committed.
- `agent/sessions/`, `fleets/*/sessions/` — session transcripts.
- `agent/logs/`, `agent/backups/`, `agent/fff/` — transient state.
- `**/node_modules/`, `**/.git/` — regenerable.
- `~/.pi/agent.bak.*`, `~/.pi/pi-execution-backup.*`, `~/.pi/stack-cleanup.*` — old backups/tmp dirs.

## Notes

- `agent/skills/` is mostly **symlinks into `~/.agents/skills/`**, plus ~54 absolute links into **`~/Repo/pstack-pi/skills/`** (the pstack suite: poteto-mode, arena, swarm, principle-*, …). Back `~/.agents/skills/` up separately; `pstack-pi/` is backed up in this repo — restore it to `~/Repo/pstack-pi` so the links resolve.
- `agent/settings.json` lists the Pi packages the profile loads. `agent/local-packages/` also contains a vendored patched subagent package.
- Pi installs the packages listed in `agent/settings.json` when it starts.
- `agent/bin/` holds helper binaries (`fd`, `rg`) used by Pi.

## Restore on a new computer

Install Git, rsync, Python 3, and Node.js 22.19 or newer. Make sure Git can access this GitHub repository. Run this block from the directory where you want to keep the backup checkout.

```sh
bash <<'RESTORE_PI'
set -euo pipefail
git clone https://github.com/theduy3/pi-setup.git
cd pi-setup

mkdir -p "$HOME/.pi" "$HOME/Repo/pstack-pi"
rsync -a agent/ "$HOME/.pi/agent/"
rsync -a fleets/ "$HOME/.pi/fleets/"
rsync -a devin-acp/ "$HOME/.pi/devin-acp/"
rsync -a pstack-pi/ "$HOME/Repo/pstack-pi/"
cp config.json "$HOME/.pi/config.json"

# Rebase home-directory paths in the restored links and configuration.
python3 - <<'PY'
import os
from pathlib import Path

home = Path.home()
old_home = '/Users/theduy/'
pi = home / '.pi'
for root in (pi / 'agent', pi / 'fleets', pi / 'devin-acp', home / 'Repo/pstack-pi'):
    for directory, folders, files in os.walk(root, followlinks=False):
        folders[:] = [name for name in folders if name not in {'.git', 'node_modules'}]
        for name in folders + files:
            link = Path(directory) / name
            if link.is_symlink():
                target = os.readlink(link)
                if target.startswith(old_home) and home / target[len(old_home):] != Path(target):
                    link.unlink()
                    link.symlink_to(home / target[len(old_home):])
for config in (pi / 'config.json', pi / 'agent/settings.json', pi / 'agent/mcp.json'):
    config.write_text(config.read_text().replace(old_home, f'{home}/'))
PY

npm install --global --ignore-scripts @earendil-works/pi-coding-agent@1.7.0
pi --version
RESTORE_PI
```

Start `pi` and run `/login` for each provider you use. Restore external skills and prompts from `~/.agents/skills`, `~/.pi-pstack`, and `~/.claude` separately. Install the MCP servers and local model proxies referenced by your configuration if you use them. The backed-up `fd` and `rg` binaries are for Apple Silicon macOS. On other systems, install native copies and use those on your PATH. The SalonX fleet also needs its own checkout and Herdr fleet tooling.

Run the block against a fresh profile. The copy commands overwrite matching files in an existing profile.
