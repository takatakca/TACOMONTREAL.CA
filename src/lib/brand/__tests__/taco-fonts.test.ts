import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { getBrand } from "@/config/brands";
import { currentBrand, currentIsPreview } from "@/lib/brand/current";
import { TACO_FONT_FILES, tacoFontFaceCss } from "@/lib/brand/taco-fonts";
import { Route as Root } from "@/routes/__root";

vi.mock("@/lib/brand/current", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/brand/current")>()),
  currentBrand: vi.fn(),
  currentIsPreview: vi.fn(() => false),
}));

type Head = { links: { rel: string; href: string }[]; styles?: { children: string }[] };
const head = () => (Root.options.head as unknown as () => Head)();

describe("Taco self-hosted fonts", () => {
  it("ships every declared WOFF2 file and the OFL licences", () => {
    for (const font of TACO_FONT_FILES) {
      const file = new URL("../../../../public" + font.href, import.meta.url);
      expect(existsSync(file), font.href).toBe(true);
      expect(readFileSync(file).subarray(0, 4).toString("latin1")).toBe("wOF2");
    }
    for (const licence of ["OFL-Anton.txt", "OFL-Barlow.txt"])
      expect(
        readFileSync(new URL("../../../../public/fonts/taco/" + licence, import.meta.url), "utf8"),
      ).toContain("SIL Open Font License, Version 1.1");
    expect(tacoFontFaceCss().match(/@font-face/g)).toHaveLength(6);
  });

  it("loads no Google resource on the Taco host and keeps other franchises unchanged", () => {
    vi.mocked(currentIsPreview).mockReturnValue(false);
    vi.mocked(currentBrand).mockReturnValue(getBrand("tacomontreal"));
    const taco = head();
    expect(JSON.stringify(taco)).not.toMatch(/googleapis|gstatic/);
    expect(taco.links.filter((l) => l.rel === "preload").map((l) => l.href)).toEqual([
      TACO_FONT_FILES[0].href,
      TACO_FONT_FILES[1].href,
    ]);
    expect(taco.styles?.[0]?.children).toContain('font-family:"Anton"');

    for (const id of ["ooeuf", "ppp"] as const) {
      vi.mocked(currentBrand).mockReturnValue(getBrand(id));
      expect(JSON.stringify(head()), id).toContain("fonts.googleapis.com");
    }
  });
});
