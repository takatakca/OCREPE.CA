# BLOCKERS — O'Crêpe (ocrepe.ca)

Format : un blocage = une ligne d'identifiant, ce qui bloque, qui peut débloquer, ce que le site fait en attendant.
Mis à jour : 2026-12-09 02:08 HNE — ChatGPT, audit du dépôt et des pages publiques.

| ID | Blocage | Qui débloque | Comportement actuel du site |
|---|---|---|---|
| B-1 | **Code postal Hochelaga contradictoire** : issue #1 et README = `H1W 3E4` ; `COMPANY-INFORMATION.md` v3 = `H1W 2E6`. Règle : STOP et demander à Matt. Hochelaga n'est actuellement pas publié dans LOCATIONS. | Matt (confirmer le code postal réel si l'emplacement est réactivé) | Aucun H1W publié; test canonical vérifie l'absence. |
| B-2 | **Commande directe : lien externe découvert, mais non certifiable pour l'instant.** La page ocrepe.ca renvoie vers ON2GO; la fiche ON2GO affiche pour NDG un bouton Clover `https://www.clover.com/online-ordering/6280`, mais l'adresse associée est 6280 av. Somerled (alors que la source canonique du dépôt est 6284), les heures sont 16 h 30–3 h 15 (contre 11 h–23 h canoniques) et ON2GO précise que ses fiches sont un instantané à confirmer. Saint-Léonard est indiqué « pas encore sur les applis de livraison ». Ne pas activer ce lien ni annoncer commande validée avant confirmation Matt/agent livraison et test du parcours pour l'adresse exacte. | Matt / agent livraison (confirmer le bon établissement, URL publique, emplacement et commande test/transactionnelle sans achat) | `ORDER_LINKS` = null; téléphone 450-999-4999 et ramassage en succursale seulement. |
| B-3 | **Statut Hochelaga** : ancienne fiche maître Drive (2026-10-26) le marque DO-NOT-USE / pause vs fermé à trancher; issue #1 le listait actif. L'historique WORKLOG du 2026-12-07 rapporte l'ordre de Matt de le retirer. | Matt / Pierre si réactivation envisagée | Code actuel : deux emplacements seulement, NDG et Saint-Léonard. La documentation canonique/README et la fiche maître doivent être réconciliées avant de réintroduire Hochelaga. |
| B-4 | **Photos officielles Canva non intégrées.** Exports finis (bannière jaune + titre) manquants; références design présentes dans menu.json. | Taktak / agent Canva (exports PNG approuvés) | Site sans photos; aucune image inventée. |
| B-5 | **Deux prix de base non confirmés** : Poutine Steak et (2) FROMAGE FETA. | Matt (prix d'affiche réel) | Fiches conservées avec « Prix à confirmer », sans prix publiés. |
| B-6 | **Prix Bol Choix du Chef** : offre Spécial Bol −50 % et règle de prix site non réconciliées. | Matt | Le site ne prétend pas appliquer l'offre −50 %; confirmer la règle avant affichage promotionnel. |
| B-7 | **Déploiement Coolify bloqué / non autorisé à ce stade** : issue #1 impose de ne pas déployer tant que le serveur Contabo (ticket 16240531435) n'est pas restauré; notes de projet disent build dans le dépôt seulement. | Matt / hébergement (confirmation restauration et feu vert explicite) | Build statique et CI disponibles; aucun déploiement tenté. |
| B-8 | **Domaine ocrepe.ca vérifié le 2026-12-09 : page de transition seulement**, avec lien ON2GO. Le nouveau site React du dépôt n'est donc pas en production sur le domaine. | Taktak / hébergement après résolution B-7 | HTTPS répond; page « Notre nouveau site arrive bientôt »; site complet non LIVE. |
| B-9 | **Langues** : dépôt actuel français; pas de traduction anglaise/espagnole approuvée. | Matt | Site fr-CA seulement. |
| B-10 | **Journal Google Drive non consultable / non modifiable depuis cette session** : Google Drive est `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`; recherche Library O'Crêpe sans résultat. | Administrateur Google Workspace / Matt (rétablir le connecteur Google Drive) | Journal de travail mis à jour dans GitHub uniquement; aucune prétention d'écriture Drive. |
| B-11 | **Divergence publique ON2GO vs données canoniques** : fiche O'Crêpe annonce NDG 6280 Somerled et 16 h 30–3 h 15; canon du dépôt/brief = 6284 Somerled et 11 h–23 h. Saint-Léonard : ON2GO annonce 9 h–23 h. La fiche indique que menus/prix/horaires sont un instantané à confirmer. Ne pas remplacer la source canonique par ON2GO. | Matt / Pierre (confirmer adresses et horaires officiels) | Le dépôt garde les données canoniques de `src/config/business.ts`; ne pas recopier l'ancienne fiche ON2GO avant validation. |

## Décisions prises sans attendre (réversibles)

- Feuille « prix emporter » (`feuille-prix-emporter-ocrepe.pdf`) non utilisée : document interne « ne pas publier », mécanique DoorDash −30 % abandonnée.
- Menu = catalogue v3 complet (198 fiches), modèle unique de franchise; ne pas filtrer sans décision de Matt.
- « CLEAN WATER » et « Cheesecake CHOCOLAT CHIPS » absents conformément au retrait de Matt du 2026-10-23.
- Alerte fraude posée sur Commander; copie de référence dans `docs/reference/`. Le site n'a ni connexion ni paiement.
- `ORDER_LINKS` reste null : l'URL Clover `/online-ordering/6280` a été observée dans la fiche ON2GO, mais l'identité de la succursale est ambiguë (6280 vs 6284) et la transaction/parcours n'a pas été testé.
- Le libellé du tarif de livraison du menu est désormais générique (« Livraison (plateforme) »), et non « DoorDash », tant qu'aucun partenaire n'est confirmé. Le test de rendu protège ce comportement.

— ChatGPT
