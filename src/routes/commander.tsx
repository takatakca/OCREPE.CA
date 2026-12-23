import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { canonicalUrl } from "@/config/site";
import { PPPPageLanguage } from "@/context/ppp-store";
import { OrderPage } from "./order";

const title = "Planifiez votre commande | O'Crêpe Montréal";
const description =
  "Choisissez vos crêpes, gaufres, gâteaux et boissons du menu O'Crêpe de Notre-Dame-de-Grâce.";

export const Route = createFileRoute("/commander")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string | undefined; item?: string | undefined; q?: string | undefined } => {
    const pick = (key: string) =>
      typeof search[key] === "string" && search[key] ? (search[key] as string) : undefined;
    return { category: pick("category"), item: pick("item"), q: pick("q") };
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl("/commander") },
      { property: "og:locale", content: "fr_CA" },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl("/commander") },
      { rel: "alternate", hrefLang: "fr-CA", href: canonicalUrl("/commander") },
      { rel: "alternate", hrefLang: "en-CA", href: canonicalUrl("/order") },
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl("/commander") },
    ],
  }),
  component: FrenchOrderPage,
});

function FrenchOrderPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/commander" });
  return (
    <PPPPageLanguage language="fr">
      <OrderPage search={search} clearSearch={() => void navigate({ search: {}, replace: true })} />
    </PPPPageLanguage>
  );
}
