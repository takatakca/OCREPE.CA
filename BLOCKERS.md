# BLOCKERS — O'Crêpe (ocrepe.ca)

Format : un blocage = une ligne d'identifiant, ce qui bloque, qui peut débloquer, ce que le site fait en attendant.
Mis à jour : 2026-12-11 09:06 HNE — PR #4, CI finale et retest live.

| ID | Blocage | Qui débloque | Comportement actuel du site |
|---|---|---|---|
| B-1 | **Code postal Hochelaga contradictoire** : issue #1 et README = `H1W 3E4` ; `COMPANY-INFORMATION.md` v3 = `H1W 2E6`. Règle : STOP et demander à Matt. Hochelaga n'est actuellement pas publié dans LOCATIONS. | Matt (confirmer le code postal réel si l'emplacement est réactivé) | Aucun H1W publié; test canonical vérifie l'absence. |
| B-2 | **Commande directe : lien externe découvert, mais non certifiable pour l'instant.** La page ocrepe.ca renvoie vers ON2GO; la fiche ON2GO affiche pour NDG un bouton Clover `https://www.clover.com/online-ordering/6280`, mais l'adresse associée est 6280 av. Somerled (alors que la source canonique du dépôt est 6284), les heures sont 16 h 30–3 h 15 (contre 11 h–23 h canoniques) et ON2GO précise que ses fiches sont un instantané à confirmer. Saint-Léonard est indiqué « pas encore sur les applis de livraison ». Ne pas activer ce lien ni annoncer commande validée avant confirmation Matt/agent livraison et test du parcours pour l'adresse exacte. | Matt / agent livraison (confirmer le bon établissement, URL publique, emplacement et commande test/transactionnelle sans achat) | `ORDER_LINKS` = null; téléphone 450-999-4999 et ramassage en succursale seulement. |
| B-3 | **Statut Hochelaga contradictoire** : WORKLOG historique rapporte l’ordre de Matt de le retirer; issue #1 l’avait listé actif; page publique pppmtl.com/marques/ocrepe annonce encore 3583 rue Sainte-Catherine E, H1W 2E6, alors que le maître projet dit DO-NOT-USE / pause vs fermé à trancher et deux emplacements seulement. | Matt / Pierre | Hochelaga non configuré ni publié par le site; ne pas réactiver sans confirmation. |
| B-4 | **Photos officielles Canva non intégrées.** Exports finis (bannière jaune + titre) manquants; références design présentes dans menu.json. | Taktak / agent Canva (exports PNG approuvés) | Site sans photos; aucune image inventée. |
| B-5 | **Prix de base non confirmés** : Poutine Steak et (2) FROMAGE FETA. Le JSON contient respectivement 7,56 $ et 2,79 $ comptoir, mais les deux fiches portent priceNeedsReview=true et restent non publiables. Calculs existants plateforme/pickup : 9,07 $/8,69 $ et 3,35 $/3,21 $, non validés eux aussi. | Matt (prix d’affiche réel) | Les deux fiches gardent « Prix à confirmer »; aucun montant ne doit être publié. |
| B-6 | **Prix Bol Choix du Chef / promotion −50 %** : trois bases dans le JSON (salade régulière 6,99 $, César 8,99 $, grecque 10,99 $); règle du site et offre Spécial Bol −50 % non réconciliées. Ne pas appliquer automatiquement le rabais. | Matt | Prix catalogue existants conservés; promotion −50 % non annoncée ni appliquée. |
| B-7 | **Restauration Contabo — récupération infrastructure confirmée, intégrité applicative non vérifiée.** Pour le ticket 16240531435, Contabo confirme le 2026-11-03 VM RUNNING, réseau routé et SSH atteint après réinstallation/restauration du backup 59,43 Go; le 2026-11-06, VPS online et VNC joignable. Tickets connexes 16240547103 et 16240549787 confirment VPS online/VNC (06/11 et 08/11). Ticket 16240531435 fermé le 06/11. Contabo ne certifie pas l’intégrité interne des données/configurations. | Matt / hébergement (vérifier les données restaurées, Coolify et service O’Crêpe) | Restauration infrastructure/accès confirmée; aucun déploiement effectué avant vérification applicative. |
| B-8 | **Domaine ocrepe.ca : dernier relevé public accessible = page de transition**, texte « Notre nouveau site arrive bientôt » et renvoi ON2GO. Relecture effectuée le 2026-12-09, mais source web indiquée comme crawl de 4 jours; le contrôle réseau direct de cette session échoue sur la résolution DNS. Donc aucune preuve HTTP temps réel ni confirmation de mise en production du site React. | Taktak / hébergement | Dernière représentation publique connue = page de transition; état HTTP instantané non certifié; site React non vérifié LIVE. |
| B-9 | **Langues** : interface FR/EN préparée dans la branche feat/bilingual-storefront-seo-2026-12-11 et PR #4, pas encore en production; noms, catégories et descriptions du catalogue restent français jusqu'à validation du catalogue bilingue; aucune version ES approuvée. | Matt | Interface EN disponible dans la branche seulement; contenu produit FR clairement signalé; pas encore live. |
| B-10 | **Journal Google Drive non consultable / non modifiable depuis cette session** : le connecteur Google Drive disponible ici retourne `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`; recherche Library O'Crêpe sans résultat. Une supervision Gmail du 2026-12-08 rapporte une reconnexion Drive dans d'autres sessions/comptes, mais cette autorisation n'est pas exposée dans la session actuelle. | Administrateur Google Workspace / Matt (autoriser Google Drive pour cette session ou fournir l'accès/les liens du dossier O'Crêpe) | Journal de travail mis à jour dans GitHub uniquement; aucune prétention d'écriture Drive. |
| B-11 | **Divergences publiques adresse/heures et commande** : ON2GO affiche NDG 6280 Somerled / 16 h 30–3 h 15 + Clover; Saint-Léonard 5839 Jean-Talon E / 9 h–23 h / sans app livraison. pppmtl.com/marques/ocrepe affiche aussi NDG 6280 / 16 h–3 h et Hochelaga 3583 Sainte-Catherine E / H1W 2E6. Ces fiches publiques sont contradictoires avec le maître projet (NDG 6284, heures 11 h–23 h, deux succursales). ON2GO précise que ses données sont un instantané à confirmer. | Matt / Pierre (adresse, heures, statut Hochelaga, lien et parcours par emplacement) | Conserver le canon du dépôt; ORDER_LINKS = null; ne pas publier Clover ni réintroduire Hochelaga. |
| B-12 | **Intégrité applicative post-restauration non vérifiée** : Contabo a confirmé l'infrastructure/SSH/VNC et fermé le ticket 16240531435, mais aucun accès VPS/Coolify n'est disponible dans cette session pour contrôler fichiers restaurés, services, variables, base de données ou application. CI GitHub verte ne prouve pas l'intégrité du runtime en production. | Matt / propriétaire VPS-Coolify | Aucun déploiement ni redémarrage; site public reste la page de transition selon le dernier relevé accessible. |

