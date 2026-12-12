import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { TacoHelpBubble } from "@/components/franchise/taco-help-bubble";
import { TacoPrivacyContent } from "@/components/franchise/taco-privacy-page";
import {
  tacoPrivacyContact,
  tacoPrivacyCopy,
  tacoPrivacyHead,
  TACO_PRIVACY_PATH,
} from "@/lib/brand/taco-privacy";

const langs = ["fr", "en", "es"] as const;
const company = readFileSync(
  new URL("../../../../COMPANY-INFORMATION.md", import.meta.url),
  "utf8",
);

describe("Taco Law 25 privacy policy", () => {
  it("names the privacy officer and contact details recorded in COMPANY-INFORMATION.md", () => {
    expect(company).toContain("| Président | Pierre Lévesque");
    expect(company).toContain("**Quadro Holdings Ltée**");
    expect(company).toContain("5837 rue Jean-Talon E, Montréal (Québec) H1S 1M4");
    expect(company).toContain("| Courriel maître du groupe | " + tacoPrivacyContact.email + " |");
    expect(tacoPrivacyContact.officer).toBe("Pierre Lévesque");
    expect(tacoPrivacyContact.phone.e164).toBe("+14509994999");
  });

  it.each(langs)(
    "renders the full policy in %s with the same sections, contact links and complaint route",
    (lang) => {
      const html = renderToStaticMarkup(createElement(TacoPrivacyContent, { lang }));
      const copy = tacoPrivacyCopy[lang];
      expect(html).toContain('lang="' + lang + '"');
      expect(html).toContain("Taco Montréal — " + copy.title);
      expect(html).toContain("Pierre Lévesque");
      expect(html).toContain('href="mailto:takatak.ca@gmail.com"');
      expect(html).toContain('href="tel:+14509994999"');
      expect(html).toContain('href="https://www.cai.gouv.qc.ca/"');
      expect(html).toContain('dateTime="2026-12-12"');
      for (const section of copy.sections) expect(html).toContain(section.heading);
      expect(copy.sections.map((s) => s.id)).toEqual(tacoPrivacyCopy.fr.sections.map((s) => s.id));
      expect(html).not.toMatch(/PPP|Pizzeria|Hochelaga|MontrealHub|<form|<input|\$/);
    },
  );

  it("states only processing that the site performs today", () => {
    for (const lang of langs) {
      const text = JSON.stringify(tacoPrivacyCopy[lang]);
      // Fonts are self-hosted; the only Google mention left is the mail service in the contact section.
      expect(
        text.replace(/fournie par Google|provided by Google|lo proporciona Google/, ""),
      ).not.toContain("Google");
      expect(text).toMatch(
        /aucune requête à des tiers|no request to third parties|ninguna solicitud a terceros/,
      );
      expect(text).toMatch(/30 (jours|days|días)/);
      expect(text).not.toMatch(/Clover|Stripe|analytics|Analytics|newsletter|infolettre/);
    }
  });

  it("publishes indexable French metadata on the canonical privacy URL", () => {
    const head = tacoPrivacyHead("https://tacomontreal.ca");
    expect(head.links).toEqual([
      { rel: "canonical", href: "https://tacomontreal.ca" + TACO_PRIVACY_PATH },
    ]);
    expect(head.meta[0]).toEqual({ title: "Taco Montréal — Politique de confidentialité" });
    expect(head.meta.some((m) => "name" in m && m.name === "robots")).toBe(false);
  });
});

describe("Taco help bubble", () => {
  it.each([
    ["fr", "Aide"],
    ["en", "Help"],
    ["es", "Ayuda"],
  ] as const)("renders a closed, labelled %s button in the bottom-right corner", (lang, label) => {
    const html = renderToStaticMarkup(
      createElement(TacoHelpBubble, { brand: getBrand("tacomontreal"), lang }),
    );
    expect(html).toContain('aria-label="' + label + '"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("fixed bottom-1 right-2");
    expect(html).not.toContain('role="dialog"');
  });
});
