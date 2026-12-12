import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { currentBrandId } from "@/lib/brand/current";

/** English entry point for the Taco privacy policy; other brands are unchanged (no page at this path). */
export const Route = createFileRoute("/privacy")({
  beforeLoad: () => {
    if (currentBrandId() === "tacomontreal")
      throw redirect({ to: "/confidentialite", statusCode: 301 });
    throw notFound();
  },
});
