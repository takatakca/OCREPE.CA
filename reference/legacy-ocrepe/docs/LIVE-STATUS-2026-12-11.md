# O'Crêpe — live status and continuation report

**Date:** 2026-12-11 (America/Toronto)  
**Status:** PARTIAL — NOT LIVE-CERTIFIED; no deployment performed.  
**Scope:** Read project instructions, public live pages, current source tree, and existing blocker/worklog notes. No email, order, purchase, payment, secret inspection, account login, deletion, reset, or external permission change.

## Executive decision

The repository contains a Vite + React + TypeScript brand website, but the public root still renders the transitional "Notre nouveau site arrive bientôt" landing page and links to ON2GO. The current CI workflow only runs npm ci, npm test, and npm run build; it has no deployment step. A successful build or CI run therefore does not prove that the application is deployed or healthy in production.

**Do not announce TERMINÉ or 100% LIVE.** The project has unresolved commercial source-of-truth conflicts, no verified merchant sandbox for Clover, unresolved DoorDash merchant identity/catalogue, no verified application integrity/Coolify access after host restoration, no approved Canva exports, and Google Drive is inaccessible because its connector is DISABLED_BY_ADMIN / NOT_AVAILABLE.

## Project instructions reread

- README.md, BLOCKERS.md, WORKLOG.md, COMPANY-INFORMATION.md v3, docs/AGENT_HANDOFF.md, GitHub issue #1, and the current source tree were reviewed before continuation.
- Issue #1 explicitly says build in the repository only and do not deploy until hosting restoration. The project handoff further requires verification of application integrity and Coolify before any production release.
- Current GitHub workflow .github/workflows/catalogue-ci.yml is a verify-only pipeline: checkout, Node 22 setup, npm ci, npm test, npm run build. It does not deploy.
- The most recent run recorded in the existing WORKLOG is Catalogue CI run 48320152688 on commit aa3189f9f2368bb9f1dd06742b41c424f470c1b4, completed successfully. This was not a fresh production deployment test in this continuation.
- Google Drive plugin discovery returned DISABLED_BY_ADMIN, NOT_AVAILABLE, installed=false. There is no Drive connector action available in this session. Drive content was not read and Drive notes were not written; no attempt was made to bypass the administrator restriction.

## Live checks — 2026-12-11

| Surface | Observation | Assessment |
|---|---|---|
| https://ocrepe.ca/ | OCRÊPE page with "Crêpes, gaufres et desserts — Montréal", "Notre nouveau site arrive bientôt", and external menu/order CTA to ON2GO | Public placeholder remains; first-party site not live |
| http://ocrepe.ca/ | Retrieval lands on HTTPS | Redirect observed; exact HTTP code/headers not exposed |
| https://www.ocrepe.ca/ | Retrieval did not provide a stable readable response in this pass | Unverified; do not infer host failure |
| ON2GO OCRÊPE | Shows two locations, menu items/prices, NDG order CTA to Clover; page says data is a snapshot dated 2026-12-10 and should be confirmed | Useful public listing, not authoritative confirmation |
| Clover /online-ordering/6280 | Public retrieval returns "You need to enable JavaScript to run this app" | Items, modifiers, cart, pickup/delivery, taxes, and checkout not inspectable; no order attempted |
| DoorDash OCRÊPE listing | Category Pizzeria; broad catalogue (pizza, chicken, Lebanese, salads, pasta, etc.), menu hours 11:00–22:40, crepe displayed at $12, rating 3.5 (10+) | Strong identity/catalogue anomaly to verify in merchant console; do not edit or declare misattribution without merchant evidence |
| robots.txt, sitemap.xml | Direct web retrieval did not provide a readable response | Not independently verified; repository has public/robots.txt, no sitemap file in the current source tree |

## P0 — status and required resolution

### P0-1 — First-party storefront
- **Status: BLOCKED / NOT LIVE.**
- The current application source exists in the repository (Home, Menu, Locations, Order, Legal, responsive CSS, JSON-LD), but public ocrepe.ca still serves the coming-soon page.
- The repository contains no deployment job. Do not invent a deployment route or claim that a build changed the public domain.
- Next: verify the restored VPS application, Coolify service, domain routing, web server, and release artifact with the owner-controlled host access; deploy only under the project authorization and after backup/application-integrity checks.

