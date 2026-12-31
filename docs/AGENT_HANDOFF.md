# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : 2026-12-14 15:02 HNE — Claude (Opus). Lire d'abord l'addendum du 14 décembre en bas : le site en ligne vient de takatakca/BMBD.CA, pas de ce dépôt.

## 10 décembre 2026 à 19 h 29 HNE — Correctifs publiés sur la PR nº 3, production NON FINALISÉE

**Point de départ.** La [PR nº 3](https://github.com/takatakca/OCREPE.CA/pull/3) reste en brouillon. Le point de départ était `68066af9e9bc43b5d0ec4ce46c3b337944c96ed4`. La branche main est à `a2ea8797cb6ad43fa065ce7e32678e9a5c51b5e1`. Les deux accueils HTTPS renvoient la même page d’attente de 1 889 octets, avec noindex. Les huit chemins suivis renvoient 404 sur chaque domaine à 19 h 09 et à 19 h 29. La sonde de 19 h 23 a de nouveau obtenu 404 sur les deux /healthz. [ON2GO](https://on2go.ca/restaurants/ocrepe/) renvoie à [Clover 6280](https://www.clover.com/online-ordering/6280) et conserve les divergences d’adresse, d’horaires et de prix déjà recensées. Il reste à établir la cause de ces écarts.

**Menu et panier.** [Le correctif 57577ed2](https://github.com/takatakca/OCREPE.CA/commit/57577ed2eca08b1cc1f223b4eaf1859f3d7e0faa) restreint les options de l’API publique aux groupes de la fiche. Sur l’instantané, 10 articles, 10 groupes et 28 choix dont 20 payants restent visibles. Les 15 suggestions écartées comprenaient la gaufre à 963 cents, le Diet Pepsi et la poutine. La fiche de gaufre reste à 1 300 cents. Les 178 produits sources sont intacts. La normalisation, la réponse publique et la vérification du panier refusent désormais un article dont un minimum obligatoire ne peut pas être satisfait. Aucun changement de tarif, de marchand ou d’activation des commandes.

**Hébergement.** [Le contrôle 0c9499cd](https://github.com/takatakca/OCREPE.CA/commit/0c9499cdaa7140da3c64784d9c8f37bcf8bea891) ajoute un contrôle en lecture seule de la cible VPS2 et des déploiements récents, utilisable sans déclencher de publication. Le workflow de secours exige que le webhook vise l’application dédiée et que la révision approuvée soit présente dans Coolify et sur les deux domaines. Les cinq pages sont vérifiées sur chacun. Aucun déclenchement ni changement de configuration. La page de connexion Coolify répond, mais la liste des applications exige une authentification (401). La piste de la ressource partagée `static-sites` reste à confirmer.

**Contrôles de branche.** Après le rétablissement de l’écriture GitHub, l’arbre publié a été comparé au code local. La [CI nº 41](https://github.com/takatakca/OCREPE.CA/actions/runs/48681838641) du SHA `0c9499cdaa7140da3c64784d9c8f37bcf8bea891` a réussi les deux travaux. Les journaux confirment les 10 tests Python de publication, la compilation Nitro, TypeScript, 301 tests applicatifs et, dans le travail séparé, 14 tests d’intégration PostgreSQL 16. ESLint signale 21 avertissements et aucune erreur. Les quatre migrations et les trois contrôles SQL ont réussi sur la base isolée. Les interruptions des essais locaux Vitest et TypeScript ont été couvertes par cette CI. Rien ne certifie encore les données restaurées ou les services de production.

**Reprise.** Ne pas réappliquer les correctifs. Dans une session authentifiée [Coolify VPS2](https://coolify.takatak.ca/), repérer les deux domaines et distinguer la page d’attente de l’application dédiée. Contrôler le dépôt, la branche, l’image, la file et les journaux, puis PostgreSQL, la sauvegarde restaurable et le retour arrière. La [procédure en lecture seule](https://github.com/takatakca/OCREPE.CA/blob/0c9499cdaa7140da3c64784d9c8f37bcf8bea891/docs/DEPLOYMENT.md) est prête. Confirmer l’établissement affiché dans Clover au 5839 rue Jean-Talon Est et la correspondance NDG 6284, le périmètre du menu et les règles de prix par canal. Conserver les autres validations de BLOCKERS.md. Après publication autorisée, exécuter la sonde sur le SHA final de main puis revérifier les parcours publics.

[Journal Drive](https://docs.google.com/document/d/174DCIQcLJWlEi8z368mFDuy_IuFYrJpdhD-nu3r0VG8/edit?usp=drivesdk). Aucune fusion ni publication du site. Aucun achat, paiement ou envoi externe. Aucune commande réelle ni approbation Gmail. Avis « TERMINÉ — O'Crêpe » NON ENVOYÉ.

## 10 décembre 2026 à 18 h 46 HNE — O’Crêpe reste NON FINALISÉ

**Production.** Les deux domaines renvoient la même page de transition HTTP 200, avec `noindex` et un lien vers ON2GO. Sur chacun, les huit GET `/menu`, `/order`, `/locations`, `/contact`, `/healthz`, `/robots.txt`, `/sitemap.xml` et `/en/` donnent 404. Nouvelle vérification de `/healthz` sur les deux noms à 18 h 45, toujours 404. Aucune révision publique attestée.

**Hébergement.** Le DNS public donne la même adresse IPv4 pour ocrepe.ca et coolify.takatak.ca. www.ocrepe.ca est un CNAME de ocrepe.ca. Le registre du groupe identifie cette adresse comme VPS2. Les anciennes fiches Drive mentionnent MochaHost. La résolution DNS ne suffit pas à identifier la ressource de déploiement. Après plusieurs délais dépassés, `GET /api/v1/applications` de Coolify répond HTTP 401 sans session authentifiée. Aucun accès aux ressources, aux sauvegardes ni à PostgreSQL de production. Ne modifier ni DNS ni routage sur la seule base de cette correspondance.

**PR [nº 3](https://github.com/takatakca/OCREPE.CA/pull/3), en brouillon.** [5c9617fe](https://github.com/takatakca/OCREPE.CA/commit/5c9617fe65b4dfb5390c0b1a1884e8daf96dafac) restreint les liens directs, les paniers restaurés, le contrôle serveur, les options et l’API publique Clover aux dix produits de la marque. L’inventaire de travail conserve ses 178 articles. Saint-Léonard reste joignable par téléphone et itinéraire, sans sélection pour le panier NDG. Les fiches affichent les horaires vérifiés de 11 h à 23 h et les publient dans les données structurées. Les adresses hors zone ne sont plus orientées vers des plateformes non confirmées. La prévisualisation de cette révision rejette une poutine, un panier mixte Pepsi et Diet Pepsi, et un Pepsi demandé à Saint-Léonard. Aucun appel de création de commande.

[c0b05218](https://github.com/takatakca/OCREPE.CA/commit/c0b05218a7fd96c3c60738eee5cf09736b26feda) affiche le téléphone et le lien du menu sur les quatre parcours de compte quand l’intégration TAKATAK est désactivée. La récupération de mot de passe n’y collecte plus de courriel. Le service de comptes demeure désactivé. La liste des cuisines affiche les horaires au lieu d’annoncer une ouverture en temps réel. [CI nº 38](https://github.com/takatakca/OCREPE.CA/actions/runs/48674464653) et [CI nº 39](https://github.com/takatakca/OCREPE.CA/actions/runs/48675196314) réussies. Sur `c0b05218a7fd96c3c60738eee5cf09736b26feda`, 297 tests applicatifs et 14 tests PostgreSQL réussis, compilation et TypeScript réussis, ESLint sans erreur avec 21 avertissements. Les quatre migrations et trois contrôles SQL ont aussi été exécutés en local sur PostgreSQL 16.16 isolé.

**Données commerciales.** [ON2GO](https://on2go.ca/restaurants/ocrepe/) affiche 6280 à NDG, 16 h–3 h, et 9 h–21 h à Saint-Léonard. Le maître O’Crêpe donne le 6284 avenue Somerled et le 5839 rue Jean-Talon Est, 11 h–23 h pour les deux. La gaufre est à 9,63 $ sur ON2GO contre 13,00 $ dans le maître, le gâteau Oréo à 8,00 $ contre 7,99 $. Le [catalogue de main](https://github.com/takatakca/OCREPE.CA/blob/a2ea8797cb6ad43fa065ce7e32678e9a5c51b5e1/src/data/menu.json) consigne les coefficients du 7 décembre pour le ramassage en ligne (×1,15) et la livraison (×1,20). Leur application au paiement et aux suppléments reste à valider, y compris l’arrondi du gâteau Oréo. Aucune modification des montants, des marchands ou des ventes.

**Prochaine action.** Dans une session Coolify authentifiée sur VPS2, retrouver la ressource par ses deux domaines et vérifier dépôt, branche, dernière image, SHA servi, file et logs. Contrôler restauration, sauvegarde restaurable, procédure de retour arrière et base O’Crêpe. Confirmer ensuite les marchands par adresse, le périmètre des 10 ou 198 articles et les tarifs. Poursuivre les validations de langues, confidentialité, comptes, offres, visuels et profils recensées dans BLOCKERS.md. Après publication autorisée, exécuter `python3 scripts/verify-public-release.py <SHA-déployé-de-40-caractères>` et reprendre les tests clients sur les deux domaines. Les tests de branche ne certifient ni base réelle ni paiement.

[Journal Drive](https://docs.google.com/document/d/174DCIQcLJWlEi8z368mFDuy_IuFYrJpdhD-nu3r0VG8/edit?usp=drivesdk). Aucune approbation Gmail O’Crêpe repérée lors de la recherche ciblée. Aucun achat, paiement, commande réelle ou envoi externe. Avis « TERMINÉ — O'Crêpe » NON ENVOYÉ.

## Reprise du 10 décembre 2026 à 17 h 34 HNE

**NON FINALISÉ.** Le domaine public et son alias servent en HTTP 200 la transition « Notre nouveau site arrive bientôt » avec `noindex`. Les GET `/menu`, `/order`, `/locations`, `/contact`, `/healthz`, `/sitemap.xml`, `/robots.txt` et `/en/` renvoient 404. La page renvoie vers ON2GO, qui affiche 6280 à NDG. Aucun SHA de production O’Crêpe établi.

**Menu.** Les dix prix de base concordent entre le catalogue maître Drive et les identifiants de l’instantané Clover. Dix visuels WebP 516 × 387 ont été contrôlés individuellement et associés aux dix articles. Les originaux Clover restent disponibles. Le logo 519 px a une variante légère pour les petits écrans. L’export haute résolution reste ouvert. [Images du menu](https://github.com/takatakca/OCREPE.CA/commit/bbfd0520f1348cd472630e1a1a61dd4b53b1f386).

**Contact et commande.** Les pages Carrières, Franchise et Rappel préparent un courriel à l’adresse officielle que le visiteur peut envoyer lui-même. L’inscription à l’infolettre qui perdait les adresses et les confirmations de réception fictives ont été retirées. Les deux cuisines sont identifiées sur le site. Le registre publie le menu des dix fiches uniquement pour NDG. Saint-Léonard possède sa fiche de coordonnées, sans catalogue ni marchand en ligne validé. La fiche DoorDash nº 27986646 nomme NDG au 6284 avenue Somerled. La nº 33596721 nomme le 3583 rue Sainte-Catherine Est et a été retirée de Saint-Léonard. Aucune plateforme n’a été activée. [NDG](https://www.doordash.com/store/27986646/) · [Fiche Sainte-Catherine Est](https://www.doordash.com/store/33596721/).

**Prévisualisation vérifiée.** 21 pages, 23 destinations de liens internes et 87 ressources examinées, zéro erreur. Dix fiches produit ouvertes et refermées avec Échap. La recherche « Oreo » renvoie des résultats. Les 21 pages testées à 320, 390 et 1 440 px, soit 63 combinaisons, conservent un titre principal unique sans débordement horizontal. Axe WCAG 2.0/2.1 A/AA à 390 px ne détecte plus de violation sur les 21 pages après les corrections de contraste, de listes de définitions et de navigation clavier. Lighthouse mobile de `/menu` mesure 98/100 en performance, 100/100 en accessibilité et 100/100 en SEO. LCP 2,0 s. En Brotli, le JavaScript principal passe de 367 087 à 97 399 octets et le CSS de 140 254 à 18 139. Les mesures concernent la prévisualisation Node.

**Vérification du code.** Révision applicative `8cc1afc5856f9c2ab57f739bcff4499c6200ab01`. TypeScript et la compilation Nitro Node ont réussi. Vitest a exécuté 291 tests avec succès et en a réservé 14 aux suites PostgreSQL. ESLint a signalé 21 avertissements et zéro erreur. Les deux travaux de la CI nº 33 ont réussi, dont PostgreSQL 16. La CI nº 35 de la révision actuelle est en file à 17 h 34 HNE. [Code de la PR, 8cc1afc5](https://github.com/takatakca/OCREPE.CA/commit/8cc1afc5856f9c2ab57f739bcff4499c6200ab01) · [CI nº 35](https://github.com/takatakca/OCREPE.CA/actions/runs/48662921411) · [CI nº 33 réussie](https://github.com/takatakca/OCREPE.CA/actions/runs/48661979307).

**Concurrent direct.** La Crêperie du Marché publie pour chaque crêpe son nom et ses ingrédients, avec des liens de commande et de contact. Le menu et les coordonnées O’Crêpe sont accessibles en prévisualisation, mais le site public conserve la page d’attente. [Menu du concurrent](https://creperiedumarche.com/nos-crepes/) · [Analyse du projet](COMPETITOR-ANALYSIS.md).

**Reprise exacte.** Ouvrir la ressource Coolify liée aux deux domaines, noter application, dépôt, branche et SHA servi, puis contrôler l’intégrité de la restauration et la base PostgreSQL de production. Les listes GitHub Deployments et Environments sont vides. Vérifier ensuite les marchands Clover par succursale, la portée commerciale de 10 ou 198 fiches et les règles de prix par canal. Les confirmations des textes de confidentialité, langues, offres et comptes sociaux restent dans `BLOCKERS.md`. Après publication, comparer le SHA de `/healthz` au SHA déployé et revérifier les deux domaines, le menu, les succursales, le téléphone, les parcours de contact et les liens de commande sans transaction. Aucune approbation Gmail O’Crêpe repérée. Avis « TERMINÉ — O'Crêpe » NON ENVOYÉ.

Les notes de reprise sont dans `docs/AGENT_HANDOFF.md`, l’audit dans `docs/FINALIZATION-AUDIT-2026-12-10.md` et le suivi commercial dans `BLOCKERS.md`. Le journal Drive relu se trouve sous **O'Crêpe / 6. Site web, hébergement & serveur / O’Crêpe — Journal de finalisation du 10 décembre 2026**.

## Historique des passes antérieures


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

La passe antérieure ne disposait pas de Drive. L’accès du fil de 16 h 52 a permis de relire les sources et de publier le journal dans le dossier de la marque.

— ChatGPT


## Relevé de finalisation — 2026-12-10 17 h 24 HNE (America/Toronto)

Le relevé détaillé est [`FINALIZATION-AUDIT-2026-12-10.md`](FINALIZATION-AUDIT-2026-12-10.md). HEAD PR #3 : `67fa2cd896606cd4634e3860a1d173df4ff1b937`; CI #30 SUCCESS sur `6c568d8`, CI #33 PENDING sur le HEAD courant. Le domaine affiche encore la page de transition; runtime SHA et /healthz sain non prouvés. NDG seule cuisine avec menu vérifié et commande directe; Saint-Léonard est explicitement not-published. ON2GO diverge du canon NDG (6280 / 16:30–3:15 contre 6284 / 11–23). Aucun merge, déploiement ni paiement n'a été fait.

## Addendum — 2026-12-14 15:02 HNE — Claude (Opus), session « OCREPE finalisation »

Relu avant écriture : `WORKLOG.md`, `BLOCKERS.md`, ce handoff (main `7cd6b1f4`), PR #3 et #4, les deux commentaires de la relève ChatGPT du 14 décembre (13:31 et 13:33 UTC), le journal Drive « O’Crêpe — Journal de finalisation du 10 décembre 2026 » et les notes GoogleAds du 14 décembre. Aucun verrou OCREPE déclaré. CLAIM : PR #3, commentaire 7701467205; BMBD.CA #20, commentaire 7701467590.

**Dépôt servant : certain.** `https://ocrepe.ca/healthz` et `https://www.ocrepe.ca/healthz` renvoient `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}`. Mesuré à 13:54, à 14:08 et à 20:01 UTC. Ce commit est la PR #46 de `takatakca/BMBD.CA`, le gabarit multimarque mis en ligne par l’ordre de Matt du 11 décembre (« copie PPPMTL partout »). Le code de ce dépôt n’est pas en ligne : ni main, ni la PR #3, ni la PR #4.

**Contenu en ligne au commit 2d547be0 :**
- maquette « Aperçu de l’app web · contenu démo », avec un faux panier PPP (sous-marin, MCX);
- résidus BMBD : « Appeler BMBD » sur l’accueil, « Offres BMBD » et « Appelez BMBD NDG » sur /menu et /offers, titres BMBD sur /locations et /track;
- NDG au « 6280 Av. Somerled »;
- heures de 11 h à 23 h aux deux succursales;
- menu partagé de 193 articles, conforme à INSTRUCTIONS-MATT §4 (menu identique dans les 18 franchises);
- sélecteur EN | FR | ES visible.

**Heures vérifiées : rien à corriger.** NDG et Saint-Léonard sont affichés de 11 h à 23 h, conformément à BMBD.CA `docs/INSTRUCTIONS-MATT.md` §10, à `COMPANY-INFORMATION.md` v3 et à `src/config/business.ts` de ce dépôt.

**Correctif « contenu démo » : takatakca/BMBD.CA PR #77.** Branche `ocrepe/hide-demo-app-preview-20261214`, tête `ff2e8842b3c64cba8d212fc8b03d4fdb6b481115`.
- Ce qu’elle fait : la section `AppPreview` n’est plus montée pour la marque `ocrepe`. On retire toute la section, pas seulement la légende, car retirer la légende seule ferait passer le faux panier pour un vrai. Les autres marques ne changent pas.
- Fichiers : `src/lib/brand/demo-app-preview.ts`, `src/routes/index.tsx`, test `src/components/home/__tests__/app-preview-demo-brand.test.ts`, note `docs/agent-notes/2026-12-14-ocrepe-demo-app-preview.md`.
- CI #627 (run 49304605187) : 2/2 verte.
- En local sur main `2059c6b8` : tsc, ESLint et Prettier passent; vitest complet, 406 tests passés et 14 ignorés; build `node-server`. Le rendu SSR des 9 routes d’ocrepe.ca et de www (`/`, `/menu`, `/offers`, `/locations`, `/track`, `/support`, `/gift-cards`, `/help`, `/faq`) répond 200, sans « contenu démo », « BMBD » ni « Bin Molle ». La maquette reste sur pipita.ca, ooeuf.ca et bmbd.ca.
- État : PR ouverte, non fusionnée. Le garde-fou de la session a refusé la fusion; elle attend le oui de Matt.

**Déjà corrigé sur main de BMBD.CA, pas encore en ligne :** les résidus BMBD de l’accueil, de /menu, /offers, /locations, /track, /support et /gift-cards. Main n’est pas déployé : le dernier passage applicatif, le CD #552 (run 49297518670), a échoué au contrôle « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret ».

**Contrôles des consignes de Matt sur ocrepe.ca, en ligne et sur main :**
- Langues EN | FR | ES visibles : oui.
- Politique de confidentialité : `/privacy.html` répond 200, en FR/EN, avec Pierre Lévesque et la Loi 25. Mais son titre est « MontrealHub · Bin Molle & Bin Dure », elle vise bmbd.ca, et le pied de page des marques n’y renvoie pas. `/privacy`, `/confidentialite` et `/terms` répondent 404.
- Bulle d’aide : absente. L’élément fixe en bas à droite, sur ordinateur, est le bouton « Commander en cueillette ».
- Fenêtre d’inscription avec rabais nouveau client : absente, et aucun montant n’est inscrit dans les notes O’Crêpe. Ne rien inventer.

**Ce qui reste, en gestes ou décisions de Matt :**
1. Fusionner BMBD.CA PR #77, ou autoriser sa fusion.
2. Configurer le secret `BMBD_COOLIFY_API_TOKEN` (token limité à l’application `td7hwku7bjyfq5gb82fotapc`) ou déployer dans Coolify, puis vérifier que `/healthz` d’ocrepe.ca et de www renvoie le nouveau SHA.
3. Trancher l’adresse NDG d’O’Crêpe. §10 et COMPANY-INFORMATION disent « O’Crêpe 6284 », le site affiche 6280 (cuisine NDG partagée). Cette adresse sert aussi au ramassage et à la répartition des livreurs, d’où l’absence de changement.
4. Faire valider par Pierre et Matt une politique Loi 25 qui couvre ocrepe.ca, puis ajouter le lien dans le pied de page des marques.
5. Donner le montant du rabais nouveau client pour la fenêtre d’inscription, et approuver la bulle d’aide sur le gabarit.
6. Décider du sort des PR #3 et #4 de ce dépôt, non servies et en brouillon; la #3 est en conflit et sa tête `6ac313b8` n’a aucune CI. Soit ocrepe.ca reste sur le gabarit BMBD, soit il bascule vers ce dépôt.

Aucun déploiement, courriel, achat, reset ni déconnexion. Avis « TERMINÉ — O’Crêpe » non envoyé : le site n’est pas finalisé.

## Addendum — 2026-12-15 23:31 HNE — Taktak (Claude, Sonnet 5.5), PR #3

Cette branche (PR #3, tête `0794d22` avant cet addendum) n’est plus la voie vers la mise en ligne. Le clone pppmtl `a3fbf33e` est appliqué sur la PR #5 (`clone-pppmtl-2026-12-14`), CI verte sur `f03d221` (run 49718174138), non fusionné. Le détail, les écarts C-1 à C-8 et la prochaine action exacte sont dans `docs/AGENT_HANDOFF.md` et `BLOCKERS.md` de la branche de la PR #5. Ici : fusion de main (7cd6b1f puis 1cc9985) faite sans réécrire l’historique, CI #43 verte; B-7c corrigé dans `BLOCKERS.md`; ma ligne de `WORKLOG.md` passe de « active » à « done ».

Prochaine action exacte : Matt décide du sort de la PR #3 (la fermer au profit de la #5, ou la garder). Ne pas la fusionner en plus de la #5. En ligne, ocrepe.ca reste l’application BMBD (`/healthz` : `service=bmbd`, commit `fea42c0d`, mesuré vers 23 h 28 HNE). Aucun déploiement, fusion, courriel, achat, reset ni déconnexion.

— Taktak (Claude)

**Horodatage corrigé (reprise du 2026-12-16, vers 04 h 30 HNE).** La première version de cet addendum (commit `655018d`, poussé le 2026-12-15 à 23 h 31 HNE) portait l’heure 23 h 58 et une mesure à 23 h 45, en avance sur l’horloge; les heures ci-dessus (23 h 31, et mesure en ligne vers 23 h 28) sont les réelles. Aucun code touché par cette correction.

## Addendum 2026-12-25 — Claude C6 (Taktak), PR #5

- Union de `main` `ab0eefa88f74e83965d24339868d576f67069635` dans `clone-pppmtl-2026-12-14` : code commun = `main`. Ajouts seulement : notes `docs/` et annuaire 72 centres (importé par aucune route).
- Ancienne tête conservée dans l'historique : `9b23246a784f5e26ef028a71f77ae83d58ac208f`. Non reporté dans l'arbre : filtre `/menu` à 10 plats, contrôles de reçu et de disponibilité par lieu, gardes `production-readiness`, images et textes PPP, `legacy-2026-12-14/`.
- **HOLD maintenu** (commentaire de PR du 2026-12-23) : ni fusion ni déploiement. `ocrepe.ca` n'a pas pu être lu le 2026-12-25 (connexion coupée), SHA en ligne non vérifié.
- Décision requise de Pierre : lever ou non le HOLD ; porter ou non le filtre `/menu` (changement visuel).

## Addendum du 26 décembre 2026, 13 h 35 HNE — lane C4

Correctif de surlignage dans `src/lib/search.ts` (issue #12). Aucun déploiement. `https://ocrepe.ca/healthz` répond service `bmbd`, commit `d8788e6` : ce dépôt n'est pas en ligne. PR #5 (HOLD) non touchée.
