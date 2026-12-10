import { describe, expect, it } from "vitest";
import { Route as Catalog } from "@/routes/api/mobile/v1/catalog";
import { Route as Place } from "@/routes/api/mobile/v1/orders/place";
import { Route as Check } from "@/routes/api/mobile/v1/orders/check";
import { Route as Status } from "@/routes/api/mobile/v1/orders/status";
import { Route as Cancel } from "@/routes/api/mobile/v1/orders/cancel";

describe("pending Taco mobile API isolation", () => {
  it.each([
    ["catalog", "GET", Catalog],
    ["orders/place", "POST", Place],
    ["orders/check", "POST", Check],
    ["orders/status", "POST", Status],
    ["orders/cancel", "POST", Cancel],
  ] as const)("denies %s before accessing shared data", async (path, method, route) => {
    const options = route.options as unknown as { server: { handlers: Record<string, (args: { request: Request }) => Promise<Response>> } };
    const request = new Request("https://tacomontreal.ca/api/mobile/v1/" + path, {
      method, headers: { "x-forwarded-host": "pppmtl.com" },
      ...(method === "POST" ? { body: "invalid-json" } : {}),
    });
    const result = await options.server.handlers[method]!({ request });
    expect(result.status).toBe(503);
    expect(result.headers.get("cache-control")).toBe("no-store");
    expect(await result.json()).toEqual({ ok: false, error: "provider_unavailable" });
  });
});
