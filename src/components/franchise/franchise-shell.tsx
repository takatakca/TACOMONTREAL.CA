import type { ReactNode } from "react";
import { useBrand } from "@/context/brand";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { CartPanel } from "@/components/order/cart-panel";
import { TacoHelpBubble } from "@/components/franchise/taco-help-bubble";
import { usePPP } from "@/context/ppp-store";

/** Header, footer and the shared overlays (search, order choices, one cart) around a franchise page. */
export function FranchiseShell({ children }: { children: ReactNode }) {
  const brand = useBrand();
  const { lang } = usePPP();
  // Bottom padding keeps the footer clear of the dock (phones) and of the help bubble (desktop) at the end of every page.
  if (brand.id === "tacomontreal") return <div id="top" className="min-h-screen bg-background pb-16 lg:pb-20"><PPPHeader /><main>{children}</main><PPPFooter /><MobileOrderBar /><TacoHelpBubble brand={brand} lang={lang} /></div>;
  return (
    <div id="top" className="min-h-screen bg-background">
      <PPPHeader />
      <main>{children}</main>
      <PPPFooter />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      <CartPanel />
    </div>
  );
}
