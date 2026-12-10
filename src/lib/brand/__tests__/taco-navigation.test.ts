import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BrandProvider } from "@/context/brand";
import { PPPProvider } from "@/context/ppp-store";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { brandPhone, getBrand } from "@/config/brands";

function render(Page: ComponentType) {
  return renderToStaticMarkup(createElement(BrandProvider, {
    brandId: "tacomontreal",
    children: createElement(PPPProvider, { children: createElement(Page) }),
  }));
}

describe("Taco shared navigation markup", () => {
  it("mounts the mobile dock with the storefront shell", () => {
    const html = render(() => createElement(FranchiseShell, {children: createElement("p", null, "Store fixture")}));
    expect(html).toContain("Store fixture");
    expect(html).toContain("bottom-0");
    expect(html).toContain("Taco Montréal");
    expect(html).not.toContain('href="/order"');
    expect(html).not.toContain('href="/gift-cards"');
    expect(html).not.toContain("<form");
  });
  it.each([["header", PPPHeader], ["mobile dock", MobileOrderBar]] as const)("renders informational links in %s", (name, Page) => {
    const html = render(Page);
    for (const path of ["/menu", "/locations", "/support"]) {
      expect(html).toContain('href="' + path + '"');
    }
    for (const path of ["/order", "/checkout", "/account", "/gift-cards", "/marques", "/offers", "/rewards"]) {
      expect(html).not.toContain('href="' + path + '"');
    }
    expect(html).not.toContain("PPP Pizzeria");
    if (name === "header") {
      expect(html).toContain("Taco Montréal");
      for (const lang of ["fr", "en", "es"]) expect(html).toMatch(new RegExp('lang="' + lang + '(?:-[A-Za-z]+)?"'));
    }
  });
  it("renders only approved Taco addresses and contact in footer", () => {
    const html = render(PPPFooter);
    expect(html).toContain("Taco Montréal");
    expect(html).toContain("6280");
    expect(html).toContain("5839");
    expect(html).toContain("tel:" + brandPhone(getBrand("tacomontreal")).e164);
    for (const path of ["/locations", "/support", "/faq", "/about"]) expect(html).toContain('href="' + path + '"');
    for (const path of ["/order", "/checkout", "/gift-cards", "/marques"]) expect(html).not.toContain('href="' + path + '"');
    expect(html).not.toMatch(/Hochelaga|PPP Pizzeria|ppp-pizzeria-logo\.png/);
  });
});
