## Catalogue mobile OCRÊPE — 2026-12-20

Le catalogue mobile des hôtes `ocrepe.ca` et `www.ocrepe.ca` utilise les dix identifiants Clover approuvés et leurs catégories. Le GET isolé a reproduit les 173 articles et trois offres partagées sur le brouillon d’origine, puis confirmé les dix articles et leurs prix de main avec le correctif. Les deux hôtes PPP ont gardé leurs 173 articles et trois offres dans la même recette.

La modification concerne la projection des articles, catégories et offres. Les paramètres de caisse, les coordonnées et les cuisines sont conservés. La CI de la branche reste à suivre.

— Codex

---

## Contrôles OCRÊPE du clone — 2026-12-20

La PR nº 5 conserve le clone et son annuaire. Elle reprend les workflows et les contrôles de livraison d’O’Crêpe de `4ae95dc9`. En recette hors ligne, les deux hôtes OCRÊPE reçoivent les dix articles approuvés et la révision avec `service=ocrepe` sur `/healthz`. L’hôte PPP conserve son flux complet. Les choix indispensables indisponibles rendent les plats concernés indisponibles dans la projection OCRÊPE, et l’inventaire partagé reste intact.

Les dix tests Python des gardes de livraison passent hors ligne. La CI exacte de la branche reste à suivre. Le contrôle s’applique à l’API de catalogue public et à la santé. Le menu Web, les adresses affichées dans les parcours partagés et l’éligibilité marchande restent à valider.

— Codex

---

# AGENT_HANDOFF — O'Crêpe (ocrepe.ca)

Dernière mise à jour : 2026-12-15 23:30 HNE — Taktak (Claude, Sonnet 5.5). Lire d'abord l'addendum du 15 décembre en bas : le clone pppmtl est poussé sur la PR #5 avec une CI verte, mais le site en ligne vient toujours de takatakca/BMBD.CA, pas de ce dépôt.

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

## Addendum — 2026-12-14 15:02 HNE — Claude (Opus), session « OCREPE finalisation »

Relu avant écriture : `WORKLOG.md`, `BLOCKERS.md`, ce handoff (main `7cd6b1f4`), PR #3 et #4, les deux commentaires de la relève ChatGPT du 14 décembre (13:31 et 13:33 UTC), le journal Drive « O’Crêpe — Journal de finalisation du 10 décembre 2026 » et les notes GoogleAds du 14 décembre. Aucun verrou OCREPE déclaré. CLAIM : PR #3, commentaire 7701467205; BMBD.CA #20, commentaire 7701467590.

**Dépôt servant : certain.** `https://ocrepe.ca/healthz` et `https://www.ocrepe.ca/healthz` renvoient `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}`. Mesuré à 13:54, à 14:08 et à 20:01 UTC. Ce commit est la PR #46 de `takatakca/BMBD.CA`, le gabarit multimarque mis en ligne par l’ordre de Matt du 11 décembre (« copie PPPMTL partout »). Le code de ce dépôt n’est pas en ligne : ni main, ni la PR #3, ni la PR #4.

**Contenu en ligne au commit 2d547be0 :**
- maquette « Aperçu de l’app web · contenu démo », avec un faux panier PPP (sous-marin, MCX);
- résidus BMBD : « Appeler BMBD » sur l’accueil, « Offres BMBD » et « Appelez BMBD NDG » sur /menu et /offers, titres BMBD sur /locations et /track;
- NDG au « 6280 Av. Somerled »;
- heures de 11 h à 23 h aux deux succursales;
- menu partagé de 193 articles, conforme à INSTRUCTIONS-MATT §4 (menu identique dans les 18 franchises);
- sélecteur EN | FR | ES visible.

**Heures vérifiées : rien à corriger.** NDG et Saint-Léonard sont affichés de 11 h à 23 h, conformément à BMBD.CA `docs/INSTRUCTIONS-MATT.md` §10, à `COMPANY-INFORMATION.md` v3 et à `src/config/business.ts` de ce dépôt.

