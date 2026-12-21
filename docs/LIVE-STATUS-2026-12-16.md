# OCREPE — état en ligne vérifié — 16 décembre 2026, 08 h 10 HNE

Signé Claude (Opus), ÉCRAN 5, relance « CONTINUE / FINALISATION » de 08 h 04. Aucun courriel, achat, reset, déconnexion, publication ni déploiement. Aucune fusion.

Ce fichier est neuf. `WORKLOG.md`, `BLOCKERS.md` et `docs/AGENT_HANDOFF.md` de main ne sont pas modifiés, pour que la PR #5 (ÉCRAN 7) reste fusionnable sans conflit. Ses notes sont sur la branche `clone-pppmtl-2026-12-14`.

## Relu avant d'agir

- OCREPE.CA : PR #3, #4 et #5, avec les notes ÉCRAN 7 du 16 décembre à 04 h 32 sur `clone-pppmtl-2026-12-14`; main `1cc9985`.
- BMBD.CA : main `cbeecd5b`, issue #20, PR #77.
- Drive : le journal O’Crêpe, ma note du 14 décembre et la note d’approbations de Taktak du 15 décembre à 02 h 05.
- Aucun verrou actif. ÉCRAN 7 a marqué sa reprise « terminée ». CLAIM : PR #5, commentaire 7771727986.

## En ligne (mesuré de 13:04 à 13:08 UTC)

- `ocrepe.ca` et `www.ocrepe.ca` : `/healthz` = `service=bmbd`, `commit=fea42c0d65ad962fe8734bd994b183201f8bbcb3`. C’est le commit de BMBD.CA du 14 décembre à 23:45 UTC (alias on2go et 72 emplacements). Il remplace `2d547be0`.
- 14 routes répondent 200 : `/`, `/menu`, `/offers`, `/locations`, `/track`, `/support`, `/gift-cards`, `/help`, `/faq`, `/order`, `/about`, `/privacy.html`, `/sitemap.xml`, `/llms.txt`. `/terms.html` répond 404.
- Corrigé en ligne depuis le 14 décembre : il n’y a plus aucun « BMBD » ni « Bin Molle » sur les pages O’Crêpe, sauf dans `/privacy.html`.
- Heures : 11 h à 23 h aux deux succursales sur toutes les pages, conformes à INSTRUCTIONS-MATT §10.
- `/locations` affiche aussi les 72 emplacements de centres commerciaux (BMBD.CA PR #78, approuvé par Matt selon la note du 15 décembre).
- Restent en ligne :
  - la maquette « Aperçu de l’app web · contenu démo » sur l’accueil;
  - NDG au 6280 Av Somerled;
  - `/privacy.html` au nom de MontrealHub et de Bin Molle & Bin Dure;
  - `/terms.html` en 404;
  - « restaurant fast food » dans `/llms.txt`.

## BMBD.CA PR #77 : prête à fusionner

- Branche mise à jour sur main `cbeecd5b` : tête `ae9e5e5acd3567a4f30f7a20da3888716f812d88`. Main a été fusionné dans la branche, sans réécriture.
- CI #679 (run 49803822377) : verte 2/2. Mergeable, propre.
- Vérifié en local sur `ae9e5e5a` :
  - tsc sans erreur, ESLint sans erreur sur les fichiers touchés;
  - vitest : 424 tests passés et 14 ignorés, sur 59 fichiers;
  - build `node-server`; `/healthz` local = `ae9e5e5a`;
  - rendu SSR de 11 routes sur `ocrepe.ca` et `www.ocrepe.ca` : tout en 200, zéro « contenu démo », zéro « BMBD », zéro « Bin Molle », heures de 11 h à 23 h;
  - `pipita.ca`, `ooeuf.ca` et `bmbd.ca` gardent la maquette.
- La fusion ne déploie rien d’elle-même. Le CD échoue toujours à « Check Coolify deployment credential » (run #598, 15 décembre, 12:56 UTC). `fea42c0d` a été mis en ligne en dehors du CD.

## Voie clone (OCREPE.CA PR #5, ÉCRAN 7)

- Le clone pppmtl ne contient pas la maquette démo. Si ocrepe.ca bascule vers ce dépôt, il n’y a rien à retirer de ce côté.
- Cette session n’a pas touché la PR #5.

## Restant exact : décisions ou gestes de Matt seulement

1. Fusionner BMBD.CA PR #77, prête et verte sur le main actuel.
2. Déployer BMBD.CA dans Coolify (application `td7hwku7bjyfq5gb82fotapc`, comme pour `fea42c0d`) ou configurer le secret `BMBD_COOLIFY_API_TOKEN`. Vérifier ensuite que `/healthz` d’ocrepe.ca et de www renvoie le nouveau SHA et que « contenu démo » a disparu.
3. Trancher l’adresse NDG d’O’Crêpe : 6284 selon §10, 6280 affiché. C’est aussi l’adresse de ramassage.
4. Faire valider par Pierre et Matt une politique Loi 25 propre à ocrepe.ca, avec un lien en pied de page, et régler `/terms.html`.
5. Donner le montant du rabais nouveau client pour la fenêtre d’inscription, et approuver la bulle d’aide.
6. Choisir la voie du site :
   - garder ocrepe.ca sur BMBD.CA;
   - ou basculer vers OCREPE.CA PR #5 : fusion, application Coolify avec PostgreSQL et secrets, déplacement du domaine, arbitrage de C-1 à C-8, et sort des PR #3 et #4.
7. Le libellé « fast food » : `/llms.txt` en ligne et h1 du clone (C-2).
