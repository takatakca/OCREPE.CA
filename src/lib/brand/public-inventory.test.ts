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

  it("keeps the crêpe's required sauce and extras without the shared cross-sells", () => {
    const result = publicInventory(inventory);
    const crepe = result.items.find((item) => item.id === "FM3GRQBRXJT5M")!;
    expect(crepe.available).toBe(true);
    expect(crepe.modifierGroupIds).toEqual(["YY8JDRMXJ8M0R", "78K7EG5T4BDXC", "9DTW0KXSA47BJ"]);
    expect(result.modifierGroups.find((g) => g.id === "YY8JDRMXJ8M0R")).toMatchObject({
      min: 1,
      max: 1,
      modifiers: [{ price: 0 }, { price: 0 }, { price: 0 }],
    });
    expect(result.modifierGroups.some((g) => /sugg/i.test(g.name))).toBe(false);
    const choices = result.modifierGroups.flatMap((g) => g.modifiers.map((m) => m.slug));
    for (const slug of ["gaufre", "poutine-steak", "diet-pepsi"]) {
      expect(choices).not.toContain(slug);
    }
    expect(result.items.find((item) => item.id === "4RZHQEWZ5EZ8W")?.price).toBe(1300);
  });

  it("keeps selection limits feasible and marks items with no required choices unavailable", () => {
    const live = structuredClone(inventory);
    const extras = live.modifierGroups.find((g) => g.id === "78K7EG5T4BDXC")!;
    extras.modifiers[0]!.available = false;
    const sauce = live.modifierGroups.find((g) => g.id === "YY8JDRMXJ8M0R")!;
    for (const m of sauce.modifiers) m.available = false;
    const before = structuredClone(live);
    const result = publicInventory(live);
    expect(live).toEqual(before);
    expect(result.modifierGroups.find((g) => g.id === extras.id)).toMatchObject({
      min: 0,
      max: 2,
      modifiers: extras.modifiers.slice(1),
    });
    expect(result.modifierGroups.some((g) => g.id === sauce.id)).toBe(false);
    for (const id of ["FM3GRQBRXJT5M", "4RZHQEWZ5EZ8W"]) {
      const dish = result.items.find((item) => item.id === id)!;
      expect(dish.available).toBe(false);
      expect(dish.modifierGroupIds).not.toContain(sauce.id);
    }
    expect(result.items.find((item) => item.id === "XBC44J0XGW846")?.available).toBe(true);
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
