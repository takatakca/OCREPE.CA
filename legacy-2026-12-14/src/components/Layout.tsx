import type { ReactNode } from "react";
import { BRAND, HOURS, PHONE } from "../config/business";
import type { Route } from "../lib/router";

const NAV: { to: Route; label: string }[] = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/emplacements", label: "Emplacements" },
  { to: "/commander", label: "Commander" },
];

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <header className="site-header">
        <a className="logo" href="#/" aria-label={`${BRAND.name} — accueil`}>
          {BRAND.name}
        </a>
        <nav aria-label="Navigation principale">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <a href={`#${n.to}`} aria-current={route === n.to ? "page" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-small" href={`tel:${PHONE.e164}`}>
          {PHONE.display}
        </a>
      </header>
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div>
          <strong>{BRAND.name}</strong> — {BRAND.tagline}
          <br />
          <a href={`tel:${PHONE.e164}`}>{PHONE.display}</a> · <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <br />
          {HOURS.label}
        </div>
        <div>
          Un restaurant du {BRAND.publicName}.<br />
          <a href="#/mentions-legales">Mentions légales</a>
        </div>
      </footer>
    </>
  );
}
