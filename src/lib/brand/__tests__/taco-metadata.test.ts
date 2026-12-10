import { describe, expect, it } from "vitest";
import { BRANDS } from "@/config/brands";
import { brandSeo, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";
const taco = BRANDS.find(b => b.id === "tacomontreal")!;
describe("Taco pending catalogue metadata", () => {
  it("withholds merchant links even if a historical flag changes", () => {
    const hypothetical = { ...taco, kitchens: taco.kitchens.map(k => ({ ...k, orderLinks: k.orderLinks.map(l => ({ ...l, live: true })) })) };
    const json = JSON.stringify(brandJsonLd(hypothetical));
    expect(json).not.toMatch(/doordash\\.com|ubereats\\.com|clover\\.com/);
  });
  it("does not promise online ordering or expose historical prices", () => {
    expect(brandSeo(taco).description).toContain("temporairement indisponible");
    expect(llmsTxt(taco)).not.toContain("prix en dollars canadiens");
    expect(llmsTxt(taco)).not.toContain("Commande en ligne directe");
    expect(llmsTxt(taco)).toContain("Los pedidos en línea no están disponibles.");
    expect(llmsTxt(taco)).not.toContain("Livraison et cueillette.");
    expect(llmsTxt(taco)).not.toContain("Au menu :");
  });
  it("does not publish offers or order actions", () => {
    const json = JSON.stringify(brandJsonLd(taco));
    expect(json).not.toContain('"@type":"Offer"');
    expect(json).not.toContain('"@type":"OrderAction"');
    expect(json).not.toContain('"priceRange"');
    expect(json).toContain('"inLanguage":["fr-CA","en-CA","es"]');
  });
});
