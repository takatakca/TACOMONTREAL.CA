/** Start of "Sign in with TAKATAK": sends the customer to takatak.ca (src/lib/security/takatak-auth.server.ts). */
import { createFileRoute } from "@tanstack/react-router";
import { resolveBrandId } from "@/config/brands";

export const Route = createFileRoute("/auth/takatak/start")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (resolveBrandId(new URL(request.url).host) === "tacomontreal") {
          return new Response("Authentication unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        const { startTakatakSignIn } = await import("@/lib/security/takatak-auth.server");
        return startTakatakSignIn(request);
      },
    },
  },
});
