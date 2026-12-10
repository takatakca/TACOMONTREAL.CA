import { describe, expect, it, vi } from "vitest";
import { isRedirect } from "@tanstack/react-router";
import { currentBrandId } from "@/lib/brand/current";
import { Route as SignIn } from "@/routes/account_.sign-in";
import { Route as SignUp } from "@/routes/account_.sign-up";
import { Route as Reset } from "@/routes/account_.forgot-password";
import { Route as Orders } from "@/routes/orders";
import { Route as SupportOrder } from "@/routes/support.order";
import { Route as Connect } from "@/routes/connect";
import { Route as AroundTheWeb } from "@/routes/around-the-web";
import { Route as Franchise } from "@/routes/franchise";
import { Route as Careers } from "@/routes/careers";
import { Route as Help } from "@/routes/help";
import { Route as Track } from "@/routes/track";
import { Route as Location } from "@/routes/locations.$slug";
import { Route as TakatakStart } from "@/routes/auth.takatak.start";
import { Route as TakatakCallback } from "@/routes/auth.takatak.callback";
import { Route as BmoConnect } from "@/routes/auth.bmo.connect";
import { Route as BmoCallback } from "@/routes/auth.bmo.callback";

vi.mock("@/lib/brand/current", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/brand/current")>(),
  currentBrandId: vi.fn(),
}));

describe("pending Taco account and location isolation", () => {
  it.each([["sign-in", SignIn], ["sign-up", SignUp], ["password reset", Reset], ["legacy location", Location], ["orders", Orders], ["order support", SupportOrder], ["track", Track], ["help", Help], ["connect", Connect], ["around-the-web", AroundTheWeb], ["franchise", Franchise], ["careers", Careers]] as const)("redirects %s only on Taco", (_name, route) => {
    const before = route.options.beforeLoad as unknown as () => unknown;
    vi.mocked(currentBrandId).mockReturnValue("tacomontreal");
    let caught: unknown;
    try { before(); } catch (error) { caught = error; }
    expect(isRedirect(caught)).toBe(true);
    vi.mocked(currentBrandId).mockReturnValue("ppp");
    expect(() => before()).not.toThrow();
  });

  it.each([["takatak/start", TakatakStart], ["takatak/callback", TakatakCallback], ["bmo/connect", BmoConnect], ["bmo/callback", BmoCallback]] as const)("rejects OAuth %s on Taco before provider access", async (path, route) => {
    const options = route.options as unknown as {server: {handlers: {GET: (args: {request: Request}) => Promise<Response>}}};
    const response = await options.server.handlers.GET({request: new Request("https://tacomontreal.ca/auth/" + path, {headers: {"x-forwarded-host": "pppmtl.com"}})});
    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
});
