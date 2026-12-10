import { Link } from "@tanstack/react-router";
import { ScamWarning } from "@/components/security/scam-warning";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { pppBusiness } from "@/config/business";

/** No personal data is collected when the shared customer service is disabled. */
export function AccountUnavailable() {
  const { t } = usePPP();
  return (
    <div className="min-h-dvh bg-background">
      <PPPHeader />
      <main className="mx-auto max-w-4xl px-4 pb-12 pt-28 sm:px-6 lg:pt-36">
        <ScamWarning />
        <section className="mt-4 border border-border bg-card p-5 sm:p-10">
          <h1 className="font-display text-4xl uppercase leading-none sm:text-6xl">
            {t("My O'Crêpe account", "Mon compte O'Crêpe", "Mi cuenta O'Crêpe")}
          </h1>
          <p className="mt-4 max-w-xl text-base">
            {t(
              "Sign-in, registration and password recovery are unavailable. You can browse the NDG menu without an account.",
              "La connexion, l’inscription et la récupération du mot de passe sont indisponibles. Vous pouvez consulter le menu de NDG sans compte.",
              "El inicio de sesión, el registro y la recuperación de contraseña no están disponibles. Puedes consultar el menú de NDG sin una cuenta.",
            )}
          </p>
          <p className="mt-4 text-sm">
            {t(
              "Call to confirm the options at your location.",
              "Appelez pour vérifier les options à votre succursale.",
              "Llama para confirmar las opciones de tu sucursal.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="bg-primary px-5 py-3 text-sm font-bold text-primary-foreground focus-ppp"
            >
              {t("View the NDG menu", "Voir le menu de NDG", "Ver el menú de NDG")}
            </Link>
            <a
              href={pppBusiness.phone.href}
              className="border border-border px-5 py-3 text-sm font-bold focus-ppp"
            >
              {t("Call", "Appeler", "Llamar")} {pppBusiness.phone.display}
            </a>
          </div>
        </section>
      </main>
      <PPPFooter />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
