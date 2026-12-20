import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { type BrandId, resolveBrandId } from "@/config/brands";
import { BrandProvider } from "@/context/brand";
import { Route } from "@/routes/contact";

const state = vi.hoisted(() => ({ host: "ocrepe.ca", selectedSlug: "ndg" }));

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ children }: { children: ReactNode }) => <>{children}</>,
}));
vi.mock("@/lib/brand/current", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/brand/current")>();
  const { getBrand, resolveBrandId } = await import("@/config/brands");
  return { ...actual, currentBrand: () => getBrand(resolveBrandId(state.host)) };
});
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
vi.mock("@/context/ppp-store", async () => {
  const { restaurantLocations } = await import("@/config/locations");
  return {
    usePPP: () => ({ lang: "en", t: (value: string) => value }),
    useSelectedRestaurantLocation: () =>
      restaurantLocations.find((location) => location.slug === state.selectedSlug),
  };
});
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({
  OrderSheet: ({ pageLocation }: { pageLocation: { slug: string } }) => (
    <span data-order-location={pageLocation.slug} />
  ),
}));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));

describe("public contact storefront", () => {
  const Page = Route.options.component!;

  beforeAll(async () => {
    await Page.preload?.();
  });

  function render(host: string, selectedSlug: string) {
    state.host = host;
    state.selectedSlug = selectedSlug;
    const brandId: BrandId = resolveBrandId(host);
    return renderToStaticMarkup(
      <BrandProvider brandId={brandId}>
        <Page />
      </BrandProvider>,
    );
  }

  it.each(["ocrepe.ca", "www.ocrepe.ca"])(
    "renders the approved NDG card on %s with an out-of-brand selection",
    (host) => {
      const html = render(host, "sainte-catherine");
      expect(html).toContain("6284 Av. Somerled");
      expect(html).toContain("Saint-Léonard");
      expect(html).toContain("tel:+14509994999");
      expect(html).toContain("6284%20Av.%20Somerled");
      expect(html).toContain("Every day, 11:00 AM to 11:00 PM");
      expect(html).toContain('data-order-location="sainte-catherine"');
      expect(html).not.toMatch(/6280 Av\. Somerled|Hochelaga|Contact PPP/);
      const head = Route.options.head as () => { meta: Array<{ title?: string }> };
      expect(head().meta[0]?.title).toBe("Contact | O'Crêpe");
    },
  );

  it("renders Saint-Léonard's approved address when selected", () => {
    const html = render("ocrepe.ca", "saint-leonard");
    expect(html).toContain("5839 Rue Jean-Talon E, Montréal, QC H1S 1M4");
    expect(html).toContain("5839%20Rue%20Jean-Talon%20E");
    expect(html).toContain('data-order-location="saint-leonard"');
  });

  it("retains the PPP contact listing and NDG overnight hours on PPP", () => {
    const html = render("pppmtl.com", "ndg");
    expect(html).toContain("Contact PPP");
    expect(html).toContain("6280 Av. Somerled");
    expect(html).toContain("Hochelaga");
    expect(html).toContain("Every day, 4:00 PM to 3:00 AM the next day");
    expect(html).not.toContain("6284 Av. Somerled");
  });
});
