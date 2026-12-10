import { pppBusiness } from "@/config/business";
import { BRANDS, brandDishIds } from "@/config/brands";
import { externalPresence } from "@/config/external-presence";
import { generatedCategories, generatedItems } from "@/data/catalog.generated";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { cloverItemForSite, withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  locationIds: string[];
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = "loc-ndg-somerled";

/** O'Crêpe sells its own dishes only (src/config/brands.ts): crêpes, waffles, cakes and cold beverages. */
const OCREPE_DISHES = new Set(brandDishIds(BRANDS[0]!));
const dishCategoryIds = new Set(
  generatedItems
    .filter((g) => {
      const clover = cloverItemForSite(g.id);
      return clover ? OCREPE_DISHES.has(clover.id) : false;
    })
    .map((g) => g.categoryId),
);

/** Full generated catalogue (server-side lookups and price validation read Clover through it). */
export const categories: MenuCategory[] = generatedCategories.map((c) => ({ ...c }));

/** What the O'Crêpe site SHOWS: only its own categories. */
export const publicCategories: MenuCategory[] = categories.filter((c) => dishCategoryIds.has(c.id));

/**
 * The O'Crêpe dishes (crêpes, waffles, cakes, cheesecake, cold beverages), generated from the restaurant's
 * live ordering menu. Facts (names, prices, promos, option groups) are real;
 * customer-facing wording is O'Crêpe's own.
 */
const popularSet = new Set(mostOrderedItemIds);

// Product artwork matched to the brand's master catalogue v3 by Clover item ID.
export const brandMenuPhotos: Readonly<Record<string, string>> = {
  FM3GRQBRXJT5M: "/menu/ocrepe/crepe.webp",
  PKW78B88KZHPY: "/menu/ocrepe/gateau-nutella.webp",
  "9PZ89C9Y5VJA0": "/menu/ocrepe/gateau-oreo.webp",
  E7T25Y1XPHN3A: "/menu/ocrepe/gateau-ferrero-rocher.webp",
  "4RZHQEWZ5EZ8W": "/menu/ocrepe/gaufre.webp",
  "9BH4C37D32D98": "/menu/ocrepe/cheesecake-oreo.webp",
  XBC44J0XGW846: "/menu/ocrepe/slush.webp",
  SVDF5RFFFHAPY: "/menu/ocrepe/orange-crush.webp",
  "6CE1CW5KW31MT": "/menu/ocrepe/coca-cola.webp",
  JX7E4HAPBSHAA: "/menu/ocrepe/pepsi.webp",
};

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
export const menuItems: MenuItem[] = generatedItems.map((generated) => {
  const i = withClover(generated);
  return {
    ...i,
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    locationIds: [NDG],
  };
});

/** What the O'Crêpe site SHOWS and searches: its own dishes only (src/config/brands.ts). */
export const publicMenuItems: MenuItem[] = menuItems
  .filter((item) => item.cloverItemId != null && OCREPE_DISHES.has(item.cloverItemId))
  .map((item) => {
    const artwork = item.cloverItemId && brandMenuPhotos[item.cloverItemId];
    return artwork ? { ...item, image: artwork } : item;
  });

/** No O'Crêpe promotion has been confirmed (BLOCKERS.md), so no offer is invented. */
export const offers: Offer[] = [];

export const locations: Location[] = [
  {
    id: NDG,
    slug: "notre-dame-de-grace",
    name: `O'Crêpe ${pppBusiness.shortLocationName}`,
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: pppBusiness.phone.display,
    hours: "11:00–23:00",
    services: ["Pickup", "Delivery"],
    channels: [{ id: "direct", label: "O'Crêpe Direct", kind: "direct" }],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: externalPresence.ordering.uberEats,
      doorDashUrl: externalPresence.ordering.doorDash,
      skipUrl: externalPresence.ordering.skip,
      tooGoodToGoUrl: null,
      phoneOrderNumber: pppBusiness.phone.e164,
    },
  },
];

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return publicMenuItems.filter((i) => i.categoryId === categoryId);
}
