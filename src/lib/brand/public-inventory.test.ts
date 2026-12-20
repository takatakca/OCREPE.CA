import { describe, expect, it } from "vitest";
import { brandDishIds, getBrand } from "@/config/brands";
import inventory from "@/data/clover/inventory.snapshot.json";
import { publicInventory } from "./public-inventory";

describe("the public O'Crêpe inventory", () => {
  it("returns the ten brand dishes and only their linked options and categories", () => {
    const before = structuredClone(inventory);
    const projection = publicInventory(inventory);
    const dishes = brandDishIds(getBrand("ocrepe"));
    expect(projection.items).toHaveLength(10);
    expect(new Set(projection.items.map(({ id }) => id))).toEqual(new Set(dishes));
    expect(new Set(projection.categories.map(({ id }) => id))).toEqual(
      new Set(projection.items.flatMap(({ categoryIds }) => categoryIds)),
    );
    expect(new Set(projection.modifierGroups.map(({ id }) => id))).toEqual(
      new Set(projection.items.flatMap(({ modifierGroupIds }) => modifierGroupIds)),
    );
    expect(projection.modifierGroups.some(({ name }) => /sugg/i.test(name))).toBe(false);
    expect(inventory).toEqual(before);
  });

  it("keeps dishes with an unavailable required sauce from being advertised as available", () => {
    const live = structuredClone(inventory);
    const sauce = live.modifierGroups.find(({ id }) => id === "YY8JDRMXJ8M0R")!;
    for (const modifier of sauce.modifiers) modifier.available = false;
    const result = publicInventory(live);
    expect(result.items.find(({ id }) => id === "FM3GRQBRXJT5M")?.available).toBe(false);
    expect(result.items.find(({ id }) => id === "4RZHQEWZ5EZ8W")?.available).toBe(false);
    expect(result.items.find(({ id }) => id === "XBC44J0XGW846")?.available).toBe(true);
  });
});
