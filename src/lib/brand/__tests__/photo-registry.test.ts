import { describe, expect, it } from "vitest";
import { registeredPhotoIds } from "../../../../scripts/clover/photo-registry";
describe("incremental photo registry", () => {
  it("preserves existing pairs when one new pair arrives", () => {
    const ids = ["OLD", "NEW"];
    const files = new Set(["OLD-1200.webp", "OLD-400.webp", "NEW-1200.webp", "NEW-400.webp"]);
    expect(registeredPhotoIds(ids, files)).toEqual(["NEW", "OLD"]);
  });
  it("rejects incomplete pairs and unknown IDs", () => {
    expect(registeredPhotoIds(["OLD", "NEW"], new Set(["OLD-1200.webp", "OLD-400.webp", "NEW-400.webp", "UNKNOWN-1200.webp", "UNKNOWN-400.webp"]))).toEqual(["OLD"]);
  });
});
