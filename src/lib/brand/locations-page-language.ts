import { useMatches } from "@tanstack/react-router";
import { dailyHours, openLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";
import { htmlLangFor } from "@/i18n/types";

export const LOCATIONS_PAGE_PATHS = { fr: "/emplacements", en: "/en/locations" } as const;
export const LOCATIONS_PAGE_LANGUAGES = ["fr", "en"] as const;
export type LocationsPageLanguage = (typeof LOCATIONS_PAGE_LANGUAGES)[number];

export function useLocationsPageLanguage(): LocationsPageLanguage | undefined {
  return useMatches({
    select: (matches) => {
      const id = matches.at(-1)?.routeId;
      return LOCATIONS_PAGE_LANGUAGES.find((language) => LOCATIONS_PAGE_PATHS[language] === id);
    },
  });
}

export function locationsPageAlternates(origin: string) {
  return [
    ...LOCATIONS_PAGE_LANGUAGES.map((language) => ({
      hrefLang: htmlLangFor(language),
      href: origin + LOCATIONS_PAGE_PATHS[language],
    })),
    { hrefLang: "x-default", href: origin + LOCATIONS_PAGE_PATHS.fr },
  ];
}

const pageCopy = {
  fr: {
    title: "Emplacements et heures — O’Crêpe Montréal",
    description:
      "Adresses, heures et coordonnées des cuisines O’Crêpe de Notre-Dame-de-Grâce et de Saint-Léonard à Montréal.",
  },
  en: {
    title: "Locations and hours — O’Crêpe Montréal",
    description:
      "Addresses, hours and contact information for the O’Crêpe kitchens in Notre-Dame-de-Grâce and Saint-Léonard, Montréal.",
  },
} as const;

export function locationsPageHead(language: LocationsPageLanguage) {
  const { title, description } = pageCopy[language];
  const canonical = canonicalUrl(LOCATIONS_PAGE_PATHS[language]);
  const htmlLang = htmlLangFor(language);
  const restaurants = openLocations.map((location) => {
    const hours = dailyHours(location);
    return {
      "@type": "Restaurant",
      name: location.displayName,
      url: canonicalUrl("/locations/" + location.slug),
      telephone: location.phone?.e164 ?? undefined,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address,
        addressLocality: location.city,
        addressRegion: location.province,
        postalCode: location.postalCode ?? undefined,
        addressCountry: "CA",
      },
      openingHours: hours ? "Mo-Su " + hours.opens + "-" + hours.closes : undefined,
      hasMap: location.google.directionsUrl ?? undefined,
    };
  });
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:locale", content: htmlLang.replace("-", "_") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "canonical", href: canonical },
      ...locationsPageAlternates(new URL(canonical).origin).map((alternate) => ({
        rel: "alternate",
        ...alternate,
      })),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          url: canonical,
          inLanguage: htmlLang,
          about: restaurants,
        }),
      },
    ],
  };
}
