// Runs the repo's scripts/fleet-pr-gate before every shell call, using its
// --exit2 contract: exit 0 allows, exit 2 blocks with the reason on stderr.
// Any other outcome blocks: the gate fails closed by design.
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

function gatePath(cwd: string): string | undefined {
  const r = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd, encoding: "utf8" });
  if (r.status !== 0) return undefined;
  const p = join(dirname(r.stdout.trim()), "scripts", "fleet-pr-gate");
  return existsSync(p) ? p : undefined;
}

export default function (pi: ExtensionAPI) {
  pi.on("tool_call", async (event, ctx) => {
    if (event.toolName !== "bash" && event.toolName !== "powershell") return;
    const gate = gatePath(ctx.cwd);
    if (!gate) return; // repo without a fleet gate
    const payload = JSON.stringify({ tool_name: event.toolName, tool_input: { command: event.input.command } });
    const r = spawnSync(gate, ["--exit2"], { input: payload, encoding: "utf8", timeout: 10_000 });
    if (r.status === 0) return;
    const reason = r.status === 2 ? r.stderr.trim() : `fleet-pr-gate failed closed (status ${r.status ?? r.signal}): ${r.stderr.trim()}`;
    return { block: true, reason };
  });
}
