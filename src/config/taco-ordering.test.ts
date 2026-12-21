import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Route as CatalogRoute } from "@/routes/api/mobile/v1/catalog";
import { Route as PlaceRoute } from "@/routes/api/mobile/v1/orders/place";
import type { PlaceOrderInput } from "@/lib/orders/orders.functions";

const fixture = vi.hoisted(() => ({
  host: "tacomontreal.ca",
  browserNonce: vi.fn(),
  grantOrderAccess: vi.fn(),
  orderAccess: vi.fn(() => true),
  cloverReady: vi.fn(() => true),
  interacReady: vi.fn(() => true),
  deviceScope: vi.fn(() => "fixture"),
  readJson: vi.fn(async () => ({})),
  mobilePlace: vi.fn(async () => ({ ok: false, order: null, token: null, error: null })),
}));

vi.mock("@/lib/brand/current", async () => {
  const { getBrand, resolveBrandId } = await import("@/config/brands");
  return { currentBrand: () => getBrand(resolveBrandId(fixture.host)) };
});
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const builder = {
      inputValidator: () => builder,
      handler: (_rpc: unknown, implementation: unknown) => ({ __executeServer: implementation }),
    };
    return builder;
  },
}));
vi.mock("@/lib/security/order-access.server", () => ({
  checkoutBrowserNonce: fixture.browserNonce,
  grantOrderAccess: fixture.grantOrderAccess,
  orderAccessConfigured: fixture.orderAccess,
}));
vi.mock("@/lib/integration/providers/clover/config.server", () => ({
  cloverCheckoutConfigured: fixture.cloverReady,
}));
vi.mock("@/lib/payments/interac-config.server", () => ({
  interacRequestsEnabled: fixture.interacReady,
}));
vi.mock("@/lib/mobile/mobile-api.server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/mobile/mobile-api.server")>()),
  deviceScope: fixture.deviceScope,
  readJson: fixture.readJson,
}));
vi.mock("@/lib/mobile/mobile-orders.server", () => ({ mobilePlace: fixture.mobilePlace }));
vi.mock("@/lib/orders/order-service", () => {
  throw new Error("This test must not load the order service");
});

type Handler = (context: { request: Request }) => Promise<Response>;
const { GET } = CatalogRoute.options.server?.handlers as unknown as { GET: Handler };
const { POST } = PlaceRoute.options.server?.handlers as unknown as { POST: Handler };

// Invoke the assembled handlers with fixtures rather than sending an HTTP request.
const request = (path: string, method = "GET") =>
  new Request(`https://${fixture.host}${path}`, { method });

describe("Taco direct ordering is disabled", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fixture.host = "tacomontreal.ca";
    fixture.orderAccess.mockReturnValue(true);
    vi.stubGlobal(
      "fetch",
      vi.fn(() => {
        throw new Error("This test must not issue a network request");
      }),
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  it.each(["tacomontreal.ca", "www.tacomontreal.ca"])(
    "disables native checkout and refuses to start an order on %s",
    async (host) => {
      fixture.host = host;

      const catalogue = await GET({ request: request("/api/mobile/v1/catalog") });
      expect(catalogue.status).toBe(200);
      expect(await catalogue.json()).toMatchObject({
        checkout: { onlineOrdering: false, card: false, interac: false },
      });
      const order = await POST({ request: request("/api/mobile/v1/orders/place", "POST") });
      expect(order.status).toBe(200);
      expect(await order.json()).toMatchObject({
        ok: false,
        order: null,
        token: null,
        error: { code: "provider_unavailable" },
      });
      expect(fixture.orderAccess).not.toHaveBeenCalled();
      expect(fixture.cloverReady).not.toHaveBeenCalled();
      expect(fixture.interacReady).not.toHaveBeenCalled();
      expect(fixture.deviceScope).not.toHaveBeenCalled();
      expect(fixture.readJson).not.toHaveBeenCalled();
      expect(fixture.mobilePlace).not.toHaveBeenCalled();
    },
  );

  it("keeps the native PPP response and handler dispatch", async () => {
    fixture.host = "pppmtl.com";

    const catalogue = await GET({ request: request("/api/mobile/v1/catalog") });
    expect(await catalogue.json()).toMatchObject({
      checkout: { onlineOrdering: true, card: true, interac: true },
    });
    await POST({ request: request("/api/mobile/v1/orders/place", "POST") });
    expect(fixture.mobilePlace).toHaveBeenCalledWith({}, "fixture");
  });

  it("refuses Taco browser placement before order access or receipt state", async () => {
    // The caller bundle contains an RPC stub. Load the compiled provider handler and invoke it locally.
    const { placeOrder_createServerFn_handler: placeOrder } = await vi.importActual<{
      placeOrder_createServerFn_handler: (input: { data: PlaceOrderInput }) => Promise<unknown>;
    }>("@/lib/orders/orders.functions.ts?tss-serverfn-split");
    const data = {} as PlaceOrderInput;
    const result = await placeOrder({ data });
    expect(result).toMatchObject({
      ok: false,
      order: null,
      error: { code: "provider_unavailable" },
    });
    expect(fixture.orderAccess).not.toHaveBeenCalled();

    fixture.host = "pppmtl.com";
    fixture.orderAccess.mockReturnValue(false);
    expect(await placeOrder({ data })).toEqual(result);
    expect(fixture.orderAccess).toHaveBeenCalledOnce();
    expect(fixture.browserNonce).not.toHaveBeenCalled();
    expect(fixture.grantOrderAccess).not.toHaveBeenCalled();
  });
});
