import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { resolveBrandId } from "@/config/brands";
import { livePresence, legacyPresence } from "@/config/presence-directory";
import { BrandProvider } from "@/context/brand";
import { getSummariesSync } from "@/lib/reputation/repositories";
import { Route } from "@/routes/around-the-web";

const state = vi.hoisted(() => ({ host: "ocrepe.ca" }));

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/lib/brand/current", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/brand/current")>();
  const { getBrand, resolveBrandId } = await import("@/config/brands");
  return { ...actual, currentBrand: () => getBrand(resolveBrandId(state.host)) };
});
vi.mock("@/config/site", () => ({
  canonicalUrl: (path: string) => `https://${state.host.replace(/^www\./, "")}${path}`,
}));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({ lang: "en", t: (en: string) => en, tr: (key: string) => key }),
}));
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/motion/reveal", () => ({
  Reveal: ({ children }: { children: ReactNode }) => <>{children}</>,
}));
vi.mock("@/components/presence/around-hero", () => ({
  AroundHero: () => <h1>Talking about PPP</h1>,
}));
vi.mock("@/lib/reputation/repositories", () => ({ getSummariesSync: vi.fn(() => []) }));

describe("around the web storefront", () => {
  const Page = Route.options.component!;
  const head = Route.options.head as () => {
    meta: Array<{ title?: string }>;
    links: Array<{ href: string }>;
  };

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

  it.each(["ocrepe.ca", "www.ocrepe.ca"])(
    "links the approved O'Crêpe menu and contact on %s",
    (host) => {
      vi.mocked(getSummariesSync).mockClear();
      const html = render(host);
      const destinations = [...html.matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
      expect(destinations).toEqual(["/menu", "/contact"]);
      expect(html).toContain("Browse the menu");
      expect(html).toContain("Hours and directions");
      expect(html).not.toMatch(/Talking about PPP|Montréal-Nord|DoorDash|Google reviews/);
      expect(head().meta[0]?.title).toContain("O'Crêpe");
      expect(head().links[0]?.href).toBe("https://ocrepe.ca/around-the-web");
      expect(getSummariesSync).not.toHaveBeenCalled();
    },
  );

  it("continues to publish PPP's current and archived links on its own host", () => {
    const html = render("pppmtl.com");
    for (const record of [...livePresence(), ...legacyPresence()]) {
      if (record.url && record.iconKey !== "google") {
        expect(html).toContain(record.url.replaceAll("&", "&amp;"));
      }
    }
    expect(html).toContain("Talking about PPP");
    expect(html).toContain('href="/locations"');
    expect(head().meta[0]?.title).toContain("PPP Pizzeria");
    expect(head().links[0]?.href).toBe("https://pppmtl.com/around-the-web");
  });
});
