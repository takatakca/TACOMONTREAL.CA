/** "Connect BMO" on the Interac tablet (admin session): sends the BMO business user to BMO's sign-in (src/lib/payments/bmo/oauth.server.ts). */
import { createFileRoute } from "@tanstack/react-router";
import { resolveBrandId } from "@/config/brands";

export const Route = createFileRoute("/auth/bmo/connect")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return new Response("Authentication unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        const { startBmoConnect } = await import("@/lib/payments/bmo/oauth.server");
        return startBmoConnect(request);
      },
    },
  },
});
