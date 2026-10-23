---
name: storage-audit
description: Disk audit — measure, propose reclaim plan, wait for approval, execute, report. Use when the user runs /storage-audit or asks to audit/reclaim Mac disk space. Optional argument narrows focus (e.g. "docker only"); empty = full audit.
---


You are running the recurring Mac storage audit. Prior audits: `~/.claude/projects/-Users-theduy/memory/task-queue.md` (storage entry, currently ~line 36) — read it first for trend numbers and past lessons. The user argument may narrow the focus; empty = full audit.

## Phase 1 — Measure (no approval needed, read-only)

Run all of these; report actual numbers, never estimates:

- `df -g /System/Volumes/Data` — headline used/free/capacity.
- `docker system df` and `du -sh ~/Library/Containers/com.docker.docker/Data/vms/0/data/Docker.raw` — `du`, not `ls -l` (sparse file; allocated ≠ used). If daemon is down, note it — never start Docker just to audit.
- `docker ps -a` — find stale containers. Check compose membership with `docker inspect <name> | jq -r '.[0].Config["Labels"]'` — no `com.docker.compose.project` key = not part of a stack; inspect before classifying as stale.
- `du -sh ~/.cache/uv` and `pgrep -fl uvx` — cache size + lock-holders.
- `du -sh ~/Repo/salonx/.worktrees/*/node_modules` and `git -C ~/Repo/salonx worktree list | wc -l`.
- `du -sh` on the recurring set: `~/Library/Application Support/Google/Chrome/OptGuideOnDeviceModel`, `~/Library/Caches/Google`, `~/Library/Application Support/com.docker.install/in_progress`, `~/.local/share/claude/versions` (list versions with `ls -t`).
- Fresh sweep for new growth: `du -sh ~/Library/Caches/* ~/.cache/* ~/Library/Application\ Support/* 2>/dev/null | sort -rh | head -20` — catch anything that appeared since last audit.

## Phase 2 — Propose plan, WAIT for approval

Present a table: target / size / action / risk. Then **STOP and wait for explicit approval.** Do not execute anything destructive before the operator approves. Approval may amend the plan — execute the amended version.

## Phase 3 — Execute (after approval only)

Known-safe playbook (each proven in audits 6–8):

- **Docker:** `docker stop <stale unlabeled containers>` → `docker container prune -f` → `docker system prune -a --volumes -f`. Running containers' images/volumes are protected by definition — supabase stacks survive. Discard reaches the host without a Docker restart (proven twice); only restart Docker Desktop if `Docker.raw` hasn't shrunk within ~60s.
- **uv cache:** lock-holders (`uvx code-review-graph serve`) respawn in <0.3s under the MCP supervisor — faster than `uv cache clean` acquires the lock, so the clean parks on "in-use" forever. Kill + force-clean in ONE command: `kill $(pgrep -f "uvx code-review-graph") 2>/dev/null; ~/.local/bin/uv cache clean --force`. The `--force` is required since audit 9; plain clean loses the race every time.
- **Worktrees:** `rm -rf ~/Repo/salonx/.worktrees/*/node_modules` — node_modules ONLY. NEVER delete worktrees; all are ahead of origin/main. Verify `git worktree list` count unchanged after.
- **Recurring deletes:** `OptGuideOnDeviceModel`, `com.docker.install/in_progress` — all regenerate; expect them every audit.
- **claude versions:** `cd ~/.local/share/claude/versions && ls -t | tail -n +2 | xargs rm -rf` — keep newest only.
- **weekly-prune.sh:** check whether last run's log delta was 0 (no-op symptom: uv under cap → polite prune → lock held → skip; docker dangling-only prune finds nothing). If the script needs a change, propose it in the plan — it was patched in audit 8 (`UV_CACHE_CAP_MB=3072`, `image prune -a --filter until=168h`); verify those are still present before re-proposing.

## Do NOT touch (established policy — report sizes, never delete)

- `~/theduylifeos` — real user data (business vault).
- `~/.npm/_cacache`, `~/.bun/install/cache` — real install speedups; cost just moves to network.
- `~/.cache/codex-runtimes` — churn.
- Docker volumes attached to running containers; named volumes generally (may hold local DB state — weekly-prune.sh policy).
- `~/Downloads`, `~/Library/ScreenRecordings` — user files, report only.
- `~/.local/share/devin/cli/sessions.db` — live DB.
- `~/Library/Mobile Documents` — iCloud.
- `~/Library/Caches/Google` — Chrome cache, protected per user directive (audit 14+). Report size, never delete.
- Anything under `/System` or `/Library` needing sudo — SIP `restricted` flag makes `sudo rm -rf` fail anyway; orphaned simulators go through `xcrun simctl runtime delete` by absolute path (`/Library/Developer/PrivateFrameworks/CoreSimulator.framework/Resources/bin/simctl`), never rm.

## Phase 4 — Verify + report

- `df -g /System/Volumes/Data` after; per-category reclaimed numbers.
- `docker system df` (images ≈ live set, ~0 dangling volumes), `docker ps | wc -l`.
- `du -sh ~/.cache/uv`, `git -C ~/Repo/salonx worktree list | wc -l`, `ls -d .worktrees/*/node_modules` → none.
- If weekly-prune.sh was edited: `bash -n` it.
- Append outcome to the storage entry in `~/.claude/projects/-Users-theduy/memory/task-queue.md`: before/after df, per-category reclaimed, updated trend line, recurring flags. Do not update `~/tasks/mac-inventory-audit.html` unless asked.
