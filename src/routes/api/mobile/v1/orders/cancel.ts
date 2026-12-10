/** MontrealHub phone app: cancel an order not paid yet (receipt token required). */
import { createFileRoute } from "@tanstack/react-router";
import { resolveBrandId } from "@/config/brands";

export const Route = createFileRoute("/api/mobile/v1/orders/cancel")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return Response.json({ ok: false, error: "provider_unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        const { jsonResponse, readJson } = await import("@/lib/mobile/mobile-api.server");
        const { mobileCancel } = await import("@/lib/mobile/mobile-orders.server");
        return jsonResponse(await mobileCancel(await readJson(request)));
      },
    },
  },
});