### P0-2 — Menu prices and branch hours
- **Status: BLOCKED / owner decision required.**
- Canonical repository values remain: NDG **6284 av. Somerled, Montréal QC H3X 2B6**; Saint-Léonard **5839 rue Jean-Talon E, Montréal QC H1S 1M4**; current O'Crêpe hours **11:00–23:00 daily**. Hochelaga is not an active site location and must remain unpublished.
- Public ON2GO snapshot currently shows NDG at **6280 av. Somerled**, **16:00–03:00**, Saint-Léonard **09:00–21:00**, and a counter-price waffle at **$9.63**.
- Public PPP brand page shows NDG at **6280**, **16:00–03:00**, Saint-Léonard **11:00–23:00**, and waffle at **$13.00**.
- The price difference may reflect branch/channel pricing, but there is no confirmed policy proving that. The public listings also state platform prices may differ from counter prices. **Do not edit the canonical catalogue or branch data based on these conflicting third-party snapshots.**
- Existing catalogue v3 has two flagged non-publishable prices: Poutine Steak and (2) FROMAGE FETA; the Bol Choix du Chef −50% promotion remains unresolved. Keep review flags and no discount application.
- Required: Matt confirms official branch address/hours, the waffle's actual counter price and platform-specific pricing policy, and any status change for a branch. Confirm Hochelaga only if explicitly reactivated; do not publish its disputed postal code.

### P0-3 — DoorDash merchant identity and catalogue
- **Status: BLOCKED / merchant console confirmation required.**
- Current public listing is categorized Pizzeria and contains a cross-category catalogue far broader than OCRÊPE's public crepe/dessert menu. It includes an old review referring to Montréal-Nord/ON2GO; this increases suspicion but is not conclusive evidence of a wrong merchant account.
- Required: inspect the actual merchant/store ID, legal/business display identity, branch address, account ownership, catalogue mapping, category, opening hours, prices, and reviews in the authorized merchant console. Correct only with clear proof and owner approval. No merchant console was available in this pass.

### P0-4 — Clover non-purchase journey
- **Status: BLOCKED / not certified.**
- Public Clover page requires JavaScript in the available retrieval environment. The URL is tied to store number 6280, which may correspond to a 6280 address, while repository-canonical O'Crêpe NDG is 6284. Do not activate ORDER_LINKS; both DoorDash and Uber links remain null.
- Required: resolve branch identity and obtain an authorized merchant sandbox/test context; verify menu/options/prices, service method, taxes/fees, cart and test confirmation without a real charge. No actual order/cart submission or payment occurred.

## P1 — content and conversion
- The repository contains 198 catalogue entries and search/category navigation. Two price-review flags remain non-publishable.
- Official Canva banner/product exports are still missing; do not fabricate brand assets or use unapproved imagery.
- The source currently supports French only; no approved English/Spanish copy was found in the project master notes. Do not machine-publish unapproved translations as final copy.
- First-party Home/Locations/Menu/Order pages exist in source; the public domain does not currently serve them.
- No authenticated delivery or pickup channel has been verified by branch. Keep the order page honest: phone/counter pickup and no claimed online order where links remain null.
- Complete accurate product descriptions, options, allergens, formats, and photography only from approved catalogue/brand material. Do not invent toppings or availability.

## P2 — technical SEO, mobile, accessibility, measurement
- Source injects title, description, canonical URL, Open Graph basics and JSON-LD Organization/Restaurant entities from the canonical configuration.
- public/robots.txt exists in the repository; its live serving was not confirmed. No sitemap is present in the current source tree; publish one once production routes are finalized.
- No English route/hreflang is present. Use distinct approved FR/EN routes before adding hreflang.
- Apex HTTP→HTTPS redirect was observed but exact redirect code and response headers were not exposed. Apex/www canonicalization, DNS records, TLS issuer/chain/expiry, live robots/sitemap, Search Console and raw response metadata remain unverified.
- No valid Lighthouse/PageSpeed or field Core Web Vitals report was obtained. No physical 360px/390px/tablet, keyboard, screen-reader, zoom, or touch test was performed. These items remain **unverified**, not passed or failed.
- Next: run mobile/desktop PageSpeed and manual accessibility/responsive tests after the application is actually deployed; measure the whole chain including ON2GO/Clover.

