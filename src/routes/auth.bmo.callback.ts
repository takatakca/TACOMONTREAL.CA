/** BMO's OAuth redirect. Register with BMO: <PUBLIC_SITE_URL>/auth/bmo/callback (src/lib/payments/bmo/oauth.server.ts). */
import { createFileRoute } from "@tanstack/react-router";
import { resolveBrandId } from "@/config/brands";

export const Route = createFileRoute("/auth/bmo/callback")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return new Response("Authentication unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        const { finishBmoConnect } = await import("@/lib/payments/bmo/oauth.server");
        return finishBmoConnect(request);
      },
    },
  },
});
