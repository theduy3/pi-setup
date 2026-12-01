# pstack-pi

poteto's [pstack](https://github.com/cursor/plugins/tree/main/pstack) ported to pi, driven as a herdr fleet for salonx.

- `skills/`, `agents/`: upstream pstack 0.15.25 @ f713f14, with Pi-specific delegation, model, and fleet adaptations. Mapping: `skills/PI-PORT.md`. 0.15.25 adds `/skill:sharpen` and `/skill:in-your-own-words`, ketchup visuals, and drops Graphite from orchestrate. Delegates still read poteto-mode through the absolute path supplied by their parent.
- `roles/`: fleet seat prompts (appended with `--append-system-prompt`).
- `extensions/pr-gate.ts`: runs the repo's `scripts/fleet-pr-gate --exit2` before pi-native shell calls. Devin-model seats are covered by the repo's `.devin/hooks.v1.json` instead (Devin runs tools server-side).
- `extensions/pstack-slash-on-devin.ts`: on a Devin model, turns `/skill:<name>` into a Read of the installed pstack skill so SWE-2 seats can run pstack commands.
- `fleet-up-pi`: starts nine Pi seats in **SalonX Pi Fleet · Standby** through `herdr-app`. Re-running reuses the existing tabs. Seats use the regular Pi profile, their pstack role prompts, and the Pi PR-gate extension. The reviewer and verifier use Codex through Magpie at medium thinking. The other seven seats use Devin SWE-2.1 Max. The `-core` seat labels distinguish them from the paused w3 fleet. Devin owns live shipping while Pi is in standby.
- `cutover-to-pi`: refuses cutover until routing bean `salonx-e76n` merges, live scripts match origin/main, and Devin drains. It preserves old panes, checks retiring processes, and starts the held pi pusher.
- `await-drain`: retries the guarded cutover and then sends `salonx-cutover-plan.md` to pi-lead.
- `salonx-cutover-plan.md`: remaining pre-PR review/verify and real-app verification deliverables. Active workspace: w1W (`salonx - PI FLEET`).

Profile: `~/.pi-pstack/agent` (launcher `~/bin/pi-pstack`). Models: code `devin/swe-2` thinking max, judgment `openai-codex/gpt-6.1-sol` thinking medium.

Shipping policy: one open **Herdr-created SalonX PR across all fleets and standalone seats**, not one per fleet. All actors use the canonical `salonx/fleet/lanes/pr-queue` and one opening owner. During Devin drain, `pr-pusher` owns creation and `prwatcher` coordinates updates/merges; pi and OMP shipping seats observe. Watchers notify both leads and peers of OPEN/HOLD/MERGED/CLOSED with PR/head. Pi requires acknowledged handoff and zero open Herdr-created PRs before ownership. Recheck GitHub immediately before creation; failure means hold. External Dependabot PRs are outside Herdr, not permission for concurrent fleet PRs.

Upgrade upstream: fetch and fast-forward `~/Repo/cursor-plugins`, compare only its `pstack/` changes, and port the changed instructions into this tree. Preserve Pi-specific delegation, models, and shipping gates. The profile's skill and agent symlinks expose edits immediately; active sessions must reread the changed files.
