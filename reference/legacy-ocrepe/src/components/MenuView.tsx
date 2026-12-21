import { useMemo, useState } from "react";
import { formatPrice, menu, type MenuItem } from "../lib/menu";
import { COPY, type Locale } from "../lib/i18n";

function Row({ item, locale }: { item: MenuItem; locale: Locale }) {
  const t = COPY[locale];
  return (
    <li className="menu-item">
      <div className="menu-item-main">
        <h4>{item.name}</h4>
        {locale === "fr" && <p>{item.description}</p>}
        {!item.priceNeedsReview && item.formats && <p className="menu-formats">Formats : {item.formats}</p>}
        {!item.priceNeedsReview && item.variants && <p className="menu-formats">{locale === "fr" ? "Variantes" : "Options"} : {item.variants}</p>}
      </div>
      <div className="menu-prices">
        {item.priceNeedsReview ? (
          <span className="price-pending">{t.pricePending}</span>
        ) : (
          <>
            <span className="price-store">
              <span className="price-label">{t.pickupLabel}</span> {formatPrice(item.pickupPrice, locale)}
            </span>
            {!item.pickupOnly && (
              <span className="price-platform">
                <span className="price-label">{t.platformLabel}</span> {formatPrice(item.platformPrice, locale)}
              </span>
            )}
            {item.pickupOnly && <span className="price-label">{locale === "fr" ? "Pour emporter seulement · taxes en sus" : "Takeout only · taxes extra"}</span>}
          </>
        )}
      </div>
    </li>
  );
}

export function MenuView({ only, locale = "fr" }: { only?: string[]; locale?: Locale }) {
  const t = COPY[locale];
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const categories = useMemo(
    () =>
      menu.categories
        .filter((category) => !only || only.includes(category.id))
        .map((category) => ({
          ...category,
          items: category.items.filter((item) => !q || `${item.name} ${item.description}`.toLowerCase().includes(q))
        }))
        .filter((category) => category.items.length > 0),
    [q, only]
  );

  return (
    <div>
      <label className="search">
        <span className="visually-hidden">{t.searchLabel}</span>
        <input type="search" placeholder={t.searchPlaceholder} value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <nav className="chips" aria-label={locale === "fr" ? "Catégories du menu" : "Menu categories"}>
        {categories.map((category) => (
          <a key={category.id} className="chip-link" href={`#cat-${category.id}`}>{category.name}</a>
        ))}
      </nav>
      {categories.length === 0 && <p>{t.noResults}</p>}
      {categories.map((category) => (
        <section key={category.id} id={`cat-${category.id}`} aria-labelledby={`h-${category.id}`}>
          <h2 id={`h-${category.id}`} className="menu-category-title">{category.name}</h2>
          <ul className="menu-list">
            {category.items.map((item) => <Row key={item.id} item={item} locale={locale} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}
