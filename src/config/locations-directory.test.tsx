import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/locations.index";
import { restaurantLocations } from "@/config/locations";
import { resolveBrandId } from "@/config/brands";
import { BrandProvider } from "@/context/brand";
import { locations72 } from "@/config/locations-72";

vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({
  PPPFooter: ({ showKitchenAddresses }: { showKitchenAddresses?: boolean }) =>
    showKitchenAddresses === false ? <footer data-suppress-shared-kitchens /> : null,
}));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({
    to,
    params,
    children,
  }: {
    to: string;
    params?: { slug: string };
    children: ReactNode;
  }) => <a href={params ? `/locations/${params.slug}` : to}>{children}</a>,
}));

const locale = vi.hoisted(() => ({ index: 0, host: "pppmtl.com" }));
vi.mock("@/lib/brand/current", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/brand/current")>();
  const { getBrand, resolveBrandId } = await import("@/config/brands");
  return { ...actual, currentBrand: () => getBrand(resolveBrandId(locale.host)) };
});
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: ["en", "fr", "es"][locale.index],
    t: (...values: string[]) => values[locale.index],
  }),
}));

describe("PPP location directory", () => {
  const Page = Route.options.component!;
  beforeAll(async () => {
    await Page.preload?.();
  });

  it("only names operating restaurants in search and sharing descriptions", () => {
    const head = Route.options.head as () => {
      meta: Array<{ name?: string; property?: string; content?: string }>;
    };
    const descriptions = head().meta.filter(
      (entry) => entry.name === "description" || entry.property === "og:description",
    );
    expect(descriptions).toHaveLength(2);
    for (const { content } of descriptions) {
      expect(content).toContain("Notre-Dame-de-Grâce");
      expect(content).toContain("Saint-Léonard");
      expect(content).not.toMatch(/Sainte-Catherine|Hochelaga|Montréal-Nord|open now/i);
    }
  });

  it.each([
    [0, "Temporarily closed", "Closed", "Opening soon"],
    [1, "Fermé temporairement", "Fermé", "Ouverture prévue"],
    [2, "Cerrado temporalmente", "Cerrado", "Próxima apertura"],
  ] as const)(
    "distinguishes every store and contact in locale %i",
    (index, paused, closed, planned) => {
      locale.index = index;
      const html = renderToStaticMarkup(
        <BrandProvider brandId="ppp">
          <Page />
        </BrandProvider>,
      );
      const cards = html.match(/<li\b.*?<\/li>/g) ?? [];
      expect(cards).toHaveLength(restaurantLocations.length + locations72.length);
      expect(html).toContain(["the next day", "le lendemain", "del día siguiente"][index]);
      expect(html).not.toMatch(/open now|ouvert maintenant|abierto ahora/i);
      for (const location of restaurantLocations) {
        const card = cards.find((item) => item.includes(`href="/locations/${location.slug}"`));
        expect(card).toContain(`— ${location.neighborhood}`);
        if (location.lifecycleStatus === "open" && location.phone) {
          expect(card).toContain(`href="tel:${location.phone.e164}"`);
        } else {
          expect(card).not.toContain("tel:");
        }
        if (location.lifecycleStatus === "temporarily_closed")
          expect(card).toContain(`>${paused}<`);
        if (location.lifecycleStatus === "closed") expect(card).toContain(`>${closed}<`);
        if (location.lifecycleStatus === "coming_soon") expect(card).toContain(`>${planned}<`);
      }
    },
  );

  it.each(["ocrepe.ca", "www.ocrepe.ca"])(
    "shows the approved two O'Crêpe kitchens and the shared directory on %s",
    (host) => {
      locale.index = 0;
      locale.host = host;
      try {
        const html = renderToStaticMarkup(
          <BrandProvider brandId={resolveBrandId(host)}>
            <Page />
          </BrandProvider>,
        );
        const cards = html.match(/<li\b.*?<\/li>/g) ?? [];
        expect(cards).toHaveLength(locations72.length + 2);
        const [ndg, saintLeonard] = cards;
        expect(ndg).toContain("6284 Av. Somerled");
        expect(ndg).toContain("6284%20Av.%20Somerled");
        expect(saintLeonard).toContain("5839 Rue Jean-Talon E");
        expect(saintLeonard).toContain("5839%20Rue%20Jean-Talon%20E");
        for (const card of [ndg, saintLeonard]) {
          expect(card).toContain("11:00 AM to 11:00 PM");
          expect(card).toContain('href="tel:+14509994999"');
        }
        expect(cards.slice(2).filter((card) => card.includes(">Coming soon<"))).toHaveLength(5);
        expect(html).not.toContain("6280 Av. Somerled");
        expect([...html.matchAll(/href="(\/locations\/[^"]+)"/g)].map(([, href]) => href)).toEqual([
          "/locations/ndg",
          "/locations/saint-leonard",
        ]);
        expect(html).toContain('href="/contact"');
        expect(html).toContain("data-suppress-shared-kitchens");
        const head = Route.options.head as () => { meta: Array<{ title?: string }> };
        expect(head().meta[0]?.title).toContain("O'Crêpe Locations");
      } finally {
        locale.host = "pppmtl.com";
      }
    },
  );
});
