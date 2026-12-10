# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : 2026-12-09 20 h 50 HNE — Taktak (Claude). Branche `taktak/clone-pppmtl`, tête poussée 6daab65 (fusion de main incluse), PR #3 (brouillon, mergeable) ; `origin/main` (a2ea879, travail de l'agent ChatGPT / TAKATAK MARKETING) fusionné dans la branche sans réécrire l'historique. Les autres documents de `docs/` (PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT, DECISIONS…) viennent de pppmtl : l'architecture reste valable, mais leurs données PPP (noms, secrets `PPPMTL_*`, adresses) ne s'appliquent pas à O'Crêpe.

## Audit du site construit — 2026-12-10 12 h HNE

Serveur node-server local, exploration à partir du sitemap et des liens internes : 23 pages en 200, 56 ressources statiques sans erreur, /robots.txt, /llms.txt, /healthz, manifeste sans mention PPP/pizza/poutine/Hochelaga. Corrigé : puces de recherche d'autres marques (accueil, recherche), rail « Plus commandés » vide sur /menu (masqué tant qu'aucun best-seller O'Crêpe n'existe), onglets « Plus commandés » / « En rabais » vides sur /order (masqués si vides), titre et texte de /marques pour une marque unique. Aucune décision de Matt touchée. ocrepe.ca en direct : inchangé (page de transition, /healthz 404).

## État vérifié en direct — 2026-12-10 05 h 50 HNE

- ocrepe.ca : HTTPS 200 (nginx/1.27.5, last-modified 2026-11-25), page de transition ; `/healthz` 404 ; DNS 209.145.49.63. Site React non LIVE.
- Contabo 31.220.96.134 : HTTP 503 « Site not available » (proxy inverse sans route) ; Host ocrepe.ca → 307 vers https://ocrepe.ca/. Serveur vivant, application O'Crêpe absente, intégrité non vérifiable (aucun accès Coolify).
- CI GitHub de la tête e399356 : verte (build + PostgreSQL).
- Concurrent Crêpez : `docs/COMPETITOR-ANALYSIS.md` (mise à jour 2026-12-10).
- Prochaine action exacte : Matt fournit les secrets Clover/PostgreSQL et l'accès Coolify (ou valide le serveur), tranche B-6 et B-M ; ensuite déployer le clone, vérifier `/healthz` (service `ocrepe`, commit en cours) puis une commande réelle.

## Réconciliation avec `main` (2026-12-09)

- `main` contenait une v1 Vite/React (catalogue v3 complet, 198 fiches) et 40 commits de notes. Ils sont fusionnés ici : le code v1 est remplacé par le clone de pppmtl (directive de Matt : copie conforme) ; les notes de `main` sont reprises dans `BLOCKERS.md` et `WORKLOG.md`. `catalogue-ci.yml` (npm) est retiré au profit de `ci.yml` (bun).
- Règle de l'issue #1 toujours en vigueur : **aucun déploiement** tant que le serveur Contabo n'est pas validé (infrastructure confirmée par Contabo ; intégrité applicative et Coolify non vérifiées).
- Ajouté : alerte fraude « appel en cours » (connexion, paiement, confirmation de commande).
- Google Drive : connecteur lié à `promohavana.ca@gmail.com` dans cette session ; notes de Matt et catalogue maître v3 non relus.

## Vérifié dans cette session

- `tsc --noEmit` OK ; `vitest` 288 réussis / 14 ignorés (37 fichiers, après fusion et ajout de l'alerte fraude) ; `eslint` 0 erreur ; `NITRO_PRESET=node-server vite build` OK.
- Serveur construit lancé en local : `/`, `/menu`, `/offers`, `/rewards`, `/order`, `/contact`, `/about`, `/locations`, `/connect`, `/help`, `/gift-cards`, `/account`, `/marques`, `/healthz`, `/llms.txt`, `/sitemap.xml` répondent 200 (+ `/checkout`, `/account/sign-in`) ; `/healthz` = service `ocrepe` ; aucune occurrence de ppp, pizza, poutine, poulet, Hochelaga, 6280, « boisson » dans les pages HTML.
- **Non vérifié** : déploiement, ocrepe.ca en direct, paiement Clover réel, PostgreSQL réel, liens de plateformes.

## Données O'Crêpe (source : directive de Matt)

`src/config/brands.ts` (marque unique, cuisines NDG/Saint-Léonard, 11 h–23 h, 450-999-4999), `src/config/business.ts` (6284 Somerled, courriel ocrepe.ca@gmail.com), `src/config/locations.ts`, `src/data/menu.ts` (menu affiché = 10 plats/breuvages O'Crêpe ; le catalogue complet reste pour la validation serveur).

## Prochaine action exacte

1. Matt tranche B-2, B-4, B-5, B-6, B-7 (`BLOCKERS.md`).
2. Brancher les secrets O'Crêpe sur Coolify (jamais dans Git), déployer sur l'oui de Matt, puis vérifier `/healthz` (service `ocrepe`) et une commande réelle.

— Taktak
