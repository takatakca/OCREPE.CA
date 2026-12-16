import { BRAND, HOURS, LOCATIONS, PHONE, formatAddress } from "../config/business";
import { featuredItems, formatPrice } from "../lib/menu";

export function Home() {
  const featured = featuredItems();
  return (
    <>
      <section className="hero">
        <h1>{BRAND.name}</h1>
        <p className="lead">{BRAND.tagline}</p>
        <p>
          Crêpes dorées préparées à la commande, gaufres, gâteaux et cheesecakes — à Montréal, {HOURS.label.toLowerCase()}.
        </p>
        <p className="cta-row">
          <a className="btn" href="#/commander">
            Commander
          </a>
          <a className="btn btn-ghost" href="#/menu">
            Voir le menu
          </a>
        </p>
      </section>

      <section aria-labelledby="h-vedettes">
        <h2 id="h-vedettes">Nos douceurs</h2>
        <ul className="cards">
          {featured.map((i) => (
            <li key={i.id} className="card">
              <h3>{i.name}</h3>
              <p>{i.description}</p>
              <p className="card-price">{i.priceNeedsReview ? "Prix à confirmer" : `${formatPrice(i.pickupPrice)} en ramassage`}</p>
            </li>
          ))}
        </ul>
        <p>
          <a href="#/menu">Tout le menu →</a>
        </p>
      </section>

      <section aria-labelledby="h-emplacements">
        <h2 id="h-emplacements">Où nous trouver</h2>
        <ul className="cards">
          {LOCATIONS.map((l) => (
            <li key={l.id} className="card">
              <h3>{l.name}</h3>
              <address>{formatAddress(l)}</address>
              <p>{HOURS.label}</p>
              <p>
                <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