**Correctif « contenu démo » : takatakca/BMBD.CA PR #77.** Branche `ocrepe/hide-demo-app-preview-20261214`, tête `ff2e8842b3c64cba8d212fc8b03d4fdb6b481115`.
- Ce qu’elle fait : la section `AppPreview` n’est plus montée pour la marque `ocrepe`. On retire toute la section, pas seulement la légende, car retirer la légende seule ferait passer le faux panier pour un vrai. Les autres marques ne changent pas.
- Fichiers : `src/lib/brand/demo-app-preview.ts`, `src/routes/index.tsx`, test `src/components/home/__tests__/app-preview-demo-brand.test.ts`, note `docs/agent-notes/2026-12-14-ocrepe-demo-app-preview.md`.
- CI #627 (run 49304605187) : 2/2 verte.
- En local sur main `2059c6b8` : tsc, ESLint et Prettier passent; vitest complet, 406 tests passés et 14 ignorés; build `node-server`. Le rendu SSR des 9 routes d’ocrepe.ca et de www (`/`, `/menu`, `/offers`, `/locations`, `/track`, `/support`, `/gift-cards`, `/help`, `/faq`) répond 200, sans « contenu démo », « BMBD » ni « Bin Molle ». La maquette reste sur pipita.ca, ooeuf.ca et bmbd.ca.
- État : PR ouverte, non fusionnée. Le garde-fou de la session a refusé la fusion; elle attend le oui de Matt.

**Déjà corrigé sur main de BMBD.CA, pas encore en ligne :** les résidus BMBD de l’accueil, de /menu, /offers, /locations, /track, /support et /gift-cards. Main n’est pas déployé : le dernier passage applicatif, le CD #552 (run 49297518670), a échoué au contrôle « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret ».

**Contrôles des consignes de Matt sur ocrepe.ca, en ligne et sur main :**
- Langues EN | FR | ES visibles : oui.
- Politique de confidentialité : `/privacy.html` répond 200, en FR/EN, avec Pierre Lévesque et la Loi 25. Mais son titre est « MontrealHub · Bin Molle & Bin Dure », elle vise bmbd.ca, et le pied de page des marques n’y renvoie pas. `/privacy`, `/confidentialite` et `/terms` répondent 404.
- Bulle d’aide : absente. L’élément fixe en bas à droite, sur ordinateur, est le bouton « Commander en cueillette ».
- Fenêtre d’inscription avec rabais nouveau client : absente, et aucun montant n’est inscrit dans les notes O’Crêpe. Ne rien inventer.

**Ce qui reste, en gestes ou décisions de Matt :**
1. Fusionner BMBD.CA PR #77, ou autoriser sa fusion.
2. Configurer le secret `BMBD_COOLIFY_API_TOKEN` (token limité à l’application `td7hwku7bjyfq5gb82fotapc`) ou déployer dans Coolify, puis vérifier que `/healthz` d’ocrepe.ca et de www renvoie le nouveau SHA.
3. Trancher l’adresse NDG d’O’Crêpe. §10 et COMPANY-INFORMATION disent « O’Crêpe 6284 », le site affiche 6280 (cuisine NDG partagée). Cette adresse sert aussi au ramassage et à la répartition des livreurs, d’où l’absence de changement.
4. Faire valider par Pierre et Matt une politique Loi 25 qui couvre ocrepe.ca, puis ajouter le lien dans le pied de page des marques.
5. Donner le montant du rabais nouveau client pour la fenêtre d’inscription, et approuver la bulle d’aide sur le gabarit.
6. Décider du sort des PR #3 et #4 de ce dépôt, non servies et en brouillon; la #3 est en conflit et sa tête `6ac313b8` n’a aucune CI. Soit ocrepe.ca reste sur le gabarit BMBD, soit il bascule vers ce dépôt.

Aucun déploiement, courriel, achat, reset ni déconnexion. Avis « TERMINÉ — O’Crêpe » non envoyé : le site n’est pas finalisé.

## Addendum — 2026-12-15 23:30 HNE — Taktak (Claude, Sonnet 5.5), ÉCRAN 7, reprise de 23 h 14

