import { describe, expect, it } from "vitest";
import data from "@/data/taco-master-v3.review.json";
import { BRANDS, brandDishIds } from "@/config/brands";
describe("Taco master v3 review catalogue", () => {
  it("has exactly 18 unique source and Clover IDs", () => {
    expect(data.items).toHaveLength(18);
    expect(new Set(data.items.map(x => x.id)).size).toBe(18);
    expect(new Set(data.items.map(x => x.cloverItemId)).size).toBe(18);
    expect(data.items.every(x => x.masterBaseVerified)).toBe(true);
  });
  it.each(data.items)("checks channel prices for $id", x => {
    expect(x.pickupPriceCents).toBe(Math.round(x.basePriceCents * 115 / 100));
    expect(x.deliveryPriceCents).toBe(Math.round(x.basePriceCents * 120 / 100));
    expect(x.masterModifierGroups.every(g => Object.hasOwn(data.masterModifierGroups,g))).toBe(true);
  });
  it("matches the Taco brand allowlist exactly", () => {
    const taco = BRANDS.find(b => b.id === "tacomontreal")!;
    expect([...brandDishIds(taco)].sort()).toEqual(data.items.map(x => x.cloverItemId).sort());
  });
});
