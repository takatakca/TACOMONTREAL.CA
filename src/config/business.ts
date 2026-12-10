/**
 * Canonical customer-facing business record for this PPP website.
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";

export const pppBusiness = {
  // Nom de variable conservé (utilisé dans ~19 fichiers) : les valeurs sont celles de TACOMONTREAL (COMPANY-INFORMATION v3).
  brandName: "Taco Mexican",
  locationName: "Notre Dame de Grace",
  shortLocationName: "NDG",
  displayName: "Taco Mexican (Notre Dame de Grace)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return "6280 Av. Somerled, Montréal, QC H3X 2B6";
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://tacomontreal.ca/",

  // Identifiants Google de Taco NON confirmés (vérification Google en attente, gestes de Matt) : jamais ceux de PPP.
  google: {
    fid: "",
    ludocid: "",
    listingUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Taco Mexican, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    reviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Taco Mexican, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Taco Mexican, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Taco Mexican, 6280 Av. Somerled, Montréal, QC H3X 2B6") +
      "&output=embed",
  },

  /** Aucune note ni fourchette de prix confirmée pour Taco : rien d'inventé. */
  googleProfile: {
    rating: null as number | null,
    reviewCount: null as number | null,
    priceRange: null as string | null,
    lastSyncedAt: null as string | null,
  } satisfies GoogleProfileSnapshot,

  /** 11 h–23 h tous les jours (COMPANY-INFORMATION v3) ; semaine détaillée non saisie. */
  hours: {
    weekly: null,
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** Profils sociaux de Taco : non confirmés (accès en attente de Matt). */
  social: {},

  /** Lien historique PPP Montréal-Nord : n'appartient pas à Taco. */
  legacyExternalMenuUrl: "",
} as const;

/**
 * Only current Taco-brand profiles. Legacy Montréal-Nord directory records are
 * deliberately excluded so NDG structured data stays unambiguous.
 */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.displayName,
    url: pppBusiness.website,
    telephone: pppBusiness.phone.e164,
    priceRange: pppBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Mexican", "Tacos", "Burritos", "Nachos"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pppBusiness.google.listingUrl,
    sameAs: businessSameAs,
    aggregateRating:
      pppBusiness.googleProfile.rating && pppBusiness.googleProfile.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: pppBusiness.googleProfile.rating,
            reviewCount: pppBusiness.googleProfile.reviewCount,
          }
        : undefined,
  };
}
