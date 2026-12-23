import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import type { BrandId } from "@/config/brands";
import { locationBySlug } from "@/config/locations";
import { BrandProvider } from "@/context/brand";
import { Route } from "@/routes/locations.$slug";

vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: "fr",
    t: (_english: string, french: string) => french,
  }),
}));
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

const location = locationBySlug("saint-leonard")!;
const Page = Route.options.component!;

function renderLocation(brandId: BrandId) {
  const loader = vi.spyOn(Route, "useLoaderData").mockReturnValue(location);
  try {
    return renderToStaticMarkup(
      <BrandProvider brandId={brandId}>
        <Page />
      </BrandProvider>,
    );
  } finally {
    loader.mockRestore();
  }
}

describe("Saint-Léonard delivery links", () => {
  beforeAll(async () => {
    await Page.preload?.();
  });

  it("keeps Taco's phone and directions without exposing PPP's marketplace listings", () => {
    const html = renderLocation("tacomontreal");
    expect(html).toContain("Appeler le restaurant");
    expect(html).toContain("Itinéraire");
    expect(html).toContain(`href="tel:${location.phone?.e164}"`);
    expect(html).not.toMatch(/uber(?:eats| eats)|doordash/i);
  });

  it("keeps PPP's existing Saint-Léonard marketplace listing", () => {
    const html = renderLocation("ppp");
    expect(html).toContain(location.ordering.uberEats);
    expect(html).toContain("Consulter le menu sur Uber Eats");
  });
});
