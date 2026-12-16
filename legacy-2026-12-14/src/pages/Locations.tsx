import { HOURS, LOCATIONS, PHONE, formatAddress } from "../config/business";

export function Locations() {
  return (
    <>
      <h1>Emplacements</h1>
      <p>
        Tous nos restaurants : {HOURS.label}. Téléphone : <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a>.
      </p>
      <ul className="cards">
        {LOCATIONS.map((l) => (
          <li key={l.id} className="card" id={l.id}>
            <h2>{l.name}</h2>
            <address>{formatAddress(l)}</address>
            <p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${l.street}, ${l.city} ${l.region}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Itinéraire
              </a>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
