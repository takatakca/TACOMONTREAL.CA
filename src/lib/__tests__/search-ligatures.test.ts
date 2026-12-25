import { describe, expect, it } from "vitest";

import { highlightParts, normalize, searchMenu } from "../search";

const ids = (q: string) => searchMenu(q, { locationId: null, lang: "fr" }).items.map((i) => i.id);

describe("menu search ligatures", () => {
  it("treats « bœuf » and « boeuf » as the same word", () => {
    expect(normalize("Bœuf")).toBe("boeuf");
    expect(ids("bœuf")).toEqual(ids("boeuf"));
  });

  it("highlights the letters of the original label", () => {
    const marked = highlightParts("Tacos Bœuf", ["boeuf"]).filter((p) => p.match);
    expect(marked.map((p) => p.text)).toEqual(["Bœuf"]);
  });
});
