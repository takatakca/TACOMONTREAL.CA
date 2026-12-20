import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { isNotFound } from "@tanstack/react-router";
import { Route } from "@/routes/locations.index";
import { Route as ContactRoute } from "@/routes/contact";
import { Route as LocationDetailRoute } from "@/routes/locations.$slug";
import { restaurantLocations } from "@/config/locations";
import { locations72 } from "@/config/locations-72";

vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({
    to,
    params,
    children,
  }: {
    to: string;
    params?: { slug: string };
    children: ReactNode;
  }) => <a href={params ? `/locations/${params.slug}` : to}>{children}</a>,
}));

const locale = vi.hoisted(() => ({ index: 0 }));
const storefront = vi.hoisted(() => ({ id: "ppp", selectedSlug: "ndg" }));
vi.mock("@/context/brand", () => ({ useBrand: () => ({ id: storefront.id }) }));
vi.mock("@/lib/brand/current", () => ({ currentBrandId: () => storefront.id }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: ["en", "fr", "es"][locale.index],
    t: (...values: string[]) => values[locale.index],
  }),
  useSelectedRestaurantLocation: () =>
    restaurantLocations.find((location) => location.slug === storefront.selectedSlug),
}));

describe("PPP location directory", () => {
  const Page = Route.options.component!;
  const Contact = ContactRoute.options.component!;
  beforeAll(async () => {
    await Page.preload?.();
    await Contact.preload?.();
  });

  it("only names operating restaurants in search and sharing descriptions", () => {
    const head = Route.options.head as () => {
      meta: Array<{ name?: string; property?: string; content?: string }>;
    };
    const descriptions = head().meta.filter(
      (entry) => entry.name === "description" || entry.property === "og:description",
    );
    expect(descriptions).toHaveLength(2);
    for (const { content } of descriptions) {
      expect(content).toContain("Notre-Dame-de-Grâce");
      expect(content).toContain("Saint-Léonard");
      expect(content).not.toMatch(/Sainte-Catherine|Hochelaga|Montréal-Nord|open now/i);
    }
  });

  it("keeps the PPP Hochelaga storefront out of the Taco index and direct route", () => {
    const loadLocation = LocationDetailRoute.options.loader as (input: {
      params: { slug: string };
    }) => (typeof restaurantLocations)[number];
    const hochelaga = { params: { slug: "sainte-catherine" } };

    storefront.id = "tacomontreal";
    try {
      const html = renderToStaticMarkup(<Page />);
      expect(html).not.toContain('href="/locations/sainte-catherine"');
      expect(html).toContain('href="/locations/ndg"');
      expect(html).toContain('href="/locations/saint-leonard"');
      let failure: unknown;
      try {
        loadLocation(hochelaga);
      } catch (error) {
        failure = error;
      }
      expect(isNotFound(failure)).toBe(true);
    } finally {
      storefront.id = "ppp";
    }

    expect(renderToStaticMarkup(<Page />)).toContain('href="/locations/sainte-catherine"');
    expect(loadLocation(hochelaga)).toBe(
      restaurantLocations.find((location) => location.slug === "sainte-catherine"),
    );
  });

  it("replaces a saved Hochelaga selection with an approved option in Taco contact", () => {
    storefront.selectedSlug = "sainte-catherine";
    storefront.id = "tacomontreal";
    try {
      const taco = renderToStaticMarkup(<Contact />);
      expect(taco).not.toContain("Hochelaga");
      expect(taco).not.toContain("3583 Rue Sainte-Catherine E");
      expect(taco).toContain("6280 Av. Somerled");
      expect(taco).toContain("Saint-Léonard");

      storefront.id = "ppp";
      const ppp = renderToStaticMarkup(<Contact />);
      expect(ppp).toContain("Hochelaga");
      expect(ppp).toContain("3583 Rue Sainte-Catherine E");
    } finally {
      storefront.id = "ppp";
      storefront.selectedSlug = "ndg";
    }
  });

  it.each([
    [0, "Temporarily closed", "Closed", "Opening soon"],
    [1, "Fermé temporairement", "Fermé", "Ouverture prévue"],
    [2, "Cerrado temporalmente", "Cerrado", "Próxima apertura"],
  ] as const)(
    "distinguishes every store and contact in locale %i",
    (index, paused, closed, planned) => {
      locale.index = index;
      const html = renderToStaticMarkup(<Page />);
      const cards = html.match(/<li\b.*?<\/li>/g) ?? [];
      expect(cards).toHaveLength(restaurantLocations.length + locations72.length);
      expect(html).toContain(["the next day", "le lendemain", "del día siguiente"][index]);
      expect(html).not.toMatch(/open now|ouvert maintenant|abierto ahora/i);
      for (const location of restaurantLocations) {
        const card = cards.find((item) => item.includes(`href="/locations/${location.slug}"`));
        expect(card).toContain(`— ${location.neighborhood}`);
        if (location.lifecycleStatus === "open" && location.phone) {
          expect(card).toContain(`href="tel:${location.phone.e164}"`);
        } else {
          expect(card).not.toContain("tel:");
        }
        if (location.lifecycleStatus === "temporarily_closed")
          expect(card).toContain(`>${paused}<`);
        if (location.lifecycleStatus === "closed") expect(card).toContain(`>${closed}<`);
        if (location.lifecycleStatus === "coming_soon") expect(card).toContain(`>${planned}<`);
      }
    },
  );
});
