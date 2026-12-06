# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : 2026-12-05 22:30 HNE — Taktak (Claude).

## État vérifié (relu et exécuté dans cette session)
- Dépôt : `takatakca/OCREPE.CA`. Avant ce travail : `README.md`, `COMPANY-INFORMATION.md` (v3, 2026-10-31), 1 commit sur `main` (81f3d6e), issue #1 « Build the brand website — brief » (fermée 2026-11-29, sans commentaire), aucune PR.
- Cette branche `taktak/site-v1` : `npm install`, `npm run typecheck`, `npm test` (13 tests verts), `npm run build` (dist/ ~290 ko) ont tous passé ; contrôle visuel mobile (accueil, menu, commander) fait au navigateur sans interface.
- **Non vérifié** : site vivant ocrepe.ca ; aucun déploiement ; liens de commande ; images.

## Règles du groupe appliquées
LIVE seulement (aucun mode test) · aucun WordPress · aucun MongoDB (aucune base de données ; si un jour requise : PostgreSQL sur Coolify seulement) · aucun achat · aucun envoi externe sans l'oui de Matt par item · données canoniques uniquement via `src/config/business.ts`.

## Carte du code
- `src/config/business.ts` — marque, téléphone, heures, 3 emplacements, liens de commande (null).
- `src/data/menu.json` — catalogue produits maître v3 (Drive `1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww`), 198 fiches. Prix succursale = affiche ; plateforme = ×1,20 (Bol ×1,40). Fiches `priceNeedsReview` : sans prix affiché.
- `src/components/FraudAlert.tsx` — alerte « appel en cours » (page Commander).
- `vite.config.ts` + `src/lib/seo.ts` — titre, description, JSON-LD générés depuis la config canonique.
- `test/canonical.test.tsx` — garde-fous (données canoniques, prix, règles du groupe).

## Prochaine action exacte
1. Matt répond aux blocages B-1, B-3, B-5, B-6 de `BLOCKERS.md`.
2. Intégrer les exports Canva finis (B-4) et les liens de commande vérifiés (B-2).
3. Contrôler ocrepe.ca en direct (B-8), puis déployer **seulement** quand l'hébergement est rétabli (B-7) et sur l'oui de Matt.

— Taktak
