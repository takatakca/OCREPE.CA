import { brandEmailLink, pppBusiness } from "@/config/business";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { Reveal } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { openLocations } from "@/config/locations";
import storefront from "@/assets/ocrepe-gaufre.webp";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "Franchise With O'Crêpe | Bring O'Crêpe To Your City" },
      {
        name: "description",
        content:
          "Contact the O'Crêpe team about a proposed franchise location in Montréal or another city.",
      },
      { property: "og:title", content: "Franchise With O'Crêpe" },
      {
        property: "og:description",
        content:
          "Find our existing Montréal kitchens and contact the team about a franchise proposal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonicalUrl("/franchise") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/franchise") }],
  }),
  component: FranchisePage,
});

function FranchisePage() {
  const { t } = usePPP();
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="relative isolate overflow-hidden border-b border-border">
          <img
            src={storefront}
            alt=""
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
          <Reveal className="relative mx-auto max-w-[70rem] px-3 py-14 sm:px-6 sm:py-20">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Franchise", "Franchise")}
            </p>
            <h1 className="mt-2 font-display text-5xl uppercase leading-[0.85] sm:text-8xl">
              {t("Bring O'Crêpe to", "Amenez O'Crêpe dans")}
              <br />
              <span className="text-flame">{t("your city", "votre ville")}</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              {t(
                "Have a neighbourhood or a location in mind? Tell our Montréal team where you would like to open.",
                "Vous avez un quartier ou un local en tête? Indiquez à notre équipe de Montréal où vous aimeriez vous établir.",
              )}
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[80rem] px-3 py-12 sm:px-6">
          <h2 className="font-display text-4xl uppercase">
            {t("Our Montréal kitchens", "Nos cuisines à Montréal", "Nuestras cocinas en Montreal")}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {openLocations.map((location) => (
              <li key={location.id} className="flex items-start gap-2 border border-border p-4">
                <MapPin aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong>{location.neighborhood}</strong>
                  <span className="block text-sm text-muted-foreground">{location.address}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Inquire */}
        <section className="mx-auto max-w-[40rem] px-3 py-12 sm:px-6 lg:py-16">
          <Reveal>
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Inquire", "Renseignements")}
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-5xl">
              {t("Tell us about your market", "Parlez-nous de votre marché")}
            </h2>
          </Reveal>
          <p className="mt-4 text-sm text-muted-foreground">
            {t(
              "Email us with the city or neighbourhood you have in mind and your questions about franchising.",
              "Écrivez-nous en précisant la ville ou le quartier envisagé et vos questions sur la franchise.",
              "Escríbenos con la ciudad o el barrio que tienes en mente y tus preguntas sobre la franquicia.",
            )}
          </p>
          <a
            href={brandEmailLink(
              t("Franchise inquiry", "Demande de franchise", "Consulta sobre franquicias"),
            )}
            className="inline-flex min-h-11 items-center break-all text-primary underline underline-offset-4 focus-ppp"
          >
            {pppBusiness.email}
          </a>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