Relu avant écriture : tête de `WORKLOG.md`, PR ouvertes #3, #4 et #5 (aucun commentaire, aucune nouvelle décision de Matt), BMBD.CA `docs/INSTRUCTIONS-MATT.md` (§1, §3, §4, §8, §10, §12), le journal Drive « 2026-12-15 — O’Crêpe — DÉBUT » (compte promohavana.ca@gmail.com) et ce handoff.

**Fait sur la PR #5 (branche `clone-pppmtl-2026-12-14`).**
- Clone pppmtl `a3fbf33e` appliqué : marque par défaut `ocrepe`, SITE_URL https://ocrepe.ca, ancien site déplacé dans `legacy-2026-12-14/`, COMPANY-INFORMATION.md et docs/ préservés. Poussé en commit normal `f03d221` (fast-forward depuis `de5f71d`, sans force, main intact).
- Deux défauts du script d’origine corrigés, détaillés dans `docs/CLONE-72-2026-12-14.md` : les étapes locations-72 étaient redondantes (la source les contient déjà et le script échouait sur son assert), et le glob d’exclusion des tests n’était pas entre apostrophes (le shell le développait et vitest n’exécutait que les tests legacy, donc la CI aurait échoué).
- CI « OCRÊPE CI (clone pppmtl) », run 49718174138, sur `f03d221` : verte, 2 jobs sur 2 (typecheck, lint, tests et build serveur; schéma PostgreSQL, isolation des locataires, commandes Clover durables et dispatch sur PostgreSQL). PR #5 : brouillon, mergeable, propre.
- En local avant le push : `bun install --frozen-lockfile`, tsc sans erreur, ESLint 0 erreur (21 avertissements), vitest 361 tests passés et 35 ignorés (PostgreSQL), build `node-server`. Serveur sur le port 3917 : `/healthz` renvoie `service=pppmtl`; 20 chemins testés dont 19 en 200 (`/terms.html` : 404); un seul téléphone, `+14509994999`; canonical et og:url `https://ocrepe.ca/` pour les hôtes ocrepe.ca et www.ocrepe.ca; robots.txt en Allow avec `Sitemap: https://ocrepe.ca/sitemap.xml`.

**En ligne, mesuré vers 23 h 28 HNE et revérifié à 23 h 35 HNE : rien n’a changé.** ocrepe.ca et www répondent 200; `/healthz` renvoie `service=bmbd`, commit `fea42c0d65ad962fe8734bd994b183201f8bbcb3`. DNS : ocrepe.ca, www.ocrepe.ca et coolify.takatak.ca → 209.145.49.63; on2go.ca → 31.220.96.134. BMBD.CA PR #77 (tête `ff2e8842`) est toujours ouverte d’après les références Git; main de BMBD.CA est maintenant `837ff343`. Le clone de ce dépôt n’est PAS en ligne; aucun déploiement n’a été fait.

**Écarts du clone avec les consignes documentées de Matt** : voir `BLOCKERS.md`, addendum du 2026-12-15 (C-1 à C-8). Aucun n’a été corrigé dans le code : la méthode de Matt est « clone exact », et ces points relèvent de lui (nom de marque, adresse, heures, texte).

**Non vérifié.** Les majorations de §4 (retrait +15 %, livraison +20 %) : aucune constante trouvée dans le code, les prix affichés viennent du catalogue Clover; seul `DELIVERY_FEE_CENTS = 500` est confirmé. Aucune commande Clover n’a été passée, aucun secret n’est configuré ici.

