/**
 * Single customer-facing registry of every external O'Crêpe destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

import { BRANDS, orderLinkUrl } from "@/config/brands";

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

/**
 * Platform directory (support and tracking pages of each marketplace). These are the marketplaces' own help
 * destinations, never a storefront, so they are safe to show whatever stores O'Crêpe has.
 */
export type MarketplacePlatform = Omit<OrderingChannelConfig, "orderingUrl">;

export const marketplacePlatforms: MarketplacePlatform[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
  {
    id: "doordash",
    name: "DoorDash",
    supportUrl: "https://help.doordash.com/en-ca/consumers",
    trackingUrl: "https://www.doordash.com/orders/",
    logo: "/brands/doordash.svg",
    labelEn: "Order on DoorDash",
    labelFr: "Commander sur DoorDash",
  },
  {
    id: "skip",
    name: "SkipTheDishes",
    supportUrl: "https://www.skipthedishes.com/contact-us",
    trackingUrl: "https://www.skipthedishes.com/account/orders",
    logo: "/brands/skip.svg",
    labelEn: "Order on Skip",
    labelFr: "Commander sur Skip",
  },
];

const PLATFORM_ID = { ubereats: "uber_eats", doordash: "doordash", skip: "skip" } as const;

/**
 * O'Crêpe's storefronts on the marketplaces that are live today (`live: true` in `src/config/brands.ts`). None is
 * live yet (the DoorDash and Uber stores are inactive or hidden), so this list is empty and no "Order on …" button is
 * shown. It fills itself when a link is switched to live.
 */
export const orderingChannels: OrderingChannelConfig[] = BRANDS.flatMap((brand) =>
  brand.kitchens.flatMap((k) => k.orderLinks.filter((l) => l.live)),
).flatMap((link): OrderingChannelConfig[] => {
  const base = marketplacePlatforms.find((p) => p.id === PLATFORM_ID[link.platform]);
  return base ? [{ ...base, orderingUrl: clean(orderLinkUrl(link, "fr")) }] : [];
});

const channelUrl = (id: OrderingChannelConfig["id"]) =>
  orderingChannels.find((c) => c.id === id)?.orderingUrl ?? null;

/** O'Crêpe's own accounts. null = not confirmed yet: the UI hides the link instead of showing another brand's. */
export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: channelUrl("uber_eats"),
    doorDash: channelUrl("doordash"),
    skip: channelUrl("skip"),
  },
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
} as const;

/** O'Crêpe social profiles safe to publish in structured data (none confirmed yet). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => Boolean(u));
