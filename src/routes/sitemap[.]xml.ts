import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { restaurantLocations } from "@/config/locations";
import { currentBrand, currentOrigin } from "@/lib/brand/current";
import {
  LOCATIONS_PAGE_LANGUAGES,
  LOCATIONS_PAGE_PATHS,
  locationsPageAlternates,
} from "@/lib/brand/locations-page-language";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  locationsAlternate?: boolean;
  aboutAlternate?: boolean;
  localizedPair?: { fr: string; en: string };
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // Each domain lists its own pages: a franchise brand has its store page and the shared pages.
        const origin = currentOrigin();
        const franchise: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/marques", changefreq: "weekly", priority: "0.7" },
          { path: "/menu", changefreq: "daily", priority: "0.6" },
          { path: "/order", changefreq: "daily", priority: "0.6" },
          { path: "/gift-cards", changefreq: "monthly", priority: "0.4" },
        ];
        const entries: SitemapEntry[] =
          currentBrand().id !== "ocrepe"
            ? franchise
            : [
                { path: "/marques", changefreq: "weekly", priority: "0.8" },
                { path: "/", changefreq: "weekly", priority: "1.0" },
                {
                  path: "/order",
                  changefreq: "daily",
                  priority: "0.9",
                  localizedPair: { fr: "/commander", en: "/order" },
                },
                {
                  path: "/commander",
                  changefreq: "daily",
                  priority: "0.9",
                  localizedPair: { fr: "/commander", en: "/order" },
                },
                {
                  path: "/menu",
                  changefreq: "daily",
                  priority: "0.9",
                  localizedPair: { fr: "/menu-fr", en: "/menu" },
                },
                {
                  path: "/menu-fr",
                  changefreq: "daily",
                  priority: "0.9",
                  localizedPair: { fr: "/menu-fr", en: "/menu" },
                },
                { path: "/offers", changefreq: "daily", priority: "0.8" },
                { path: "/gift-cards", changefreq: "monthly", priority: "0.6" },
                { path: "/track", changefreq: "weekly", priority: "0.6" },
                { path: "/phone-order", changefreq: "monthly", priority: "0.5" },
                { path: "/connect", changefreq: "monthly", priority: "0.5" },
                { path: "/around-the-web", changefreq: "monthly", priority: "0.5" },
                { path: "/locations", changefreq: "weekly", priority: "0.8" },
                ...LOCATIONS_PAGE_LANGUAGES.map<SitemapEntry>((language) => ({
                  path: LOCATIONS_PAGE_PATHS[language],
                  changefreq: "weekly",
                  priority: "0.8",
                  locationsAlternate: true,
                })),
                ...restaurantLocations.map<SitemapEntry>((l) => ({
                  path: `/locations/${l.slug}`,
                  changefreq: "monthly",
                  priority: l.lifecycleStatus === "open" ? "0.8" : "0.4",
                })),
                { path: "/about", changefreq: "monthly", priority: "0.6", aboutAlternate: true },
                { path: "/a-propos", changefreq: "monthly", priority: "0.6", aboutAlternate: true },
                { path: "/franchise", changefreq: "monthly", priority: "0.6" },
                { path: "/careers", changefreq: "monthly", priority: "0.5" },
                { path: "/support", changefreq: "monthly", priority: "0.5" },
                { path: "/faq", changefreq: "monthly", priority: "0.5" },
                { path: "/contact", changefreq: "monthly", priority: "0.5" },
              ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${origin}${e.path}</loc>`,
            ...(e.locationsAlternate
              ? locationsPageAlternates(origin).map(
                  ({ hrefLang, href }) =>
                    `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}" />`,
                )
              : []),
            ...(e.aboutAlternate
              ? [
                  `    <xhtml:link rel="alternate" hreflang="fr-CA" href="${origin}/a-propos" />`,
                  `    <xhtml:link rel="alternate" hreflang="en-CA" href="${origin}/about" />`,
                  `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/a-propos" />`,
                ]
              : []),
            ...(e.localizedPair
              ? [
                  `    <xhtml:link rel="alternate" hreflang="fr-CA" href="${origin}${e.localizedPair.fr}" />`,
                  `    <xhtml:link rel="alternate" hreflang="en-CA" href="${origin}${e.localizedPair.en}" />`,
                  `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${e.localizedPair.fr}" />`,
                ]
              : []),
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
