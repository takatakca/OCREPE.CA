import { describe, expect, it } from "vitest";
import {
  BRANDS,
  DEFAULT_BRAND_ID,
  GROUP_PHONE,
  KITCHENS,
  brandDishIds,
  brandPhone,
  defaultKitchen,
  formatTime,
  hoursText,
  isPreviewHost,
  listKitchens,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
} from "@/config/brands";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import { brandsInKitchen, factualAbout, itemForClover, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";
import { pppBusiness } from "@/config/business";
import { restaurantLocations } from "@/config/locations";

const ocrepe = BRANDS.find((b) => b.id === "ocrepe")!;

describe("O'Crêpe is the only brand in this repository", () => {
  it("has exactly one brand, the default one, on ocrepe.ca", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["ocrepe"]);
    expect(DEFAULT_BRAND_ID).toBe("ocrepe");
    expect(ocrepe.domain).toBe("ocrepe.ca");
    expect(ocrepe.name).toBe("O'Crêpe");
  });

  it("shows real dishes, each with a Clover slot and a real photo", () => {
    const ids = brandDishIds(ocrepe);
    expect(ids.length).toBeGreaterThanOrEqual(10);
    for (const id of [...ids, ...ocrepe.heroItems]) {
      expect(itemForClover(id), id).not.toBeNull();
      expect(cloverPhotoIds.includes(id), `${id} photo`).toBe(true);
    }
  });

  it("uses the catalogue artwork for all ten public menu items", () => {
    expect(itemForClover("FM3GRQBRXJT5M")?.image).toBe("/menu/ocrepe/crepe.webp");
    expect(itemForClover("PKW78B88KZHPY")?.image).toBe("/menu/ocrepe/gateau-nutella.webp");
    expect(itemForClover("9PZ89C9Y5VJA0")?.image).toBe("/menu/ocrepe/gateau-oreo.webp");
    expect(itemForClover("E7T25Y1XPHN3A")?.image).toBe("/menu/ocrepe/gateau-ferrero-rocher.webp");
    expect(itemForClover("4RZHQEWZ5EZ8W")?.image).toBe("/menu/ocrepe/gaufre.webp");
    expect(itemForClover("9BH4C37D32D98")?.image).toBe("/menu/ocrepe/cheesecake-oreo.webp");
    expect(itemForClover("XBC44J0XGW846")?.image).toBe("/menu/ocrepe/slush.webp");
    expect(itemForClover("SVDF5RFFFHAPY")?.image).toBe("/menu/ocrepe/orange-crush.webp");
    expect(itemForClover("6CE1CW5KW31MT")?.image).toBe("/menu/ocrepe/coca-cola.webp");
    expect(itemForClover("JX7E4HAPBSHAA")?.image).toBe("/menu/ocrepe/pepsi.webp");
  });

  it("carries no other brand's name, store or Hochelaga", () => {
    const text = JSON.stringify([BRANDS, KITCHENS, restaurantLocations, pppBusiness]);
    expect(text).not.toMatch(/hochelaga/i);
    expect(text).not.toMatch(/ppp|pizzeria|pppmtl/i);
    expect(text).not.toContain("27982486");
    expect(text).not.toContain("33596721"); // Inactive Hochelaga store, never Saint-Léonard.
  });

  it("never calls the brand a ghost, virtual or delivery-only kitchen", () => {
    const words = /ghost|virtu|delivery[- ]only|livraison seulement|cuisine fantôme/i;
    expect(words.test(JSON.stringify(ocrepe))).toBe(false);
    expect(words.test(llmsTxt(ocrepe))).toBe(false);
  });

  it('says "breuvage", never "boisson"', () => {
    const text = [JSON.stringify(ocrepe), llmsTxt(ocrepe), factualAbout(ocrepe, "fr")].join(" ");
    expect(text).not.toMatch(/boisson/i);
  });
});

