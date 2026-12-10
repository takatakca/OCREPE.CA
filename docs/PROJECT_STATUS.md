# O'Crêpe — état du projet

Dernière vérification : **2026-12-10 17 h 06 HNE (America/Toronto)**  
Dépôt : [takatakca/OCREPE.CA](https://github.com/takatakca/OCREPE.CA) · Branche de travail : `taktak/clone-pppmtl` · PR [#3](https://github.com/takatakca/OCREPE.CA/pull/3).

## Décision de statut

**NON LIVE — NON TERMINÉ.** Le code de la nouvelle application est sur une branche de PR brouillon. Il n'est ni fusionné dans `main`, ni confirmé comme déployé sur le domaine. Ne pas annoncer « prêt à commander » ou « en production ».

- Production observée : [ocrepe.ca](https://ocrepe.ca/) affiche encore « Notre nouveau site arrive bientôt » et un lien vers ON2GO (vérifié par lecture publique le 10 décembre 2026). Une vérification directe antérieure le 10 décembre rapporte HTTPS 200 sur cette page de transition et `/healthz = 404`; le lecteur web de cette session n'a pas pu ouvrir `/healthz`. Aucun SHA de runtime n'est prouvé.
- Source applicative : PR #3 ouverte, **draft**, non fusionnée, dernier SHA documentaire testé `96c46b850d31ae725473c0612aaf6cf9a5972dd2`.
- CI finale après le nettoyage documentaire : [run 48658661585](https://github.com/takatakca/OCREPE.CA/actions/runs/48658661585), événement `pull_request`, terminé `success` sur le SHA exact `96c46b850d31ae725473c0612aaf6cf9a5972dd2`. Les deux jobs ont réussi : TypeScript/lint/tests/build Nitro; PostgreSQL 16 migrations 0001–0004, rôle limité, RLS/paiements atomiques/leases et tests de commandes durables/dispatch. C'est une preuve CI, pas une preuve de staging ou de production.
- Audit local rapporté dans WORKLOG/AGENT_HANDOFF (10 décembre, 12 h HNE) : 23 routes HTML en 200, 56 ressources statiques sans erreur; navigation et éléments vides corrigés; tsc, lint, tests et build réussis. Non reproduit dans cette session et non assimilé à un test public.
- Données codées : O'Crêpe seul, deux cuisines (NDG 6284 av. Somerled; Saint-Léonard 5839 rue Jean-Talon E), 11 h–23 h, téléphone 450-999-4999, dix articles du menu O'Crêpe, liens d'applis désactivés. Ces données restent soumises aux confirmations listées dans BLOCKERS.md.

## Ce qui est réellement prêt

Le clone applicatif TanStack Start / React / Nitro comprend accueil, menu, commande, paiement Clover Hosted Checkout, compte, aide, emplacements, métadonnées SEO et contrôles de sécurité. Le tenant serveur par défaut est `ocrepe`; le schéma SQL garde le nom historique `ppp`. La configuration Clover vérifie la présence de `DATABASE_URL`, du jeton REST, du marchand, de la clé Hosted Checkout et du secret webhook avant d'autoriser un paiement en production. Le dépôt ne contient pas de valeurs de production dans `.env.example`.

Le run CI #15 prouve le build et les tests sur une base PostgreSQL jetable CI. Il ne prouve pas qu'une base O'Crêpe réelle existe, que les migrations ont été appliquées en production, qu'une sauvegarde existe, que Coolify sert le bon SHA ou que les clés du marchand sont configurées.

## Garde-fous maintenus

- Aucun lien DoorDash/Uber Eats/Skip ni URL Clover publié tant que l'identité de la succursale et le parcours n'ont pas été vérifiés.
- Hochelaga reste retiré; ne pas réactiver.
- Aucun prix non confirmé, rabais −50 %, prix de cueillette/livraison ou combo ne doit être inventé.
- Aucune photo de stock ou d'une autre marque; logo Canva recadré à confirmer.
- Pas de paiement réel, commande, remboursement, compte externe, modification DNS ou opération Coolify dans ce mandat.
- Drive n'est pas accessible dans cette session; les notes de pilotage restent dans GitHub.

## Concurrence

- Crêperie du Marché : galettes salées/sucrées au sarrasin biologique québécois, proposition 100 % sans gluten annoncée par l'entreprise, menu détaillé et Uber Eats.
- Spanel Crêpes : crêpes sucrées/salées, omelettes, déjeuner, desserts et commande via son site.
- Crêpez : crêpes artisanales, mini-pancakes et desserts; la fiche publique consultée rapporte une forte note et des heures en soirée. O'Crêpe ne doit pas reprendre ces offres ni publier des avis qui ne sont pas les siens.

Les URLs et constats complets figurent dans docs/COMPETITOR-ANALYSIS.md.

## Prochain jalon

Finir les corrections documentaires et CI sur cette branche; garder la PR #3 en brouillon tant que les validations de Matt sont ouvertes. Aucun déploiement avant confirmation du serveur réel, de la cible Coolify et de la procédure de retour arrière; aucun test de commande/paiement réel dans le cadre actuel.
