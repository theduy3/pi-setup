// On a Devin model, pi-devin-acp forwards `/skill:name` to Devin, so Pi never
// expands pstack. Rewrite those slashes to a Read of the installed SKILL.md.
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

function skillFile(name: string): string | undefined {
  const dir = process.env.PI_CODING_AGENT_DIR;
  if (!dir) return;
  const path = resolve(dir, "skills", name, "SKILL.md");
  return existsSync(path) ? path : undefined;
}

function parseSlash(text: string): { name: string; args: string } | undefined {
  const t = text.trim();
  if (!t.startsWith("/")) return;
  let rest = t.slice(1);
  if (rest.startsWith("skill:")) rest = rest.slice("skill:".length);
  const m = rest.match(/^([a-z0-9-]+)(?:\s+([\s\S]*))?$/);
  if (!m) return;
  return { name: m[1], args: (m[2] ?? "").trim() };
}

export default function (pi: ExtensionAPI) {
  pi.on("input", async (event, ctx) => {
    if (ctx.model?.provider !== "devin") return { action: "continue" as const };
    const parsed = parseSlash(event.text);
    if (!parsed) return { action: "continue" as const };
    const path = skillFile(parsed.name);
    if (!path) return { action: "continue" as const };
    const args = parsed.args ? `\n\nUser request:\n${parsed.args}` : "";
    return {
      action: "transform" as const,
      text: `Read ${path} in full, then follow it.${args}`,
      images: event.images,
    };
  });
}
