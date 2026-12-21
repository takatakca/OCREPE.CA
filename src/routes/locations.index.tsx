import { createFileRoute } from "@tanstack/react-router";
import { LocationsPage } from "@/components/locations/locations-page";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "O'Crêpe Locations | Montréal & Area" },
      {
        name: "description",
        content:
          "Every O'Crêpe location: Notre-Dame-de-Grâce (6284 Av. Somerled) and Saint-Léonard (5839 Rue Jean-Talon E), open 11 a.m. to 11 p.m. every day.",
      },
      { property: "og:title", content: "O'Crêpe Locations" },
      {
        property: "og:description",
        content:
          "Find the addresses and daily hours for our Notre-Dame-de-Grâce and Saint-Léonard kitchens.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/locations") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
  }),
  component: () => <LocationsPage />,
});
