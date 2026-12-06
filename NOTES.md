# Journal de travail — Taco Montréal

## 2026-12-05 — Reprise (Taktak)

**Avant (22 h 25).** Dépôt : README + COMPANY-INFORMATION v3 (31 oct.). Issue nº 1 (brief du site) fermée, aucune PR. Site en ligne : page d'attente « Taco Mexican », noindex, lien vers on2go.ca. Drive : fiche maître Taco (26 oct.), fiches annuaires, flux Merchant (198 produits), registre des règles du 5 déc.

**Pendant.** Site statique généré par `tools/build.py` à partir de `data/site.json` et `data/menu.json` (17 articles « Mexicain » du flux, sans prix). Données d'entreprise reprises de COMPANY-INFORMATION v3. Conflits consignés dans `BLOCAGES.md`.

**Après.** Branche `taktak/site-v1`, PR ouverte pour revue de Matt. Rien déployé, rien envoyé. Vérification : `python3 tools/build.py` régénère `index.html` sans écart ; JSON-LD valide ; aucune donnée en conflit publiée.

— Taktak

## 2026-12-06 — Reprise : copie de pppmtl (Taktak)

**Correction.** La première livraison (site statique reconstruit) contredisait la méthode de Matt. Elle est retirée. Le dépôt contient maintenant la copie de la base pppmtl (commit `2eaf298`, sans modification, notes marketing PPP exclues).

**Vérifié (local).** Base copiée : 288 tests passés avec `bun install --frozen-lockfile` (npm résout d'autres versions de TanStack : à éviter). Après les changements ci-dessous : 288 tests passés, `tsc --noEmit` sans erreur, build Nitro réussi, serveur démarré : `/`, `/menu`, `/offers`, `/rewards`, `/order`, `/contact`, `/healthz` répondent 200 sur l'hôte `tacomontreal.ca`.

**Changé.** Marque par défaut = `tacomontreal` (`DEFAULT_BRAND_ID`) ; NDG 11:00–23:00 (l'exception 16:00–3:00 est PPP NDG seulement) ; liste des cuisines Taco = NDG et Saint-Léonard (Hochelaga exclu) ; courriel de marque ajouté ; tests alignés.

**PAS fait (non vérifié, ne pas annoncer « 100 % »).**
- `/menu` affiche encore le titre « PPP Pizzeria NDG » et la pile PPP : les pages « maison » PPP (`src/config/business.ts` `pppBusiness`, `locations.ts`, en-tête/pied `ppp-*`, logo `public/brand/ppp-pizzeria-logo.*`, accueil) ne sont pas encore rebrandées (≈2500 mentions de PPP dans `src`).
- Logo Taco réel : aucun fichier fourni ; la marque utilise pour l'instant la marque texte générée (`brand-mark`).
- Menu : catalogue maître v3 et correspondance Clover des 12 plats Taco (`brands.ts`) à valider contre les prix v3 ; « boisson » à chasser dans les textes.
- Analyse d'un site concurrent direct : non commencée.
- Aucune vérification en direct (Clover, commande, paiement) : le déploiement est bloqué.

**Prochaine étape exacte.** Remplacer `pppBusiness`/`locations.ts`/en-tête/pied/accueil par la configuration de la marque `tacomontreal` en réutilisant le chemin « franchise » déjà présent, puis rebalayer `grep -ri ppp src` jusqu'à zéro résultat hors historique.

— Taktak
