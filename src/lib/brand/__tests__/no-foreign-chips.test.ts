import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(new URL(`../../../../${p}`, import.meta.url), "utf8");

describe("suggestions de recherche O'Crêpe", () => {
  it("n'affichent aucun plat d'une autre marque", () => {
    for (const file of [
      "src/components/home/hero.tsx",
      "src/components/search/search-overlay.tsx",
    ]) {
      expect(read(file)).not.toMatch(/shawarma|burger|combo/i);
    }
  });
});

describe("descriptif du restaurant", () => {
  it("ne se présente pas comme un « fast food » (mot venu d'une autre marque)", () => {
    for (const file of [
      "src/lib/brand/facts.ts",
      "src/lib/brand/schema.ts",
      "src/components/franchise/brand-store.tsx",
    ]) {
      const code = read(file)
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/^\s*\/\/.*$/gm, "");
      expect(code).not.toMatch(/fast[- ]food/i);
    }
  });

  it("n'affiche pas de promesse de franchise non documentée sur l'accueil", () => {
    expect(read("src/components/home/franchise-careers.tsx")).not.toMatch(
      /proven kitchen system|système de cuisine éprouvé/i,
    );
  });
});
