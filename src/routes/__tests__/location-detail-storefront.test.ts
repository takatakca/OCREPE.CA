import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { get } from "node:http";
import { createServer, type AddressInfo } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { isNotFound } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";
import { locationBySlug } from "@/config/locations";
import { Route } from "@/routes/locations.$slug";

const current = vi.hoisted(() => ({ host: "ocrepe.ca" }));

vi.mock("@/lib/brand/current", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/brand/current")>();
  const { getBrand, resolveBrandId } = await import("@/config/brands");
  return { ...actual, currentBrand: () => getBrand(resolveBrandId(current.host)) };
});

const load = Route.options.loader as (context: { params: { slug: string } }) => unknown;
const kitchens = [
  ["ndg", "6284 Av. Somerled", "H3X 2B6"],
  ["saint-leonard", "5839 Rue Jean-Talon E", "H1S 1M4"],
] as const;

describe("direct location routing", () => {
  it.each(["ocrepe.ca", "www.ocrepe.ca"])("only accepts the approved kitchens on %s", (host) => {
    current.host = host;
    for (const [slug, street, postalCode] of kitchens) {
      expect(load({ params: { slug } })).toMatchObject({ kitchen: { slug, street, postalCode } });
    }
    for (const slug of ["sainte-catherine", "montreal-nord", "does-not-exist"]) {
      let result;
      try {
        load({ params: { slug } });
      } catch (thrown) {
        result = thrown;
      }
      expect(isNotFound(result)).toBe(true);
    }
  });

  it("returns the existing store record to the PPP route", () => {
    current.host = "pppmtl.com";
    for (const slug of ["ndg", "saint-leonard", "sainte-catherine"]) {
      expect(load({ params: { slug } })).toBe(locationBySlug(slug));
    }
  });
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
  return new Promise<{ status: number; html: string }>((resolve, reject) => {
    const request = get({ hostname: "127.0.0.1", port, path, headers: { host } }, (response) => {
      let html = "";
      response.setEncoding("utf8");
      response.on("data", (chunk: string) => {
        html += chunk;
      });
      response.on("end", () => resolve({ status: response.statusCode ?? 0, html }));
      response.on("error", reject);
    });
    request.on("error", reject);
  });
}

it.runIf(existsSync(serverEntry))(
  "serves brand-specific details, footers and 404s from the compiled app",
  async () => {
    const port = await freePort();
    const server = spawn(process.execPath, [serverEntry], {
      env: { ...process.env, NITRO_HOST: "127.0.0.1", NITRO_PORT: String(port) },
      stdio: "ignore",
    });

    try {
      for (let attempt = 0; ; attempt++) {
        try {
          await requestPage(port, "ocrepe.ca", "/locations/ndg");
          break;
        } catch (error) {
          if (attempt >= 49 || server.exitCode !== null) throw error;
          await delay(100);
        }
      }

      for (const host of ["ocrepe.ca", "www.ocrepe.ca"]) {
        const contact = await requestPage(port, host, "/contact");
        const footer = contact.html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
        const addresses = footer.match(/<address\b[^>]*>[\s\S]*?<\/address>/g) ?? [];
        expect(contact.status).toBe(200);
        expect(addresses).toHaveLength(2);
        expect(addresses[0]).toContain("6284 Av. Somerled");
        expect(addresses[1]).toContain("5839 Rue Jean-Talon E");
        for (const address of addresses) {
          expect(address).toMatch(/11:00 AM to 11:00 PM|11 h à 23 h|11:00 a 23:00/);
        }
        expect(footer).not.toMatch(/6280 Av\.? Somerled|16 h à 3 h/);
        expect(footer).toContain("tel:+14509994999");
        expect(footer).toContain('href="/order"');
        expect(footer).toContain('href="/privacy.html"');

        for (const [slug, street, postalCode] of kitchens) {
          const { status, html } = await requestPage(port, host, `/locations/${slug}`);
          const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
          expect(status).toBe(200);
          expect(main).toContain(street);
          expect(main).toContain(postalCode);
          expect(main).toMatch(/11:00 AM to 11:00 PM|11 h à 23 h|11:00 a 23:00/);
          expect(main).toContain("tel:+14509994999");
          expect(main).toContain(encodeURIComponent(street));
          expect(main).not.toMatch(/6280 Av\. Somerled|href="\/order"|iframe/);
          const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
          expect(footer).not.toContain("<address");
          expect(html).toContain(`https://ocrepe.ca/locations/${slug}`);
          const schema = [
            ...html.matchAll(
              /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
            ),
          ]
            .flatMap(([, json]) => (json ? [JSON.parse(json)] : []))
            .find((entry) => entry["@type"] === "Restaurant");
          expect(schema).toMatchObject({
            address: { streetAddress: street, postalCode },
            openingHoursSpecification: [{ opens: "11:00", closes: "23:00" }],
          });
        }
        for (const slug of ["sainte-catherine", "montreal-nord"]) {
          expect((await requestPage(port, host, `/locations/${slug}`)).status).toBe(404);
        }
      }

      const ppp = await requestPage(port, "pppmtl.com", "/locations/ndg");
      expect(ppp.status).toBe(200);
      expect(ppp.html).toContain("6280 Av. Somerled");
      expect(ppp.html).toContain('href="/order"');
      expect((await requestPage(port, "pppmtl.com", "/locations/sainte-catherine")).status).toBe(
        200,
      );
    } finally {
      server.kill();
    }
  },
  20_000,
);
