import { useMemo, useState } from "react";
import { formatPrice, menu, type MenuItem } from "../lib/menu";

function Row({ item }: { item: MenuItem }) {
  return (
    <li className="menu-item">
      <div className="menu-item-main">
        <h4>{item.name}</h4>
        <p>{item.description}</p>
        {!item.priceNeedsReview && item.formats && <p className="menu-formats">Formats : {item.formats}</p>}
        {!item.priceNeedsReview && item.variants && <p className="menu-formats">Variantes : {item.variants}</p>}
      </div>
      <div className="menu-prices">
        {item.priceNeedsReview ? (
          <span className="price-pending">Prix à confirmer</span>
        ) : (
          <>
            <span className="price-store">
              <span className="price-label">Ramassage</span> {formatPrice(item.pickupPrice)}
            </span>
            {!item.pickupOnly && (
              <span className="price-platform">
                <span className="price-label">Livraison (plateforme)</span> {formatPrice(item.platformPrice)}
              </span>
            )}
            {item.pickupOnly && <span className="price-label">Pour emporter seulement · taxes en sus</span>}
          </>
        )}
      </div>
    </li>
  );
}

export function MenuView({ only }: { only?: string[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const cats = useMemo(
    () =>
      menu.categories
        .filter((c) => !only || only.includes(c.id))
        .map((c) => ({
          ...c,
          items: c.items.filter((i) => !q || `${i.name} ${i.description}`.toLowerCase().includes(q)),
        }))
        .filter((c) => c.items.length > 0),
    [q, only],
  );
  return (
    <div>
      <label className="search">
        <span className="visually-hidden">Rechercher dans le menu</span>
        <input type="search" placeholder="Rechercher (ex. crêpe, poutine, pizza)" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <nav className="chips" aria-label="Catégories du menu">
        {cats.map((c) => (
          <button key={c.id} type="button" onClick={() => document.getElementById(`cat-${c.id}`)?.scrollIntoView({ behavior: "smooth" })}>
            {c.name}
          </button>
        ))}
      </nav>
      {cats.length === 0 && <p>Aucun produit ne correspond à « {query} ».</p>}
      {cats.map((c) => (
        <section key={c.id} id={`cat-${c.id}`} aria-labelledby={`h-${c.id}`}>
          <h3 id={`h-${c.id}`}>{c.name}</h3>
          <ul className="menu-list">
            {c.items.map((i) => (
              <Row key={i.id} item={i} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
