import { MenuView } from "../components/MenuView";
import { menu } from "../lib/menu";
import { COPY, type Locale } from "../lib/i18n";

export function MenuPage({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <p className="eyebrow">{locale === "fr" ? "CATALOGUE MAÎTRE" : "MASTER CATALOGUE"}</p>
      <h1>{t.menuTitle}</h1>
      <p className="page-intro">{t.menuIntro}</p>
      <p className="notice" role="note">{t.menuPricingNote}</p>
      <p className="small catalogue-note">{t.catalogueLanguageNote} · {menu.source.version}</p>
      <MenuView locale={locale} />
    </>
  );
}
