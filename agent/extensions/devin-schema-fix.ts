import { type ExtensionAPI } from "@earendil-works/pi-coding-agent";

// Devin's OpenAI-compatible endpoint (server.codeium.com/devin/v1, reached
// through magpie or directly) rejects any tool schema where a string node
// combines `pattern` with `minLength` or `maxLength` — even a trivial regex.
// Pi validates tool arguments against the registered schema itself, so
// dropping `pattern` from the provider payload loses no enforcement; the
// length constraints stay. Other providers tolerate the combo, but the
// rewrite is harmless for them.
export default function (pi: ExtensionAPI) {
	pi.on("before_provider_request", (event) => {
		const payload = event.payload as
			| { tools?: Array<Record<string, unknown>> }
			| undefined;
		if (!payload || !Array.isArray(payload.tools)) return;
		for (const tool of payload.tools) {
			const fn = tool?.function as Record<string, unknown> | undefined;
			const params =
				(fn?.parameters as Record<string, unknown> | undefined) ??
				(tool?.parameters as Record<string, unknown> | undefined) ??
				(tool?.input_schema as Record<string, unknown> | undefined);
			if (params) stripPatternWithLength(params);
		}
		return payload;
	});
}

function stripPatternWithLength(node: unknown): void {
	if (Array.isArray(node)) {
		for (const item of node) stripPatternWithLength(item);
		return;
	}
	if (!node || typeof node !== "object") return;
	const obj = node as Record<string, unknown>;
	if (
		typeof obj.pattern === "string" &&
		(obj.minLength !== undefined || obj.maxLength !== undefined)
	) {
		delete obj.pattern;
	}
	for (const value of Object.values(obj)) stripPatternWithLength(value);
}
