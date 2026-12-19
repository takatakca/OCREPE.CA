# O'Crêpe — intégration d'identité TAKATAK

Mise à jour : **2026-12-10 16 h 53 HNE (America/Toronto)**.

## État

Le clone de l'application inclut une intégration OAuth TAKATAK côté serveur et les variables `TAKATAK_OAUTH_CLIENT_ID`, `TAKATAK_OAUTH_CLIENT_SECRET` et facultativement `TAKATAK_AUTH_ISSUER` dans `.env.example`. Elles sont vides dans le modèle. Aucun test de connexion à un compte réel ni aucun échange OAuth de production n'est prouvé par la CI.

Les pages de compte/commande peuvent fonctionner avec des justificatifs invités signés; ces justificatifs ne remplacent pas une identité TAKATAK vérifiée. Le tenant restaurant O'Crêpe est `ocrepe` côté serveur. Les données maître des personnes et les rôles restent sous l'autorité du service TAKATAK; O'Crêpe ne doit pas créer un CRM maître parallèle.

## Garde-fous

- N'utiliser que le client OAuth autorisé pour `ocrepe.ca` et le redirect URI exact déclaré côté fournisseur.
- Les secrets client restent dans le coffre Coolify / variables runtime serveur; jamais dans Git, une variable `VITE_*`, le navigateur ou les journaux.
- Valider issuer, audience, signature, expiration, state et nonce; l'identité/les permissions ne viennent jamais d'un nom, courriel, téléphone ou identifiant fourni par le navigateur.
- Toute permission administrateur doit être un rôle TAKATAK explicitement attribué au tenant, pas un compte utilisateur simplement connecté.
- Aucune connexion, modification de compte, invitation, e-mail ou SMS n'a été effectué pendant cette passe.

## Reste à confirmer

Matt/administrateur TAKATAK confirme le client autorisé, les URL de redirection, les revendications et les entitlements O'Crêpe; l'administrateur Coolify configure les valeurs runtime et l'équipe teste le flux en staging sans action client réelle. Le statut de production reste NON LIVE.