**Prochaine action exacte.**
1. Matt ou Taktak fusionnent la PR #5. Son texte dit « CI verte seulement → merge pré-approuvé » et la CI est verte; cette session ne l’a pas fusionnée faute d’ordre explicite.
2. Créer l’application Coolify d’OCREPE.CA depuis le `Dockerfile` (SOURCE_COMMIT = SHA de main) et PostgreSQL auto-hébergé sur Coolify. Variables d’environnement : les noms sont dans `.env.example` (DATABASE_URL, PPP_TENANT_ID, CLOVER_*, PPP_ORDER_ACCESS_SECRET, PPP_ADMIN_*, etc.); les valeurs ne vont jamais dans Git. Il n’y a pas de jeton Coolify dans cette session.
3. Déplacer ocrepe.ca et www.ocrepe.ca de l’application BMBD vers la nouvelle, puis vérifier en ligne que `/healthz` renvoie `service=pppmtl` au SHA déployé, et passer une commande Clover (On2GO.CA) de bout en bout.
4. Matt tranche les écarts C-1 à C-8, puis le sort des PR #3 et #4, remplacées par la #5.
5. Tant que 1 à 3 ne sont pas faits, le site servi reste celui de BMBD.CA (addendum du 14 décembre ci-dessus; BMBD.CA PR #77).

**Horodatage corrigé (23 h 37 HNE).** La première version de cet addendum (commit `d1aa90e`, poussé à 23 h 30 HNE) portait l’heure 23 h 55 et des heures de mesure entre 23 h 40 et 23 h 50, en avance sur l’horloge; les heures ci-dessus sont les réelles.

Aucun déploiement, fusion, courriel, achat, reset, déconnexion, ajout de compte ni envoi externe. Avis « TERMINÉ — O’Crêpe » non envoyé : le site n’est pas finalisé, et cette rotation interdit tout courriel.

— Taktak (Claude)

## Addendum — 2026-12-16 04:32 HNE — Taktak (Claude, Sonnet 5.5), ÉCRAN 7, reprise de 04 h 25

Relu avant d’agir (04 h 25 HNE, après la pause) : tête de `WORKLOG.md`, PR #3, #4 et #5 (aucun nouveau commentaire de Matt, aucune notification en attente), main d’OCREPE.CA (`1cc9985`, intact), BMBD.CA (main `837ff343`, PR #77 toujours ouverte d’après les références Git). Rien n’avait changé pendant la pause.

**Nouveau et vérifié.**
- Les étapes du `Dockerfile` ont été rejouées hors Docker, dans un dossier neuf, sur le SHA exact de la tête de cette branche (`6a840f9921d2fd004ab9b4892798e6b8cc8f794c`) : `git fetch --depth=1 origin <SHA>` puis `git checkout`; ensuite, avec `NODE_ENV=production NITRO_PRESET=node-server`, `bun install --frozen-lockfile` (451 paquets) et `bun run build`. Tout a réussi. Puis `node .output/server/index.mjs` sur le port 3917 : `/healthz` a renvoyé `{"status":"ok","service":"pppmtl","commit":"6a840f9921d2fd004ab9b4892798e6b8cc8f794c"}`; `GET /` avec l’hôte ocrepe.ca : 200, titre « OCRÊPE : crêpes à NDG, ouvert tard | Commander », un seul téléphone (`+14509994999`), canonical `https://ocrepe.ca/`. Le serveur de test (PID 874, démarré par cette session) est arrêté et le port est libre.
- Limite : `docker build` n’a PAS été exécuté (aucun démon Docker dans ce bac à sable); les étapes `apt-get` et `npm install -g bun` de l’image ne sont pas rejouées. Rien de ceci n’est en ligne.
- CI de la tête `6a840f9` : run 49719697836 (pull_request), verte. PR #5 : brouillon, mergeable, propre, non fusionnée.
- Horodatages en avance sur l’horloge corrigés : branche de la PR #3 (commit `5155054`, notes seulement, poussé en fast-forward, CI run 49764296400 verte, 2 jobs sur 2) et commentaire de la PR #5.

**En ligne, mesuré à 04 h 25 HNE : inchangé.** ocrepe.ca répond 200; `/healthz` renvoie `service=bmbd`, commit `fea42c0d65ad962fe8734bd994b183201f8bbcb3`. Le clone de ce dépôt n’est PAS en ligne.

**Attention avant tout déploiement.** `main` (`1cc9985`) n’a ni `Dockerfile`, ni `src/config/brands.ts`, ni route `healthz` : c’est encore l’ancien site. Le `Dockerfile` de cette branche clone `main` quand `SOURCE_COMMIT` est absent. Tant que la PR #5 n’est pas fusionnée, construire avec `SOURCE_COMMIT` = SHA de 40 caractères de la branche (jamais sans); après la fusion, donner le SHA de `main`.

**Prochaine action exacte : inchangée**, points 1 à 5 de l’addendum du 2026-12-15 ci-dessus. Toujours non vérifié : les majorations de §4, une commande Clover de bout en bout, PostgreSQL de production, les secrets (aucun configuré ici) et un jeton Coolify (aucun dans cette session).

Aucun déploiement, fusion, courriel, achat, reset, changement DNS ou de compte, ni envoi externe. « TAKTAK_DONE OCREPE » NON écrit : le site n’est pas en ligne.

— Taktak (Claude)

## Addendum — 2026-12-16 09:35 HNE — Taktak (Claude, Sonnet 5.5), ÉCRAN 7, reprise de 09 h 31

Relu après la pause (09 h 31 HNE) : un autre agent (ÉCRAN 5, Claude Opus) a travaillé entre 08 h 08 et 08 h 12 HNE sur la voie BMBD.CA #77. Il a posté deux commentaires sur cette PR (7771727986, CLAIM; 7771788874, DONE) et poussé UN commit de documentation sur `main` : `00e3cb9`, qui ajoute le fichier `docs/LIVE-STATUS-2026-12-16.md` (état en ligne vérifié, BMBD.CA #77 mise à jour sur `cbeecd5b` avec la tête `ae9e5e5a`, liste de ce qui revient à Matt). Il n’a touché ni cette branche ni les fichiers de notes de `main`. Ses constats concordent avec ceux de ce handoff : aucun conflit, aucune fusion, aucun déploiement.

**Ce qui change pour cette branche.** `main` n’est plus `1cc9985` mais `00e3cb9`, un seul commit de documentation. Preuve locale à 09 h 34 HNE : la base commune est `1cc9985`; le seul fichier changé sur `main` depuis est ce fichier neuf, absent de cette branche; `git merge-tree` de la tête `248aa5f` avec `00e3cb9` se termine sans conflit (code de sortie 0), et l’arbre résultant contient le `Dockerfile`, `src/config/brands.ts` et le fichier neuf. GitHub indique aussi mergeable et propre. Ce que ce handoff dit de `main` avant la fusion (ni `Dockerfile` ni code pppmtl) reste vrai.

**En ligne, mesuré à 09 h 31 HNE : inchangé.** ocrepe.ca et www répondent 200; `/healthz` renvoie `service=bmbd`, commit `fea42c0d65ad962fe8734bd994b183201f8bbcb3`; DNS inchangé. Le clone de ce dépôt n’est PAS en ligne.

**Décision qui revient à Matt.** Choisir la voie du site : garder ocrepe.ca sur BMBD.CA (fusion de BMBD.CA #77, puis déploiement Coolify) ou basculer vers cette PR #5 (voir « Prochaine action exacte » ci-dessus et `docs/LIVE-STATUS-2026-12-16.md` sur `main`, point 6). Cette session n’a pas fusionné la PR #5, qui est restée en brouillon, et n’a rien touché à BMBD.CA.

**Prochaine action exacte : inchangée**, points 1 à 5 de l’addendum du 2026-12-15 ci-dessus. Toujours non vérifié : les majorations de §4, une commande Clover de bout en bout, PostgreSQL de production, les secrets (aucun configuré ici) et un jeton Coolify (aucun dans cette session).

Notes Drive : DÉBUT de cette reprise écrit à 09 h 34; l’ancienne note FIN du 2026-12-15 (heures fausses) est renommée « REMPLACÉE » (09 h 34) au profit de « FIN (corrigé) », créée à 04 h 36.

Aucun déploiement, fusion, courriel, achat, reset, changement DNS ou de compte, ni envoi externe. « TAKTAK_DONE OCREPE » NON écrit : le site n’est pas en ligne.

— Taktak (Claude)
