import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import {
  canOrder,
  dailyHours,
  comingSoonLocations,
  openLocations,
  pastLocations,
} from "@/config/locations";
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
  component: LocationsPage,
});

function LocationsPage() {
  const { t } = usePPP();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t("Our locations", "Nos succursales", "Nuestras sucursales")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {t(
            "Find the address and daily hours for your Montréal location.",
            "Trouvez l’adresse et les heures d’ouverture de votre succursale à Montréal.",
            "Consulta la dirección y el horario de tu sucursal en Montreal.",
          )}
        </p>

        <Section
          title={t("Montréal kitchens", "Cuisines à Montréal", "Cocinas de Montreal")}
          locations={openLocations}
          badgeClass="border-primary text-accent"
        />
        <Section
          title={t("Coming soon", "Bientôt ouvert")}
          locations={comingSoonLocations}
          badgeClass="border-accent text-accent"
        />
        <Section
          title={t("Past locations", "Anciens emplacements")}
          locations={pastLocations}
          badgeClass="border-border text-muted-foreground"
        />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function Section({
  title,
  locations,
  badgeClass,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
}) {
  const { t } = usePPP();
  if (locations.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl uppercase leading-none">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-xl uppercase leading-tight">{l.neighborhood}</p>
              <span
                className={`shrink-0 border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest ${badgeClass}`}
              >
                {l.lifecycleStatus === "open"
                  ? canOrder(l)
                    ? t("Menu", "Menu", "Menú")
                    : t("Contact", "Contact", "Contacto")
                  : l.lifecycleStatus === "coming_soon"
                    ? t("Coming soon", "Bientôt")
                    : t("Closed", "Fermé")}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province})
              </span>
            </p>
            {dailyHours(l) && (
              <p className="mt-2 text-sm">
                {t("Every day", "Tous les jours", "Todos los días")} · {dailyHours(l)?.opens}–
                {dailyHours(l)?.closes}
              </p>
            )}
            <Link
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="mt-3 inline-block border border-border px-4 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
            >
              {canOrder(l)
                ? t("Menu and details", "Menu et détails", "Menú y detalles")
                : t("Phone and directions", "Téléphone et itinéraire", "Teléfono y direcciones")}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
