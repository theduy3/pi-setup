import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const salonxReference = /\bsalonx\b/i;

export default function salonxFleetScope(pi: ExtensionAPI) {
  if (process.env.FLEET_FAMILY !== "pi" || !process.env.PI_FLEET_ROLE?.startsWith("pi-")) return;

  pi.on("input", (event, ctx) => {
    // Herdr can wrap a forwarded prompt in a transport envelope.
    const request = event.text.replace(/^\s*<hc\b[^>]*>/i, "").replace(/<\/hc>\s*$/i, "").trim();
    if (!salonxReference.test(request)) {
      ctx.ui.notify("Declined. This seat only handles SalonX work. Name the SalonX bean, issue, or repository task in your request.", "warning");
      return { action: "handled" };
    }
    return {
      action: "transform",
      text: `SalonX Pi fleet scope rule: first determine whether the request directly serves the SalonX repository or fleet. Decline unrelated work before using tools or delegating, even if the request mentions SalonX. For mixed requests, handle only the separable SalonX work. When the connection is unclear, ask for the SalonX bean, issue, or repository task before acting.\n\nRequest:\n${event.text}`,
      images: event.images,
    };
  });
}