describe("O'Crêpe data (Matt's directive)", () => {
  it("uses 450-999-4999 everywhere", () => {
    expect(GROUP_PHONE).toEqual({ display: "450-999-4999", e164: "+14509994999" });
    expect(brandPhone(ocrepe).display).toBe("450-999-4999");
    expect(pppBusiness.phone.display).toBe("450-999-4999");
    expect(pppBusiness.phone.e164).toBe("+14509994999");
    for (const l of restaurantLocations) expect(l.phone?.display).toBe("450-999-4999");
  });

  it("has the two real addresses: 6284 Somerled (NDG) and 5839 Jean-Talon E (Saint-Léonard)", () => {
    expect(KITCHENS.ndg).toMatchObject({
      street: "6284 Av Somerled",
      city: "Montréal",
      region: "QC",
      postalCode: "H3X 2B6",
    });
    expect(KITCHENS["st-leonard"]).toMatchObject({
      street: "5839 Rue Jean-Talon E",
      city: "Montréal",
      region: "QC",
      postalCode: "H1S 1M4",
    });
    expect(pppBusiness.address.oneLine).toBe("6284 Av. Somerled, Montréal, QC H3X 2B6");
    expect(JSON.stringify(restaurantLocations)).not.toContain("6280");
  });

  it("is open 11:00–23:00 every day in both kitchens (the 16:00–03:00 exception is PPP NDG only)", () => {
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(hoursText(KITCHENS.ndg, "fr")).toBe("Tous les jours, de 11 h à 23 h");
    const text = JSON.stringify([ocrepe, llmsTxt(ocrepe), brandJsonLd(ocrepe)]);
    for (const late of ["16:00", "03:00", "16 h", "3 h 00"]) expect(text).not.toContain(late);
    expect(text).not.toMatch(/(^|\D)3 h(\D|$)/);
  });

  it("serves only NDG and Saint-Léonard", () => {
    expect(listKitchens(ocrepe)).toEqual(["ndg", "st-leonard"]);
    expect(defaultKitchen(ocrepe)).toBe("ndg");
    expect(brandsInKitchen("ndg").map((b) => b.id)).toEqual(["ocrepe"]);
    expect(brandsInKitchen("st-leonard").map((b) => b.id)).toEqual(["ocrepe"]);
  });

  it("gives the same address and phone in the page facts, llms.txt and schema.org", () => {
    const about = factualAbout(ocrepe, "fr");
    const llms = llmsTxt(ocrepe);
    const ld = JSON.stringify(brandJsonLd(ocrepe));
    for (const k of ocrepe.kitchens.map((x) => KITCHENS[x.kitchen])) {
      expect(about).toContain(k.street);
      expect(llms).toContain(k.street);
      expect(ld).toContain(k.street);
      expect(ld).toContain(k.postalCode);
    }
    expect(about).toContain("450-999-4999");
  });

  it("publishes a menu only for the location with a verified catalogue", () => {
    const graph = brandJsonLd(ocrepe)["@graph"];
    expect(graph).toContainEqual(
      expect.objectContaining({
        url: "https://ocrepe.ca/locations/ndg",
        hasMenu: { "@id": "https://ocrepe.ca/#menu" },
      }),
    );
    const saintLeonard = graph.find(
      (node) => "url" in node && node.url === "https://ocrepe.ca/locations/saint-leonard",
    );
    expect(saintLeonard).toBeDefined();
    expect(saintLeonard).not.toHaveProperty("hasMenu");
  });

  it("links no marketplace store until one is live", () => {
    for (const k of ocrepe.kitchens) for (const link of k.orderLinks) expect(link.live).toBe(false);
  });
});

describe("domain → brand", () => {
  it("reads ocrepe.ca, www. and preview. hosts", () => {
    expect(resolveBrandId("ocrepe.ca")).toBe("ocrepe");
    expect(resolveBrandId("www.ocrepe.ca")).toBe("ocrepe");
    expect(resolveBrandId("preview.ocrepe.ca")).toBe("ocrepe");
    expect(resolveBrandId("OCREPE.CA:443")).toBe("ocrepe");
  });

  it("reads preview hosts (Coolify sslip.io, localhost)", () => {
    expect(resolveBrandId("ocrepe-ca.31-220-96-134.sslip.io")).toBe("ocrepe");
    expect(resolveBrandId("ocrepe.localhost:3000")).toBe("ocrepe");
    expect(isPreviewHost("ocrepe-ca.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("ocrepe.ca")).toBe(false);
  });

  it("falls back to O'Crêpe for any other host", () => {
    expect(resolveBrandId("")).toBe("ocrepe");
    expect(resolveBrandId("evil.example.com")).toBe("ocrepe");
    expect(resolveBrandId("ocrepe.ca.evil.example.com")).toBe("ocrepe");
  });
});

describe("links and time formats", () => {
  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
    expect(uuidToBase64Url("6cbb374c-c3a2-5951-b88c-11142bd5121a")).toBe("bLs3TMOiWVG4jBEUK9USGg");
    expect(orderLinkUrl({ platform: "doordash", store: "34525477", live: true }, "fr")).toBe(
      "https://www.doordash.com/fr-CA/store/34525477/",
    );
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("16:30", "fr")).toBe("16 h 30");
    expect(formatTime("23:00", "fr")).toBe("23 h");
    expect(formatTime("11:00", "en")).toBe("11:00 AM");
  });
});
