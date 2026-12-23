// Localized public-page metadata for the TanStack storefront migration.
// No merchant, pricing or ordering state is changed by this module.
export const localizedPublicMetadata = {
  fr: {
    home: { title: "O’Crêpe — Crêpes, gaufres et desserts à Montréal", description: "Découvrez O’Crêpe à Montréal, son menu et ses emplacements." },
    menu: { title: "Menu — O’Crêpe Montréal", description: "Consultez le catalogue O’Crêpe." },
    locations: { title: "Emplacements — O’Crêpe Montréal", description: "Consultez les adresses et les heures publiées." },
    order: { title: "Commande et ramassage — O’Crêpe", description: "Consultez les options de commande et de ramassage disponibles." },
    legal: { title: "Mentions légales — O’Crêpe", description: "Coordonnées et informations légales du site." },
  },
  en: {
    home: { title: "O’Crêpe — Crepes, waffles and desserts in Montreal", description: "Discover O’Crêpe in Montreal, its menu and locations." },
    menu: { title: "Menu — O’Crêpe Montreal", description: "Browse the O’Crêpe catalogue." },
    locations: { title: "Locations — O’Crêpe Montreal", description: "Find addresses and published hours." },
    order: { title: "Ordering and pickup — O’Crêpe", description: "Explore available ordering and pickup options." },
    legal: { title: "Legal notice — O’Crêpe", description: "Contact and legal information for the website." },
  },
} as const;
export type PublicLocale = keyof typeof localizedPublicMetadata;
export type PublicPage = keyof typeof localizedPublicMetadata.fr;
export function localizedPublicHead(locale: PublicLocale, page: PublicPage, preview: boolean) {
  const { title, description } = localizedPublicMetadata[locale][page];
  return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:locale", content: locale === "fr" ? "fr_CA" : "en_CA" }, ...(preview ? [{ name: "robots", content: "noindex, nofollow" }] : [])] };
}
