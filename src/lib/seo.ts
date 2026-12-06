import { BRAND, HOURS, LOCATIONS, PHONE } from "../config/business.ts";

/** Schema.org : une organisation mère (nom public) et un Restaurant par emplacement. */
export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BRAND.url}/#groupe`,
        name: BRAND.publicName,
      },
      ...LOCATIONS.map((l) => ({
        "@type": "Restaurant",
        "@id": `${BRAND.url}/#${l.id}`,
        name: `${BRAND.name} — ${l.name}`,
        url: BRAND.url,
        email: BRAND.email,
        telephone: PHONE.e164,
        foundingDate: String(BRAND.founded),
        servesCuisine: ["Crêpes", "Desserts"],
        openingHours: HOURS.schema,
        parentOrganization: { "@id": `${BRAND.url}/#groupe` },
        address: {
          "@type": "PostalAddress",
          streetAddress: l.street,
          addressLocality: l.city,
          addressRegion: l.region,
          addressCountry: "CA",
          ...(l.postalCode ? { postalCode: l.postalCode } : {}),
        },
      })),
    ],
  };
}
