# Analyse d'un concurrent direct — Crêpez (Montréal, centre-ville)

Concurrent choisi : **Crêpez**, crêperie de la rue Guy (crêpes fines, gaufres, mini-pancakes). Source consultée le 2026-12-06 : fiche RestoMontreal.ca (https://www.restomontreal.ca/resto/crepez-montreal/21345/fr/). Son site officiel n'a pas été ouvert : seul ce qui figure sur la fiche est affirmé.

## Ce que la fiche montre

- Fiche notée 4,9 avec nombreux avis Google datés de 2025–2026 et heures affichées ; des clients commandent par Uber.
- Accent sur la personnalisation de la commande (avis : « beaucoup de choix pour personnaliser ») et sur des crêpes fraîches, gaufres et mini-pancakes.

## Ce que nous n'avons pas encore (honnête)

| Écart                                          | Action                                                                                                   |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Présence Google/avis (note, avis, lien)        | B-5 : lier la vraie fiche Google d'O'Crêpe, puis afficher note et avis (code prêt, masqué tant que null) |
| Commande via Uber/DoorDash visible             | B-2 : activer les magasins, passer `live: true`                                                          |
| Mini-pancakes et choix de garnitures détaillés | Matt : fournir le menu réel ; le site lit Clover (coulis, extras)                                        |

## Déjà égal ou meilleur

Commande directe en ligne (cueillette), récompenses, cartes-cadeaux, compte, FR/EN/ES, JSON-LD + llms.txt, ouvert 11 h–23 h tous les jours dans deux cuisines.

Rien n'a été ajouté au site qui ne soit pas confirmé : aucune promotion, aucun avis ni note inventés.

## Mise à jour 2026-12-10 — Crêpez (sources recoupées, pas de site officiel trouvé)

Concurrent direct : **Crêpez**, crêperie du centre-ville (rue Guy), même créneau que O'Crêpe (crêpes, gaufres, mini-pancakes, desserts). Recherche du 2026-12-10 : aucun site officiel trouvé (crepez.ca, crepez.com, crepezmtl.com ne résolvent pas) ; seules sources : la fiche RestoMontreal.ca (https://www.restomontreal.ca/resto/crepez-montreal/21345/fr/) et les avis Google qu'elle reprend. Les chiffres viennent de cette fiche ; ils ne sont pas vérifiés sur Google directement.

Constats (fiche) : note Google 4,9 (plus de 300 avis, relevé du 2026-07-15) ; ouvert 17 h 30–23 h ; spécialité « sushi-crêpes » ; mini-pancakes ; gaufres sur bâtonnet ; forte personnalisation (garnitures, coulis, fruits) ; crêpe faite devant le client ; avis mentionnant l'absence de places assises à l'intérieur ; service à emporter loué.

| Ce qu'ils offrent | O'Crêpe aujourd'hui | Action sûre (sans inventer) |
| --- | --- | --- |
| Note Google 4,9 / 300+ avis affichés | Aucun compte Google confirmé (B-5) | Code prêt, masqué tant que Matt ne fournit pas la vraie fiche |
| Produit signature visuel (sushi-crêpe) | Menu O'Crêpe = crêpe, gaufre, gâteaux, cheesecake Oreo, slush, gazeuses | Matt décide d'un produit signature ; rien ajouté au menu |
| Mini-pancakes, gaufre sur bâtonnet | Absents du catalogue v3 O'Crêpe | Décision Matt (B-M) ; ne pas ajouter sans fiche v3 |
| Personnalisation (garnitures, coulis) | Le panier lit les options Clover (coulis, extras) | À valider avec les vrais modificateurs Clover (B-7) |
| Heures tardives (jusqu'à 23 h) | 11 h–23 h tous les jours, deux cuisines | Déjà égal ou meilleur |
| Commande en ligne directe, récompenses, cartes-cadeaux, compte, FR/EN/ES, alerte fraude | Présents dans le code (non LIVE) | Mise en ligne bloquée (B-7, B-7b) |

Écart principal : la preuve sociale (avis) et un produit signature identifiable. Aucune promotion, note ni avis n'a été ajouté au site.
