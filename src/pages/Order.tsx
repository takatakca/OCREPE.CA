import { FraudAlert } from "../components/FraudAlert";
import { HOURS, LOCATIONS, ORDER_LINKS, PHONE, formatAddress } from "../config/business";

export function Order() {
  const online = ORDER_LINKS.doordash || ORDER_LINKS.uber;
  return (
    <>
      <FraudAlert />
      <h1>Commander</h1>
      <p>
        Ramassage en succursale au prix de l'affiche, ou livraison via nos plateformes partenaires. {HOURS.label}.
      </p>

      {online ? (
        <p className="cta-row">
          {ORDER_LINKS.doordash && (
            <a className="btn" href={ORDER_LINKS.doordash} target="_blank" rel="noopener noreferrer">
              Commander sur DoorDash
            </a>
          )}
          {ORDER_LINKS.uber && (
            <a className="btn" href={ORDER_LINKS.uber} target="_blank" rel="noopener noreferrer">
              Commander sur Uber Eats
            </a>
          )}
        </p>
      ) : (
        <p className="notice" role="note">
          La commande en ligne arrive bientôt. En attendant, appelez-nous ou passez en succursale.
        </p>
      )}

      <p className="cta-row">
        <a className="btn" href={`tel:${PHONE.e164}`}>
          Appeler le {PHONE.display}
        </a>
        <a className="btn btn-ghost" href="#/menu">
          Voir le menu
        </a>
      </p>

      <h2>Ramassage en succursale</h2>
      <ul>
        {LOCATIONS.map((l) => (
          <li key={l.id}>
            <strong>{l.name}</strong> — {formatAddress(l)}
          </li>
        ))}
      </ul>
      <p className="small">
        {`Pour votre sécurité : ne communiquez jamais de mot de passe, de NIP ou de code de sécurité par téléphone.`}
      </p>
    </>
  );
}
