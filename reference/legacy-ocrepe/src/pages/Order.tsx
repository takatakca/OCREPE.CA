import { FraudAlert } from "../components/FraudAlert";
import { HOURS, LOCATIONS, ORDER_LINKS, PHONE, formatAddress } from "../config/business";
import { COPY, pathForRoute, type Locale } from "../lib/i18n";

export function Order({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const online = ORDER_LINKS.doordash || ORDER_LINKS.uber;
  const hours = locale === "fr" ? HOURS.label : t.dailyHours;
  return (
    <>
      <FraudAlert locale={locale} />
      <p className="eyebrow">{locale === "fr" ? "CONTACT ET RAMASSAGE" : "CONTACT & PICKUP"}</p>
      <h1>{t.orderTitle}</h1>
      <p className="page-intro">{online ? `${t.orderInstructions} ${hours}` : `${t.onlineUnavailable} ${t.orderInstructions} ${hours}`}</p>
      {online ? (
        <p className="cta-row">
          {ORDER_LINKS.doordash && <a className="btn" href={ORDER_LINKS.doordash} target="_blank" rel="noopener noreferrer">DoorDash</a>}
          {ORDER_LINKS.uber && <a className="btn" href={ORDER_LINKS.uber} target="_blank" rel="noopener noreferrer">Uber Eats</a>}
        </p>
      ) : (
        <p className="notice" role="note">{t.onlineUnavailable}</p>
      )}
      <div className="order-actions">
        <a className="btn" href={`tel:${PHONE.e164}`}>{t.phoneOrder} {PHONE.display}</a>
        <a className="btn btn-ghost" href={pathForRoute("/menu", locale)}>{t.browseMenu}</a>
      </div>
      <section aria-labelledby="pickup-heading">
        <h2 id="pickup-heading">{t.pickupHeading}</h2>
        <ul className="cards location-cards">
          {LOCATIONS.map((location) => (
            <li className="card" key={location.id}>
              <h3>{location.name}</h3>
              <address>{formatAddress(location)}</address>
              <p>{hours}</p>
            </li>
          ))}
        </ul>
      </section>
      <p className="small">{t.safetyNote}</p>
    </>
  );
}
