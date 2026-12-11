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


## Addendum — 2026-12-11 00:59 HNE — préparation FR/EN, sans déploiement

La branche feat/bilingual-storefront-seo-2026-12-11 a préparé une vitrine FR/EN, les dix routes statiques, des métadonnées par page et langue, hreflang, Open Graph, JSON-LD, robots et sitemap. PR #4 est ouverte en brouillon vers main : https://github.com/takatakca/OCREPE.CA/pull/4. Elle n'est pas fusionnée.

**Validation dépôt :** GitHub Actions run #69 (48724614866) sur commit 77f619cc76248c111cb92e88197e0afbb014670e : npm ci, npm test 21/21, npm run build et npm run verify:build terminés avec succès. La vérification du bundle confirme dix documents statiques, leurs canonicals/langues/hreflang/JSON-LD, robots.txt et sitemap.xml. Le run de vérification PR #70 est encore en cours au moment de la note.

**Validation production :** retest Web du 2026-12-11 sur https://ocrepe.ca/ et https://www.ocrepe.ca/ : les deux continuent d'afficher « Notre nouveau site arrive bientôt » avec renvoi ON2GO. Les versions live de robots.txt et sitemap.xml ne sont pas accessibles par l'outil Web utilisé; ne pas affirmer qu'elles sont publiées. Le code de la branche n'est donc pas LIVE.

Les blocages P0 restent : vérifier VPS/Contabo/Coolify et l'intégrité applicative avant tout déploiement; confirmer données d'adresse/heures/prix par Matt; confirmer compte/catalogue DoorDash depuis le Merchant Portal; résoudre identité Clover 6280 vs adresse canonique 6284 et obtenir un aperçu marchand sans commande ni paiement. B-10 Drive reste bloqué administrativement : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; journal Google Drive non lu ni écrit. Aucun email, merge, déploiement, commande, paiement, reset ou suppression.

**Décision : PARTIEL — code de branche validé par CI, site public non déployé. Ne pas envoyer TERMINÉ.**
