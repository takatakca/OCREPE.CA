# O'Crêpe — déploiement et vérification

## Contrôle public du 10 décembre 2026 à 18 h 46 HNE

Le DNS public pointe vers VPS2 et l’API des applications Coolify refuse la lecture anonyme (HTTP 401). La ressource reste à identifier. [Relève détaillée](AGENT_HANDOFF.md).

Après un déploiement autorisé, exécuter `python3 scripts/verify-public-release.py <SHA-complet>` avec le SHA indépendant de la version attendue sur la branche de production. La sonde en lecture seule vérifie le statut, le service et la révision exacte de `/healthz` ainsi que l’accueil, le menu, les succursales, le contact et la commande sur les deux domaines HTTPS. Une redirection canonique peut changer de domaine entre ces deux noms si le chemin reste identique. La sonde ne passe aucune commande. Un succès laisse à vérifier les parcours interactifs, les journaux, les données et les intégrations.

## État antérieur

Mise à jour : **2026-12-10 17 h 14 HNE (America/Toronto)**.

## État actuel : aucun déploiement vérifié

- Domaine : `https://ocrepe.ca/` affiche toujours « Notre nouveau site arrive bientôt » et un renvoi vers ON2GO (lecture publique du 10 décembre 2026).
- `/healthz` : une vérification réseau directe consignée dans WORKLOG/BLOCKERS le 10 décembre indique 404; le lecteur web de cette session n'a pas pu ouvrir cet endpoint. Aucun runtime SHA n'est établi.
- Le VPS et Coolify ont des notes de restauration antérieures, mais aucun accès propriétaire ni preuve de l'intégrité de l'application, des données restaurées ou de la ressource O'Crêpe réelle n'est disponible ici.
- PR #3 est une branche draft, pas un déploiement. CI #26 / 48659838669 verte sur le SHA `27fa8eb29f4e4aa202d8f447934fc14e9a84c3b0` ne change pas ce statut : aucune application n'est confirmée en production.

**Ne jamais utiliser les identifiants, domaines, UUID Coolify, variables `PPPMTL_*` ou secrets d'un autre site du dépôt modèle PPP.** La cible de production O'Crêpe doit être identifiée par Matt/propriétaire VPS. L'URL `ocrepe.ca` ne suffit pas à prouver que la ressource Coolify qui la sert est connue.

## Construction attendue

Application SSR TanStack Start / React / Nitro Node (pas une exportation statique). Commandes locales documentées par le projet :

```sh
bun install --frozen-lockfile
bun run build
bun run typecheck
bun run lint
bun run test
```

Le build CI fixe `NITRO_PRESET=node-server`; le serveur est lancé par `node .output/server/index.mjs`. Le port et le domaine doivent être confirmés dans la ressource Coolify réellement identifiée avant d'appliquer une configuration.

## Préconditions non négociables

1. Matt fournit ou confirme le bon serveur, l'application Coolify O'Crêpe et l'accès administrateur autorisé; l'intégrité de la restauration, de la base et des sauvegardes est vérifiée.
2. Une stratégie unique est choisie : déploiement natif Coolify GitHub App **ou** workflow Actions facultatif. Ne jamais activer les deux.
3. Avant un déploiement, CI complète verte sur le SHA exact destiné à `main`; PR examinée et fusion autorisée. La PR #3 reste brouillon tant que B-2/B-4/B-5/B-6/B-7/B-M demeurent ouverts.
4. Les valeurs de secrets et paramètres Clover/PostgreSQL sont fournies par le propriétaire dans le coffre/environnement Coolify, pas dans GitHub source, logs, captures ou variables client.
5. Le propriétaire valide un plan de rollback vers l'image/commit précédent, ainsi qu'une fenêtre et l'impact client.
6. Le présent mandat interdit paiement réel, commande réelle, remboursement ou message sortant : ne pas utiliser de parcours client réel même pour la vérification.

## Workflow Actions existant

`.github/workflows/deploy-coolify.yml` est un mécanisme de secours, désactivé par défaut. Il ne s'exécute qu'après une CI réussie sur un push vers `main`, si `vars.OCREPE_DEPLOY_VIA_ACTIONS == 'true'` et si les deux secrets `OCREPE_COOLIFY_DEPLOY_WEBHOOK` et `OCREPE_COOLIFY_API_TOKEN` sont configurés. Il vérifie la correspondance du SHA et ensuite un endpoint HTTPS de santé. La variable de santé par défaut est `https://ocrepe.ca/healthz`, qui doit répondre avec `status=ok` et `service=ocrepe`.

Ne pas activer ce workflow dans cette session : la cible réelle et l'architecture native ne sont pas confirmées. Si le déploiement natif Coolify est actif, garder le fallback GitHub désactivé.

## Variables runtime — noms uniquement

Voir `.env.example`. Les paiements Clover en production sont refusés par le code sauf si la connexion durable PostgreSQL, le jeton REST, l'identifiant marchand, la clé Hosted Checkout, le secret webhook et le mappage Clover de la cuisine sont tous présents. Le tenant runtime par défaut est `ocrepe`. Les identifiants historiques de schéma/table SQL `ppp` ne changent pas le tenant. Les secrets ne doivent jamais être ajoutés au dépôt.

## Vérifications après un déploiement autorisé

Sans créer de commande ni mouvement financier :
- vérifier le SHA réel depuis Coolify/logs ou un manifeste d'image fiable;
- vérifier HTTPS, titre, contenu canonique, menu et deux succursales;
- vérifier `/healthz` retourne `status=ok` et `service=ocrepe`;
- vérifier les pages, sitemap/robots et ressources statiques;
- contrôler les logs pour secrets, erreurs de base de données et erreurs de webhook sans déclencher de paiement;
- consigner l'URL, le SHA, l'ID de déploiement non secret, les étapes de rollback et les résultats.

Une réponse HTTP 200 sur la page d'accueil ou une demande Coolify mise en file n'est pas une preuve de déploiement réussi.

## Retour arrière

Seul le propriétaire/administrateur Coolify peut autoriser et exécuter le retour arrière après avoir identifié la ressource et l'image précédente. Revenir à la dernière image connue comme bonne; vérifier son SHA et sa santé HTTPS; ne pas restaurer de base en supprimant ou écrasant des données. Aucun rollback n'a été exécuté ici.

**Statut de cette version : procédure préparée, cible et accès manquants, aucun déploiement exécuté.**