## Décisions prises sans attendre (réversibles)

- Feuille « prix emporter » (`feuille-prix-emporter-ocrepe.pdf`) non utilisée : document interne « ne pas publier », mécanique DoorDash −30 % abandonnée.
- Menu = catalogue v3 complet (198 fiches), modèle unique de franchise; ne pas filtrer sans décision de Matt.
- « CLEAN WATER » et « Cheesecake CHOCOLAT CHIPS » absents conformément au retrait de Matt du 2026-10-23.
- Alerte fraude posée sur Commander; copie de référence dans `docs/reference/`. Le site n'a ni connexion ni paiement.
- `ORDER_LINKS` reste null : l'URL Clover `/online-ordering/6280` a été observée dans la fiche ON2GO, mais l'identité de la succursale est ambiguë (6280 vs 6284) et la transaction/parcours n'a pas été testé.
- Le libellé du tarif de livraison du menu est désormais générique (« Livraison (plateforme) »), et non « DoorDash », tant qu'aucun partenaire n'est confirmé. Le test de rendu protège ce comportement.

— ChatGPT

## Vérification complémentaire — 2026-12-09 09:05 HNE

- Google Drive vérifié de nouveau dans Plugin Management : Google Drive est DISABLED_BY_ADMIN / NOT_AVAILABLE, non installé. Seul l’administrateur Workspace peut lever cette restriction; journal Drive toujours non lu/non écrit.
- Catalogue v3 relu directement dans src/data/menu.json. Poutine Steak 7,56 $ et (2) FROMAGE FETA 2,79 $ sont des valeurs en attente (priceNeedsReview=true), donc non confirmées. Bol Choix du Chef : 6,99 $ (salade régulière), 8,99 $ (César), 10,99 $ (grecque); prix plateforme/pickup calculés selon les multiplicateurs présents. Promo −50 % toujours sans validation.
- Sources publiques récentes ajoutent une autre divergence : pppmtl.com/marques/ocrepe liste Hochelaga (3583 rue Sainte-Catherine E, H1W 2E6) et NDG 6280, tandis que le canon interne et l’ordre de retrait restent prioritaires jusqu’à confirmation Matt. Ne pas écraser le canon avec un annuaire.
- CI dernier commit notes 3591d0d9 : run 48249716126 terminé success; npm ci, npm test, npm run build toutes les étapes vertes.


