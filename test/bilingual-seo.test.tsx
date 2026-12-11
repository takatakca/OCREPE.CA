import { readFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "../src/App";
import { COPY, pathForRoute, routeFromPath, localeFromPath } from "../src/lib/i18n";
import { buildJsonLd, pageMetadata, SEO_ROUTES } from "../src/lib/seo";

describe("FR/EN route architecture", () => {
  it("maps all French and English section URLs to the same logical routes", () => {
    for (const route of SEO_ROUTES) {
      expect(routeFromPath(pathForRoute(route, "fr"))).toBe(route);
      expect(routeFromPath(pathForRoute(route, "en"))).toBe(route);
    }
    expect(localeFromPath("/en/locations/")).toBe("en");
    expect(localeFromPath("/emplacements/")).toBe("fr");
  });

  it("renders the English storefront and its English navigation", () => {
    const html = renderToString(<App initialRoute="/" initialLocale="en" />);
    expect(html).toContain(COPY.en.homeTitle);
    expect(html).toContain("Two Montreal kitchens");
    expect(html).toContain('href="/en/menu/"');
    expect(html).not.toContain("Notre nouveau site arrive bientôt");
  });

  it("renders the English ordering limitation honestly", () => {
    const html = renderToString(<App initialRoute="/commander" initialLocale="en" />);
    expect(html).toContain("Online ordering is not enabled");
    expect(html).toContain("This website does not process carts or payments.");
    expect(html).toContain("Wait — are you on a call?");
  });

  it("keeps the master catalogue language explicit on English pages", () => {
    const html = renderToString(<App initialRoute="/menu" initialLocale="en" />);
    expect(html).toContain(COPY.en.catalogueLanguageNote);
    expect(html).toContain("Third-party platform (catalogue reference)");
  });
});

describe("localized SEO metadata and structured data", () => {
  it("produces distinct canonical URLs and language metadata", () => {
    expect(pageMetadata("fr", "/").url).toBe("https://ocrepe.ca/");
    expect(pageMetadata("en", "/").url).toBe("https://ocrepe.ca/en/");
    expect(pageMetadata("en", "/emplacements").title).toContain("Locations");
    expect(pageMetadata("fr", "/emplacements").title).toContain("Emplacements");
  });

  it("keeps schema locations canonical and adds language/webpage entities", () => {
    const graph = buildJsonLd("en", "/");
    const restaurants = graph["@graph"].filter((node) => node["@type"] === "Restaurant");
    expect(restaurants).toHaveLength(2);
    expect(JSON.stringify(graph)).toContain("en-CA");
    expect(JSON.stringify(graph)).toContain("6284 av. Somerled");
    expect(JSON.stringify(graph)).not.toContain("Hochelaga");
    expect(JSON.stringify(graph)).not.toContain("AggregateRating");
  });

  it("publishes sitemap URLs for both languages and links it from robots", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(sitemap).toContain("https://ocrepe.ca/en/");
    expect(sitemap).toContain("https://ocrepe.ca/en/legal-notice/");
    expect(sitemap).toContain('hreflang="fr-CA"');
    expect(sitemap).toContain('hreflang="en-CA"');
    expect(robots).toContain("Sitemap: https://ocrepe.ca/sitemap.xml");
  });
});
