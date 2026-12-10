import { describe, expect, it } from "vitest";
import { publicInventory } from "./public-inventory";
import inventory from "@/data/clover/inventory.snapshot.json";
import { menuItems, publicMenuItems, itemsInCategory } from "@/data/menu";
import { menuRepository } from "@/lib/menu-repository";
import { reconcileSavedCart } from "@/lib/cart";
import { NDG_LOCATION_ID, canOrder, dailyHours, locationBySlug } from "@/config/locations";

describe("O'Crêpe storefront boundaries", () => {
  it("keeps out-of-brand product ids and options out of direct links and collections", () => {
    const ids = new Set(publicMenuItems.map((item) => item.id));
    expect(ids.size).toBe(10);
    expect(menuItems.length).toBeGreaterThan(ids.size);
    for (const item of menuItems) {
      if (ids.has(item.id)) {
        expect(menuRepository.getItem(item.id)?.cloverItemId).toBe(item.cloverItemId);
        expect(menuRepository.getModifierGroups(item.id)).toEqual(item.modifierGroups ?? []);
      } else {
        expect(menuRepository.getItem(item.id)).toBeNull();
        expect(menuRepository.getModifierGroups(item.id)).toEqual([]);
        expect(itemsInCategory(item.categoryId).some((row) => row.id === item.id)).toBe(false);
      }
    }
    for (const rail of menuRepository.getCollections()) {
      expect(rail.itemIds.length).toBeGreaterThan(0);
      expect(rail.itemIds.every((id) => ids.has(id))).toBe(true);
    }
  });

  it("keeps the full inventory intact and returns only referenced categories and groups", () => {
    const original = structuredClone(inventory);
    const result = publicInventory(inventory);
    expect(inventory).toEqual(original);
    expect(result.items.map((i) => i.id).sort()).toEqual(
      publicMenuItems.map((i) => i.cloverItemId).sort(),
    );
    expect(new Set(result.categories.map((c) => c.id))).toEqual(
      new Set(result.items.flatMap((i) => i.categoryIds)),
    );
    expect(new Set(result.modifierGroups.map((g) => g.id))).toEqual(
      new Set(result.items.flatMap((i) => i.modifierGroupIds)),
    );
    const empty = publicInventory({ ...inventory, items: [] });
    expect([empty.items, empty.categories, empty.modifierGroups]).toEqual([[], [], []]);
  });

  it("drops a hidden item from a restored cart but keeps its valid neighbour", () => {
    const lines = ["diet-pepsi", "pepsi"].map((itemId) => ({
      itemId,
      lineId: itemId,
      instructions: "",
      quantity: 1,
      selections: {},
      unitPrice: 3,
    }));
    const restored = reconcileSavedCart(lines, menuRepository.getItem, NDG_LOCATION_ID);
    expect(restored.removed).toBe(1);
    expect(restored.lines.map((l) => l.itemId)).toEqual(["pepsi"]);
  });

  it("publishes daily hours only when all seven days agree", () => {
    for (const slug of ["ndg", "saint-leonard"]) {
      const location = locationBySlug(slug)!;
      expect(dailyHours(location)).toEqual({ opens: "11:00", closes: "23:00" });
      expect(dailyHours({ ...location, openingHours: null })).toBeNull();
      expect(
        dailyHours({ ...location, openingHours: { ...location.openingHours, sunday: [] } }),
      ).toBeNull();
    }
  });

  it("distinguishes a listed kitchen from a verified ordering location", () => {
    const east = locationBySlug("saint-leonard")!;
    expect(east.lifecycleStatus).toBe("open");
    expect(canOrder(east)).toBe(false);
    expect(menuRepository.getItems(east.id)).toEqual([]);
    expect(canOrder({ ...east, ordering: { ...east.ordering, direct: true } })).toBe(false);
    expect(menuRepository.getItems(NDG_LOCATION_ID)).toHaveLength(10);
  });
});
