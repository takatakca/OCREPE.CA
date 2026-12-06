# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : 2026-12-06 — Taktak (Claude). Branche taktak/clone-pppmtl, tête 094e117, PR #3. Les autres documents de `docs/` (PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT, DECISIONS…) viennent de pppmtl : l'architecture reste valable, mais leurs données PPP (noms, secrets `PPPMTL_*`, adresses) ne s'appliquent pas à O'Crêpe.

## Vérifié dans cette session

- `tsc --noEmit` OK ; `vitest` 286 réussis / 14 ignorés (32 fichiers) ; `eslint` 0 erreur ; `NITRO_PRESET=node-server vite build` OK.
- Serveur construit lancé en local : `/`, `/menu`, `/offers`, `/rewards`, `/order`, `/contact`, `/about`, `/locations`, `/connect`, `/help`, `/gift-cards`, `/account`, `/marques`, `/healthz`, `/llms.txt`, `/sitemap.xml` répondent 200 ; aucune occurrence de ppp, pizza, poutine, poulet, Hochelaga, 6280, « boisson » dans les pages HTML.
- **Non vérifié** : déploiement, ocrepe.ca en direct, paiement Clover réel, PostgreSQL réel, liens de plateformes.

## Données O'Crêpe (source : directive de Matt)

`src/config/brands.ts` (marque unique, cuisines NDG/Saint-Léonard, 11 h–23 h, 450-999-4999), `src/config/business.ts` (6284 Somerled, courriel ocrepe.ca@gmail.com), `src/config/locations.ts`, `src/data/menu.ts` (menu affiché = 10 plats/breuvages O'Crêpe ; le catalogue complet reste pour la validation serveur).

## Prochaine action exacte

1. Matt tranche B-2, B-4, B-5, B-6, B-7 (`BLOCKERS.md`).
2. Brancher les secrets O'Crêpe sur Coolify (jamais dans Git), déployer sur l'oui de Matt, puis vérifier `/healthz` (service `ocrepe`) et une commande réelle.

— Taktak
