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
  const fixture = {
    lineId: "e2e-orange-crush",
    itemId: "orange-crush",
    quantity: 2,
    instructions: "",
    unitPrice: 3,
    selections: {},
  };
  await page.addInitScript((line) => {
    if (!localStorage.getItem("ppp.session.v1")) {
      localStorage.setItem(
        "ppp.session.v1",
        JSON.stringify({ lang: "en", locationId: "loc-ndg-somerled", cart: [line] }),
      );
    }
  }, fixture);
  await page.goto(base + "/order");
  const readCart = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("ppp.session.v1") || "{}").cart || []);
  await expect.poll(readCart).toEqual([fixture]);
  await page.getByRole("link", { name: "FR", exact: true }).first().click();
  await expect(page).toHaveURL(/\/commander(?:\?|$)/);
  await expect.poll(readCart).toEqual([fixture]);
  await page.reload();
  await expect.poll(readCart).toEqual([fixture]);
});

test("adds a known available product through the order interface", async ({ page }) => {
  await page.goto(base + "/order?item=orange-crush");
  const add = page.getByRole("button", { name: /add to order/i });
  await expect(add).toBeVisible();
  await expect(add).toBeEnabled();
  await add.click();
  const readCart = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("ppp.session.v1") || "{}").cart || []);
  await expect.poll(readCart).toEqual([
    expect.objectContaining({
      itemId: "orange-crush",
      quantity: 1,
      unitPrice: 3,
      selections: {},
    }),
  ]);
  await page.reload();
  await expect
    .poll(readCart)
    .toEqual([expect.objectContaining({ itemId: "orange-crush", quantity: 1, unitPrice: 3 })]);
});
