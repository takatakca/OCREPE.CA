# Clover — intégration O'Crêpe

Mise à jour : **2026-12-10 (America/Toronto)**. Ce guide remplace les instructions PPP héritées pour la portée O'Crêpe.

## État vérifié du code

L'application O'Crêpe garde le panier et utilise le flux Clover Hosted Checkout côté serveur. Les variables attendues (noms seulement) sont dans `.env.example` : `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN`, `CLOVER_ENV`, `DATABASE_URL`, `PUBLIC_SITE_URL`, et les paramètres fiscaux/print facultatifs.

`src/lib/integration/providers/clover/config.server.ts` refuse le checkout en production si la base durable ou le jeton REST manque, et exige aussi le marchand, la clé Hosted Checkout et le secret webhook. Les secrets sont lus côté serveur; ils ne doivent jamais être committés ni exposés au navigateur.

`src/lib/orders/database.server.ts` utilise le tenant par défaut `ocrepe`. Le namespace SQL `ppp` et certains noms de variables commençant par `PPP_` sont hérités du socle; ils ne sont ni des identifiants de marchand ni la preuve que la base O'Crêpe est configurée.

## Statut opérationnel — NO-GO

- Aucun identifiant marchand, clé de paiement, secret webhook, jeton REST ou URL PostgreSQL de production n'a été vérifié dans cette session.
- Aucune instance PostgreSQL O'Crêpe n'a été inspectée, migrée ou restaurée.
- Le domaine public affiche la page « Notre nouveau site arrive bientôt »; aucun SHA d'application déployé n'est établi.
- Les liens DoorDash/Uber Eats/Skip et l'URL Clover Online Ordering sont désactivés/non confirmés.
- Aucun paiement, aucune commande réelle, aucun remboursement, aucune impression de ticket ni aucun appel marchand réel n'a été testé.

## Préconditions requises avant toute activation

1. Matt/propriétaire confirme le marchand Clover O'Crêpe, la bonne succursale/merchant scope et les autorisations de chaque jeton.
2. Confirmer une cible serveur/Coolify et une base PostgreSQL dédiée ou correctement isolée, les migrations 0001–0004, le rôle d'application limité, la politique de sauvegarde et une restauration de staging.
3. Installer les valeurs dans le coffre/environnement runtime du service O'Crêpe; ne jamais envoyer les secrets dans GitHub, un ticket ou un message.
4. Vérifier la signature webhook, la correspondance marchand, les prix, taxes, options, déduplication, worker de cuisine, absence de double impression et rollback en environnement de test autorisé.
5. Obtenir une approbation distincte de Matt pour tout test marchand ou bascule de paiement. Le mandat de cette session interdit les transactions et les commandes réelles.

## Décisions commerciales encore ouvertes

Voir BLOCKERS.md : ×1,20 livraison, ×1,15 ramassage en ligne, DUO/TRIO/COMBO, Poutine Steak, feta et Bol; périmètre 10 articles versus catalogue v3; prix Clover, adresse NDG, horaire et statut des liens externes. Le système ne doit pas inventer de règle ou de prix.

## Vérification après déploiement autorisé

Consulter docs/DEPLOYMENT.md. Une CI verte ne prouve ni la présence des secrets ni le déploiement. Un endpoint `/healthz` sain et le SHA exact du runtime sont nécessaires pour parler d'application en ligne; un parcours de paiement ne doit être testé que dans une fenêtre autorisée et avec les protections adaptées.
