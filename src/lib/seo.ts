import { BRAND, HOURS, LOCATIONS, PHONE } from "../config/business.ts";
import { pathForRoute, type Locale } from "./i18n.ts";
import type { Route } from "./router";

export const SEO_ROUTES: readonly Route[] = ["/", "/menu", "/emplacements", "/commander", "/mentions-legales"];

export function pageMetadata(locale: Locale, route: Route) {
  const pages: Record<Route, { title: string; description: string }> = locale === "fr" ? {
    "/": {
      title: "O’Crêpe — Crêpes, gaufres et desserts à Montréal",
      description: "O’Crêpe à Montréal : consultez le menu, trouvez nos deux cuisines et vérifiez les heures et coordonnées."
    },
    "/menu": {
      title: "Menu — O’Crêpe Montréal",
      description: "Consultez le catalogue de produits O’Crêpe et ses prix de référence. Les disponibilités et prix finaux sont à confirmer auprès du canal concerné."
    },
    "/emplacements": {
      title: "Emplacements et heures — O’Crêpe Montréal",
      description: "Adresses, heures publiées et coordonnées des deux cuisines O’Crêpe à Montréal."
    },
    "/commander": {
      title: "Commande et ramassage — O’Crêpe Montréal",
      description: "Contactez O’Crêpe par téléphone ou visitez une cuisine. La commande en ligne n’est pas activée sur ce site."
    },
    "/mentions-legales": {
      title: "Mentions légales — O’Crêpe",
      description: "Coordonnées et informations légales du site O’Crêpe."
    }
  } : {
    "/": {
      title: "O’Crêpe — Crepes, waffles and desserts in Montreal",
      description: "O’Crêpe in Montreal: browse the menu, find our two kitchens, and check published hours and contact details."
    },
    "/menu": {
      title: "Menu — O’Crêpe Montreal",
      description: "Browse the O’Crêpe product catalogue and reference prices. Availability and final prices must be confirmed with the relevant channel."
    },
    "/emplacements": {
      title: "Locations and hours — O’Crêpe Montreal",
      description: "Addresses, published hours and contact details for O’Crêpe’s two Montreal kitchens."
    },
    "/commander": {
      title: "Ordering and pickup — O’Crêpe Montreal",
      description: "Call O’Crêpe or visit a kitchen. Online ordering is not enabled on this website."
    },
    "/mentions-legales": {
      title: "Legal notice — O’Crêpe",
      description: "Contact and legal information for the O’Crêpe website."
    }
  };
  return {
    ...pages[route],
    url: `${BRAND.url}${pathForRoute(route, locale)}`,
    locale,
    languageLabel: locale === "fr" ? "fr-CA" : "en-CA",
    ogLocale: locale === "fr" ? "fr_CA" : "en_CA"
  };
}

export function buildJsonLd(locale: Locale = "fr", route: Route = "/") {
  const meta = pageMetadata(locale, route);
  const homeUrl = `${BRAND.url}${pathForRoute("/", locale)}`;
  const menuUrl = `${BRAND.url}${pathForRoute("/menu", locale)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BRAND.url}/#website`,
        url: homeUrl,
        name: BRAND.name,
        inLanguage: meta.languageLabel,
        publisher: { "@id": `${BRAND.url}/#groupe` }
      },
      {
        "@type": "Organization",
        "@id": `${BRAND.url}/#groupe`,
        name: BRAND.publicName,
        legalName: BRAND.legalEntity,
        url: BRAND.url,
        email: BRAND.email,
        telephone: PHONE.e164
      },
      ...LOCATIONS.map((location) => ({
        "@type": "Restaurant",
        "@id": `${BRAND.url}/#${location.id}`,
        name: `${BRAND.name} — ${location.name}`,
        url: homeUrl,
        email: BRAND.email,
        telephone: PHONE.e164,
        foundingDate: String(BRAND.founded),
        servesCuisine: ["Crêpes", "Desserts"],
        openingHours: HOURS.schema,
        availableLanguage: ["French", "English"],
        hasMenu: menuUrl,
        parentOrganization: { "@id": `${BRAND.url}/#groupe` },
        address: {
          "@type": "PostalAddress",
          streetAddress: location.street,
          addressLocality: location.city,
          addressRegion: location.region,
          addressCountry: "CA",
          ...(location.postalCode ? { postalCode: location.postalCode } : {})
        }
      })),
      {
        "@type": "WebPage",
        "@id": `${meta.url}#webpage`,
        url: meta.url,
        name: meta.title,
        description: meta.description,
        inLanguage: meta.languageLabel,
        isPartOf: { "@id": `${BRAND.url}/#website` }
      }
    ]
  };
}
