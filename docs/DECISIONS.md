# O'Crêpe — décisions et contraintes

Mise à jour : **2026-12-10 16 h 53 HNE (America/Toronto)**. Une décision non confirmée reste ouverte; ne jamais la transformer en valeur par défaut implicite.

## Décisions canoniques déjà fournies par Matt

- Marque unique : O'Crêpe (`ocrepe.ca`); pas de contenu, navigation, photos ou données de PPP Pizzeria ni d'une autre franchise.
- Téléphone général : 450-999-4999.
- Cuisines actives à publier : NDG, 6284 av. Somerled, Montréal, QC H3X 2B6; Saint-Léonard, 5839 rue Jean-Talon E, Montréal, QC H1S 1M4.
- Heures déclarées : 11 h à 23 h tous les jours.
- Vocabulaire demandé : « breuvage », jamais « boisson ».
- Hochelaga : retiré de la publication; ne pas réactiver sans décision explicite.
- Commande externe : ne publier que les URL confirmées pour la bonne succursale. Actuellement DoorDash/Uber Eats/Skip restent `live: false`; l'URL Clover Online Ordering est `null`.
- Aucun prix, rabais, avis, note, réseau social, photo ni allégation qualité/origine ne doit être inventé.
- Le paiement réel reste désactivé jusqu'à la configuration et vérification de PostgreSQL/Clover selon BLOCKERS.md.

## Arbitrages toujours ouverts

| Sujet | État actuel | Décision requise |
|---|---|---|
| NDG 6284 vs ON2GO 6280 | Code conforme au canon Matt; fiche publique en conflit | Confirmer établissement, adresse et URL de commande |
| Heures publiques ON2GO | Différentes des 11 h–23 h canoniques | Confirmer l'horaire de chaque cuisine |
| Périmètre menu | Branche clone : 10 articles; main catalogue v3 : 198 fiches | Choisir 10 ou 198 et confirmer la source de vérité |
| Tarification en ligne | ×1,20 livraison; ×1,15 ramassage; DUO/TRIO/COMBO non implémentés dans checkout | Confirmer formule, base et articles applicables |
| Prix litigieux | Poutine Steak, feta et variantes du Bol non confirmés | Confirmer les montants et la promotion −50 % ou l'annuler |
| Visuels | Logo = recadrage 519 px; exports Canva attendus absents | Fournir/valider le fichier officiel haute résolution et les photos |
| Google/social | Profils propres à O'Crêpe non confirmés dans le repo | Fournir les URLs exactes et leur autorisation |
| Langues | Interface héritée contient FR/EN/ES; traductions O'Crêpe non validées | Approuver les versions avant leur publication |
| Loi 25 | Pages légales héritées, validation manquante | Revue compétente avec Pierre |

## Contraintes techniques

- Le tenant runtime est `ocrepe` par défaut via `PPP_TENANT_ID`; les références SQL au schéma `ppp` sont héritées du socle de code et ne signifient pas que le tenant par défaut est pppmtl.
- Ne pas exposer de jeton Supabase service-role, clé privée Clover, token d'admin ou URL PostgreSQL au client.
- Ne jamais définir l'état payé à partir d'un paramètre de redirection client; l'événement webhook signé et rattaché au bon marchand fait foi.
- Le paiement en production exige PostgreSQL durable, les clés Clover et le jeton REST; en leur absence, le parcours doit échouer de façon fermée.
- Les tests PostgreSQL CI utilisent une base éphémère, ne sont pas un test de production.
- Aucun changement de données, compte, serveur, DNS, fournisseur de paiement, commande ou message sortant sans autorisation explicite appropriée.

## Portée documentaire

Les anciens guides importés du dépôt pppmtl sont historiques et ne sont pas des approbations d'intégration pour O'Crêpe. Pour chaque intégration, vérifier les faits propres à O'Crêpe dans BLOCKERS.md et la configuration de ce dépôt; ne jamais reprendre un identifiant, un merchant ID, un endpoint ou une ressource Coolify PPP.
