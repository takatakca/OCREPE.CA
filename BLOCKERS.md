> **PR #5** — [Historique et écarts C-1 à C-8 du clone](docs/BLOCKERS-PR-5.md). Les constats ci-dessous proviennent de main au commit 3f32cba3.

# BLOCKERS — O'Crêpe (ocrepe.ca)

## Reprise du 10 décembre 2026 à 17 h 34 HNE

Drive relu et journal publié. Dix fiches NDG illustrées. Saint-Léonard conserve sa fiche de coordonnées. Les blocages actifs concernent la cible Coolify, la restauration, PostgreSQL production, les comptes marchands par adresse, la portée du menu et les règles commerciales. Voir [la relève détaillée](docs/AGENT_HANDOFF.md).

Un blocage = ce qui bloque, qui peut débloquer, ce que le site fait en attendant.
Mis à jour : **2026-12-10 17 h 14 HNE (America/Toronto)** — ChatGPT. Les constats antérieurs restent conservés comme historique daté; voir `docs/AGENT_HANDOFF.md` pour la passe actuelle.

## Vérification de cette passe — 2026-12-10 17 h 14 HNE

- PR #3 reste draft/non fusionnée. CI finale [#26 / 48659838669](https://github.com/takatakca/OCREPE.CA/actions/runs/48659838669) SUCCESS sur le SHA `27fa8eb29f4e4aa202d8f447934fc14e9a84c3b0`, avec les deux jobs qualité/build/tests et PostgreSQL 16 verts (migrations 0001–0004, isolation et commandes durables).
- Vérification publique fraîche du 2026-12-10 : `https://ocrepe.ca/` affiche toujours « Notre nouveau site arrive bientôt » et le lien « Voir le menu et commander » vers ON2GO. Aucun SHA d'application servi n'est établi. L'historique de sonde HTTP du même jour rapporte HTTPS 200 sur la page de transition et `/healthz` 404. Aucun SHA de serveur applicatif n'est disponible; statut NON LIVE.
- La cible Coolify, l'intégrité applicative du VPS et la base de données de production n'ont pas été vérifiées avec un accès propriétaire. Aucun déploiement n'a été exécuté.
- La documentation PPP importée a été identifiée et marquée comme historique/non applicable; le guide Clover et les documents de pilotage sont maintenant propres à O'Crêpe.

## Ce que Matt doit fournir ou décider (liste exacte)

