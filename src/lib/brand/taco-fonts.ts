/**
 * Taco Montréal serves its two OFL fonts (Anton, Barlow; latin subsets from @fontsource 5.3.1,
 * licences in public/fonts/taco) from its own origin, so no visitor request reaches Google (Law 25).
 */
const BASE = "/fonts/taco/";

export const TACO_FONT_FILES = [
  { family: "Anton", weight: 400, href: BASE + "anton-latin-400-normal.woff2" },
  { family: "Barlow", weight: 400, href: BASE + "barlow-latin-400-normal.woff2" },
  { family: "Barlow", weight: 500, href: BASE + "barlow-latin-500-normal.woff2" },
  { family: "Barlow", weight: 600, href: BASE + "barlow-latin-600-normal.woff2" },
  { family: "Barlow", weight: 700, href: BASE + "barlow-latin-700-normal.woff2" },
  { family: "Barlow", weight: 800, href: BASE + "barlow-latin-800-normal.woff2" },
] as const;

export function tacoFontFaceCss() {
  return TACO_FONT_FILES.map(
    (font) =>
      `@font-face{font-family:"${font.family}";font-style:normal;font-weight:${font.weight};font-display:swap;src:url("${font.href}") format("woff2")}`,
  ).join("");
}

/** Preload the display face and the body text weight; the other weights load on first use. */
export const tacoFontPreloads = [TACO_FONT_FILES[0], TACO_FONT_FILES[1]].map((font) => ({
  rel: "preload",
  as: "font",
  type: "font/woff2",
  href: font.href,
  crossOrigin: "anonymous" as const,
}));
