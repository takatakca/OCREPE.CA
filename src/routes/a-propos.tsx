import { createFileRoute } from "@tanstack/react-router";
import { canonicalUrl } from "@/config/site";
import { PPPPageLanguage } from "@/context/ppp-store";
import { AboutPage } from "./about";

const title = "Notre histoire | O'Crêpe";
const description =
  "Découvrez les crêpes, gaufres et gâteaux O'Crêpe à Notre-Dame-de-Grâce et à Saint-Léonard.";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/a-propos") },
      { property: "og:locale", content: "fr_CA" },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl("/a-propos") },
      { rel: "alternate", hrefLang: "fr-CA", href: canonicalUrl("/a-propos") },
      { rel: "alternate", hrefLang: "en-CA", href: canonicalUrl("/about") },
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl("/a-propos") },
    ],
  }),
  component: () => (
    <PPPPageLanguage language="fr">
      <AboutPage />
    </PPPPageLanguage>
  ),
});
