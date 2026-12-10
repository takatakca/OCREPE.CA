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
