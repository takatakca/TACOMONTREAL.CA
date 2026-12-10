import { describe, expect, it, vi } from "vitest";
import { createHmac } from "node:crypto";
import { adminRequestAuthorized } from "../admin.server";
import { resolveBrandId } from "@/config/brands";
import { Route as Bmo } from "@/routes/api/public/webhooks/bmo";
import { Route as Clover } from "@/routes/api/public/webhooks/clover";
import { Route as DoorDash } from "@/routes/api/public/webhooks/doordash";
import { Route as Provider } from "@/routes/api/public/webhooks/provider";
import { Route as Uber } from "@/routes/api/public/webhooks/uber";

import { Route as CloverMenu } from "@/routes/api/public/clover-menu";

describe("Taco tenant isolation", () => {
  it("blocks shared Clover inventory on Taco even with forwarded PPP host", async () => {
    const options = CloverMenu.options as unknown as {server: {handlers: {GET: (args: {request: Request}) => Promise<Response>}}};
    const response = await options.server.handlers.GET({request: new Request("https://tacomontreal.ca/api/public/clover-menu", {headers: {"x-forwarded-host":"pppmtl.com"}})});
    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.text()).toBe("Live Clover menu unavailable");
  });
  it("rejects a valid PPP admin cookie on Taco even with forwarded PPP host", () => {
    const signing = "test-signing-secret-at-least-32-characters";
    vi.stubEnv("PPP_ADMIN_ACCESS_TOKEN", "test-access-secret-at-least-32-characters");
    vi.stubEnv("PPP_ADMIN_SESSION_SECRET", signing);
    try {
      const payload = Math.floor(Date.now()/1000 + 60) + "." + "a".repeat(32);
      const cookie = "ppp_admin_session=" + payload + "." + createHmac("sha256", signing).update(payload).digest("hex");
      expect(adminRequestAuthorized(new Request("https://tacomontreal.ca/admin/orders", {headers: {cookie, "x-forwarded-host":"pppmtl.com"}}))).toBe(false);
      expect(adminRequestAuthorized(new Request("https://pppmtl.com/admin/orders", {headers: {cookie}}))).toBe(true);
    } finally { vi.unstubAllEnvs(); }
  });
  it("resolves the canonical Taco host", () => {
    expect(resolveBrandId("tacomontreal.ca")).toBe("tacomontreal");
  });
  it.each([["bmo", Bmo], ["clover", Clover], ["doordash", DoorDash], ["provider", Provider], ["uber", Uber]] as const)("rejects %s before parsing the body", async (name, route) => {
    const options = route.options as unknown as {server: {handlers: {POST: (args: {request: Request}) => Promise<Response>}}};
    const response = await options.server.handlers.POST({request: new Request("https://tacomontreal.ca/api/public/webhooks/" + name, {method:"POST", body:"invalid-json", headers:{"x-forwarded-host":"pppmtl.com"}})});
    expect(response.status).toBe(503);
  });
});
