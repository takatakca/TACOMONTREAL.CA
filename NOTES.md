# Journal de travail — Taco Montréal

## 2026-12-05 — Reprise (Taktak)

**Avant (22 h 25).** Dépôt : README + COMPANY-INFORMATION v3 (31 oct.). Issue nº 1 (brief du site) fermée, aucune PR. Site en ligne : page d'attente « Taco Mexican », noindex, lien vers on2go.ca. Drive : fiche maître Taco (26 oct.), fiches annuaires, flux Merchant (198 produits), registre des règles du 5 déc.

**Pendant.** Site statique généré par `tools/build.py` à partir de `data/site.json` et `data/menu.json` (17 articles « Mexicain » du flux, sans prix). Données d'entreprise reprises de COMPANY-INFORMATION v3. Conflits consignés dans `BLOCAGES.md`.

**Après.** Branche `taktak/site-v1`, PR ouverte pour revue de Matt. Rien déployé, rien envoyé. Vérification : `python3 tools/build.py` régénère `index.html` sans écart ; JSON-LD valide ; aucune donnée en conflit publiée.

— Taktak
