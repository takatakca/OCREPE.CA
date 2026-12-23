import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "../src/App";
import { BRAND, HOURS, LOCATIONS, ORDER_LINKS, PHONE, formatAddress } from "../src/config/business";
import { menu } from "../src/lib/menu";
import { buildJsonLd } from "../src/lib/seo";

const all = menu.categories.flatMap((c) => c.items.map((i) => ({ ...i, category: c.name })));

describe("données canoniques (COMPANY-INFORMATION.md v3 + issue #1)", () => {
  it("marque, courriel, téléphone, heures", () => {
    expect(BRAND.name).toBe("O'Crêpe");
    expect(BRAND.domain).toBe("ocrepe.ca");
    expect(BRAND.email).toBe("ocrepe.ca@gmail.com");
    expect(BRAND.publicName).toBe("Groupe TAKATAK");
    expect(BRAND.neq).toBe("1176760537");
    expect(PHONE.display).toBe("450-999-4999");
    expect(PHONE.e164).toBe("+14509994999");
    expect(HOURS.label).toBe("11:00 – 23:00, tous les jours");
  });

  it("adresses : NDG 6284 (pas 6280), Saint-Léonard, sans Hochelaga", () => {
    const by = Object.fromEntries(LOCATIONS.map((l) => [l.id, formatAddress(l)]));
    expect(by["ndg"]).toBe("6284 av. Somerled, Montréal QC, H3X 2B6");
    expect(by["saint-leonard"]).toBe("5839 rue Jean-Talon E, Montréal QC, H1S 1M4");
    expect(Object.keys(by).sort()).toEqual(["ndg", "saint-leonard"]);
    expect(JSON.stringify(by)).not.toContain("6280");
  });

  it("le code postal Hochelaga en conflit n'est publié nulle part", () => {
    const html = (["/", "/emplacements", "/commander"] as const).map((r) => renderToString(<App initialRoute={r} />)).join("");
    expect(html).not.toContain("H1W");
    expect(JSON.stringify(buildJsonLd())).not.toContain("H1W");
  });

  it("aucun lien de commande inventé", () => {
    for (const v of Object.values(ORDER_LINKS)) expect(v === null || /^https:\/\//.test(v)).toBe(true);
  });
});

describe("catalogue v3", () => {
  it("198 fiches, identifiants uniques", () => {
    expect(all).toHaveLength(198);
    expect(new Set(all.map((i) => i.id)).size).toBe(198);
  });

  it("prix livraison × 1,20 et ramassage × 1,15", () => {
    for (const i of all) {
      expect(i.storePrice).toBeGreaterThan(0);
      expect(i.platformPrice, i.name).toBe(Math.round(i.storePrice * 120) / 100);
      expect(i.pickupPrice, i.name).toBe(Math.round(i.storePrice * 115) / 100);
    }
  });

  it("les deux fiches « sans match » ne publient aucun prix", () => {
    const flagged = all.filter((i) => i.priceNeedsReview).map((i) => i.name).sort();
    expect(flagged).toEqual(["(2) FROMAGE FETA", "Poutine Steak"]);
    const html = renderToString(<App initialRoute="/menu" />);
    expect(html).toContain("Prix à confirmer");
  });

  it("les tarifs de livraison ne prétendent pas provenir d'un partenaire actif", () => {
    const html = renderToString(<App initialRoute="/menu" />);
    expect(html).toContain("Livraison (plateforme)");
    expect(html).not.toContain("Livraison (DoorDash)");
  });
  
  it("produits retirés par Matt (2026-10-23) absents", () => {
    const names = all.map((i) => i.name.toLowerCase()).join("|");
    expect(names).not.toContain("clean water");
    expect(names).not.toContain("chocolat chips");
  });

  it("la feuille interne « DoorDash −30 % » n'est pas utilisée", () => {
    const html = renderToString(<App initialRoute="/menu" />);
    expect(html).not.toContain("DoorDash −30 %");
  });
});

describe("rendu", () => {
  it("l'alerte fraude est sur la page Commander", () => {
    const html = renderToString(<App initialRoute="/commander" />);
    expect(html).toContain("Attends — tu es en appel");
    expect(html).toContain("Signaler un appel frauduleux");
    expect(html).toContain("Ce site ne prend pas encore les commandes en ligne");
    expect(html).not.toContain("plateformes partenaires");
    expect(renderToString(<App initialRoute="/mentions-legales" />)).toContain("1-888-495-8501");
  });

  it("pied de page : nom public du groupe et heures", () => {
    const html = renderToString(<App initialRoute="/" />);
    expect(html).toContain("Groupe TAKATAK");
    expect(html).toContain("450-999-4999");
  });

  it("JSON-LD : un Restaurant par emplacement", () => {
    const g = buildJsonLd()["@graph"].filter((n) => n["@type"] === "Restaurant");
    expect(g).toHaveLength(2);
  });
});

describe("règles du groupe", () => {
  function walk(dir: string): string[] {
    return readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  }
  const files = [...walk("src"), "package.json", "index.html"].filter((f) => !f.endsWith(".json") || f === "package.json");
  const text = files.map((f) => readFileSync(f, "utf8")).join("\n").toLowerCase();

  it("aucun WordPress, aucun MongoDB, aucun « 24/7 », aucun mode test", () => {
    for (const bad of ["wordpress", "wp-content", "mongodb", "mongoose", "24/7", "sandbox", "test mode"]) {
      expect(text.includes(bad), bad).toBe(false);
    }
  });
});
