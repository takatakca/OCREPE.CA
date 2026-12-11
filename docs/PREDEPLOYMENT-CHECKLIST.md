# O’Crêpe — pre-deployment and access checklist

**Purpose:** prepare a safe production release without performing a deployment from this session.  
**Current disposition:** BLOCKED — production application/runtime and merchant workflows are not certified.

## 1. Repository and build contract

- Repository: `takatakca/OCREPE.CA`; default branch: `main`.
- Application: Vite + React + TypeScript; static build output: `dist/`.
- This branch adds static route documents for French and English. The static host must serve `dist/` as the document root and preserve generated HTML entry points.
- CI is verify-only: Node 22, `npm ci`, `npm test`, `npm run build`. It does **not** deploy.
- No WordPress, MongoDB, database service, login, online payment, or order-processing backend is part of this application.
- Never deploy directly from a chat session. Use the owner-approved release process after the checks below.

## 2. VPS / Contabo / Coolify — missing proof

**Known from project notes:** Contabo confirmed infrastructure recovery and SSH/VNC reachability for the affected VPS in November 2026. That confirmation does not certify application files, Docker volumes, environment configuration, reverse proxy, DNS routing, TLS renewal, or the O’Crêpe service. Project instructions require application integrity and Coolify to be checked before a production release.

**Required from the VPS owner / authorized operator. Do not paste passwords, private keys, recovery codes, or .env contents into chat or GitHub.**

1. Confirm the VPS and Coolify instance that host O’Crêpe; provide an approved read-only/operator session through a secure channel.
2. Confirm the last known-good backup date and restore point; verify the restored application files and persistent volumes.
3. In Coolify, identify the O’Crêpe resource, repository, branch, build pack, build command, output directory (`dist/`), published domains, exposed port/static server, and current deployment commit.
4. Verify service health without restarting, deleting, pruning, resetting, or redeploying anything.
5. Verify DNS A/AAAA/CNAME, apex/www policy, TLS certificate validity/renewal, and reverse-proxy routing. Record observations, not secrets.
6. Confirm the target serves generated routes such as `/en/index.html`, `/menu/index.html`, and `/en/locations/index.html`. Test rewrites/fallback only after confirming they do not replace the generated canonical documents.
7. Obtain explicit release approval from the project owner after these checks. Keep the current production release intact until the replacement passes smoke tests and rollback is documented.

## 3. DoorDash — merchant verification required

The authorized merchant operator must confirm:
- Correct merchant account/organization and store ID for O’Crêpe.
- Whether the public Pizzeria-labelled listing is an intentionally shared-kitchen catalogue, a deliberate mixed menu, or an incorrect association.
- Legal/store display name, branch address, customer-facing category, hours, catalogue mapping, prices, item options, photos, and review association.
- The correct public destination URL per branch after it is checked in the merchant console and confirmed to open the intended branch.

Apply changes only in the authorized merchant console after owner confirmation. Do not modify the public listing based only on search results. No DoorDash edits were made.

## 4. Clover — no-order validation required

The authorized merchant/operator must:
- Confirm the Clover merchant/store identifier maps to the canonical O’Crêpe branch. The observed public URL ends in `/online-ordering/6280`, while the project master records NDG as 6284 av. Somerled; resolve this before linking it.
- Provide an approved non-transactional preview or merchant test context, with no live charge and no real order submission.
- Verify menu, modifiers, pickup/delivery availability, tax and fee display, cart arithmetic, and the test confirmation route. Stop before any live order/payment action.
- Confirm the exact public URL and whether it supports pickup, delivery, or both.

Until approved and tested, `ORDER_LINKS` must remain `null`.

## 5. Google Drive — administrator access blocker

- Plugin discovery currently reports Google Drive `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`.
- The project Drive journal cannot be read or updated by this session. Do not bypass the administrator restriction.
- Workspace administrator must enable the Google Drive connector for the working account/session and grant the correct folder/document permissions.
- After access is available, re-read the brand folder's canonical menu, graphics, operating hours, and project journal. Confirm the exact journal document and append the dated status; do not create a competing master.

## 6. Owner confirmations still required

- Confirm canonical NDG address and opening hours against the conflict between project master and third-party listings.
- Confirm Saint-Léonard opening hours.
- Confirm the waffle's correct counter price and platform price policy.
- Confirm the Bol Choix du Chef promotion only if it is still intended.
- Confirm whether Hochelaga remains inactive; do not publish it unless explicitly reactivated and its postcode is resolved.
- Confirm the English copy. This branch provides English interface/page copy; master-catalogue product names, categories, options, and descriptions remain French pending an approved bilingual catalogue.

## 7. Release and post-release acceptance

After code review, owner approvals, VPS/Coolify integrity verification, and explicit deployment authorization:
1. Run CI and require all tests/build to pass.
2. Deploy through the approved Coolify release path; do not replace persistent data or change environment secrets.
3. Check apex, www canonical redirect, FR and EN home and every section route, titles/descriptions/canonical/hreflang/JSON-LD, robots, and sitemap.
4. Run PageSpeed/Lighthouse desktop and mobile and manual 360px / 390px / tablet checks; verify keyboard focus, contrast, semantics, and zoom.
5. Verify visible branch data and no-online-order copy; validate DoorDash/Clover only with approved merchant test access.
6. Confirm rollback path and record deployment ID/commit in WORKLOG.
7. Call the project 100% LIVE only when the deployed commit is served on the domain, all required flows/data are verified, and no P0 remains open.

**No deployment, merchant edits, real order, payment, reset, or email is authorized by this checklist.**


## 8. Dernier état de validation de la branche — 2026-12-11

- GitHub Actions Catalogue CI run #64 (48724496038), commit 4ac2f8b1922ae2388d9ad441293addb5b026038d : succès complet.
- Étapes vérifiées : npm ci, npm test (21 tests), npm run build, npm run verify:build.
- verify:build inspecte les 10 documents statiques FR/EN construits, leurs lang/canonical/Open Graph/hreflang/JSON-LD, les deux seuls emplacements canoniques, robots et sitemap.
- Ce résultat valide le bundle produit sur la branche; il ne valide ni le VPS/Coolify ni le site public. Le retest public apex + www renvoie encore la page « Notre nouveau site arrive bientôt ».
- La branche n'est pas fusionnée et aucun déploiement n'a été fait. Le statut LIVE reste bloqué par les sections 2 à 6.
