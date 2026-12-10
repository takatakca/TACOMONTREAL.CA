/**
 * Uber Direct webhook (event.delivery_status and event.courier_update). Register in the Uber Direct dashboard →
 * Developer → Webhooks:
 *   https://pppmtl.com/api/public/webhooks/uber   (copy its Webhook Signing Key into UBER_DIRECT_WEBHOOK_SECRET)
 * Signature check and status mapping: src/lib/delivery/webhooks.server.ts.
 */
import { resolveBrandId } from "@/config/brands";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/webhooks/uber")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return new Response("Integration unavailable", { status: 503, headers: { "cache-control": "no-store" } });
        }
        const { handleUberWebhook } = await import("@/lib/delivery/webhooks.server");
        return handleUberWebhook(request);
      },
      GET: async () => new Response("Method not allowed", { status: 405 }),
    },
  },
});
