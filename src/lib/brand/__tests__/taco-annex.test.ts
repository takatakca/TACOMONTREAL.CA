import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { TacoAnnexContent } from "@/components/franchise/taco-annex-page";
import { tacoAnnexCopy, tacoAnnexHead, type TacoAnnex } from "@/lib/brand/taco-public";

const pages: TacoAnnex[] = ["about", "locations", "support", "phone", "faq", "account", "gift", "checkout", "offers", "rewards", "contact"];
const taco = getBrand("tacomontreal");

describe("Taco annex localization", () => {
  it.each(["fr", "en", "es"] as const)("renders all eleven annexes in %s with no shared forms", lang => {
    for (const page of pages) {
      const html = renderToStaticMarkup(createElement(TacoAnnexContent, { page, brand: taco, lang }));
      expect(html, page).toContain('lang="' + lang + '"');
      expect(html, page).toContain(tacoAnnexCopy[lang][page]);
      expect(html, page).not.toMatch(/PPP Pizzeria|Hochelaga|<form|<input|href="https?:/);
      expect(html, page).not.toContain("$");
      if (["about", "locations", "faq", "contact"].includes(page)) {
        expect(html, page).toContain("6280");
        expect(html, page).toContain("5839");
      }
    }
  });
  it("publishes truthful French metadata and noindex only for unavailable annexes", () => {
    for (const page of pages) {
      const head = tacoAnnexHead(page, "https://tacomontreal.ca");
      expect(head.links[0]?.href).toMatch(/^https:\/\/tacomontreal\.ca\//);
      expect(head.meta.some(m => m.name === "robots" && m.content === "noindex")).toBe(["account", "gift", "checkout", "offers", "rewards"].includes(page));
      expect(JSON.stringify(head)).not.toContain("PPP");
    }
    expect(tacoAnnexHead("checkout", "https://tacomontreal.ca", "/order").links[0]?.href).toBe("https://tacomontreal.ca/order");
  });
});
