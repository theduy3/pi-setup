# Pi setup sync — remote host install guide

Goal: install Pi 1.4.0 on a fresh host (hostinger/bluehost etc.) and sync this
setup (`~/.pi/agent`). Run these steps as the target user, not root.

## 1. Prerequisites

- Node.js 22.19+ (`node -v`). If missing, the Pi installer can install it, or
  use your package manager / nvm.
- Git.
- Access to the private repo `github.com/theduy3/pi-setup` — either a GitHub
  account/token with read access (`gh auth login` or a PAT in the clone URL),
  or copy the repo via scp/rsync instead of cloning.

## 2. Install Pi

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

This creates the managed install at `~/.pi/agent/install/releases/<ver>/` with
the entrypoint symlink at `~/bin/pi`. Ensure `~/bin` is on PATH:

```bash
export PATH="$HOME/bin:$PATH"   # also add to ~/.bashrc or ~/.zshrc
pi --version                    # expect 1.4.0 or newer
```

## 3. Sync the setup

```bash
# back up any fresh profile the installer created
mv ~/.pi/agent ~/.pi/agent.fresh-backup 2>/dev/null || true

# clone the setup repo and lay down agent/
git clone https://github.com/theduy3/pi-setup.git ~/pi-setup
mkdir -p ~/.pi/agent
cp -R ~/pi-setup/agent/. ~/.pi/agent/
```

What that brings: `settings.json` (extensions + skills sources), `extensions/`
(advisor-pi, agentmemory, statusline-pi, etc.), `prompts/`, `themes/`,
`keybindings.json`, `mcp.json`, `models.json`, `pstack-models.md`,
`local-packages/` (patched pi-subagents), `bin/` (fd, rg helpers), and
`fleets/salonx/` role files at the repo root.

Skills are symlinked to `~/.agents/skills/` — if the target host lacks that
dir, clone/copy it too or the skills won't resolve.

## 4. What is NOT synced (must be done on the host)

- **Auth**: run `pi`, then `/login` for each provider (OpenAI account 1, and
  the second account via pi-multi-account → `openai-codex-account-2`).
- **Sessions/logs**: local only.
- **The managed install itself** (`install/`): created by step 2, don't copy.
- **node_modules**: install extension deps if an extension needs them
  (`advisor-pi`, `agentmemory` are pure TS and need none).
- **agentmemory daemon**: the extension expects the `iii` server on
  `localhost:3111` (`@agentmemory/agentmemory` npm package). Install it on the
  host if you want `🧠 agentmemory` on — the extension degrades to "off"
  harmlessly without it.
- **Caveman MCP** (`~/.caveman/bin/caveman-mcp` in mcp.json): only exists on the
  Mac; remove the server entry on the host or install caveman there.

## 5. Verify

```bash
pi --version
pi   # then inside the session:
#   /advisor-pi status   → openai-codex-account-2/gpt-6.1-sol medium 5
#   /agentmemory-status  → healthy (only if the daemon is installed)
#   /skills              → pstack + agent skills listed
```

## 6. Keeping it in sync

On the Mac, `~/pi-setup` is the working copy. Resync with rsync using the same
exclusions as `.gitignore` (auth, sessions, logs, backups, node_modules,
install/, *.db, *.log), commit, push. On the host: `git -C ~/pi-setup pull`
then re-copy `agent/` into `~/.pi/agent/`.
