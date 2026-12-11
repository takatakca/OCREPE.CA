/** Brand menu only. Refresh the complete internal snapshot using scripts/clover/snapshot.ts --api. */
import { publicInventory } from "@/lib/brand/public-inventory";
import { createFileRoute } from "@tanstack/react-router";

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
        return new Response(`${JSON.stringify(publicInventory(inventory), null, 1)}\n`, {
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