## Non-actions and safety
- No order, cart submission, purchase, payment, reservation, secret inspection, account logout, deletion, reset, deployment, email preparation or email sending occurred.
- No production data, prices, hours, location, DoorDash identity, or order link was changed.
- Hochelaga remains excluded; ORDER_LINKS remains null.
- No Google Drive read/write was possible because the connector is administratively disabled.

## Exact next actions to unblock 100% LIVE
1. Matt confirms NDG address and hours, Saint-Léonard hours, waffle counter/platform prices, Bol promotion, and whether Hochelaga remains excluded.
2. Owner/merchant operator confirms DoorDash account/store identity, branch, catalogue and public details; apply changes only in the authoritative merchant console.
3. Owner provides approved Clover test merchant/sandbox context and confirms the branch/store ID; validate a no-charge test journey only.
4. Host owner provides controlled access to the restored VPS/Coolify or a verified deployment operator; first confirm application/files/database integrity, current service state, backups, domain mapping and logs. Do not reset or replace server contents.
5. Obtain final Canva exports and approved translations/brand wording.
6. Workspace administrator enables Google Drive connector for this session so the Drive project journal can be read and updated.
7. Only after those blockers are cleared: release through the approved deployment path, run live smoke checks, PageSpeed, mobile/accessibility and channel-specific QA, then update the completion status.

**Disposition: PARTIAL — NOT 100% LIVE. No completion email.**


## Synchronisation documentaire et revalidation — 2026-12-11 09:06 HNE

- Cette branche reprend les trois mises à jour documentaires plus récentes de main (commits 0fc377f, 11fb130 et 7cd6b1f) dans WORKLOG.md, BLOCKERS.md et docs/LIVE-STATUS-2026-12-11.md, tout en conservant les ajouts FR/EN déjà réalisés.
- Les contrôles Catalogue CI #69 (48724614866, push) et #70 (48724641573, PR) sont terminés success; npm ci, 21/21 tests, build et verify:build sont tous verts sur la tête 77f619cc observée avant synchronisation. Une nouvelle CI est attendue pour les commits documentaires de synchronisation.
- Retest public : apex affiche encore la page d'attente; www, robots.txt et sitemap.xml n'ont pas pu être lus par l'outil Web. Ce build reste non LIVE.
- Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun journal Drive n'a été lu ou modifié. VPS/Coolify, DoorDash Merchant, Clover preview, confirmations commerciales et exports Canva demeurent les blocages listés dans docs/PREDEPLOYMENT-CHECKLIST.md.
- Aucun merge, déploiement, achat, commande, paiement, email, reset ni suppression.


## Addendum final — 2026-12-11 09:12 HNE — branche synchronisée, non LIVE

- La PR #4 a été synchronisée avec le main actuel par commit Git normal `7bb807aab8c38ac31e83b79b8b1effa587e359af` (parents : ancienne tête de branche `9658419` et main `7cd6b1f`). Aucun reset ni rebase forcé. La branche est maintenant à jour : `main...branche` = 41 commits d'avance, 0 en retard; merge base = main. État GitHub PR : open, draft, non fusionnée, `mergeable=true`, `mergeable_state=clean`.
- CI sur le commit de synchronisation : Catalogue CI #71 (48799533635, push) et #72 (48799543240, pull_request) tous deux success. Chaque job a achevé npm ci, npm test (21/21), npm run build et npm run verify:build.
- Retest public : `https://ocrepe.ca/` affiche encore « Notre nouveau site arrive bientôt » avec un renvoi ON2GO. Le navigateur n'a pas pu lire `www.ocrepe.ca`, `/robots.txt` ni `/sitemap.xml`; ces éléments restent non vérifiés.
- Google Drive : découverte actuelle = DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Impossible de lire ou écrire le journal; Workspace admin requis.
- Restent pour 100% LIVE : accès vérifié et contrôle d'intégrité/backup/rollback VPS-Coolify; autorisation explicite de release; confirmations Matt sur données commerciales; accès marchand pour DoorDash et Clover preview sans transaction; exports Canva approuvés et contenu produit bilingue validé; après déploiement, tests desktop/mobile/accessibilité/PageSpeed, DNS/TLS/canonical, robots/sitemap live et parcours de commande certifié.
- Aucune commande, transaction, achat, paiement, modification des prix/adresses/horaires, activation de lien de commande, email, suppression, reset ou déploiement.

**Décision : PARTIEL — code et pipeline validés, PR proprement fusionnable mais encore en brouillon; production non LIVE.**
