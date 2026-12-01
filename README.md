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

Install Git, rsync, Python 3, and Node.js 22.19 or newer. Make sure Git can access this GitHub repository. Run this block as the user who will run Pi. The command clones into a temporary directory and removes that copy when it exits.

If this computer already has a Pi profile, quit Pi and move the profile aside first. This keeps its provider credentials, sessions, and any old managed install available for recovery.

```sh
mv "$HOME/.pi" "$HOME/.pi.backup-$(date +%Y%m%d-%H%M%S)"
```

```sh
bash <<'RESTORE_PI'
set -euo pipefail
if [ -e "$HOME/.pi/agent" ]; then
  printf '%s\n' 'Move the existing ~/.pi profile aside before restoring.' >&2
  exit 1
fi
cd "$HOME"
restore_dir=$(mktemp -d "${TMPDIR:-/tmp}/pi-restore.XXXXXXXX")
trap 'rm -rf -- "$restore_dir"' EXIT
git clone --depth 1 https://github.com/theduy3/pi-setup.git "$restore_dir/pi-setup"
cd "$restore_dir/pi-setup"

pi_prefix="$HOME/.local/share/pi-setup"
npm install --global --prefix "$pi_prefix" --ignore-scripts @earendil-works/pi-coding-agent@1.7.0

mkdir -p "$HOME/.pi" "$HOME/Repo/pstack-pi"
rsync -a --exclude '/bin/pi' --exclude '/bin/fd' --exclude '/bin/rg' \
  --exclude '/extensions/caveman-native.js' agent/ "$HOME/.pi/agent/"
rsync -a fleets/ "$HOME/.pi/fleets/"
rsync -a devin-acp/ "$HOME/.pi/devin-acp/"
rsync -a pstack-pi/ "$HOME/Repo/pstack-pi/"
cp config.json "$HOME/.pi/config.json"

# Rebase home paths and enable MCP servers whose executables are installed.
python3 - <<'PY'
import json
import os
import shutil
from pathlib import Path
from urllib.parse import urlparse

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

mcp_path = pi / 'agent/mcp.json'
mcp = json.loads(mcp_path.read_text())
mcp['mcpServers'] = {
    name: server for name, server in mcp['mcpServers'].items()
    if not server.get('command') or shutil.which(server['command'])
}
mcp_path.write_text(json.dumps(mcp, indent=2) + '\n')

models_path = pi / 'agent/models.json'
models = json.loads(models_path.read_text())
models['providers'] = {
    name: provider for name, provider in models['providers'].items()
    if urlparse(provider.get('baseUrl', '')).hostname not in {'localhost', '127.0.0.1', '::1'}
}
models_path.write_text(json.dumps(models, indent=2) + '\n')
PY

ln -s "$pi_prefix/bin/pi" "$HOME/.pi/agent/bin/pi"
"$HOME/.pi/agent/bin/pi" --version
RESTORE_PI
```

Start the restored Pi explicitly so an older launcher on `PATH` cannot take precedence. Inside Pi, run `/login` and select **OpenAI Codex (ChatGPT)**. Choose `openai-codex/gpt-6.1-sol` for a first test.

```sh
"$HOME/.pi/agent/bin/pi" --model openai-codex/gpt-6.1-sol
```

The restore skips loopback model proxies, MCP servers whose commands are missing, and the native Caveman extension. Install any of those tools you use on the new machine before adding them to the restored profile. Install native `fd` and `rg` through your package manager. Restore external skills and prompts from `~/.agents/skills`, `~/.pi-pstack`, and `~/.claude` separately.

If Pi reports `401 invalid_api_key` with a `cpa-` key, check whether the launch environment sets `OPENAI_API_KEY` for a local proxy. To test native Codex with that variable removed for this process, run `env -u OPENAI_API_KEY "$HOME/.pi/agent/bin/pi" --model openai-codex/gpt-6.1-sol` and sign in with `/login`.

To use Devin models such as `swe-2.1`, install the Devin CLI, confirm `devin models list` works, and sign in with `devin auth login` if needed. The SalonX fleet also needs its own checkout and Herdr fleet tooling.
