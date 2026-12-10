# Marque O'Crêpe — périmètre de ce dépôt

Mise à jour : 2026-12-10. Ce dépôt sert **uniquement O'Crêpe**. Le code de la plateforme d'origine a été cloné, mais les noms, routes, hôtes, merchant IDs et identifiants d'autres franchises ne sont pas des données O'Crêpe.

## Configuration canonique

- `src/config/brands.ts` : unique marque `ocrepe`, domaine `ocrepe.ca`, cuisines NDG et Saint-Léonard.
- `src/config/business.ts` : adresse, téléphone, courriel, heures et présence Google/social; les profils non confirmés restent `null`.
- `src/config/locations.ts` / `src/config/integration-locations.ts` : succursales et fournisseurs.
- `src/data/menu.ts` : articles O'Crêpe; tout article doit être mappé à un ID Clover réel.

## Règles

- Toute requête inconnue résout vers O'Crêpe parce qu'il s'agit de l'unique marque. Ne pas afficher de page multi-marque ni renvoyer vers PPP.
- Un bouton d'application de livraison n'apparaît que si le lien de cette cuisine est confirmé et son indicateur `live` est vrai. Les liens actuels sont tous inactifs.
- Aucun ID, photo, avis, note, horaire ou URL d'une autre franchise ne peut être réutilisé.
- Les aperçus doivent rester `noindex`; ne pas modifier les DNS ou les domaines.
- Les changements de menu et de prix doivent venir du catalogue maître O'Crêpe confirmé par Matt et du Clover approprié.
- « Breuvage » est le terme français demandé; ne pas réintroduire « boisson ».

## Statut

Deux cuisines sont configurées. Hochelaga reste retiré. Les profils Google et sociaux et les liens d'ordre externes ne sont pas confirmés. Les photos officielles et l'export logo final restent à valider. Voir BLOCKERS.md.
