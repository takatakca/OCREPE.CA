const { test, expect } = require("@playwright/test");

const base = process.env.E2E_BASE_URL || "http://localhost:3000";
const origin = new URL(base);
if (!["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname)) {
  throw new Error("E2E requires a local isolated server");
}

test("French and English routes expose reciprocal SEO", async ({ page }) => {
  for (const [fr, en] of [
    ["/a-propos", "/about"],
    ["/menu-fr", "/menu"],
    ["/commander", "/order"],
  ]) {
    for (const [path, language] of [
      [fr, "fr-CA"],
      [en, "en-CA"],
    ]) {
      const response = await page.goto(base + path);
      expect(response.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.locator('link[rel="alternate"][hreflang="fr-CA"]')).toHaveAttribute(
        "href",
        new RegExp(fr + "$"),
      );
      await expect(page.locator('link[rel="alternate"][hreflang="en-CA"]')).toHaveAttribute(
        "href",
        new RegExp(en + "$"),
      );
    }
  }
});

test("French order deep link initializes search", async ({ page }) => {
  await page.goto(base + "/commander?q=chocolat");
  await expect(page.getByPlaceholder("Chercher crêpe, gaufre, gâteau…")).toHaveValue("chocolat");
});
