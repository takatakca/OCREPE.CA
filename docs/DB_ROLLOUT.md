# O'Crêpe — PostgreSQL et mise en service des commandes

Mise à jour : **2026-12-10 16 h 53 HNE (America/Toronto)**.

## État prouvé

- Le code de la branche `taktak/clone-pppmtl` utilise PostgreSQL si `DATABASE_URL` est fourni. Sans base, le code Clover refuse le checkout de production.
- `src/lib/orders/database.server.ts` définit le tenant par `PPP_TENANT_ID`, avec défaut **`ocrepe`**. Le nom historique du schéma SQL (`ppp`) et les noms des migrations `0001_ppp_*` ne déterminent pas le tenant applicatif.
- La CI [48592760394](https://github.com/takatakca/OCREPE.CA/actions/runs/48592760394) a réussi le 10 décembre sur `72fcc724a844d42d8304c4236667538573fece30`. Job PostgreSQL : migrations 0001–0004, rôle test limité, isolation par tenant, paiements atomiques, leases de worker et tests d'ordres durables/dispatch sur PostgreSQL 16 éphémère.
- Cela ne prouve aucune base O'Crêpe réelle, aucune migration appliquée en staging/production, aucune sauvegarde ni restauration, aucun accès Coolify, aucun paiement ou ticket d'imprimante.

## Prérequis serveur

1. Matt confirme une base PostgreSQL propre au service O'Crêpe, son propriétaire, sa région, TLS, réseau, politique de sauvegarde/rétention et procédure de restauration.
2. Appliquer les migrations 0001, 0002, 0003, 0004 dans l'ordre, par un compte de migration autorisé, sur une cible de staging identifiée. Examiner l'historique avant de réexécuter une migration; ne pas relancer 0001 sur un schéma existant sans plan.
3. Créer un rôle runtime limité, sans `SUPERUSER` ni `BYPASSRLS`; ne jamais réutiliser les identifiants de migration dans l'application.
4. Configurer `DATABASE_URL` dans l'environnement serveur Coolify uniquement. Aucun secret ni chaîne réelle ne doit être commité.
5. Vérifier RLS, transactions, persistance après redémarrage, idempotence webhook et outbox/leases avec une base approuvée, puis réaliser une sauvegarde et une restauration en staging.
6. Ne pas activer les paiements réels dans ce mandat : il interdit les commandes et mouvements financiers réels.

## Contrat de tenant

Le tenant par défaut est `ocrepe`; il est déterminé côté serveur et ne doit jamais venir du panier, de l'URL ou d'un cookie contrôlé par le client. Les requêtes doivent conserver le contexte de tenant dans la même transaction PostgreSQL. Les migrations et tables conservent le namespace historique `ppp`; ce détail interne ne doit pas être confondu avec une autre franchise ou une autre base de données.

## Portée CI

La CI couvre une instance jetable `postgres:16`, et un rôle de test `ppp_ci_role`. Les secrets de test sont temporaires et propres au job. Ils ne sont ni des identifiants O'Crêpe ni une preuve de configuration en production. Les tests PostgreSQL peuvent réussir alors que l'environnement Coolify n'a ni base, ni clé marchand, ni DNS, ni sauvegarde.

## Blocage actuel

B-7/B-7b/B-7c dans BLOCKERS.md : pas d'identifiants réels ni d'accès propriétaire pour vérifier l'intégrité serveur/Coolify; aucun déploiement de l'application n'est autorisé. La configuration de paiement doit rester fermée. Aucun ordre réel n'est créé.
