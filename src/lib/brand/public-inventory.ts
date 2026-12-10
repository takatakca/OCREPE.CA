import { BRANDS, brandDishIds } from "@/config/brands";
import type { CloverInventory } from "@/lib/integration/providers/clover/catalog";

const dishIds = new Set(brandDishIds(BRANDS[0]!));

/** Limit the public API to the brand without modifying the shared checkout cache. */
export function publicInventory(inventory: CloverInventory): CloverInventory {
  const items = inventory.items.filter((item) => dishIds.has(item.id));
  const categories = new Set(items.flatMap((item) => item.categoryIds));
  const groups = new Set(items.flatMap((item) => item.modifierGroupIds));
  return {
    source: inventory.source,
    generatedAt: inventory.generatedAt,
    items,
    categories: inventory.categories.filter((category) => categories.has(category.id)),
    modifierGroups: inventory.modifierGroups.filter((group) => groups.has(group.id)),
  };
}
