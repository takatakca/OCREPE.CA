import { describe, expect, it } from "vitest";
import { brandDishIds, getBrand } from "@/config/brands";
import { menuRepository } from "@/lib/menu-repository";
import { mobileCatalog } from "@/lib/mobile/mobile-api.server";

const flags = { onlineOrdering: false, interac: false };

describe("O'Crêpe product scope in the mobile catalogue", () => {
  it.each(["https://ocrepe.ca", "https://www.ocrepe.ca"])(
    "serves only the ten approved dishes and their categories on %s",
    (origin) => {
      const ids = new Set(brandDishIds(getBrand("ocrepe")));
      const expected = menuRepository
        .getItems(null)
        .filter(
          (item) => item.isAvailable && item.cloverItemId != null && ids.has(item.cloverItemId),
        )
        .map(({ id, price }) => ({ id, price }));
      const catalog = mobileCatalog(origin, flags);

      expect(expected).toHaveLength(10);
      expect(catalog.items.map(({ id, price }) => ({ id, price }))).toEqual(expected);
      expect(new Set(catalog.categories.map(({ id }) => id))).toEqual(
        new Set(catalog.items.map(({ categoryId }) => categoryId)),
      );
      expect(catalog.offers).toEqual([]);
      expect(catalog.checkout.onlineOrdering).toBe(false);
    },
  );

  it.each(["https://pppmtl.com", "https://www.pppmtl.com"])(
    "keeps the shared menu, active offers and publication timestamp on %s",
    (origin) => {
      const catalog = mobileCatalog(origin, flags);
      expect(catalog.items.map(({ id }) => id)).toEqual(
        menuRepository
          .getItems(null)
          .filter(({ isAvailable }) => isAvailable)
          .map(({ id }) => id),
      );
      expect(catalog.offers.map(({ id }) => id)).toEqual(
        menuRepository.getOffers(null).map(({ id }) => id),
      );
      expect(new Date(catalog.generatedAt).toISOString()).toBe(catalog.generatedAt);
    },
  );
});
