import { createFileRoute } from "@tanstack/react-router";
import { canonicalUrl } from "@/config/site";
import { PPPPageLanguage } from "@/context/ppp-store";
import { MenuPage } from "./menu";

const title = "Menu O'Crêpe | Crêpes, gaufres et gâteaux à Montréal";
const description =
  "Découvrez le menu O'Crêpe de Notre-Dame-de-Grâce : crêpes, gaufres, gâteaux et boissons.";

export const Route = createFileRoute("/menu-fr")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl("/menu-fr") },
      { property: "og:locale", content: "fr_CA" },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl("/menu-fr") },
      { rel: "alternate", hrefLang: "fr-CA", href: canonicalUrl("/menu-fr") },
      { rel: "alternate", hrefLang: "en-CA", href: canonicalUrl("/menu") },
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl("/menu-fr") },
    ],
  }),
  component: () => (
    <PPPPageLanguage language="fr">
      <MenuPage />
    </PPPPageLanguage>
  ),
});