| ID | Blocage | Qui débloque | Comportement actuel du site |
| --- | --- | --- | --- |
| B-7 | **Paiement et commande LIVE** : secrets O'Crêpe (marchand Clover : clés et webhook ; `DATABASE_URL` PostgreSQL sur Coolify ; secrets admin ; `VITE_CLOVER_ONLINE_ORDERING_URL`). Jamais dans Git. | Matt / hébergement (Coolify) | Code complet et testé avec simulation ; aucun paiement réel testé. Ne pas déclarer « déployé » avant vérification serveur réelle. |
| B-7b | **Déploiement interdit tant que le serveur n'est pas validé** (issue #1 : serveur Contabo, ticket 16240531435). Contabo confirme VM en marche + SSH (2026-11-03) et VNC (11-06, 11-08) ; l'intégrité des données restaurées, Coolify et le service O'Crêpe ne sont **pas** vérifiés (aucun accès propriétaire VPS/Coolify). | Matt / propriétaire VPS-Coolify | Rien déployé. |
| B-2 | DoorDash nº 27986646 identifie O’Crêpe au 6284 avenue Somerled. Le nº 33596721 affiche le 3583 rue Sainte-Catherine Est et a été retiré de Saint-Léonard. Le renvoi Clover d’ON2GO pointe vers 6280. L’ouverture marchande reste à vérifier pour chaque succursale, ainsi qu’Uber Eats et Skip. | Exploitant / Matt | Liens marchands désactivés. Menu public de NDG et téléphone disponibles dans la branche. |
| B-6 | **Règles de prix en ligne** : ×1,20 livraison, ×1,15 ramassage en ligne, DUO +2,50 $ (breuvage seulement), TRIO +5 $, COMBO +7 $ (plats principaux seulement) **non implémentés** dans le code de paiement (il facture le prix Clover = prix d'affiche v3 pour 167 des 178 articles du snapshot). Le catalogue de `main` (src/data/menu.json, 198 fiches) contient déjà `pickupPrice` et prix plateforme calculés. | Matt (confirmer les règles et où elles s'appliquent) ; caisse Clover à ajuster | Le site affiche et facture le prix Clover. |
| B-5a | **Prix de base non confirmés** : Poutine Steak (7,56 $ vs 9,00 $ Clover) et (2) FROMAGE FETA (2,79 $), `priceNeedsReview`. Bol Choix du Chef : trois bases (6,99 / 8,99 / 10,99 $) et promotion −50 % non validée. 8 sous-marins renommés ; « CLEAN WATER » et « Cheesecake CHOCOLAT CHIPS » à retirer de Clover. | Matt | Aucun de ces articles n'est au menu affiché ; aucun montant non confirmé n'est publié. |
| B-M | **Portée du menu** : le clone affiche seulement les 10 plats/breuvages O'Crêpe (directive de Matt « données O'Crêpe seulement »). La version v1 de `main` affichait le catalogue v3 complet (198 fiches, modèle franchise) et notait « ne pas filtrer sans décision de Matt ». | Matt (trancher : 10 articles O'Crêpe ou 198 fiches) | 10 articles ; le catalogue complet reste pour la validation serveur. |
| B-5 | **Comptes officiels non confirmés** : Google Business Profile (note, avis), Facebook, Instagram, TikTok, X, Birdeye. | Matt (URL réelles) | Liens et note Google masqués (`src/config/external-presence.ts`, `business.ts`). |
| B-4 | Les dix produits du menu NDG ont un visuel Canva WebP 516 × 387 examiné et associé à son identifiant Clover. Les photos Clover sources sont conservées. Le logo existant de 519 px possède une version légère. L’export haute résolution du logo reste à obtenir. | Équipe de marque | Dix illustrations sur dix présentes dans la branche candidate. |
| B-11 | **Divergences publiques** : ON2GO et pppmtl.com/marques/ocrepe affichent NDG 6280 et 16 h–3 h 15 ; le canon de Matt : NDG 6284 (autres marques 6280), 11 h–23 h, 450-999-4999. | Matt / Pierre | Le canon est appliqué partout. |
| B-1 | **Hochelaga** : retiré sur ordre de Matt ; certaines notes le listent encore, avec deux codes postaux contradictoires (H1W 3E4 / H1W 2E6). | Matt (confirmer le retrait définitif) | Non publié. |
| B-9 | **Promotions / offres** : aucune offre O'Crêpe confirmée ; `/offers` vide. **Langues** : le clone contient FR/EN/ES hérité de pppmtl ; aucune traduction O'Crêpe approuvée. | Matt | État vide propre ; textes de pppmtl non validés en EN/ES. |
| B-L25 | **Loi 25** : à valider avec Pierre Lévesque. | Matt / Pierre | Pages légales héritées, à valider. |

## À la charge de l'équipe technique (non bloqué par Matt)

| ID | Sujet | Statut |
| --- | --- | --- |
| B-8 | Domaine ocrepe.ca — **vérifié en direct le 2026-12-10 (10 h 46 UTC, curl via le proxy)** : HTTPS 200, nginx/1.27.5, `last-modified` 2026-11-25, page de transition « Notre nouveau site arrive bientôt » (`noindex`). `/healthz` = 404 : le site React n'est pas en ligne. DNS : ocrepe.ca et www → 209.145.49.63. | Hébergement / Matt | Page de transition seulement. |
| B-7c | **(corrigé le 2026-12-15, voir l’addendum en bas : cet hôte est celui de on2go.ca, pas celui d’ocrepe.ca)** Serveur Contabo (31.220.96.134, aussi on2go.ca) — sonde du 2026-12-10 : répond en HTTP 503 avec une page « Site not available » (page par défaut d'un proxy inverse, apparence Coolify) ; avec l'en-tête Host `ocrepe.ca` il redirige (307) vers https://ocrepe.ca/. HTTPS direct sur l'IP : sans réponse. Donc le serveur est vivant et un proxy répond, mais aucune application O'Crêpe n'y est routée. Le DNS d'ocrepe.ca ne pointe pas vers cette IP. Intégrité des données, Coolify et variables : non vérifiables sans accès propriétaire. | Matt / propriétaire VPS-Coolify | Aucun déploiement. |
| B-10 | Le 10 décembre, ce fil a relu le maître, le catalogue et les informations du site dans le Drive O’Crêpe, puis a publié et relu le journal dans le dossier « 6. Site web, hébergement & serveur ». | Accès rétabli pour ce fil | Notes disponibles sur GitHub et Drive. |

## Résolus par la directive de Matt ou par le travail de cette branche

- Données canoniques appliquées (marque unique, téléphone, adresses, heures, courriel, « breuvage »).
- Alerte fraude « appel en cours » (issue #1) ajoutée sur connexion, paiement et confirmation de commande (`src/components/security/scam-warning.tsx`, texte de `docs/reference/alerte-fraude-ocrepe.html`).
- Libellés : aucune affirmation d'un partenaire de livraison actif ; aucun lien non vérifié publié.

## Historique repris de `main` (ChatGPT, 2026-12-09)

Constats conservés : CI `main` verte (run 48320152688, commit aa3189f9, npm ci / test / build) ; Contabo : tickets 16240531435, 16240547103, 16240549787 ; analyse concurrentielle (Crêperie du Marché : sarrasin bio, sans gluten, produits locaux ; Spanel : galettes de sarrasin et recettes salées) — n'annoncer « sans gluten » ou « local » pour O'Crêpe qu'avec preuve. Le workflow `catalogue-ci.yml` de `main` (npm) est remplacé dans cette branche par `ci.yml` (bun) car le clone utilise `bun.lock`.

— Taktak


## Audit de finalisation — 2026-12-10 17 h 24 HNE (America/Toronto)

Voir [`docs/FINALIZATION-AUDIT-2026-12-10.md`](docs/FINALIZATION-AUDIT-2026-12-10.md). PR #3 draft/non fusionnée; HEAD `67fa2cd896606cd4634e3860a1d173df4ff1b937`. CI #30 verte sur le SHA antérieur `6c568d8`; CI #33 PENDING sur le HEAD courant. Le domaine reste sur la page transitoire; aucun runtime SHA ni /healthz sain n'est prouvé. L'écart ON2GO (NDG 6280 / 16:30–3:15) contre canon O'Crêpe (6284 / 11–23) n'est pas arbitré. Saint-Léonard reste not-published par garde-fou. Ne pas fusionner ni déployer avant les validations du propriétaire détaillées dans l'audit.

## Addendum — 2026-12-11 00:59 HNE : PR de vitrine FR/EN prête en revue

- PR #4 — https://github.com/takatakca/OCREPE.CA/pull/4 — brouillon, branche feat/bilingual-storefront-seo-2026-12-11 vers main; **non fusionnée et non déployée**.
- CI push de la tête 77f619cc76248c111cb92e88197e0afbb014670e : run 48724614866 (#69) success; npm ci, npm test (21/21), npm run build, npm run verify:build success. verify:build vérifie les 10 pages, metadata canonical/langue/OG/hreflang, JSON-LD, robots et sitemap. La validation PR #70 demeure en cours à l'instant de la note.
- Retest public : apex et www continuent à présenter la page de transition. Le domaine n'utilise pas encore les pages générées dans la branche. Aucun statut 100% LIVE.
- Google Drive toujours administrativement indisponible (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false); aucun accès pour lecture/écriture du journal. Workspace admin requis.
- VPS/Coolify, DoorDash Merchant Portal et Clover test environment restent indisponibles/non certifiés; conflits commerciaux et prix signalés restent non résolus. Hochelaga absent, ORDER_LINKS null.
- La PR est un paquet de code/docs prêt à reviewer; ne pas merger/déployer avant confirmations et autorisation distincte. Statut : PARTIEL — CI verte sur branche, production non LIVE.

## Addendum — 2026-12-14 15:02 HNE — Claude (Opus) : ocrepe.ca est servi par BMBD.CA

- **B-8 périmé.** ocrepe.ca et www ne servent plus la page de transition. Depuis l’ordre de Matt du 11 décembre, ils servent l’application multimarque `takatakca/BMBD.CA`. `/healthz` renvoie `service=bmbd`, `commit=2d547be0f50e200a4da926d0d208ee5696ef772a` (mesuré à 13:54, 14:08 et 20:01 UTC le 14 décembre).
- **B-10 périmé.** Google Drive est lisible et modifiable dans les sessions du 14 décembre.
- **B-13 — Dépôt servant et sort de ce dépôt.** Le code d’OCREPE.CA (main, PR #3, PR #4) n’est pas en ligne. Matt décide : ocrepe.ca reste sur le gabarit BMBD, ou il bascule vers ce dépôt. Responsable : Matt. État : rien de fusionné ni de déployé ici.
- **B-14 — « Contenu démo » en ligne.** La correction est dans BMBD.CA PR #77, CI verte 2/2, non fusionnée : le garde-fou de la session a refusé la fusion. Elle ira en ligne avec le prochain déploiement de BMBD.CA, qui attend le secret `BMBD_COOLIFY_API_TOKEN` ou un déploiement Coolify fait par Matt. Responsables : Matt pour la fusion, Matt ou l’opérateur autorisé pour le secret et le déploiement.
- **B-15 — Adresse NDG.** Le site affiche 6280 Av. Somerled; INSTRUCTIONS-MATT §10 et COMPANY-INFORMATION disent « O’Crêpe 6284 ». Rien n’est changé, car cette adresse sert aussi au ramassage et aux livreurs. Responsable : Matt.
- **B-16 — Loi 25.** `/privacy.html` (FR/EN, Pierre Lévesque) vise « MontrealHub · Bin Molle & Bin Dure » et bmbd.ca. Le pied de page d’ocrepe.ca n’y renvoie pas. Il faut une politique qui couvre ocrepe.ca, puis un lien. Responsables : Pierre et Matt.
- **B-17 — Consignes globales absentes.** Pas de bulle d’aide. Pas de fenêtre d’inscription : aucun montant de rabais nouveau client dans les notes, ne pas en inventer. Responsable : Matt.
- **Heures : vérifiées, sans écart.** 11 h à 23 h aux deux succursales, en ligne et sur main.

## Addendum — 2026-12-15 23:31 HNE — Taktak (Claude, Sonnet 5.5) : correction de B-7c et état de la PR #3

**Correction de B-7c.** La ligne B-7c décrit l’hôte 31.220.96.134, qui est celui de on2go.ca (commande Clover), et non celui d’ocrepe.ca : sa conclusion « aucune application O’Crêpe n’y est routée » ne dit rien sur la production d’ocrepe.ca. DNS mesuré le 2026-12-15 : ocrepe.ca, www.ocrepe.ca et coolify.takatak.ca → 209.145.49.63; on2go.ca → 31.220.96.134. ocrepe.ca est servi depuis l’hôte du tableau de bord Coolify (209.145.49.63), par l’application BMBD : `/healthz` renvoie `service=bmbd`, commit `fea42c0d65ad962fe8734bd994b183201f8bbcb3` (mesuré vers 23 h 28 HNE).

**État de cette PR (#3).** Tête `0794d22`, mergeable, CI « O’Crêpe CI » run #43 verte (2 jobs sur 2). Son menu public de 10 articles, propre à NDG, contredit INSTRUCTIONS-MATT §4 (menu identique dans les 18 franchises, mêmes prix de base). La voie retenue par le texte de la PR #5 est le clone pppmtl `a3fbf33e` : CI verte sur `f03d221`, non fusionnée, écarts C-1 à C-8 documentés dans le BLOCKERS.md de cette branche-là. Matt décide du sort de la PR #3; elle ne doit pas être fusionnée en plus de la #5.

— Taktak (Claude)
