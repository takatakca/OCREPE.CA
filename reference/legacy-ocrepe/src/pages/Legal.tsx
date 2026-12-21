import { BRAND, PHONE } from "../config/business";
import { COPY, type Locale } from "../lib/i18n";

export function Legal({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <p className="eyebrow">{locale === "fr" ? "INFORMATIONS" : "INFORMATION"}</p>
      <h1>{t.legalTitle}</h1>
      <p>
        {t.operatedBy} {BRAND.domain} {t.legalEntity} {BRAND.publicName}.
        <br />
        {t.entityLabel}: {BRAND.legalEntity}, NEQ {BRAND.neq}.
      </p>
      <h2>{t.contactTitle}</h2>
      <p><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> · <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a></p>
      <h2>{t.pricingTitle}</h2>
      <p>{t.pricingText}</p>
      <h2>{t.safetyTitle}</h2>
      <p>{t.safetyText}</p>
    </>
  );
}
