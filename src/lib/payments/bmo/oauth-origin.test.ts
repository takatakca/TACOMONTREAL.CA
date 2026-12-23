import { afterEach, describe, expect, it, vi } from "vitest";
import { bmoRedirectUri } from "./oauth.server";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("BMO OAuth callback origin", () => {
  it.each([undefined, "", "   "])("uses Taco when PUBLIC_SITE_URL is %s", (value) => {
    vi.stubEnv("PUBLIC_SITE_URL", value);
    expect(bmoRedirectUri()).toBe("https://tacomontreal.ca/auth/bmo/callback");
  });

  it("preserves a configured deployment origin and removes trailing slashes", () => {
    vi.stubEnv("PUBLIC_SITE_URL", "https://preview.example.test///");
    expect(bmoRedirectUri()).toBe("https://preview.example.test/auth/bmo/callback");
  });
});
