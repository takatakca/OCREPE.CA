import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { BRAND, HOURS, LOCATIONS, PHONE } from "./src/config/business.ts";
import { pathForRoute, type Locale } from "./src/lib/i18n.ts";
import { buildJsonLd, pageMetadata, SEO_ROUTES } from "./src/lib/seo.ts";

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderSeo(html: string, locale: Locale, route: (typeof SEO_ROUTES)[number]): string {
  const meta = pageMetadata(locale, route);
  const alternates = [
    `<link rel="alternate" hreflang="fr-CA" href="${BRAND.url}${pathForRoute(route, "fr")}" />`,
    `<link rel="alternate" hreflang="en-CA" href="${BRAND.url}${pathForRoute(route, "en")}" />`,
    `<link rel="alternate" hreflang="x-default" href="${BRAND.url}${pathForRoute(route, "fr")}" />`
  ].join("\n    ");
  const jsonLd = `<script type="application/ld+json">${JSON.stringify(buildJsonLd(locale, route))}</script>`;
  const noscript = `${BRAND.name} — ${PHONE.display} — ${locale === "fr" ? HOURS.label : "Daily, 11:00 a.m. to 11:00 p.m."} — ${LOCATIONS.map((location) => location.street).join(" · ")}`;

  let output = html
    .replace(/<html lang="[^"]*">/, `<html lang="${meta.languageLabel}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(meta.description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${meta.url}" />`)
    .replace(/<meta property="og:locale"[^>]*>/, `<meta property="og:locale" content="${meta.ogLocale}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(meta.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${meta.url}" />`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${escapeHtml(noscript)}</noscript>`);

  output = output.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, "");
  output = output.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  output = output.includes("<!--ALTERNATES-->")
    ? output.replace("<!--ALTERNATES-->", alternates)
    : output.replace("</head>", `${alternates}\n  </head>`);
  output = output.includes("<!--JSONLD-->")
    ? output.replace("<!--JSONLD-->", jsonLd)
    : output.replace("</head>", `${jsonLd}\n  </head>`);
  return output;
}

function seoPages(): Plugin {
  return {
    enforce: "post",
    name: "ocrepe-bilingual-seo-pages",
    transformIndexHtml(html) {
      return renderSeo(html, "fr", "/");
    },
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset") throw new Error("Expected index.html in the Vite build output.");
      const template = String(index.source);
      for (const locale of ["fr", "en"] as const) {
        for (const route of SEO_ROUTES) {
          if (locale === "fr" && route === "/") continue;
          const publicPath = pathForRoute(route, locale);
          const fileName = `${publicPath.replace(/^\/|\/$/g, "")}/index.html`;
          this.emitFile({ type: "asset", fileName, source: renderSeo(template, locale, route) });
        }
      }
      index.source = renderSeo(template, "fr", "/");
    }
  };
}

export default defineConfig({
  plugins: [react(), seoPages()],
  test: { environment: "node", include: ["test/**/*.test.ts", "test/**/*.test.tsx"] }
});
