# O'Crêpe — audit de finalisation

## Reprise du 10 décembre 2026 à 17 h 34 HNE

**Prévisualisation vérifiée.** 21 pages, 23 destinations de liens internes et 87 ressources examinées, zéro erreur. Dix fiches produit ouvertes et refermées avec Échap. La recherche « Oreo » renvoie des résultats. Les 21 pages testées à 320, 390 et 1 440 px, soit 63 combinaisons, conservent un titre principal unique sans débordement horizontal. Axe WCAG 2.0/2.1 A/AA à 390 px ne détecte plus de violation sur les 21 pages après les corrections de contraste, de listes de définitions et de navigation clavier. Lighthouse mobile de `/menu` mesure 98/100 en performance, 100/100 en accessibilité et 100/100 en SEO. LCP 2,0 s. En Brotli, le JavaScript principal passe de 367 087 à 97 399 octets et le CSS de 140 254 à 18 139. Les mesures concernent la prévisualisation Node.

**Vérification du code.** Révision applicative `8cc1afc5856f9c2ab57f739bcff4499c6200ab01`. TypeScript et la compilation Nitro Node ont réussi. Vitest a exécuté 291 tests avec succès et en a réservé 14 aux suites PostgreSQL. ESLint a signalé 21 avertissements et zéro erreur. Les deux travaux de la CI nº 33 ont réussi, dont PostgreSQL 16. La CI nº 35 de la révision actuelle est en file à 17 h 34 HNE. [Code de la PR, 8cc1afc5](https://github.com/takatakca/OCREPE.CA/commit/8cc1afc5856f9c2ab57f739bcff4499c6200ab01) · [CI nº 35](https://github.com/takatakca/OCREPE.CA/actions/runs/48662921411) · [CI nº 33 réussie](https://github.com/takatakca/OCREPE.CA/actions/runs/48661979307).

Voir [la relève complète](AGENT_HANDOFF.md).

**Date : 2026-12-10 17 h 24 HNE (America/Toronto)**  
**Dépôt :** [takatakca/OCREPE.CA](https://github.com/takatakca/OCREPE.CA)  
**Branche :** `taktak/clone-pppmtl` · **PR :** [#3](https://github.com/takatakca/OCREPE.CA/pull/3)

## Décision

**NON LIVE — NON TERMINÉ.** La PR #3 demeure ouverte, en brouillon et non fusionnée. Le site public affiche toujours la page de transition « Notre nouveau site arrive bientôt »; aucun SHA de l'application n'est prouvé en production. Aucune modification n'a été faite à `main`; aucun merge, déploiement, paiement, commande réelle, appel marchand, modification DNS/VPS ou envoi externe n'a été effectué dans cette passe.

## Dépôt, PR et CI

- `main` : `a2ea8797cb6ad43fa065ce7e32678e9a5c51b5e1`.
- HEAD PR #3 au relevé : `67fa2cd896606cd4634e3860a1d173df4ff1b937`, commit qui adapte la page « autour du Web » pour guider vers le menu et les succursales quand les profils externes ne sont pas confirmés.
- PR #3 : ouverte, draft, non fusionnée; aucune revue, discussion ou review thread trouvée.
- [CI #30 / 48661011246](https://github.com/takatakca/OCREPE.CA/actions/runs/48661011246) : **SUCCESS** sur le SHA antérieur `6c568d847489467176ac0b045d75796dd7d4aff0`. Les deux jobs sont verts : build Nitro, TypeScript, lint, tests applicatifs; PostgreSQL 16, migrations 0001–0004, rôle limité, isolation tenant/RLS, paiements atomiques, leases/outbox et tests de commandes durables.
- La CI nº 31 a réussi sur `5751d8e`. La CI nº 32 a été annulée après l’arrivée d’un commit plus récent.
- [CI nº 33](https://github.com/takatakca/OCREPE.CA/actions/runs/48661979307) réussie sur `67fa2cd896606cd4634e3860a1d173df4ff1b937`.
- Les récents commits de la branche ajoutent six images de menu O'Crêpe et le mapping photo, la compression gzip/Brotli des actifs publics, retirent les promesses de franchise non étayées et améliorent l'orientation vers menu/succursales. Ce sont des modifications de la branche draft, non en production.

## Production observée

- [ocrepe.ca](https://ocrepe.ca/) affiche encore « Notre nouveau site arrive bientôt » et renvoie vers ON2GO (lecture publique du 10 décembre). Aucun SHA de runtime n'est prouvé.
- La dernière sonde directe consignée dans les notes rapporte HTTPS 200 sur la page de transition et `/healthz = 404`. Le lecteur web de cette passe n'a pas pu récupérer `/healthz`; aucun endpoint sain n'est donc établi.
- La restauration antérieure de Contabo est une restauration d'infrastructure, pas une preuve d'intégrité de l'application, de la ressource Coolify O'Crêpe, de PostgreSQL production, des sauvegardes restaurables ou du rollback. Aucune cible de déploiement propriétaire n'a été vérifiée.

## Succursales et commande

- **NDG** : canon O'Crêpe 6284 av. Somerled, Montréal, H3X 2B6, 11 h–23 h. C'est la seule succursale avec menu `verified` et commande directe activée dans le registre.
- **Saint-Léonard** : 5839 rue Jean-Talon E, H1S 1M4. Le code indique explicitement `menuScope: not-published`, sans fournisseur ni chemin de commande validé. Cette absence de menu public est une protection volontaire, pas un menu vide à corriger par supposition.
- La fiche [ON2GO O'Crêpe](https://on2go.ca/restaurants/ocrepe/) consultée le 10 décembre indique NDG au **6280** av. Somerled et **16 h 30–3 h 15**, ainsi que Saint-Léonard au 5839 rue Jean-Talon E avec **9 h–23 h**, et un lien Clover. Les [conditions ON2GO](https://on2go.ca/terms/) précisent que les données/horaires publiés sont un instantané. Cet écart est à résoudre avec Matt; il ne permet pas d'écraser le canon 6284 / 11–23 ni d'activer le lien Clover.
- DoorDash, Uber Eats, Skip, Clover en ligne, Google et profils sociaux propres à O'Crêpe restent non confirmés/inactifs. Aucun lien d'une autre marque ne doit être réutilisé.

## Prix et contenu commercial

- Le code de calcul gère sous-total, frais de livraison, taxes et pourboire; les règles de prix en ligne ne sont pas établies comme un ensemble complet et confirmé.
- L'arbitrage 10 articles publics versus catalogue maître 198 produits n'est pas résolu. Les prix Poutine Steak, feta, Bol Choice of Chef et la promotion -50 % nécessitent confirmation. Les coefficients livraison/ramassage et les offres DUO/TRIO/COMBO sont à valider et tester.
- Ne pas afficher ni facturer de prix contesté; aucune transaction réelle n'a été utilisée.

## Benchmark concurrentiel — Montréal

- **Crêperie du Marché** — [site officiel](https://creperiedumarche.com/) : galettes sucrées/salées, sarrasin biologique québécois et offre annoncée 100 % sans gluten; Tourisme Montréal relaie le positionnement local/saisonnier. Ce sont les affirmations de l'entreprise, pas des caractéristiques O'Crêpe.
- **Spanel Crêpes** — [site officiel](https://creperiespanel.ca/) : crêpes sucrées et salées, desserts, omelettes, sandwiches et déjeuner; parcours « Commander ».
- **Crêpez** — [fiche Uber Eats](https://www.ubereats.com/ca/store/crepez/0lCly4PeWDOPtJJ-yzX2Lg) consultée le 10 décembre : crêpes classiques et styles « sushi »/fettuccini, mini-pancakes et gaufre en bol. Les notes et disponibilités de plateforme sont dynamiques, non un relevé Google indépendant.
- Opportunités sûres : menu mobile clair, photos originales approuvées, informations précises et destination de commande par succursale. Ne pas reprendre produits, allégations sans gluten/bio/local, avis, notes ou rabais des concurrents.

## Blocages Matt / propriétaire

1. Identifier et confirmer la ressource Coolify O'Crêpe et l'accès propriétaire; vérifier application restaurée, PostgreSQL, sauvegardes/restauration, domaine et rollback.
2. Configurer les valeurs Clover/PostgreSQL nécessaires uniquement dans le coffre/environnement serveur confirmé (Hosted Checkout, marchand, REST, webhook, DB). Ne partager aucune valeur secrète dans Git ou cette conversation.
3. Confirmer le menu à publier (10 ou 198), les prix, coefficients et règles DUO/TRIO/COMBO, et les articles/promos litigieux.
4. Arbitrer l'adresse et l'horaire NDG (6284 / 11–23 contre ON2GO 6280 / 16:30–3:15), confirmer liens par succursale et menu/prestataire Saint-Léonard.
5. Approuver logo haute résolution, exports Canva/photos et profils Google/social officiels.
6. Faire approuver EN/ES et pages de confidentialité/Loi 25 par les responsables.

## Garde-fous et moyens

- Aucun merge, déploiement, appel marchand réel, paiement, commande, achat, compte externe, DNS/VPS, secret en clair ou envoi externe.
- Le fil de 16 h 52 a relu le catalogue et les informations de la marque dans Drive, puis publié et relu le journal dans le dossier du site.
- Le brouillon Gmail préexistant « TERMINÉ — OCREPE.CA » est non envoyé. Le sujet demandé à utiliser uniquement après certification LIVE est « TERMINÉ — O'Crêpe ».

**Conclusion.** Le public voit la page de transition. Voir les derniers contrôles dans le journal de reprise en tête de ce document.
