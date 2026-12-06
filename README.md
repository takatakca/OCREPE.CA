# O'Crêpe

**O'Crêpe** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information complète de la compagnie et la liste des 18 franchises.

| Élément | Information |
|---|---|
| Marque | O'Crêpe |
| Domaine | ocrepe.ca |
| Courriel de marque | ocrepe.ca@gmail.com |
| Téléphone | +1 450-999-4999 |
| Heures | 11:00 – 23:00, tous les jours |
| NDG | 6284 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Hochelaga | 3583 rue Sainte-Catherine E, Montréal QC H1W 3E4 |
| Nom public | Groupe TAKATAK |

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Développement

Site statique : Vite + React + TypeScript (aucune base de données, aucun WordPress).

```bash
npm install
npm run dev        # serveur local
npm test           # garde-fous : données canoniques, prix du catalogue v3, règles du groupe
npm run build      # sortie dans dist/ — NE PAS déployer sans l'oui de Matt
```

État, décisions et blocages : [`docs/AGENT_HANDOFF.md`](docs/AGENT_HANDOFF.md) · [`BLOCKERS.md`](BLOCKERS.md) · [`WORKLOG.md`](WORKLOG.md).
