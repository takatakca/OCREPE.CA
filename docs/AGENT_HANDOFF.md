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
6. Restauration infrastructure Contabo confirmée par le fournisseur; au 2026-12-09 16:43 HNE, l'intégrité applicative restaurée, Coolify et le service O'Crêpe ne sont toujours pas vérifiés faute d'accès propriétaire. Dernière représentation publique accessible : page de transition, source crawl de 4 jours; pas de contrôle HTTP temps réel. Ensuite, déployer selon les consignes d'autorisation et tester le site public desktop/mobile.
7. Valider Loi 25 avec Pierre; traiter inscriptions/rabais/aide seulement sur sources et instructions approuvées.
8. Envoyer le courriel TERMINÉ uniquement quand le site public est réellement déployé et les vérifications finales sont passées.

— ChatGPT

## Addendum — 2026-12-09 02:12 HNE
- Corrected public copy: `MenuView` now says « Livraison (plateforme) » rather than DoorDash; `Order` explicitly says this site does not yet accept online orders. Tests guard both claims. CI run `48249478270` on `9609ee8` completed successfully: `npm ci`, `npm test`, `npm run build`. README update `2707d2a` also passed CI `48249426001`.
- README now lists only the two currently configured public locations; Hochelaga is explicitly held pending Matt's decision and postcode reconciliation.
- Gmail evidence for Contabo ticket `16240531435`: Contabo's 2026-11-01 reply says rescue mode was active but support could not inspect the server without the rescue credentials; customer was asked to test SSH and provide the exact error. A 2026-12-04 coordination note says « Contabo corrected » after Matt entered a password, but does not explicitly certify this O'Crêpe ticket/server restored. Do not infer restoration from that note.
- Google Drive remains unavailable to this session: connector state `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; Library search yielded no O'Crêpe notes. A Gmail supervision note reports Drive reconnected in other sessions/accounts, but that access is not available here.
- Public ON2GO O'Crêpe listing conflicts with canonical details: NDG 6280 Somerled / 16:30–03:15 vs canonical O'Crêpe 6284 / 11:00–23:00. Clover URL observed at `https://www.clover.com/online-ordering/6280`, but do not publish it until the branch identity and ordering flow are confirmed.
- Current hard stop remains issue #1: no deployment until the Contabo host is restored. No payment, no deployment, no external send. No « TERMINÉ » email until the actual site is deployed and verified.


## Addendum — 2026-12-09 09:05 HNE
- **Drive :** nouvelle vérification Plugin Management; Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE, non installé. Seul Workspace admin peut rétablir l'accès; je n'ai ni lecture ni écriture Drive dans cette session.
- **Contabo :** le fil Gmail du ticket 16240531435 apporte une confirmation fournisseur plus forte que le résumé précédent : le 3 nov. Contabo confirme VM vmi3621936 RUNNING, réseau routé et SSH atteint après restauration du backup de 59,43 Go; le 6 nov. Contabo confirme le VPS en ligne et VNC joignable (ticket connexe 16240547103), et le 8 nov. VNC joignable (ticket 16240549787). Le ticket 16240531435 a été fermé le 6 nov. Matt rapporte ensuite « Contabo corrigé » après saisie du mot de passe. **Conclusion précise : restauration/accès infrastructure confirmés; intégrité des données internes, état Coolify et fonctionnement applicatif O'Crêpe non vérifiés.** Contabo indique que l'intégrité interne relève du client. Pas de déploiement tant que l'accès propriétaire n'a pas permis cette validation.
- **Prix relus dans le JSON maître v3 :** Poutine Steak 7,56 $ (plateforme 9,07 $, pickup 8,69 $) et (2) FROMAGE FETA 2,79 $ (plateforme 3,35 $, pickup 3,21 $) ont priceNeedsReview=true; ils demeurent masqués/non confirmés. Bol Choix du Chef : salade régulière 6,99 $, César 8,99 $, grecque 10,99 $; les tarifs calculés plateforme/pickup sont respectivement 8,39/8,04, 10,79/10,34, 13,19/12,64. Aucune preuve que la promotion Spécial Bol −50 % doit être appliquée au site : ne pas l'activer.
- **Adresse/horaires/Hochelaga :** ON2GO liste NDG 6280 Av Somerled, 16:30–03:15, bouton Clover; Saint-Léonard 5839 Rue Jean-Talon E, 09:00–23:00, pas d'app de livraison. La page de marque pppmtl.com annonce aussi NDG 6280, 16:00–03:00 et Hochelaga 3583 Rue Sainte-Catherine E, H1W 2E6. Ces sources publiques se contredisent avec le canon interne 6284 av. Somerled, 11:00–23:00, deux succursales actives; l'ordre historique de Matt de retirer Hochelaga reste prioritaire jusqu'à confirmation explicite. Aucun lien Clover activé; ORDER_LINKS = null.
- **CI :** run GitHub Actions 48249716126 sur 3591d0d9 terminé success; npm ci, npm test, npm run build verts.
- **Suite :** Workspace admin pour Drive; Matt confirme prix Poutine Steak/feta, règle Bol −50 %, adresse/heures NDG et statut Hochelaga; accès propriétaire VPS/Coolify pour vérifier intégrité restaurée et application; liens et parcours commande par succursale; puis tests visuels desktop/mobile, Loi 25, exports Canva et déploiement selon autorisation. Aucun paiement, transaction, déploiement ni envoi externe; email TERMINÉ non envoyé.


