/** MontrealHub phone app: check a cart before paying (same rules as the website checkout). */
import { createFileRoute } from "@tanstack/react-router";
import { resolveBrandId } from "@/config/brands";

export const Route = createFileRoute("/api/mobile/v1/orders/check")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return Response.json({ ok: false, error: "provider_unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        const { jsonResponse, readJson } = await import("@/lib/mobile/mobile-api.server");
        const { mobileCheck } = await import("@/lib/mobile/mobile-orders.server");
        return jsonResponse(await mobileCheck(await readJson(request)));
      },
    },
  },
});
