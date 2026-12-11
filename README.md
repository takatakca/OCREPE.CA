# O'Crêpe

> **Statut au 2026-12-10 : NON LIVE.** La nouvelle application est sur la PR brouillon [#3](https://github.com/takatakca/OCREPE.CA/pull/3), non fusionnée. Le domaine public affiche encore la page « Notre nouveau site arrive bientôt ». La CI verte ne signifie pas que le site est en production. Voir [PROJECT_STATUS](docs/PROJECT_STATUS.md), [BLOCKERS](BLOCKERS.md) et [DEPLOYMENT](docs/DEPLOYMENT.md).

**O'Crêpe** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information complète de la compagnie et la liste des 18 franchises.

| Élément            | Information                                |
| ------------------ | ------------------------------------------ |
| Marque             | O'Crêpe                                    |
| Domaine            | ocrepe.ca                                  |
| Courriel de marque | ocrepe.ca@gmail.com                        |
| Téléphone          | +1 450-999-4999                            |
| Heures             | 11:00 – 23:00, tous les jours              |
| NDG                | 6284 av. Somerled, Montréal QC H3X 2B6     |
| Saint-Léonard      | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Nom public         | Groupe TAKATAK                             |

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Le site

Clone de la base de code `takatakca/pppmtl` (TanStack Start + React 19, Nitro, Clover, PostgreSQL), avec les seules données O'Crêpe. Pages : accueil, menu, offres, récompenses, commande, paiement, compte, contact, emplacements, aide.

```bash
bun install --frozen-lockfile
bun run typecheck && bun run test
NITRO_PRESET=node-server bun run build   # démarrage : node .output/server/index.mjs
```

Notes de passation : `docs/AGENT_HANDOFF.md`, `BLOCKERS.md`, `WORKLOG.md`.
