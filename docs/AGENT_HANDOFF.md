# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : **2026-12-10 17 h 14 HNE (America/Toronto)**  
Dépôt : `takatakca/OCREPE.CA` · Branche : `taktak/clone-pppmtl` · PR [#3](https://github.com/takatakca/OCREPE.CA/pull/3), brouillon, non fusionnée.

## État d'exécution

**NON LIVE — NON TERMINÉ.** Aucune modification n'a été faite sur `main`, aucune fusion, aucun déploiement, aucun appel Clover réel et aucune commande réelle. Le domaine public [ocrepe.ca](https://ocrepe.ca/) présente encore « Notre nouveau site arrive bientôt » et renvoie au service ON2GO. Une sonde directe consignée le 10 décembre indique HTTPS 200 sur cette page de transition et `/healthz = 404`; le lecteur public de cette session a confirmé le texte de transition, mais n'a pas pu ouvrir le endpoint de santé. Aucun SHA de runtime n'est prouvé.

## Branche et CI

- La PR #3 clone la base de l'application PPP pour l'isoler en une seule marque O'Crêpe. Elle reste en brouillon et son contenu doit être validé avant merge.
- SHA évalué après la correction de la distinction photos Clover / photos publiques O'Crêpe et le dernier ajustement mobile/contraste : `27fa8eb29f4e4aa202d8f447934fc14e9a84c3b0`.
- CI finale [run 48659838669 (#26)](https://github.com/takatakca/OCREPE.CA/actions/runs/48659838669), événement `pull_request`, completed/success sur ce SHA exact.
- Job qualité : installation Bun, build Nitro Node, TypeScript, ESLint et suite de tests tous verts.
- Job PostgreSQL : migrations 0001–0004, rôle limité, tenant isolation, paiements atomiques, leases/outbox et tests de commandes durables/dispatch sur PostgreSQL 16 éphémère tous verts.
- Le test Clover distingue maintenant les photos de base du catalogue (`menuItems`) des quatre overrides réservés aux articles publics O'Crêpe (`publicMenuItems`), et vérifie la présence des actifs. Le commit `27fa8eb2` ajoute aussi l'ajustement mobile/contraste et la vérification des deux sources d'images. Le run #26 est vert. Un run vert sur la branche n'est pas une preuve de production.

## Notes maîtresses à lire avant toute action

1. `BLOCKERS.md` — blocages Matt, faits connus et conduite provisoire.
2. `WORKLOG.md` — historique chronologique, une ligne par tâche.
3. `docs/PROJECT_STATUS.md` — état réel vs source/CI.
4. `docs/TASK_QUEUE.md` — priorités restantes.
5. `docs/DEPLOYMENT.md` — seule procédure de déploiement/rollback propre à O'Crêpe.
6. `docs/DECISIONS.md` — décisions du propriétaire et choix ouverts.
7. `docs/DB_ROLLOUT.md` et `docs/IDENTITY_INTEGRATION.md` — limites PostgreSQL et identité.

Les fichiers `docs/integrations/couriers.md`, `foodhub.md`, `interac.md`, `cash-verified-accounts.md` et l'ancien handoff Clover viennent du dépôt PPP : une bannière les marque maintenant comme documentation historique, non applicable telle quelle à O'Crêpe. Le guide `docs/integrations/clover.md` a été réécrit pour l'état O'Crêpe.

## Travail de cette passe

- Relecture de la documentation de la branche et de la PR/CI avant toute modification.
- Remplacement des anciens PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT, DECISIONS, DB_ROLLOUT et IDENTITY_INTEGRATION de provenance PPP par des notes O'Crêpe.
- Correction de `.env.example` : exemple d'URL PostgreSQL générique sans identifiants, tenant par défaut `ocrepe`, référence aux gates O'Crêpe plutôt qu'aux issues PPP.
- Marquage de guides d'intégration hérités pour empêcher l'utilisation de clés, merchant IDs, domaines, UUID Coolify et opérations PPP.
- Comparatif concurrentiel rafraîchi dans `docs/COMPETITOR-ANALYSIS.md`.
- Aucun code applicatif n'a été modifié pendant cette passe documentaire.

## Données O'Crêpe en source

Marque unique `ocrepe`, téléphone 450-999-4999; cuisines déclarées NDG 6284 av. Somerled (H3X 2B6) et Saint-Léonard 5839 rue Jean-Talon E (H1S 1M4); heures déclarées 11 h–23 h; dix articles dans le menu de la branche; vocabulaire « breuvage ». DoorDash/Uber Eats/Skip restent `live: false`; URL Clover Online Ordering non confirmée; Hochelaga reste retiré.

## Prochaine action exacte

Garder PR #3 brouillon. Matt/propriétaire doit confirmer la bonne cible Coolify et l'intégrité applicative du serveur restauré, puis donner l'accès propriétaire pour vérifier la base, le domaine et la sauvegarde/rollback. Il doit aussi trancher les prix/règles ×1,15/×1,20/DUO/TRIO/COMBO, le périmètre 10 vs 198 articles, l'adresse NDG 6284 vs 6280, les liens de commande et les médias/profils. Tant que ces blocages demeurent, ne pas fusionner ni déployer. Le mandat interdit commandes et paiements réels, même pour une smoke test.

Google Drive est noté comme indisponible dans cette session au point B-10 de BLOCKERS; poursuivre le journal dans GitHub et ne pas créer un document Drive alternatif.

— ChatGPT


## Relevé de finalisation — 2026-12-10 17 h 24 HNE (America/Toronto)

Le relevé détaillé est [`FINALIZATION-AUDIT-2026-12-10.md`](FINALIZATION-AUDIT-2026-12-10.md). HEAD PR #3 : `67fa2cd896606cd4634e3860a1d173df4ff1b937`; CI #30 SUCCESS sur `6c568d8`, CI #33 PENDING sur le HEAD courant. Le domaine affiche encore la page de transition; runtime SHA et /healthz sain non prouvés. NDG seule cuisine avec menu vérifié et commande directe; Saint-Léonard est explicitement not-published. ON2GO diverge du canon NDG (6280 / 16:30–3:15 contre 6284 / 11–23). Aucun merge, déploiement ni paiement n'a été fait.
