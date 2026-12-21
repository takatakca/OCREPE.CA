import { HOURS, LOCATIONS, PHONE, formatAddress } from "../config/business";
import { COPY, pathForRoute, type Locale } from "../lib/i18n";
import { featuredItems, formatPrice } from "../lib/menu";

export function Home({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const featured = featuredItems();
  const hours = locale === "fr" ? HOURS.label : t.dailyHours;

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <p className="eyebrow">{t.homeEyebrow}</p>
        <h1 id="home-title">{t.homeTitle}</h1>
        <p className="lead">{t.homeLead}</p>
        <p className="hero-copy">{t.homeText}</p>
        <div className="cta-row">
          <a className="btn" href={pathForRoute("/commander", locale)}>{t.orderNow}</a>
          <a className="btn btn-ghost" href={pathForRoute("/menu", locale)}>{t.browseMenu}</a>
        </div>
        <p className="hero-hours">{hours}</p>
      </section>

      <section aria-labelledby="h-vedettes">
        <div className="section-heading">
          <p className="eyebrow">{locale === "fr" ? "LE MENU" : "FROM THE MENU"}</p>
          <h2 id="h-vedettes">{t.featuredTitle}</h2>
        </div>
        <p className="small catalogue-note">{t.featuredNote}</p>
        <ul className="cards featured-cards">
          {featured.map((item) => (
            <li key={item.id} className="card">
              <span className="card-kicker">{locale === "fr" ? "À DÉCOUVRIR" : "MENU PICK"}</span>
              <h3>{item.name}</h3>
              {locale === "fr" && <p>{item.description}</p>}
              <p className="card-price">
                {item.priceNeedsReview
                  ? t.pricePending
                  : `${formatPrice(item.pickupPrice, locale)} · ${t.pickupPrice}`}
              </p>
            </li>
          ))}
        </ul>
        <p><a className="text-link" href={pathForRoute("/menu", locale)}>{t.allMenu} →</a></p>
      </section>

      <section aria-labelledby="h-emplacements">
        <div className="section-heading">
          <p className="eyebrow">{locale === "fr" ? "NOUS TROUVER" : "FIND US"}</p>
          <h2 id="h-emplacements">{t.locationsTitle}</h2>
        </div>
        <ul className="cards location-cards">
          {LOCATIONS.map((location) => (
            <li key={location.id} className="card location-card">
              <h3>{location.name}</h3>
              <address>{formatAddress(location)}</address>
              <p><strong>{t.locationHours}:</strong> {hours}</p>
              <p><a href={`tel:${PHONE.e164}`}>{PHONE.display}</a></p>
              <p className="small">{t.locationCallNote}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
