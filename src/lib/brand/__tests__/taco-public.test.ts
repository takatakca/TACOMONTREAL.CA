import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { TacoPendingStore } from "@/components/franchise/taco-pending-store";
import { tacoPublicFacts } from "@/lib/brand/taco-public";

const taco = getBrand("tacomontreal");

describe("Taco informational storefront", () => {
  it.each([
    ["fr", "La commande en ligne n’est pas disponible.", "Tous les jours"],
    ["en", "Online ordering is not available.", "Every day"],
    ["es", "Los pedidos en línea no están disponibles.", "Todos los días"],
  ] as const)("renders %s without merchant links or unverified prices", (lang, pending, hours) => {
    const html = renderToStaticMarkup(createElement(TacoPendingStore, { brand: taco, lang }));
    expect(html).toContain(pending);
    expect(html).toContain(hours);
    expect(html).toContain("6280");
    expect(html).toContain("5839");
    expect(html).toContain("tel:");
    expect(html).not.toMatch(/href="https?:|href="\/(order|checkout|gift-cards|marques)|<form|<input|Hochelaga|PPP Pizzeria/);
    expect(html).not.toContain("$");
  });
  it("keeps the same two approved kitchens in all three languages", () => {
    for (const lang of ["fr", "en", "es"] as const) {
      expect(tacoPublicFacts(taco, lang).locations.map(k => k.id)).toEqual(["ndg", "st-leonard"]);
    }
  });
});
