/**
 * Registre des destinations externes. Les URL héritées de PPP (réseaux, marketplaces, annuaires) sont vidées : aucune URL Taco vérifiée n'est connue (ne rien inventer).
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    orderingUrl: "",
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
  {
    id: "doordash",
    name: "DoorDash",
    orderingUrl: "",
    supportUrl: "https://help.doordash.com/en-ca/consumers",
    trackingUrl: "https://www.doordash.com/orders/",
    logo: "/brands/doordash.svg",
    labelEn: "Order on DoorDash",
    labelFr: "Commander sur DoorDash",
  },
  {
    id: "skip",
    name: "SkipTheDishes",
    orderingUrl: "",
    supportUrl: "https://www.skipthedishes.com/contact-us",
    trackingUrl: "https://www.skipthedishes.com/account/orders",
    logo: "/brands/skip.svg",
    labelEn: "Order on Skip",
    labelFr: "Commander sur Skip",
  },
];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: orderingChannels[0]!.orderingUrl,
    doorDash: orderingChannels[1]!.orderingUrl,
    skip: orderingChannels[2]!.orderingUrl,
  },
  social: {
    facebook: "",
    facebookNdg: "",
    instagram: "",
    tiktok: "",
    x: "",
  },
  discovery: {
    google: "",
    birdeye: "",
    restoEnLigne: "",
  },
  /**
   * Owner-supplied URLs that describe older Montréal-Nord / Hochelaga
   * identities. Retained on purpose, never shown as NDG ordering or NDG truth.
   */
  legacy: {
    yelpMontrealNord: "",
    trustindexMontrealNord: "",
    tripadvisorLegacy: "",
    tooGoodToGoMontrealNord: "",
    orderOnlineHochelaga: "",
    setmoreMontrealNord: "",
  },
} as const;

/** Brand social profiles safe to publish in NDG structured data. */
export const currentBrandSameAs = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
];
