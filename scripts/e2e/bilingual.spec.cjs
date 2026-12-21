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

test("saved cart survives switching order language and reloading", async ({ page }) => {
  await page.goto(base + "/order");
  await page.getByRole("button", { name: /add to order/i }).first().waitFor({
    state: "visible",
    timeout: 10000,
  }).catch(async () => {
    await page.locator("button").filter({ hasText: /crêpe|waffle/i }).first().click();
  });
  await page.getByRole("button", { name: /add to order/i }).first().click();
  const readCart = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("ppp.session.v1") || "{}").cart || []);
  await expect.poll(async () => (await readCart()).length).toBeGreaterThan(0);
  const before = await readCart();
  await page.getByRole("link", { name: "FR", exact: true }).first().click();
  await expect(page).toHaveURL(/\/commander(?:\?|$)/);
  await expect.poll(readCart).toEqual(before);
  await page.reload();
  await expect.poll(readCart).toEqual(before);
});
