import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { BRAND, HOURS, LOCATIONS, PHONE } from "./src/config/business.ts";
import { buildJsonLd } from "./src/lib/seo.ts";

/** Injecte titre, description et JSON-LD depuis la config canonique (une seule source de vérité). */
function seo(): Plugin {
  const title = `${BRAND.name} — crêpes, gaufres et desserts à Montréal`;
  const description = `${BRAND.name} : ${BRAND.tagline} ${HOURS.label}. Appelez le ${PHONE.display}.`;
  const noscript = `${BRAND.name} — ${PHONE.display} — ${HOURS.label} — ${LOCATIONS.map((l) => l.street).join(" · ")}`;
  return {
    name: "ocrepe-seo",
    transformIndexHtml(html) {
      return html
        .replaceAll("%TITLE%", title)
        .replaceAll("%DESCRIPTION%", description)
        .replaceAll("%URL%", BRAND.url)
        .replace("%NOSCRIPT%", noscript)
        .replace("<!--JSONLD-->", `<script type="application/ld+json">${JSON.stringify(buildJsonLd())}</script>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  test: { environment: "node", include: ["test/**/*.test.ts", "test/**/*.test.tsx"] },
});
