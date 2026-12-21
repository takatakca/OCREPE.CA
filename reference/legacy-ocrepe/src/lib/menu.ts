import raw from "../data/menu.json";
import type { Locale } from "./i18n";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** Prix de l'affiche = prix en succursale (ramassage seulement). */
  storePrice: number;
  /** Prix plateforme du catalogue v3. */
  platformPrice: number;
  /** Prix de ramassage du catalogue v3 : affiche × 1,15. */
  pickupPrice: number;
  formats?: string;
  variants?: string;
  canvaDesignId?: string;
  pickupOnly?: boolean;
  /** Non publiable au montant affiché tant que la base n'est pas confirmée. */
  priceNeedsReview?: boolean;
};
export type MenuCategory = { id: string; name: string; items: MenuItem[] };
export type MenuData = {
  source: { document: string; version: string; date: string; driveFileId: string; rules: string };
  categories: MenuCategory[];
};

export const menu = raw as MenuData;

export function formatPrice(value: number, locale: Locale = "fr"): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD"
  }).format(value);
}

/** Catégories mises en avant sur l'accueil pour la marque (crêpes, gaufres, desserts). */
export function featuredItems(): MenuItem[] {
  const desserts = menu.categories.find((category) => category.id === "desserts");
  const wanted = ["crepe", "gaufre", "gateau-nutella", "cheesecake-fraise"];
  return wanted.map((id) => desserts?.items.find((item) => item.id === id)).filter((item): item is MenuItem => !!item);
}
