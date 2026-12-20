import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { resolveBrandId } from "@/config/brands";
import { BrandProvider } from "@/context/brand";
import { Route } from "@/routes/help";

const state = vi.hoisted(() => ({ host: "ocrepe.ca" }));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    useState: (initial: unknown) => actual.useState(initial === null ? "restaurant" : initial),
  };
});
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/lib/brand/current", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/brand/current")>();
  const { getBrand, resolveBrandId } = await import("@/config/brands");
  return { ...actual, currentBrand: () => getBrand(resolveBrandId(state.host)) };
});
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({ lang: "en", t: (en: string) => en, tr: (key: string) => key }),
}));
vi.mock("@/lib/customer/repositories", () => ({ backendEnabled: false }));
vi.mock("@/lib/analytics", () => ({
  trackExternalOrder: () => undefined,
  trackSupportRouted: () => undefined,
}));
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));

describe("public restaurant help", () => {
  const Page = Route.options.component!;
  const head = Route.options.head as () => { meta: Array<{ title?: string }> };

  beforeAll(async () => {
    await Page.preload?.();
  });

  function render(host: string) {
    state.host = host;
    return renderToStaticMarkup(
      <BrandProvider brandId={resolveBrandId(host)}>
        <Page />
      </BrandProvider>,
    );
  }

  it.each(["ocrepe.ca", "www.ocrepe.ca"])("serves O'Crêpe facts and contact on %s", (host) => {
    const html = render(host);
    expect(head().meta[0]?.title).toContain("O'Crêpe Help Centre");
    expect(html).toContain("crêpes, waffles, cakes, cheesecake and cold beverages");
    expect(html).toContain("Notre-Dame-de-Grâce and Saint-Léonard");
    expect(html).toContain("11 a.m. to 11 p.m.");
    expect(html).toContain("Allergen and nutrition details");
    const contactLink = html.match(/<a href="\/contact">([\s\S]*?)<\/a>/)?.[1];
    expect(contactLink).toContain("Hours and directions");
    expect(html).toContain('href="/menu"');
    expect(html).not.toMatch(/6280 Av\. Somerled|rotisserie chicken|Call PPP/);
  });

  it("keeps PPP facts and its locations link on the PPP host", () => {
    const html = render("pppmtl.com");
    expect(head().meta[0]?.title).toContain("PPP Pizzeria Help Centre");
    expect(html).toContain("The PPP menu covers pizza, rotisserie chicken");
    expect(html).toContain("6280 Av. Somerled");
    expect(html).toContain('href="/locations"');
    expect(html).not.toContain('href="/contact"');
  });
});
