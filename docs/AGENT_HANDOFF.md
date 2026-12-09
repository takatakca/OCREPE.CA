# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : 2026-12-09 02:10 HNE — ChatGPT.

## État vérifié (repris sans repartir de zéro)
- Dépôt : `takatakca/OCREPE.CA`, branche `main`.
- Notes précédentes relues : `WORKLOG.md`, `BLOCKERS.md`, `README.md`, `COMPANY-INFORMATION.md` v3, ce handoff et issue #1.
- Issue #1 « Build the brand website — brief » est fermée (state_reason: not_planned) et dit explicitement : construire dans le dépôt seulement, ne pas déployer tant que le serveur Contabo (ticket 16240531435) n'est pas restauré.
- Code actuel : `src/config/business.ts` (2 emplacements, NDG + Saint-Léonard; heures canoniques 11 h–23 h; commande directe null), `src/data/menu.json` (catalogue v3, 198 fiches), `src/components/MenuView.tsx`, pages et garde-fous.
- 2026-12-09 : libellé du tarif plateforme corrigé de « Livraison (DoorDash) » à « Livraison (plateforme) » tant qu'aucun lien partenaire n'est confirmé. Test ajouté dans `test/canonical.test.tsx` pour empêcher l'affirmation d'un partenaire actif.
- Commit code : `b15902b4cca60d17bc1e638bcfec6066f5e6867a`; commit test : `2a151f0b055f82466234cdec236a278d93e84521`.
- GitHub Actions run `48249279393` sur commit `2a151f0` : succès confirmé. Étapes npm ci, npm test et npm run build terminées avec succès.
- Domaine vérifié : https://ocrepe.ca/ affiche toujours « Notre nouveau site arrive bientôt » et renvoie vers ON2GO; le site React du dépôt n'est pas LIVE.
- Fiche ON2GO publique : https://on2go.ca/restaurants/ocrepe/ ; elle donne pour NDG 6280 av. Somerled, 16 h 30–3 h 15 et un bouton Clover https://www.clover.com/online-ordering/6280. Le canon du dépôt est 6284 av. Somerled, 11 h–23 h. ON2GO indique que ses fiches sont un instantané à confirmer. Clover nécessite JavaScript et le parcours de commande n'a pas été testé. Saint-Léonard est indiqué « pas encore sur les applis de livraison ». Ne pas activer le lien sans confirmation Matt/agent livraison.
- Connecteur Google Drive : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`; recherche de fichiers Library O'Crêpe sans résultat. Impossible de lire ou écrire le journal Drive dans cette session.
- Aucun paiement, aucun déploiement, aucun envoi externe. Aucun courriel « TERMINÉ » : projet incomplet.

## Règles du groupe
LIVE seulement (aucun mode test) · aucun WordPress · aucun MongoDB · aucune base de données (si un jour requise : PostgreSQL sur Coolify seulement) · aucun achat · aucun envoi externe sans le oui de Matt par item · données canoniques via `src/config/business.ts`. Aucun déploiement tant que le serveur Contabo n'est pas restauré et que les consignes d'autorisation ne sont pas remplies.

## Recherche concurrentielle — constats et idées sûres
- Tourisme Montréal cite Crêperie du Marché : galettes de sarrasin bio, 100 % sans gluten, ingrédients locaux et saisonniers, repas et desserts, livraison/à emporter.
- Tourisme Montréal décrit Spanel : galettes de sarrasin et recettes salées signatures inspirées de quartiers montréalais.
- Opportunités sans inventer le menu : photos officielles Canva; navigation du catalogue avec recherche/catégories (déjà présente); présenter des options de garniture uniquement si elles sont confirmées par catalogue officiel; commande directe fiable par emplacement; preuves sociales vérifiées; expérience mobile soignée. Ne pas annoncer « sans gluten » ni produits locaux pour O'Crêpe sans preuve.

## Prochaine action exacte
1. Attendre la décision Matt / agent livraison sur la fiche Clover NDG (6280 vs canon 6284), l'URL directe par emplacement et la confirmation du parcours. Tant que non résolu : `ORDER_LINKS = null`.
2. Obtenir les exports PNG Canva approuvés pour la bannière jaune/titre et les produits.
3. Matt confirme les prix de base Poutine Steak et feta, ainsi que la règle site du Bol Choix du Chef.
4. Matt/Pierre confirment les horaires/adresses officiels vs l'instantané ON2GO, les langues et tout retour éventuel d'Hochelaga (code postal contradictoire).
5. Administrateur Workspace réactive Google Drive pour relire le journal maître et y écrire l'état de mission.
6. Matt/hébergeur confirme restauration Contabo ticket 16240531435; ensuite seulement évaluer le déploiement selon l'autorisation explicite et tester le site public desktop/mobile.
7. Valider Loi 25 avec Pierre; traiter inscriptions/rabais/aide seulement sur sources et instructions approuvées.
8. Envoyer le courriel TERMINÉ uniquement quand le site public est réellement déployé et les vérifications finales sont passées.

— ChatGPT
