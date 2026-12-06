# BLOCKERS — O'Crêpe (ocrepe.ca)

Format : un blocage = une ligne d'identifiant, ce qui bloque, qui peut débloquer, ce que le site fait en attendant.
Mis à jour : 2026-12-05 22:30 HNE — Taktak.

| ID | Blocage | Qui débloque | Comportement actuel du site |
|---|---|---|---|
| B-1 | **Code postal Hochelaga contradictoire** dans ce dépôt : issue #1 et README = `H1W 3E4` ; `COMPANY-INFORMATION.md` v3 = `H1W 2E6`. Règle du groupe : en cas de conflit, STOP et demander à Matt. | Matt (confirmer le code postal réel de 3583 rue Sainte-Catherine E) | Adresse publiée sans code postal ; absent aussi du JSON-LD. Test `canonical.test.tsx` vérifie qu'aucun `H1W` n'est publié. Une fois tranché : renseigner `postalCode` dans `src/config/business.ts` **et** corriger la source fausse (README ou COMPANY-INFORMATION.md). |
| B-2 | **Liens de commande DoorDash / Uber Eats vérifiés absents.** Aucun « registre des liens de commande » trouvé dans Drive ; le magasin DoorDash NDG 27986646 est signalé « En opération » (fiche maître) mais son URL publique n'est pas consignée. Règle : ne jamais inventer un lien. | Matt / agent livraison (fournir l'URL publique vérifiée par emplacement) | `ORDER_LINKS` = `null` ; page Commander propose l'appel au 450-999-4999 et le ramassage en succursale. |
| B-3 | **Statut de l'emplacement Hochelaga (3583 Sainte-Catherine E).** La fiche maître Drive (2026-10-26) le marque « DO-NOT-USE comme emplacement actuel — pause vs fermé non tranché, décision Matt/Pierre requise » ; l'issue #1 (brief du site) et README le listent comme actif ; un DocuSign SkipTheDishes « O'Crêpe HOCHELAGA » a été envoyé en novembre. | Matt / Pierre | Le site suit le brief (3 emplacements). **À confirmer avant mise en ligne** ; si fermé : retirer l'entrée `hochelaga` de `LOCATIONS`. |
| B-4 | **Photos officielles : exports Canva finis (bannière jaune + titre) non intégrés.** Le catalogue donne l'ID de design Canva par fiche (`canvaDesignId` dans `src/data/menu.json`), mais aucun export n'est dans le dépôt ; la fiche « Crêpe » (DAHL5fgj6JY) et « Gaufre » n'ont que des visuels suggérés. | Taktak / agent Canva (export PNG par design) ; achats = aucun | Site sans photos (texte seulement), conforme à « ne rien inventer ». |
| B-5 | **Deux fiches « sans match » du catalogue v3 hors règle ×1,20** : « Poutine Steak » (affiche 7,56 $ → plateforme 10,80 $) et « (2) FROMAGE FETA » (2,79 $ → 3,99 $). Le catalogue les a conservées telles quelles ; leur prix « affiche » semble être l'ancien « DoorDash −30 % » abandonné. | Matt (prix d'affiche réel) | Fiches listées avec la mention « Prix à confirmer », sans prix. |
| B-6 | **Prix du Bol Choix du Chef sur le site.** Catalogue règle 4 : en ligne ×1,40 (DoorDash/Uber) ; « pour Meta et les sites, suivre la règle 2 ou confirmer avec Matt ». Règle de Matt du 2026-10-25 : le Bol se vend en ligne avec l'offre Spécial Bol −50 %. | Matt | Le site affiche le prix catalogue tel quel (succursale 6,99/8,99/10,99 $ ; plateforme ×1,40), sans mentionner l'offre −50 %. |
| B-7 | **Déploiement Coolify bloqué** (serveur Contabo, ticket 16240531435) selon l'issue #1. Aucun déploiement tenté — consigne : construire dans ce dépôt seulement. | Matt / hébergement | Build statique `dist/` prêt (`npm run build`). |
| B-8 | **Domaine ocrepe.ca : état non vérifié.** Le site vivant n'a pas été contrôlé (fiche Drive du 2026-10-27 : « le site vivant ocrepe.ca n'a PAS été vérifié »). | Taktak (contrôle DNS/HTTP avant mise en ligne) | Sans effet sur le code. |
| B-9 | **Version anglaise** : le catalogue et les textes canoniques sont en français ; aucune traduction approuvée. | Matt | Site en français (fr-CA) seulement. |

## Décisions prises sans attendre (réversibles)

- **Feuille « prix emporter » (`feuille-prix-emporter-ocrepe.pdf`) non utilisée** : document interne marqué « ne pas publier », fondé sur « DoorDash −30 % », mécanique abandonnée par le catalogue v3 (2026-10-23).
- **Menu = catalogue v3 complet** (198 fiches) : le catalogue est le modèle unique de toutes les franchises, sans sous-ensemble par marque. Si Matt veut un menu O'Crêpe restreint, filtrer par catégorie dans `MenuView` (prop `only`).
- **« CLEAN WATER » et « Cheesecake CHOCOLAT CHIPS »** : absents du catalogue v3 (retirés par Matt le 2026-10-23) ; un test l'impose.
- **Alerte fraude** : posée sur la page Commander (étape sensible du site), port React du bloc officiel `alerte-fraude-ocrepe.html` ; copie de référence dans `docs/reference/`. Le site n'a ni connexion ni paiement.

— Taktak
