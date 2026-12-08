# BLOCKERS — O'Crêpe (ocrepe.ca)

Format : un blocage = une ligne d'identifiant, ce qui bloque, qui peut débloquer, ce que le site fait en attendant.
Mis à jour : 2026-12-08 16:26 HNE — ChatGPT, après audit du dépôt et du domaine.

| ID | Blocage | Qui débloque | Comportement actuel du site |
|---|---|---|---|
| B-1 | **Code postal Hochelaga contradictoire** : issue #1 et README = `H1W 3E4` ; `COMPANY-INFORMATION.md` v3 = `H1W 2E6`. Règle : STOP et demander à Matt. Hochelaga n'est actuellement pas publié dans LOCATIONS. | Matt (confirmer le code postal réel si l'emplacement est réactivé) | Aucun H1W publié; test canonical vérifie l'absence. |
| B-2 | **Liens de commande directs non certifiés par emplacement.** L'URL DoorDash NDG apparaît dans un ancien historique mais la transaction et l'URL publique active ne sont pas certifiées; Uber null. | Matt / agent livraison (URL publique vérifiée et parcours testé par emplacement) | `ORDER_LINKS` = null; téléphone 450-999-4999 et ramassage en succursale seulement. |
| B-3 | **Statut Hochelaga** : ancienne fiche maître Drive (2026-10-26) le marque DO-NOT-USE / pause vs fermé à trancher; issue #1 le listait actif. L'historique WORKLOG du 2026-12-07 rapporte l'ordre de Matt de le retirer. | Matt / Pierre si réactivation envisagée | Code actuel : deux emplacements seulement, NDG et Saint-Léonard. La documentation canonique/README et la fiche maître doivent être réconciliées avant de réintroduire Hochelaga. |
| B-4 | **Photos officielles Canva non intégrées.** Exports finis (bannière jaune + titre) manquants; références design présentes dans menu.json. | Taktak / agent Canva (exports PNG approuvés) | Site sans photos; aucune image inventée. |
| B-5 | **Deux prix de base non confirmés** : Poutine Steak et (2) FROMAGE FETA. | Matt (prix d'affiche réel) | Fiches conservées avec « Prix à confirmer », sans prix publiés. |
| B-6 | **Prix Bol Choix du Chef** : offre Spécial Bol −50 % et règle de prix site non réconciliées. | Matt | Le site ne prétend pas appliquer l'offre −50 %; confirmer la règle avant affichage promotionnel. |
| B-7 | **Déploiement Coolify bloqué / non autorisé à ce stade** : issue #1 impose de ne pas déployer tant que le serveur Contabo (ticket 16240531435) n'est pas restauré; notes de projet disent build dans le dépôt seulement. | Matt / hébergement (confirmation restauration et feu vert explicite) | Build statique et CI disponibles; aucun déploiement tenté. |
| B-8 | **Domaine ocrepe.ca vérifié le 2026-12-08 : page de transition seulement** (« Notre nouveau site arrive bientôt »), avec lien externe On2Go. Le nouveau site React du dépôt n'est donc pas en production sur le domaine. | Taktak / hébergement après résolution B-7 | HTTPS répond et page de transition visible; site complet non LIVE. |
| B-9 | **Langues** : dépôt actuel français; pas de traduction anglaise/espagnole approuvée. | Matt | Site fr-CA seulement. |
| B-10 | **Journal Google Drive non consultable / non modifiable depuis cette session** : connecteur Google Drive retourné DISABLED_BY_ADMIN / NOT_AVAILABLE; recherche Library sans résultat O'Crêpe. | Administrateur Google Workspace / Matt (rétablir l'accès) | Journal de travail mis à jour dans GitHub uniquement; aucune prétention d'écriture Drive. |

## Décisions prises sans attendre (réversibles)

- Feuille « prix emporter » (`feuille-prix-emporter-ocrepe.pdf`) non utilisée : document interne « ne pas publier », mécanique DoorDash −30 % abandonnée.
- Menu = catalogue v3 complet (198 fiches), modèle unique de franchise; ne pas filtrer sans décision de Matt.
- « CLEAN WATER » et « Cheesecake CHOCOLAT CHIPS » absents conformément au retrait de Matt du 2026-10-23.
- Alerte fraude posée sur Commander; copie de référence dans `docs/reference/`. Le site n'a ni connexion ni paiement.
- Le lien DoorDash NDG précédemment présent dans `ORDER_LINKS` a été remis à null le 2026-12-08 : existence d'une ancienne URL ne vaut pas vérification de disponibilité, de l'emplacement ni du parcours d'achat.

— ChatGPT
