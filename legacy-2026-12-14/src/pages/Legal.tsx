import { BRAND, PHONE } from "../config/business";

export function Legal() {
  return (
    <>
      <h1>Mentions légales</h1>
      <p>
        Le site {BRAND.domain} est exploité sous le nom public {BRAND.publicName}. Entité légale : {BRAND.legalEntity},
        NEQ {BRAND.neq}.
      </p>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> · <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a>
      </p>
      <h2>Prix</h2>
      <p>
        Les prix proviennent du catalogue produits maître du groupe. Le prix en succursale correspond à l'affiche du
        restaurant (ramassage seulement). Les prix de livraison sur les plateformes tierces sont fixés par le catalogue
        et peuvent différer du prix en succursale.
      </p>
      <h2>Protection contre la fraude</h2>
      <p>
        {BRAND.name} ne demande jamais de mot de passe, de NIP ou de code de sécurité par téléphone. Signalez tout appel
        suspect au Centre antifraude du Canada : 1-888-495-8501.
      </p>
    </>
  );
}
