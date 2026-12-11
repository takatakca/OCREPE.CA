# O'Crêpe

**O'Crêpe** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information complète de la compagnie et la liste des 18 franchises.

| Élément | Information |
|---|---|
| Marque | O'Crêpe |
| Domaine | ocrepe.ca |
| Courriel de marque | ocrepe.ca@gmail.com |
| Téléphone | +1 450-999-4999 |
| Heures canoniques | 11:00 – 23:00, tous les jours |
| NDG | 6284 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Nom public | Groupe TAKATAK |

**Hochelaga — non publié comme emplacement actif du site.** L'historique WORKLOG du 2026-12-07 rapporte l'ordre de Matt de le retirer de la configuration. Son statut (pause ou fermeture) reste à confirmer et le code postal est contradictoire entre les documents. Ne pas le réintroduire ni publier son code postal sans confirmation de Matt. Voir [BLOCKERS.md](BLOCKERS.md) B-1 et B-3.

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Développement

Site statique : Vite + React + TypeScript (aucune base de données, aucun WordPress).

```bash
npm install
npm run dev        # serveur local
npm test           # garde-fous : données canoniques, prix du catalogue v3, règles du groupe
npm run build      # sortie dans dist/ — NE PAS déployer sans l'oui de Matt et restauration de l'hébergement
```

État, décisions et blocages : [`docs/AGENT_HANDOFF.md`](docs/AGENT_HANDOFF.md) · [`BLOCKERS.md`](BLOCKERS.md) · [`WORKLOG.md`](WORKLOG.md).


## Langues, routes et SEO statique

La branche de travail FR/EN génère des pages statiques sous dist/ :

- Français : /, /menu/, /emplacements/, /commander/, /mentions-legales/
- English : /en/, /en/menu/, /en/locations/, /en/order/, /en/legal-notice/

Le build génère des titres/descriptions localisés, canonical, hreflang, Open Graph et JSON-LD, avec public/robots.txt et public/sitemap.xml. L'interface anglaise n'altère pas le catalogue maître : noms/catégories/descriptions de produits restent en français tant qu'une version approuvée n'est pas fournie. Les liens de commande restent désactivés et le site ne traite aucun panier/paiement.

**Important :** le workflow GitHub Actions Catalogue CI vérifie seulement npm ci, npm test et npm run build; il ne déploie rien. Ne pas déployer sans contrôle du VPS/Coolify, confirmation des données commerciales, validation des destinations de commande et autorisation explicite du propriétaire.


Le workflow de validation inclut aussi npm run verify:build après npm run build. Ce contrôle inspecte les 10 pages statiques générées, leurs métadonnées de langue/canonical/hreflang/JSON-LD ainsi que les fichiers robots et sitemap. Il ne réalise aucun déploiement.