## Addendum — 2026-12-09 16:43 HNE
- **Notes relues avant intervention :** WORKLOG.md, BLOCKERS.md, docs/AGENT_HANDOFF.md dans le dépôt GitHub. Google Drive re-testé via Plugin Management : connecteur Google Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; recherche Library O'Crêpe (requête exacte puis courte) sans résultat. Impossible de relire ou écrire le journal Drive dans cette session; Workspace admin requis.
- **Domaine :** https://ocrepe.ca/ réouvert. La dernière représentation publique accessible indique OCRÊPE, « Notre nouveau site arrive bientôt » et un renvoi ON2GO. Limite : la source indique un crawl de quatre jours; la tentative d'URL cache-busting est inaccessible et la résolution DNS directe échoue dans l'environnement. Il ne s'agit donc pas d'une vérification HTTP temps réel. Le site React n'est pas vérifié en production.
- **CI la plus récente :** GitHub Actions Catalogue CI #26, run 48320152688, commit aa3189f9f2368bb9f1dd06742b41c424f470c1b4, completed/success. Job verify, npm ci, npm test, npm run build tous success. Le run précédent 48249716126 reste également success.
- **Intégrité runtime :** non vérifiée malgré la restauration infrastructure confirmée par Contabo; aucun accès propriétaire au VPS/Coolify ici. La CI valide le code, pas le runtime, la base de données, les variables ou l'état de l'application restaurée.
- **Non-actions respectées :** aucun déploiement; aucun prix Poutine Steak/feta/Bol publié; aucun détail NDG/Saint-Léonard/Hochelaga modifié; Hochelaga non réactivé; ORDER_LINKS non modifié; aucun email TERMINÉ.
- **Suite :** Workspace admin réactive Drive; Matt/propriétaire fournit accès VPS/Coolify pour inspection applicative; effectuer ensuite un contrôle HTTP et visuel réellement frais de ocrepe.ca et de l'application restaurée, sans déployer avant les vérifications/autorisation nécessaires.


## Addendum — 2026-12-11 : branche de vitrine FR/EN et préparation release

- Branche de travail : feat/bilingual-storefront-seo-2026-12-11, créée depuis main; changements isolés, non fusionnés/non déployés.
- Périmètre codé dans la branche : interface FR/EN, routes statiques localisées, switch FR/EN qui conserve la page, pages accueil/menu/emplacements/commander/mentions légales localisées, alerte fraude bilingue, devise CAD locale, SEO par route/langue, canonical, hreflang, OG, JSON-LD, sitemap et robots. Le contenu produit catalogue reste français jusqu'à validation d'une traduction maîtresse. Aucune adresse, heure, prix, promotion ou destination de commande modifiée.
- ORDER_LINKS reste null. Hochelaga reste exclu. Les flags priceNeedsReview Poutine Steak et feta restent en place. La promotion Bol −50 % reste non publiée.
- Documentation ajoutée : docs/PREDEPLOYMENT-CHECKLIST.md détaille les contrôles VPS/Contabo/Coolify, les prérequis Merchant Portal DoorDash, le test Clover sans achat, et la réactivation Google Drive par Workspace admin.
- CI Catalogue CI run 48724041888 (#53) sur commit e0c190a651bc30ca166e87367c7a03fc607e54b4 a été lancée par push; au moment de cette note le run est en cours. Ne pas déclarer le build validé avant le résultat final et tests du bundle.
- Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun journal Drive accessible; pas d'écriture Drive.
- Toujours bloqué pour 100% LIVE : confirmation commerciale Matt (adresse/horaire NDG et Saint-Léonard, prix gaufre, Bol, Hochelaga), preuve du bon établissement et catalogue DoorDash, environnement Clover test sans transaction, accès VPS/Coolify pour vérifier intégrité/ressource/configuration/rollback, accès Drive Workspace admin, exports Canva approuvés et retests manuels mobile/accessibilité/PageSpeed après déploiement autorisé.
- Ne pas fusionner/mettre en production avant revue et feu vert propriétaire selon issue #1. Aucun email, commande, paiement, reset ou action destructive.


## Addendum — 2026-12-11 00:58 HNE : vérification finale de branche

- CI finale verte : Catalogue CI #64, run 48724496038, commit 4ac2f8b1922ae2388d9ad441293addb5b026038d. npm ci, npm test (21/21), npm run build, npm run verify:build success.
- verify:build inspecte les 10 fichiers dist générés : routes FR/EN, lang/canonical/og/hreflang, JSON-LD et deux restaurants canoniques seulement, sitemap (10 URLs) et robots. Avertissement d'imports TypeScript corrigé dans un commit ultérieur; le dernier run vert contient ces extensions explicites.
- Branche feat/bilingual-storefront-seo-2026-12-11 non fusionnée/non déployée. Le domaine apex et www a été retesté après modifications de code : les deux hôtes montrent toujours « Notre nouveau site arrive bientôt ». Cela confirme que la production n'utilise pas le code de la branche.
- Google Drive toujours administrativement désactivé; journal Drive non lu/non écrit. Workspace admin nécessaire.
- Le reste des blocages demeure : accès propriétaire VPS/Coolify pour intégrité du runtime/restauration, domaine/DNS/TLS/rollback; DoorDash merchant store ID et mapping de menu; Clover établissement (6280 vs 6284) et test sans achat; décisions Matt sur prix/heures et status Hochelaga; exports Canva.
- Ne pas merger/déployer avant vérification du serveur et feu vert explicite du propriétaire. Pas d'email, transaction, commande, paiement, reset ou suppression.
