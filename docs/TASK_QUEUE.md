# O'Crêpe — file priorisée des travaux

Mise à jour : **2026-12-10 17 h 14 HNE (America/Toronto)**. Source de vérité : issues/PR du dépôt OCREPE.CA, BLOCKERS.md, WORKLOG.md et docs/AGENT_HANDOFF.md. Les anciens numéros d'issues PPP (#5, #6, #13, etc.) ne désignent pas des tickets O'Crêpe et ne doivent pas être utilisés comme références.

## P0 — avant fusion ou mise en production

1. **Validation propriétaire du serveur et de la cible Coolify (B-7b/B-7c).** Matt/propriétaire doit identifier la ressource O'Crêpe réelle, vérifier l'intégrité applicative du VPS restauré, confirmer la base, la sauvegarde, le routage de domaine et la méthode de déploiement/rollback. Ne pas reprendre l'UUID ni les valeurs de pppmtl. Aucune action serveur n'est autorisée dans ce mandat.
2. **Configuration Clover et PostgreSQL (B-7).** Les secrets marchand, Hosted Checkout, webhook, REST et URL PostgreSQL doivent être configurés par le propriétaire dans l'environnement serveur, jamais dans Git ou le navigateur. Les valeurs réelles ne sont pas demandées ici et aucun paiement réel ne sera testé.
3. **Prix et calculs de commande (B-6/B-5a).** Matt confirme l'application de ×1,20 livraison, ×1,15 ramassage en ligne, DUO/TRIO/COMBO et les articles aux prix litigieux (Poutine Steak, feta, Bol −50 %). Implémenter ensuite avec tests de calcul, sans transaction.
4. **Périmètre catalogue (B-M).** Matt tranche le menu de 10 articles de cette branche versus le catalogue complet v3 (198 fiches) de main. Ne pas fusionner de données sans arbitrage.
5. **Liens et identité des succursales (B-2/B-11/B-1).** Confirmer l'adresse NDG 6284 ou la fiche publique ON2GO 6280, les heures, les liens de commande par succursale et le statut définitif d'Hochelaga. Aucun lien inactif ne reste activé.
6. **Visuels et preuves d'identité (B-4/B-5).** Confirmer l'export du logo officiel haute résolution et fournir les photos Canva autorisées; fournir les URL exactes des profils Google et réseaux sociaux.
7. **Conformité et langues (B-9/B-L25).** Valider les traductions EN/ES effectivement publiées et les pages de confidentialité/Loi 25 avec Pierre/les responsables compétents.

## P1 — travaux techniques réalisables sans action propriétaire

1. Corriger les documents hérités PPP, les identifiants par défaut et les exemples d'environnement pour qu'ils parlent d'O'Crêpe.
2. CI exécutée sur le dernier code vérifié : run #26 / 48659838669, SUCCESS sur le SHA `27fa8eb29f4e4aa202d8f447934fc14e9a84c3b0` (build, TypeScript, lint, tests, PostgreSQL 16). Refaire la vérification si la branche reçoit un nouveau commit.
3. Réviser le contenu produit et les pages générées afin d'assurer une marque unique, l'absence de contenu PPP/pizza/poulet/Hochelaga et l'absence de fausses promotions, de faux avis ou de liens non vérifiés.
4. Réaliser une QA visuelle locale desktop/mobile et accessibilité sans passer de commande; documenter toute limite.
5. Après l'accord de Matt sur la cible et la procédure réversible, seulement alors vérifier le déploiement et le SHA public, puis faire un contrôle fonctionnel sans paiement ni ordre réel.

## P2 — après lancement approuvé

- Connexion réelle des profils Google et sociaux autorisés; publication d'avis/notes uniquement depuis les profils confirmés.
- Photographies authentiques des produits et améliorations SEO concurrentielles.
- Fonctionnalités de compte, fidélité, livraison et notifications seulement après validation de leur portée, sécurité, coût et conformité.

## Terminé dans la branche, mais pas en production

- Application clonée avec les données O'Crêpe; 10 articles; deux cuisines.
- Alertes anti-fraude et garde-fous de marque.
- CI finale de la branche : run #26 / 48659838669, deux jobs réussis sur `27fa8eb29f4e4aa202d8f447934fc14e9a84c3b0`.
- Lien public vérifié : le domaine affiche encore la page « nouveau site bientôt ». PR #3 est toujours draft/non fusionnée.

Aucune action de paiement, achat, commande réelle, SMS, e-mail, suppression de données, modification de compte ou déploiement n'est autorisée par cette file.


## Dernière vérification CI — 2026-12-10 17 h 24 HNE (America/Toronto)

- [Run #30](https://github.com/takatakca/OCREPE.CA/actions/runs/48661011246) : SUCCESS sur le SHA `6c568d847489467176ac0b045d75796dd7d4aff0`.
- [Run #33](https://github.com/takatakca/OCREPE.CA/actions/runs/48661979307) : PENDING sur le HEAD actuel `67fa2cd896606cd4634e3860a1d173df4ff1b937`; ce SHA n'est pas validé vert à cette heure.
- Site non LIVE; ne pas fusionner/déployer avant les validations P0 de Matt/propriétaire. Voir [audit de finalisation](FINALIZATION-AUDIT-2026-12-10.md).
