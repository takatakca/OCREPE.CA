import raw from "../data/menu.json";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** Prix de l'affiche = prix en succursale (ramassage seulement). */
  storePrice: number;
  /** Prix DoorDash / Uber tel que fixé par le catalogue v3. */
  platformPrice: number;
  /** Prix du ramassage en ligne : affiche × 1,15. */
  pickupPrice: number;
  formats?: string;
  variants?: string;
  canvaDesignId?: string;
  pickupOnly?: boolean;
  /** Prix non conforme à la règle ×1,20 : non affiché tant que Matt n'a pas tranché. */
  priceNeedsReview?: boolean;
};
export type MenuCategory = { id: string; name: string; items: MenuItem[] };
export type MenuData = {
  source: { document: string; version: string; date: string; driveFileId: string; rules: string };
  categories: MenuCategory[];
};

export const menu = raw as MenuData;

const fmt = new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" });
export function formatPrice(n: number): string {
  return fmt.format(n);
}

/** Catégories mises en avant sur l'accueil pour la marque (crêpes, gaufres, desserts). */
export function featuredItems(): MenuItem[] {
  const desserts = menu.categories.find((c) => c.id === "desserts");
  const wanted = ["crepe", "gaufre", "gateau-nutella", "cheesecake-fraise"];
  return wanted.map((id) => desserts?.items.find((i) => i.id === id)).filter((i): i is MenuItem => !!i);
}
