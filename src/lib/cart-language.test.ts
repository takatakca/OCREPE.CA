import { describe, expect, it } from "vitest";
import { cartTotals, type CartLine } from "./cart";

describe("language-independent cart totals", () => {
  it("preserves quantities, prices and selections across repeated reads", () => {
    const lines: CartLine[] = [
      {
        lineId: "line-1",
        itemId: "item-1",
        quantity: 2,
        instructions: "Sans sucre",
        unitPrice: 4.5,
        selections: { topping: "choice-1" },
      },
    ];
    const before = JSON.stringify(lines);
    expect(cartTotals(lines)).toEqual({ knownSubtotal: 9, unpricedLines: 0, itemCount: 2 });
    expect(cartTotals(lines)).toEqual({ knownSubtotal: 9, unpricedLines: 0, itemCount: 2 });
    expect(JSON.stringify(lines)).toBe(before);
  });
});
