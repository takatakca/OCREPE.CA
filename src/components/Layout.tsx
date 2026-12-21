import type { ReactNode } from "react";
import { BRAND, HOURS, PHONE } from "../config/business";
import { COPY, pathForRoute, type Locale } from "../lib/i18n";
import type { Route } from "../lib/router";

export function Layout({
  route,
  locale,
  children
}: {
  route: Route;
  locale: Locale;
  children: ReactNode;
}) {
  const t = COPY[locale];
  const hours = locale === "fr" ? HOURS.label : t.dailyHours;

  return (
    <>
      <a className="skip" href="#contenu">{t.skip}</a>
      <header className="site-header">
        <a className="logo" href={pathForRoute("/", locale)} aria-label={`${BRAND.name} — ${t.home}`}>
          {BRAND.name}
        </a>
        <nav aria-label={t.navLabel}>
          <ul>
            <li><a href={pathForRoute("/", locale)} aria-current={route === "/" ? "page" : undefined}>{t.home}</a></li>
            <li><a href={pathForRoute("/menu", locale)} aria-current={route === "/menu" ? "page" : undefined}>{t.menu}</a></li>
            <li><a href={pathForRoute("/emplacements", locale)} aria-current={route === "/emplacements" ? "page" : undefined}>{t.locations}</a></li>
            <li><a href={pathForRoute("/commander", locale)} aria-current={route === "/commander" ? "page" : undefined}>{t.order}</a></li>
          </ul>
        </nav>
        <div className="header-actions">
          <a className="btn btn-small" href={`tel:${PHONE.e164}`}>{t.call} {PHONE.display}</a>
          <nav className="language-switch" aria-label={t.languageLabel}>
            <a href={pathForRoute(route, "fr")} lang="fr-CA" aria-current={locale === "fr" ? "page" : undefined}>FR</a>
            <span aria-hidden="true">/</span>
            <a href={pathForRoute(route, "en")} lang="en-CA" aria-current={locale === "en" ? "page" : undefined}>EN</a>
          </nav>
        </div>
      </header>
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div>
          <strong>{BRAND.name}</strong> — {t.homeLead}
          <br />
          <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a> · <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <br />
          {hours}
        </div>
        <div>
          {t.footerGroup} {BRAND.publicName}.<br />
          <a href={pathForRoute("/mentions-legales", locale)}>{t.legal}</a>
        </div>
      </footer>
    </>
  );
}
