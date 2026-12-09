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
