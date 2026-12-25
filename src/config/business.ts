/**
 * Canonical customer-facing business record for this O'Crêpe website.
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

const ADDRESS_LINE = "6284 Av. Somerled, Montréal, QC H3X 2B6";

export const pppBusiness = {
  brandName: "O'Crêpe",
  locationName: "Notre Dame de Grace",
  shortLocationName: "NDG",
  displayName: "O'Crêpe (Notre Dame de Grace)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6284 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return ADDRESS_LINE;
    },
  },

  phone: {
    display: "450-999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Contact email (Matt's directive). */
  email: "ocrepe.ca@gmail.com",

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://ocrepe.ca/",

  /**
   * O'Crêpe's Google Business Profile has not been confirmed yet (BLOCKERS.md): no place id, no listing URL. Directions
   * and the map embed use the street address only. Nothing here comes from another brand's listing.
   */
  google: {
    fid: null as string | null,
    ludocid: null as string | null,
    listingUrl: null as string | null,
    reviewsUrl: null as string | null,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(`O'Crêpe, ${ADDRESS_LINE}`),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent(`O'Crêpe, ${ADDRESS_LINE}`) +
      "&output=embed",
  },

  /** No rating or review count is published until O'Crêpe's own Google listing is read. */
  googleProfile: {
    rating: null,
    reviewCount: null,
    priceRange: null,
    lastSyncedAt: null,
  } as GoogleProfileSnapshot,

  hours: {
    weekly: {
      monday: [{ opens: "11:00", closes: "23:00" }],
      tuesday: [{ opens: "11:00", closes: "23:00" }],
      wednesday: [{ opens: "11:00", closes: "23:00" }],
      thursday: [{ opens: "11:00", closes: "23:00" }],
      friday: [{ opens: "11:00", closes: "23:00" }],
      saturday: [{ opens: "11:00", closes: "23:00" }],
      sunday: [{ opens: "11:00", closes: "23:00" }],
    },
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  /** Services offered by the restaurant itself (no third-party listing claims). */
  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** No O'Crêpe social account is confirmed yet (BLOCKERS.md); never reuse another brand's. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
  },

  /** No legacy external menu for O'Crêpe. */
  legacyExternalMenuUrl: null as string | null,
} as const;

/**
 * Only current OCR-brand profiles. Legacy Montréal-Nord directory records are
 * deliberately excluded so NDG structured data stays unambiguous.
 */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function brandEmailLink(subject: string) {
  return `mailto:${pppBusiness.email}?subject=${encodeURIComponent(subject)}`;
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.displayName,
    url: pppBusiness.website,
    telephone: pppBusiness.phone.e164,
    email: pppBusiness.email,
    priceRange: pppBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Crêpes", "Waffles", "Desserts"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pppBusiness.google.listingUrl ?? undefined,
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
