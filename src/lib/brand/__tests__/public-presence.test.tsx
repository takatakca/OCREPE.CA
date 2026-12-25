import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { get } from "node:http";
import { createServer, type AddressInfo } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { KITCHENS, hoursText } from "@/config/brands";
import { livePresence, type PresenceRecord } from "@/config/presence-directory";
import { Route } from "@/routes/around-the-web";

vi.mock("@/config/presence-directory", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/config/presence-directory")>();
  return { ...original, livePresence: vi.fn(original.livePresence) };
});
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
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
vi.mock("@/components/presence/around-hero", () => ({ AroundHero: () => <h1>Find O'Crêpe</h1> }));

describe("public O'Crêpe listings", () => {
  const Page = Route.options.component!;

  beforeAll(async () => {
    await Page.preload?.();
  });

  it("keeps the local menu and locations without promising unlisted reviews", () => {
    const html = renderToStaticMarkup(<Page />);
    expect(html).not.toContain("Reviews, straight from the source");
    expect(html).toContain('href="/menu"');
    expect(html).toContain('href="/locations"');
  });

  it("shows valid directories, listing-only Google profiles and social links independently", () => {
    const original = vi.mocked(livePresence).getMockImplementation()!;
    const examples = [
      ["directory", "directory", "resto-en-ligne"],
      ["listing", "review", "google"],
      ["social", "social", "instagram"],
    ] as const;
    const records: PresenceRecord[] = examples.map(([id, category, iconKey]) => ({
      id,
      category,
      iconKey,
      name: id,
      url: `https://example.invalid/${id}`,
      locationScope: "brand",
      status: "active",
      blurbEn: id,
      blurbFr: id,
    }));
    vi.mocked(livePresence).mockImplementation((category) =>
      records.filter((listing) => !category || listing.category === category),
    );
    try {
      const html = renderToStaticMarkup(<Page />);
      expect(html).toContain("Reviews, straight from the source");
      const reviewBand = html.slice(
        html.indexOf("Reviews, straight from the source"),
        html.indexOf("day to day"),
      );
      expect(reviewBand).toContain('href="https://example.invalid/directory"');
      expect(reviewBand).toContain('href="https://example.invalid/listing"');
      expect(html).toContain('href="https://example.invalid/social"');
    } finally {
      vi.mocked(livePresence).mockImplementation(original);
    }
  });
});

it("uses the approved opening hours in Spanish without changing English or French", () => {
  for (const kitchen of Object.values(KITCHENS)) {
    expect(hoursText(kitchen, "en")).toBe("Every day, 11:00 AM to 11:00 PM");
    expect(hoursText(kitchen, "fr")).toBe("Tous les jours, de 11 h à 23 h");
    expect(hoursText(kitchen, "es")).toBe("Todos los días, de 11:00 a 23:00");
  }
  expect(hoursText({ ...KITCHENS.ndg, hours: null }, "es")).toBe(
    "Llama para consultar el horario.",
  );
});

const serverEntry = ".output/server/index.mjs";

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer().once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as AddressInfo;
      server.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

function requestPage(port: number, host: string, path: string) {
  return new Promise<{
    status: number;
    html: string;
    location: string | undefined;
    cookies: string[];
  }>((resolve, reject) => {
    const request = get({ hostname: "127.0.0.1", port, path, headers: { host } }, (response) => {
      let html = "";
      response.setEncoding("utf8");
      response.on("data", (chunk: string) => {
        html += chunk;
      });
      response.on("end", () =>
        resolve({
          status: response.statusCode ?? 0,
          html,
          location: response.headers.location,
          cookies: response.headers["set-cookie"] ?? [],
        }),
      );
      response.on("error", reject);
    });
    request.on("error", reject);
  });
}

it.runIf(existsSync(serverEntry))(
  "serves the O'Crêpe directory and both language-specific locations pages",
  async () => {
    const port = await freePort();
    const server = spawn(process.execPath, [serverEntry], {
      env: { ...process.env, NITRO_HOST: "127.0.0.1", NITRO_PORT: String(port) },
      stdio: "ignore",
    });

    try {
      for (let attempt = 0; ; attempt++) {
        try {
          await requestPage(port, "ocrepe.ca", "/around-the-web");
          break;
        } catch (error) {
          if (attempt >= 49 || server.exitCode !== null) throw error;
          await delay(100);
        }
      }

      for (const host of ["ocrepe.ca", "www.ocrepe.ca"]) {
        const { status, html } = await requestPage(port, host, "/around-the-web");
        const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
        expect(status).toBe(200);
        expect(main).toContain('href="/menu"');
        expect(main).toContain('href="/locations"');
        expect(main).not.toMatch(/Reviews, straight from the source|Les avis, à la source/);

        const localized = [
          {
            path: "/emplacements",
            language: "fr-CA",
            ogLocale: "fr_CA",
            heading: "Nos succursales",
            otherPath: "/en/locations",
          },
          {
            path: "/en/locations",
            language: "en-CA",
            ogLocale: "en_CA",
            heading: "Our locations",
            otherPath: "/emplacements",
          },
        ] as const;
        for (const page of localized) {
          for (const path of [page.path, page.path + "/"]) {
            let response = await requestPage(port, host, path);
            expect(response.cookies).toHaveLength(0);
            if (path.endsWith("/") && response.status === 307) {
              expect(response.location).toBe(page.path);
              response = await requestPage(port, host, page.path);
            }
            expect(response.status).toBe(200);
            expect(response.cookies).toHaveLength(0);
            expect(response.html).toMatch(new RegExp('<html\\b[^>]*lang="' + page.language + '"'));
            expect(response.html).toContain('property="og:locale" content="' + page.ogLocale + '"');

            const content = response.html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
            expect(content).toContain(page.heading);
            expect(content).toContain("6284 Av. Somerled");
            expect(content).toContain("5839 Rue Jean-Talon E");
            expect(content).toContain("11:00");
            expect(content).toContain("23:00");
            expect(content).toContain('href="tel:+14509994999"');
            expect(content).toContain("6284%20Av.%20Somerled");
            expect(content).toContain("5839%20Rue%20Jean-Talon%20E");

            const tags = response.html.match(/<link\b[^>]*>/gi) ?? [];
            const canonical = tags.filter((tag) => tag.includes('rel="canonical"'));
            expect(canonical).toHaveLength(1);
            expect(canonical[0]).toContain('href="https://ocrepe.ca' + page.path + '"');
            for (const [language, destination] of [
              ["fr-CA", "/emplacements"],
              ["en-CA", "/en/locations"],
              ["x-default", "/emplacements"],
            ]) {
              expect(
                tags.some(
                  (tag) =>
                    tag.includes('rel="alternate"') &&
                    tag.toLowerCase().includes('hreflang="' + language!.toLowerCase() + '"') &&
                    tag.includes('href="https://ocrepe.ca' + destination + '"'),
                ),
              ).toBe(true);
            }

            const switchLinks = response.html.match(/<a\b[^>]*>/gi) ?? [];
            expect(
              switchLinks.some(
                (tag) =>
                  tag.includes('href="' + page.otherPath + '"') &&
                  tag.toLowerCase().includes("hreflang="),
              ),
            ).toBe(true);
            const schema = response.html.match(
              /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
            );
            expect(JSON.parse(schema?.[1] ?? "{}")).toMatchObject({
              "@type": "WebPage",
              inLanguage: page.language,
              about: [
                { "@type": "Restaurant", address: { streetAddress: "6284 Av. Somerled" } },
                { "@type": "Restaurant", address: { streetAddress: "5839 Rue Jean-Talon E" } },
              ],
            });
          }
        }

        const sitemap = await requestPage(port, host, "/sitemap.xml");
        expect(sitemap.status).toBe(200);
        for (const page of localized) {
          const entry = (sitemap.html.match(/<url>[\s\S]*?<\/url>/g) ?? []).find((url) =>
            url.includes("<loc>https://ocrepe.ca" + page.path + "</loc>"),
          );
          expect(entry).toContain('hreflang="fr-CA" href="https://ocrepe.ca/emplacements"');
          expect(entry).toContain('hreflang="en-CA" href="https://ocrepe.ca/en/locations"');
          expect(entry).toContain('hreflang="x-default" href="https://ocrepe.ca/emplacements"');
        }

        const target = await requestPage(port, host, "/locations");
        const locations = target.html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
        const canonical = target.html.match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0] ?? "";
        expect(target.status).toBe(200);
        expect(canonical).toContain('href="https://ocrepe.ca/locations"');
        expect(locations).toContain("6284 Av. Somerled");
        expect(locations).toContain("5839 Rue Jean-Talon E");
      }
    } finally {
      server.kill();
    }
  },
  20_000,
);
