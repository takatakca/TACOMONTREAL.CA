import { describe, expect, it, vi } from "vitest";
import { isNotFound, isRedirect } from "@tanstack/react-router";
import { currentBrandId } from "@/lib/brand/current";
import { brandsInKitchen } from "@/lib/brand/facts";
import { Route as BrandPage } from "@/routes/marques.$brandId";
import { Route as KitchenPage } from "@/routes/marques.index";

vi.mock("@/lib/brand/current", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/brand/current")>(),
  currentBrandId: vi.fn(),
}));

const detail = BrandPage.options.beforeLoad as unknown as (args: {params: {brandId: string}}) => unknown;
const index = KitchenPage.options.beforeLoad as unknown as () => unknown;

function thrown(fn: () => unknown): unknown {
  try { fn(); } catch (error) { return error; }
  throw new Error("Expected navigation to be rejected");
}

describe("Taco cross-brand routing", () => {
  it("rejects other brand stores on Taco, including PPP", () => {
    vi.mocked(currentBrandId).mockReturnValue("tacomontreal");
    for (const brandId of ["ppp", "ooeuf"]) {
      expect(isNotFound(thrown(() => detail({params: {brandId}})))).toBe(true);
    }
  });
  it("allows Taco's own store and redirects the shared kitchen list", () => {
    vi.mocked(currentBrandId).mockReturnValue("tacomontreal");
    expect(() => detail({params: {brandId: "tacomontreal"}})).not.toThrow();
    expect(isRedirect(thrown(index))).toBe(true);
  });
  it("preserves the group store routes on PPP", () => {
    vi.mocked(currentBrandId).mockReturnValue("ppp");
    expect(() => detail({params: {brandId: "ooeuf"}})).not.toThrow();
    expect(() => index()).not.toThrow();
  });
});

describe("Taco kitchen brand scope (PR #4 reconciliation)", () => {
  it("returns only Taco in the two authorized kitchens", () => {
    for (const kitchen of ["ndg", "st-leonard"] as const) {
      expect(brandsInKitchen(kitchen, "tacomontreal").map((brand) => brand.id)).toEqual(["tacomontreal"]);
    }
  });
  it("does not expose Taco or other brands for the excluded Hochelaga kitchen", () => {
    expect(brandsInKitchen("hochelaga", "tacomontreal")).toEqual([]);
  });
  it("keeps the historical shared-kitchen list for PPP and other domains", () => {
    const historical = brandsInKitchen("ndg");
    expect(historical.some((brand) => brand.id === "ppp")).toBe(true);
    expect(brandsInKitchen("ndg", "ppp")).toEqual(historical);
    expect(brandsInKitchen("ndg", "ooeuf")).toEqual(historical);
  });
});
