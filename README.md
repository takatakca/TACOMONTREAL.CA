# Taco Montréal (tacomontreal.ca)

Copie de la base de code de [pppmtl](https://github.com/takatakca/pppmtl) (commit `db018e1`), ordre de Matt : même structure, mêmes pages et fonctions, avec la marque, les textes, le menu et les données de Taco.

- `src/` : application (copie pppmtl, marque par défaut `tacomontreal`). Développement : `bun install --frozen-lockfile`, `npx vitest run`, `npx tsc --noEmit`, `NITRO_PRESET=node-server npx vite build`.
- `static-site/` : le site statique v1 (générateur Python, 18 articles du catalogue v3, avis de confidentialité, fenêtre d'inscription, module de devis Clover). Conservé tel quel, avec sa CI (`static-site-build.yml`). C'est le travail de l'agent TAKATAK MARKETING, ne pas supprimer.
- `COMPANY-INFORMATION.md` : données d'entreprise canoniques (v3). `NOTES.md` : journal. `BLOCAGES.md` : décisions requises de Matt. `docs/` : relève de production et documentation.

Téléphone 450-999-4999 ; NDG 6280 av. Somerled ; Saint-Léonard 5839 rue Jean-Talon E ; 11 h–23 h ; « breuvage », jamais « boisson ».
