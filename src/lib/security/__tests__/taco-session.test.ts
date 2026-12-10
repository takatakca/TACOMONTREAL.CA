import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  brand: vi.fn(),
  customer: vi.fn(),
  configured: vi.fn(),
}));

vi.mock("@/lib/brand/current", () => ({ currentBrandId: mocks.brand }));
vi.mock("../takatak-auth.server", () => ({
  currentTakatakCustomer: mocks.customer,
  takatakAuthConfigured: mocks.configured,
}));

import { readCustomerSession as read } from "../customer-session.server";

describe("Taco session isolation", () => {
  it("does not read a shared customer or provider configuration on Taco", async () => {
    mocks.brand.mockReturnValue("tacomontreal");
    expect(await read()).toEqual({ available: false, customer: null });
    expect(mocks.customer).not.toHaveBeenCalled();
    expect(mocks.configured).not.toHaveBeenCalled();
  });
  it("preserves the existing PPP session projection", async () => {
    mocks.brand.mockReturnValue("ppp");
    mocks.configured.mockReturnValue(true);
    mocks.customer.mockReturnValue({ sub: "fixture", name: "Test", email: "test@example.test", phone: null });
    expect(await read()).toEqual({ available: true, customer: { name: "Test", email: "test@example.test", phone: null } });
  });
});
