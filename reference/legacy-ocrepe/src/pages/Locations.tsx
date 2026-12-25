import { HOURS, LOCATIONS, PHONE, formatAddress } from "../config/business";
import { COPY, type Locale } from "../lib/i18n";

export function Locations({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const hours = locale === "fr" ? HOURS.label : t.dailyHours;
  return (
    <>
      <p className="eyebrow">{locale === "fr" ? "O’CRÊPE À MONTRÉAL" : "O’CRÊPE IN MONTREAL"}</p>
      <h1>{t.locationsTitle}</h1>
      <p className="page-intro">
        {locale === "fr"
          ? <>Les deux emplacements publiés suivent les heures générales : <strong>{hours}</strong>. Téléphone : <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a>.</>
          : <>Both listed locations follow the published hours: <strong>{hours}</strong>. Phone: <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a>.</>}
      </p>
      <ul className="cards location-cards">
        {LOCATIONS.map((location) => (
          <li key={location.id} className="card location-card" id={location.id}>
            <h2>{location.name}</h2>
            <address>{formatAddress(location)}</address>
            <p><strong>{t.locationHours}:</strong> {hours}</p>
            <p>
              <a
                className="text-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.street}, ${location.city} ${location.region}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.directions} ↗
              </a>
            </p>
            <p><a href={`tel:${PHONE.e164}`}>{t.call} {PHONE.display}</a></p>
            <p className="small">{t.locationCallNote}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
