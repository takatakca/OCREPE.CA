/**
 * Données canoniques O'Crêpe — SOURCE : COMPANY-INFORMATION.md (v3) + issue #1.
 * Ne jamais saisir ces valeurs ailleurs dans le site : tout passe par ce fichier.
 * Signé : Taktak.
 */
export const BRAND = {
  name: "O'Crêpe",
  domain: "ocrepe.ca",
  url: "https://ocrepe.ca",
  email: "ocrepe.ca@gmail.com",
  tagline: "Crêpes, desserts et envies sucrées.",
  /** Nom public partout (sites, signatures). */
  publicName: "Groupe TAKATAK",
  /** Entité légale : mentions légales SEULEMENT. */
  legalEntity: "Quadro Holdings Ltée",
  neq: "1176760537",
  /** Année d'établissement — règle générale du groupe (COMPANY-INFORMATION.md). */
  founded: 2019,
} as const;

/** Téléphone de TOUS les restaurants. */
export const PHONE = { display: "450-999-4999", e164: "+14509994999" } as const;

/** Heures de TOUS les restaurants (aucune exception pour O'Crêpe). */
export const HOURS = {
  label: "11:00 – 23:00, tous les jours",
  opens: "11:00",
  closes: "23:00",
  schema: "Mo-Su 11:00-23:00",
} as const;

export type Location = {
  id: "ndg" | "saint-leonard" | "hochelaga";
  name: string;
  street: string;
  city: string;
  region: string;
  /** null = en conflit entre deux fichiers du dépôt → non publié (voir BLOCKERS.md). */
  postalCode: string | null;
};

export const LOCATIONS: readonly Location[] = [
  {
    id: "ndg",
    name: "Notre-Dame-de-Grâce",
    street: "6284 av. Somerled",
    city: "Montréal",
    region: "QC",
    postalCode: "H3X 2B6",
  },
  {
    id: "saint-leonard",
    name: "Saint-Léonard",
    street: "5839 rue Jean-Talon E",
    city: "Montréal",
    region: "QC",
    postalCode: "H1S 1M4",
  },
  {
    id: "hochelaga",
    name: "Hochelaga",
    street: "3583 rue Sainte-Catherine E",
    city: "Montréal",
    region: "QC",
    // Conflit : issue #1 / README = H1W 3E4 ; COMPANY-INFORMATION.md v3 = H1W 2E6.
    // Règle du groupe : en cas de conflit, STOP et demander à Matt. Voir BLOCKERS.md B-1.
    postalCode: null,
  },
] as const;

/**
 * Liens de commande en ligne. JAMAIS inventés : un lien n'est renseigné que s'il
 * est vérifié (registre des liens de commande). Tant que null, le site propose
 * l'appel téléphonique et le ramassage en succursale. Voir BLOCKERS.md B-2.
 */
export const ORDER_LINKS: { doordash: string | null; uber: string | null } = {
  doordash: null,
  uber: null,
};

export function formatAddress(l: Location): string {
  return [l.street, `${l.city} ${l.region}`, l.postalCode].filter(Boolean).join(", ");
}
