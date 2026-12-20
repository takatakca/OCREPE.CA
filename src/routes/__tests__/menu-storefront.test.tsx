import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { brandDishIds, getBrand } from "@/config/brands";
import { BrandProvider } from "@/context/brand";
import { Route } from "@/routes/menu";

vi.mock("@/lib/brand/current", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/brand/current")>();
  const { getBrand } = await import("@/config/brands");
  return { ...actual, currentBrand: () => getBrand("ocrepe") };
});
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: "en",
    locationId: "loc-ndg-somerled",
    t: (value: string) => value,
    openSearch: () => undefined,
  }),
}));
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/order/cart-panel", () => ({ CartPanel: () => null }));
vi.mock("@/components/order/item-sheet", () => ({ ItemSheet: () => null }));
vi.mock("@/components/menu/menu-rail", () => ({
  MenuRail: ({ children }: { children: ReactNode }) => <ul>{children}</ul>,
}));
vi.mock("@/components/menu/product-card", () => ({
  ProductCard: ({ item }: { item: { cloverItemId?: string } }) => (
    <li data-clover-product={item.cloverItemId}></li>
  ),
}));

describe("menu storefront projection", () => {
  const Page = Route.options.component!;

  beforeAll(async () => {
    await Page.preload?.();
  });

  it("serves the ten approved O'Crêpe cards and O'Crêpe menu metadata", () => {
    const html = renderToStaticMarkup(
      <BrandProvider brandId="ocrepe">
        <Page />
      </BrandProvider>,
    );
    const cards = [...html.matchAll(/data-clover-product="([^"]+)"/g)].map((entry) => entry[1]);
    expect(cards).toHaveLength(10);
    expect(new Set(cards)).toEqual(new Set(brandDishIds(getBrand("ocrepe"))));
    expect(html).toContain("O&#x27;Crêpe NDG menu");
    expect(html).not.toContain("Most ordered");
    const head = Route.options.head as () => { meta: Array<{ title?: string }> };
    expect(head().meta[0]?.title).toContain("O'Crêpe Menu");
  });

  it("leaves the shared PPP menu available to PPP", () => {
    const html = renderToStaticMarkup(
      <BrandProvider brandId="ppp">
        <Page />
      </BrandProvider>,
    );
    const cards = [...html.matchAll(/data-clover-product="([^"]+)"/g)].map((entry) => entry[1]);
    expect(new Set(cards).size).toBeGreaterThan(10);
    expect(html).toContain("The full PPP menu");
    expect(html).toContain("Most ordered");
  });
});
