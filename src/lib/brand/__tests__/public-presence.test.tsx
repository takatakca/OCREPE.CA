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
  "serves the O'Crêpe directory and legacy locations redirect on both hosts",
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

        for (const path of ["/en/locations", "/en/locations/"]) {
          const initial = await requestPage(port, host, path);
          const normalized = path.endsWith("/") && initial.status === 307;
          const steps = [`${initial.status} ${initial.location}`];
          expect(initial.cookies).toHaveLength(0);

          let response = initial;
          if (normalized) {
            expect(initial.location).toBe("/en/locations");
            response = await requestPage(port, host, "/en/locations");
            steps.push(`${response.status} ${response.location}`);
          }

          console.info(`Locations alias ${host}${path}: ${steps.join(" → ")}`);
          expect(response.status).toBe(308);
          expect(response.location).toBe("/locations");
          expect(response.cookies).toHaveLength(0);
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
