import type { Route } from "./router";
export type Locale = "fr" | "en";
export const COPY = {
  fr: {
    skip: "Aller au contenu", navLabel: "Navigation principale", home: "Accueil", menu: "Menu",
    locations: "Emplacements", order: "Commander", legal: "Mentions légales", languageLabel: "Changer de langue",
    call: "Appeler", dailyHours: "Tous les jours, de 11 h à 23 h",
    homeEyebrow: "MONTRÉAL · CRÊPES · GAUFRES · DESSERTS", homeTitle: "Une pause sucrée, tout simplement.",
    homeLead: "Crêpes, gaufres et desserts à Montréal.",
    homeText: "Découvrez le menu, repérez l’une de nos deux cuisines et appelez-nous pour vérifier les détails du ramassage.",
    orderNow: "Voir les options", browseMenu: "Découvrir le menu", featuredTitle: "Quelques favoris",
    featuredNote: "Les noms et descriptions des produits suivent le catalogue maître approuvé.",
    pricePending: "Prix à confirmer", pickupPrice: "Prix catalogue ramassage", allMenu: "Voir tout le menu",
    locationsTitle: "Deux cuisines à Montréal", locationHours: "Heures publiées", directions: "Itinéraire",
    locationCallNote: "Appelez avant de vous déplacer pour confirmer les détails du service.",
    menuTitle: "Le menu", menuIntro: "Le catalogue maître O’Crêpe, présenté selon les données actuellement disponibles.",
    menuPricingNote: "Prix de référence : prix en succursale selon l’affiche, ramassage ×1,15 et plateformes ×1,20. Les prix finaux et la disponibilité doivent être confirmés auprès du canal concerné.",
    catalogueLanguageNote: "Les noms de produits, catégories et descriptions du catalogue sont conservés dans leur langue source française.",
    searchLabel: "Rechercher dans le menu", searchPlaceholder: "Rechercher un produit", noResults: "Aucun produit ne correspond à votre recherche.",
    pickupLabel: "Ramassage (référence catalogue)", platformLabel: "Plateforme tierce (référence catalogue)",
    orderTitle: "Commander", onlineUnavailable: "La commande en ligne n’est pas activée sur ce site pour le moment.",
    orderInstructions: "Appelez-nous ou rendez-vous en succursale. Aucun panier ni paiement n’est traité sur ce site.",
    phoneOrder: "Appeler le", pickupHeading: "Nos adresses",
    safetyNote: "Pour votre sécurité, ne communiquez jamais de mot de passe, de NIP ou de code de sécurité par téléphone.",
    legalTitle: "Mentions légales", operatedBy: "Le site", legalEntity: "est exploité sous le nom public",
    entityLabel: "Entité légale", contactTitle: "Contact", pricingTitle: "Information sur les prix",
    pricingText: "Les prix proviennent du catalogue produits maître du groupe. Le prix en succursale correspond à l’affiche du restaurant. Les prix de ramassage et de plateformes sont des références calculées selon les règles du catalogue et peuvent différer du montant final affiché par un partenaire.",
    safetyTitle: "Protection contre la fraude",
    safetyText: "O’Crêpe ne demande jamais de mot de passe, de NIP ou de code de sécurité par téléphone. Signalez tout appel suspect au Centre antifraude du Canada : 1-888-495-8501.",
    footerGroup: "Un restaurant du", fraudBrand: "Sécurité", fraudTitle: "Attends — tu es en appel",
    fraudQuestion: "Est-ce que quelqu’un te demande d’agir dans ton compte ou de payer ?",
    fraudImpersonation: "Les fraudeurs appellent souvent en se faisant passer pour :",
    fraudBrandName: "O’Crêpe ou un membre de notre équipe", fraudBank: "Ta banque ou ta compagnie de carte de crédit",
    fraudGov: "Un organisme gouvernemental (ARC, Service Canada)", fraudSupport: "Le soutien technique ou un service de sécurité",
    fraudFinance: "Un conseiller en placement ou un gestionnaire de patrimoine",
    fraudWarning: "Raccroche immédiatement s’ils te demandent de :", fraudMoveMoney: "Déplacer de l’argent ou faire un paiement",
    fraudCredentials: "Partager tes mots de passe, NIP ou codes de sécurité", fraudApp: "Télécharger une application ou partager ton écran",
    fraudUrgency: "Agir vite ou subir des conséquences", fraudSnooze: "Ne plus afficher pendant 30 jours",
    fraudReport: "Signaler un appel frauduleux", fraudClose: "Je suis en sécurité, fermer", fraudCloseLabel: "Fermer",
    fraudPanel: "Signaler l’appel", fraudReminder: "Rappel : O’Crêpe ne te demandera jamais ton mot de passe, ton NIP ou un code de sécurité au téléphone."
  },
  en: {
    skip: "Skip to content", navLabel: "Main navigation", home: "Home", menu: "Menu", locations: "Locations",
    order: "Ordering", legal: "Legal notice", languageLabel: "Change language", call: "Call",
    dailyHours: "Daily, 11:00 a.m. to 11:00 p.m.",
    homeEyebrow: "MONTREAL · CREPES · WAFFLES · DESSERTS", homeTitle: "A sweet break, made simple.",
    homeLead: "Crepes, waffles and desserts in Montreal.",
    homeText: "Explore the menu, find one of our two kitchens, and call us to confirm pickup details.",
    orderNow: "Ordering information", browseMenu: "Explore the menu", featuredTitle: "A few favourites",
    featuredNote: "Product names and descriptions are kept as supplied in the approved master catalogue.",
    pricePending: "Price to be confirmed", pickupPrice: "Catalogue pickup reference", allMenu: "View the full menu",
    locationsTitle: "Two Montreal kitchens", locationHours: "Published hours", directions: "Get directions",
    locationCallNote: "Please call before travelling to confirm service details.",
    menuTitle: "The menu", menuIntro: "The O’Crêpe master catalogue, presented using the information currently available.",
    menuPricingNote: "Reference prices: in-store price as displayed at the restaurant, pickup ×1.15, and third-party platforms ×1.20. Final prices and availability must be confirmed with the relevant channel.",
    catalogueLanguageNote: "Product names, categories and descriptions are preserved in their original French source language.",
    searchLabel: "Search the menu", searchPlaceholder: "Search for a product", noResults: "No products match your search.",
    pickupLabel: "Pickup (catalogue reference)", platformLabel: "Third-party platform (catalogue reference)",
    orderTitle: "Ordering", onlineUnavailable: "Online ordering is not enabled on this website at this time.",
    orderInstructions: "Please call us or visit a kitchen. This website does not process carts or payments.",
    phoneOrder: "Call", pickupHeading: "Our addresses",
    safetyNote: "For your security, never share a password, PIN or security code over the phone.",
    legalTitle: "Legal notice", operatedBy: "The website", legalEntity: "operates under the public name",
    entityLabel: "Legal entity", contactTitle: "Contact", pricingTitle: "Pricing information",
    pricingText: "Prices come from the group’s master product catalogue. The in-store price is the amount displayed at the restaurant. Pickup and third-party platform prices are reference calculations under the catalogue rules and may differ from the final amount shown by a partner.",
    safetyTitle: "Fraud prevention",
    safetyText: "O’Crêpe will never ask for your password, PIN or security code over the phone. Report suspicious calls to the Canadian Anti-Fraud Centre: 1-888-495-8501.",
    footerGroup: "A restaurant of", fraudBrand: "Security", fraudTitle: "Wait — are you on a call?",
    fraudQuestion: "Is someone asking you to access your account or make a payment?",
    fraudImpersonation: "Fraudsters often pretend to be:", fraudBrandName: "O’Crêpe or a member of our team",
    fraudBank: "Your bank or credit card company", fraudGov: "A government agency (CRA, Service Canada)",
    fraudSupport: "Technical support or a security service", fraudFinance: "An investment adviser or wealth manager",
    fraudWarning: "Hang up immediately if they ask you to:", fraudMoveMoney: "Move money or make a payment",
    fraudCredentials: "Share passwords, PINs or security codes", fraudApp: "Install an app or share your screen",
    fraudUrgency: "Act immediately or face consequences", fraudSnooze: "Do not show again for 30 days",
    fraudReport: "Report a fraudulent call", fraudClose: "I’m safe — close", fraudCloseLabel: "Close",
    fraudPanel: "Report the call", fraudReminder: "Reminder: O’Crêpe will never ask for your password, PIN or a security code over the phone."
  }
} as const;
export type Copy = typeof COPY.fr;
const EN_SEGMENTS: Record<Route, string> = {
  "/": "", "/menu": "menu", "/emplacements": "locations", "/commander": "order", "/mentions-legales": "legal-notice"
};
export function pathForRoute(route: Route, locale: Locale): string {
  if (locale === "fr") return route === "/" ? "/" : `${route}/`;
  const segment = EN_SEGMENTS[route];
  return segment ? `/en/${segment}/` : "/en/";
}
export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}
export function routeFromPath(pathname: string): Route {
  const parts = pathname.split("/").filter(Boolean);
  const locale = localeFromPath(pathname);
  if (locale === "en") parts.shift();
  const slug = parts[0] ?? "";
  if (locale === "en") {
    if (slug === "menu") return "/menu";
    if (slug === "locations") return "/emplacements";
    if (slug === "order") return "/commander";
    if (slug === "legal-notice") return "/mentions-legales";
    return "/";
  }
  if (slug === "menu") return "/menu";
  if (slug === "emplacements") return "/emplacements";
  if (slug === "commander") return "/commander";
  if (slug === "mentions-legales") return "/mentions-legales";
  return "/";
}
export function currentLocale(): Locale {
  return typeof window === "undefined" ? "fr" : localeFromPath(window.location.pathname);
}
