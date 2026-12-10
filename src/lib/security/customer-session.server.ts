import { currentBrandId } from "@/lib/brand/current";
import type { CustomerSessionView } from "./takatak-auth.functions";

export async function readCustomerSession(): Promise<CustomerSessionView> {
    if (currentBrandId() === "tacomontreal") return { available: false, customer: null };
    const { currentTakatakCustomer, takatakAuthConfigured } = await import("./takatak-auth.server");
    const customer = currentTakatakCustomer();
    return {
      available: takatakAuthConfigured(),
      customer: customer
        ? { name: customer.name, email: customer.email, phone: customer.phone }
        : null,
    };
}
