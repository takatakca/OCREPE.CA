import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = "https://ocrepe.ca";
const pages = [
  { file: "index.html", url: "/", lang: "fr-CA", og: "fr_CA" },
  { file: "menu/index.html", url: "/menu/", lang: "fr-CA", og: "fr_CA" },
  { file: "emplacements/index.html", url: "/emplacements/", lang: "fr-CA", og: "fr_CA" },
  { file: "commander/index.html", url: "/commander/", lang: "fr-CA", og: "fr_CA" },
  { file: "mentions-legales/index.html", url: "/mentions-legales/", lang: "fr-CA", og: "fr_CA" },
  { file: "en/index.html", url: "/en/", lang: "en-CA", og: "en_CA" },
  { file: "en/menu/index.html", url: "/en/menu/", lang: "en-CA", og: "en_CA" },
  { file: "en/locations/index.html", url: "/en/locations/", lang: "en-CA", og: "en_CA" },
  { file: "en/order/index.html", url: "/en/order/", lang: "en-CA", og: "en_CA" },
  { file: "en/legal-notice/index.html", url: "/en/legal-notice/", lang: "en-CA", og: "en_CA" }
];

for (const page of pages) {
  const html = await readFile(new URL(`../dist/${page.file}`, import.meta.url), "utf8");
  assert.ok(html.includes(`<html lang="${page.lang}">`), `${page.file}: wrong html lang`);
  assert.ok(html.includes(`<link rel="canonical" href="${origin}${page.url}" />`), `${page.file}: wrong canonical`);
  assert.ok(html.includes(`<meta property="og:locale" content="${page.og}" />`), `${page.file}: wrong Open Graph locale`);
  assert.ok(html.includes(`hreflang="fr-CA"`) && html.includes(`hreflang="en-CA"`), `${page.file}: missing language alternates`);
  assert.ok(!html.includes("%TITLE%") && !html.includes("%DESCRIPTION%"), `${page.file}: unresolved template placeholder`);

  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(jsonLdMatch, `${page.file}: missing JSON-LD`);
  const jsonLd = JSON.parse(jsonLdMatch[1]);
  const restaurants = jsonLd["@graph"].filter((item) => item["@type"] === "Restaurant");
  assert.equal(restaurants.length, 2, `${page.file}: expected two canonical locations`);
  assert.ok(!JSON.stringify(jsonLd).includes("Hochelaga"), `${page.file}: inactive location leaked into structured data`);
}

const robots = await readFile(new URL("../dist/robots.txt", import.meta.url), "utf8");
const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`), "robots.txt does not reference the sitemap");
assert.equal((sitemap.match(/<url>/g) ?? []).length, 10, "sitemap must contain ten localized URLs");
for (const page of pages) {
  assert.ok(sitemap.includes(`<loc>${origin}${page.url}</loc>`), `sitemap missing ${page.url}`);
}
assert.ok(sitemap.includes('hreflang="fr-CA"') && sitemap.includes('hreflang="en-CA"'), "sitemap is missing language alternates");

console.log(`Verified ${pages.length} static pages, canonical URLs, locales, JSON-LD, robots.txt and sitemap.xml.`);