## Vérification du 2026-12-09 16:43 HNE
- Dernier workflow du dépôt : Catalogue CI #26, run 48320152688, commit aa3189f9f2368bb9f1dd06742b41c424f470c1b4, completed/success. Job verify et étapes npm ci, npm test, npm run build réussis.
- Domaine reconsulté; la page accessible indique « Notre nouveau site arrive bientôt » avec renvoi ON2GO. Source datée/crawl de 4 jours; tentative de cache-busting inaccessible et résolution DNS directe indisponible dans cette session. Ne pas présenter ceci comme un test HTTP temps réel.
- Application/runtime post-restauration non vérifiés : absence d'accès VPS/Coolify. CI vert = validation du code, pas validation production.
- Drive : toujours DISABLED_BY_ADMIN / NOT_AVAILABLE; recherche Library O'Crêpe sans résultat. Notes écrites dans GitHub seulement.
- Aucun prix, aucune succursale, aucun lien de commande modifié; Hochelaga demeure inactif; aucun déploiement ni email TERMINÉ.


## Addendum — 2026-12-11 00:59 HNE : PR de vitrine FR/EN prête en revue

- PR #4 — https://github.com/takatakca/OCREPE.CA/pull/4 — brouillon, branche feat/bilingual-storefront-seo-2026-12-11 vers main; **non fusionnée et non déployée**.
- CI push de la tête 77f619cc76248c111cb92e88197e0afbb014670e : run 48724614866 (#69) success; npm ci, npm test (21/21), npm run build, npm run verify:build success. verify:build vérifie les 10 pages, metadata canonical/langue/OG/hreflang, JSON-LD, robots et sitemap. La validation PR #70 demeure en cours à l'instant de la note.
- Retest public : apex et www continuent à présenter la page de transition. Le domaine n'utilise pas encore les pages générées dans la branche. Aucun statut 100% LIVE.
- Google Drive toujours administrativement indisponible (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false); aucun accès pour lecture/écriture du journal. Workspace admin requis.
- VPS/Coolify, DoorDash Merchant Portal et Clover test environment restent indisponibles/non certifiés; conflits commerciaux et prix signalés restent non résolus. Hochelaga absent, ORDER_LINKS null.
- La PR est un paquet de code/docs prêt à reviewer; ne pas merger/déployer avant confirmations et autorisation distincte. Statut : PARTIEL — CI verte sur branche, production non LIVE.


## Addendum — 2026-12-11 00:58 HNE : build vérifié, production toujours bloquée

- La branche feat/bilingual-storefront-seo-2026-12-11 contient désormais le contenu interface FR/EN et la génération des dix documents statiques, SEO page/langue, JSON-LD, robots et sitemap. Les noms, descriptions et catégories du catalogue restent français explicitement dans EN; ne pas inventer une traduction de produits.
- **CI confirmée verte :** Catalogue CI run #64 (48724496038), commit 4ac2f8b1922ae2388d9ad441293addb5b026038d : npm ci, tests 21/21, npm run build, verify:build tous success. verify:build inspecte le HTML réellement produit pour les 10 pages, canonical/lang/OG/hreflang/JSON-LD, robots et sitemap. Il s'agit d'une preuve de build de branche, pas de production.
- **Live reste bloqué :** le retest Web d'aujourd'hui sur apex et www rend encore la page de transition. robots.txt et sitemap live n'ont pas pu être lus; ne pas prétendre qu'ils servent déjà.
- Les blocages d'accès et de décision restent inchangés : Drive désactivé administrativement; VPS/Coolify runtime non vérifié; Merchant Portal DoorDash non accessible; Clover merchant/test environment absent; adresse/heures/prix et promotion litigieux non confirmés; exports Canva officiels manquants.
- Aucun déploiement, aucune fusion, aucun changement commercial; ORDER_LINKS reste null et Hochelaga reste exclu. Statut général PARTIEL — PAS LIVE. Voir docs/PREDEPLOYMENT-CHECKLIST.md.



## État final de synchronisation — 2026-12-11 09:12 HNE

- PR #4 reste ouverte en brouillon, non fusionnée et non déployée. Synchronisation de main vers la branche par un commit de merge normal `7bb807aab8c38ac31e83b79b8b1effa587e359af`; comparaison `main...feat/bilingual-storefront-seo-2026-12-11` : 41 commits en avance, 0 en retard; merge base = main `7cd6b1f`. GitHub confirme `mergeable=true` / `mergeable_state=clean`.
- CI après synchronisation : Catalogue CI #71 (48799533635, push) et #72 (48799543240, pull_request) terminés success. Job verify : npm ci, npm test (21/21), npm run build et npm run verify:build tous success.
- Ce statut GitHub n'enlève aucun blocage de production : `ocrepe.ca` sert encore la page d'attente; VPS/Coolify, accès DoorDash Merchant, Clover preview, décisions propriétaires et assets officiels restent nécessaires. Google Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false et le journal n'a pas été écrit.
- Aucun merge de la PR vers main, déploiement, achat, commande, paiement, email, reset ou suppression.
