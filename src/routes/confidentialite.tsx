import { createFileRoute, notFound } from "@tanstack/react-router";
import { TacoPrivacyPage } from "@/components/franchise/taco-privacy-page";
import { currentBrandId, currentOrigin } from "@/lib/brand/current";
import { tacoPrivacyHead } from "@/lib/brand/taco-privacy";

/** Taco Montréal Law 25 privacy policy. Other brands keep their own policy pages, so this path stays a 404 there. */
export const Route = createFileRoute("/confidentialite")({
  beforeLoad: () => {
    if (currentBrandId() !== "tacomontreal") throw notFound();
  },
  head: () => (currentBrandId() === "tacomontreal" ? tacoPrivacyHead(currentOrigin()) : {}),
  component: TacoPrivacyPage,
});
