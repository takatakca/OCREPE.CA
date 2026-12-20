import { brandDishIds, getBrand } from "@/config/brands";
import type {
  CloverInventory,
  CloverModifierGroup,
} from "@/lib/integration/providers/clover/catalog";
import {
  requiredChoicesAvailable,
  siteGroupsFor,
} from "@/lib/integration/providers/clover/site-groups";

const dishIds = new Set(brandDishIds(getBrand("ocrepe")));

/** Limit the public API to the brand without modifying the shared checkout cache. */
export function publicInventory(inventory: CloverInventory): CloverInventory {
  const rawGroups = new Map(inventory.modifierGroups.map((group) => [group.id, group]));
  const groups = new Map<string, CloverModifierGroup>();
  const items = inventory.items
    .filter((item) => dishIds.has(item.id))
    .map((item) => {
      // The shared inventory also links to cross-sells with their own prices.
      // Publish only the choices shown on the item sheet and accepted by checkout.
      const visible = siteGroupsFor(inventory, item.id);
      for (const group of visible) {
        const raw = rawGroups.get(group.id)!;
        const allowed = new Set(group.choices.map((choice) => choice.id));
        groups.set(group.id, {
          ...raw,
          min: group.min ?? raw.min,
          max: group.max ?? raw.max,
          modifiers: raw.modifiers.filter((m) => m.available && allowed.has(m.slug)),
        });
      }
      // Never advertise an item as orderable when a required choice has sold out.
      const available =
        item.available && requiredChoicesAvailable(item.modifierGroupIds, rawGroups, visible);
      return { ...item, available, modifierGroupIds: visible.map((group) => group.id) };
    });
  const categories = new Set(items.flatMap((item) => item.categoryIds));
  return {
    source: inventory.source,
    generatedAt: inventory.generatedAt,
    items,
    categories: inventory.categories.filter((category) => categories.has(category.id)),
    modifierGroups: [...groups.values()],
  };
}
