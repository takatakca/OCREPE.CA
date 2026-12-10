import { currentOrigin } from "@/lib/brand/current";

/** O'Crêpe's own address (the default brand). Other brands: `src/config/brands.ts`. */
export const SITE_URL = "https://ocrepe.ca";

export const homeSeo = {
  title: "O'Crêpe | Crêpes & waffles in NDG and Saint-Léonard",
  description:
    "Explore crêpes, waffles and cakes at O'Crêpe in Montréal. Find the menu, addresses and opening hours for Notre-Dame-de-Grâce and Saint-Léonard.",
};

/**
 * Absolute URL on the site the visitor is on: the brand picked by the domain (`src/config/brands.ts`), e.g.
 * "/menu" -> "https://ocrepe.ca/menu" on ocrepe.ca, "https://ooeuf.ca/menu" on ooeuf.ca.
 */
export function canonicalUrl(path: string): string {
  const origin = currentOrigin();
  if (path === "/" || path === "") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}
