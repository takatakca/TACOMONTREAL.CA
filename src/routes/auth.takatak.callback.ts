/** takatak.ca sends the customer back here with a one-time code (register this exact address in TAKATAK's OAuth Server). */
import { createFileRoute } from "@tanstack/react-router";
import { resolveBrandId } from "@/config/brands";

export const Route = createFileRoute("/auth/takatak/callback")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return new Response("Authentication unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        const { finishTakatakSignIn } = await import("@/lib/security/takatak-auth.server");
        return finishTakatakSignIn(request);
      },
    },
  },
});
