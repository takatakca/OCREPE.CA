import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { PPPPageLanguage, usePPP } from "@/context/ppp-store";
import {
  canOrder,
  dailyHours,
  comingSoonLocations,
  openLocations,
  pastLocations,
} from "@/config/locations";
import type { LocationsPageLanguage } from "@/lib/brand/locations-page-language";

export function LocationsPage({ language }: { language?: LocationsPageLanguage }) {
  if (!language) return <LocationsContent />;
  return (
    <PPPPageLanguage language={language}>
      <LocationsContent showContact />
    </PPPPageLanguage>
  );
}

function LocationsContent({ showContact = false }: { showContact?: boolean }) {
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
          showContact={showContact}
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
  showContact = false,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
  showContact?: boolean;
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
                {showContact && l.postalCode ? " " + l.postalCode : null}
              </span>
            </p>
            {dailyHours(l) && (
              <p className="mt-2 text-sm">
                {t("Every day", "Tous les jours", "Todos los días")} · {dailyHours(l)?.opens}–
                {dailyHours(l)?.closes}
              </p>
            )}
            {showContact && (l.phone || l.google.directionsUrl) && (
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {l.phone && (
                  <a href={"tel:" + l.phone.e164} className="underline focus-ppp">
                    {l.phone.display}
                  </a>
                )}
                {l.google.directionsUrl && (
                  <a
                    href={l.google.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline focus-ppp"
                  >
                    {t("Directions", "Itinéraire", "Cómo llegar")}
                  </a>
                )}
              </div>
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
