/**
 * Public Clover menu data only (names, prices, options and availability). The O'Crêpe
 * host uses its approved catalogue without modifying the cached inventory used by checkout.
 * The complete snapshot can be refreshed from the shared PPP catalogue:
 *   curl -s https://pppmtl.com/api/public/clover-menu > src/data/clover/inventory.snapshot.json
 * Clover is read at most every 5 minutes (shared cache with checkout).
 */
import { createFileRoute } from "@tanstack/react-router";
import { currentBrandId } from "@/lib/brand/current";
import { publicInventory } from "@/lib/brand/public-inventory";

export const Route = createFileRoute("/api/public/clover-menu")({
  server: {
    handlers: {
      GET: async () => {
        const { fetchLiveInventory } =
          await import("@/lib/integration/providers/clover/api.server");
        const inventory = await fetchLiveInventory();
        if (!inventory) {
          return new Response("Live Clover menu unavailable", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const catalogue = currentBrandId() === "ocrepe" ? publicInventory(inventory) : inventory;
        return new Response(`${JSON.stringify(catalogue, null, 1)}\n`, {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=300",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
    },
  },
});
