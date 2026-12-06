# Taco Montréal (tacomontreal.ca)

Copie de la base de code de [pppmtl](https://github.com/takatakca/pppmtl) (commit `db018e1`), ordre de Matt : même structure, mêmes pages et fonctions, avec la marque, les textes, le menu et les données de Taco. Voir `NOTES.md` pour l'état vérifié et `BLOCAGES.md` pour les décisions requises.

Données canoniques : `COMPANY-INFORMATION.md` (v3). Téléphone 450-999-4999 ; NDG 6280 av. Somerled ; Saint-Léonard 5839 rue Jean-Talon E ; 11 h–23 h ; « breuvage », jamais « boisson ».

Développement (Node 22, bun comme dans pppmtl) : `bun install --frozen-lockfile`, `npx vitest run`, `npx tsc --noEmit`, `NITRO_PRESET=node-server npx vite build`. Déploiement Coolify : voir `docs/` (bloqué tant que le serveur n'est pas restauré).
