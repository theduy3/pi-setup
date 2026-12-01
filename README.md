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

- Magpie is local to the source computer. Sync omits its extension, provider, MCP entry, and local snapshots. The restore sets up CLIProxyAPI for interactive Pi sessions. The backed-up fleet launcher uses native Codex for review seats.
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

Install Git, rsync, Python 3, and Node.js 22.19 or newer. Make sure Git can access this GitHub repository and have your running CLIProxyAPI server URL and client key ready. Run this block as the user who will run Pi. The command clones into a temporary directory and removes that copy when it exits.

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
install -m 755 setup-cliproxyapi.py "$HOME/.pi/agent/bin/setup-cliproxyapi"
"$HOME/.pi/agent/bin/setup-cliproxyapi" </dev/tty
RESTORE_PI
```

The setup asks for your proxy base URL, client key, and default model. It verifies the key against `/v1/models` and lets you pick from the models the proxy serves. The default URL is `http://127.0.0.1:3425/v1`. Use your server’s actual port or its HTTPS URL if the proxy runs elsewhere. The key is saved in a private local file excluded from sync. Pi uses the proxy directly without a Devin or OpenAI sign-in.

```sh
"$HOME/.pi/agent/bin/pi"
```

If the profile is already restored and the helper is missing, run this block to install and run just the proxy setup.

```sh
(
  set -e
  setup_dir=$(mktemp -d "${TMPDIR:-/tmp}/pi-proxy.XXXXXXXX")
  trap 'rm -rf -- "$setup_dir"' EXIT
  git clone --depth 1 https://github.com/theduy3/pi-setup.git "$setup_dir/pi-setup"
  mkdir -p "$HOME/.pi/agent/bin"
  install -m 755 "$setup_dir/pi-setup/setup-cliproxyapi.py" "$HOME/.pi/agent/bin/setup-cliproxyapi"
  "$HOME/.pi/agent/bin/setup-cliproxyapi"
)
```

For later retries, run `"$HOME/.pi/agent/bin/setup-cliproxyapi"`. Enter the numbers of the models that accept the OpenAI `reasoning_effort` field through your proxy. Include the number you chose as the default if you want to use thinking on startup. The helper reports whether thinking is enabled for that model. Start a fresh Pi session, select a marked `cliproxyapi` model with `/model`, and use `/thinking` or `Shift+Tab`. A resumed session may reopen a different model. Use the block above to update an older copy of the helper.

If an earlier restore keeps trying to build Jev and reports `TS2688`, remove the old package entry from that profile:

```sh
"$HOME/.pi/agent/bin/pi" remove 'git:github.com/shitianfang/jev-use@541c86caabf1eeb0af929256649d460f2708cb42'
```

The restore drops saved loopback providers before adding your CLIProxyAPI provider. It skips MCP servers whose commands are missing and the native Caveman extension. Install native `fd` and `rg` through your package manager. Restore external skills and prompts from `~/.agents/skills`, `~/.pi-pstack`, and `~/.claude` separately.

The optional SalonX fleet keeps its own Devin and Codex model assignments and needs its own checkout and Herdr tooling.
