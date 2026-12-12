import { describe, expect, it, vi } from "vitest";
import { getBrand } from "@/config/brands";
import { currentBrand, currentOrigin } from "@/lib/brand/current";
import { Route as Sitemap } from "@/routes/sitemap[.]xml";

vi.mock("@/lib/brand/current", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/brand/current")>(),
  currentBrand: vi.fn(),
  currentOrigin: vi.fn(),
}));

const options = Sitemap.options as unknown as {server: {handlers: {GET: () => Promise<Response>}}};
async function urls() {
  const response = await options.server.handlers.GET();
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toContain("application/xml");
  return [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
}

describe("Taco sitemap", () => {
  it("lists only the eight available informational pages, privacy policy included, on the canonical domain", async () => {
    vi.mocked(currentBrand).mockReturnValue(getBrand("tacomontreal"));
    vi.mocked(currentOrigin).mockReturnValue("https://tacomontreal.ca");
    expect(await urls()).toEqual(["/", "/menu", "/locations", "/about", "/support", "/faq", "/phone-order", "/confidentialite"].map(p => "https://tacomontreal.ca" + p));
  });
  it("preserves the PPP sitemap", async () => {
    vi.mocked(currentBrand).mockReturnValue(getBrand("ppp"));
    vi.mocked(currentOrigin).mockReturnValue("https://pppmtl.com");
    const list = await urls();
    expect(list).toContain("https://pppmtl.com/order");
    expect(list).toContain("https://pppmtl.com/gift-cards");
    expect(list).toContain("https://pppmtl.com/marques");
  });
});
