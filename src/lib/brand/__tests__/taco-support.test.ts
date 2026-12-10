import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BrandProvider } from "@/context/brand";
import { PPPProvider } from "@/context/ppp-store";
import { TacoAnnexContent } from "@/components/franchise/taco-annex-page";
import { brandPhone, getBrand } from "@/config/brands";
import { SupportIndexPage } from "@/routes/support.index";
import { PhoneOrderPage as PhoneOrder } from "@/routes/phone-order";
import { FaqPage as Faq } from "@/routes/faq";

describe("Taco support rendering", () => {
  it.each([["phone order", PhoneOrder], ["FAQ", Faq]] as const)("renders %s without PPP forms", (_name, Page) => {
    const html = renderToStaticMarkup(createElement(BrandProvider, {brandId: "tacomontreal", children: createElement(PPPProvider, { children: createElement(Page) })}));
    expect(html).toContain("Taco Montréal");
    expect(html).not.toContain("PPP");
    expect(html).not.toContain("<form");
    expect(html).not.toContain("<input");
  });
  it("renders brand contact and honest tracking status, without PPP forms", () => {
    const Page = SupportIndexPage;
    const html = renderToStaticMarkup(createElement(BrandProvider, {
      brandId: "tacomontreal", children: createElement(PPPProvider, { children: createElement(Page) }),
    }));
    expect(html).toContain("Taco Montréal");
    expect(html).toContain("Le suivi en ligne n’est pas encore disponible.");
    for (const [lang, message] of [["en", "Online order tracking is not yet available"], ["es", "El seguimiento en línea"]] as const) {
      const translated = renderToStaticMarkup(createElement(TacoAnnexContent, { page: "support", brand: getBrand("tacomontreal"), lang }));
      expect(translated).toContain(message);
      expect(translated).toContain("tel:" + brandPhone(getBrand("tacomontreal")).e164);
      expect(translated).not.toContain("<form");
    }
    expect(html).toContain("tel:" + brandPhone(getBrand("tacomontreal")).e164);
    expect(html).toContain('href="/locations"');
    expect(html).not.toContain("PPP");
    expect(html).not.toContain("<form");
    expect(html).not.toContain("<input");
  });
});
