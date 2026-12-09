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

## 2026-12-09 13:14 — Reprise finalisation transactionnelle (ChatGPT)

**Avant.** Notes du dépôt relues sur `main` et `taktak/site-v1`, fiche maître Drive relue, BLOCAGES.md et docs/PRODUCTION_HANDOFF.md relus. Le dernier contrôle Chromium de la prévisualisation statique reste certifié : commit 09b6c017, run 47964649723, job 147135391756, 13/13 étapes vertes, assertions FR/EN/ES. Le test vérifie explicitement zéro champ de saisie : aucune inscription réelle n'est implémentée.

**État du code et divergence à résoudre.** `main` pointe toujours à 4e19e9ce et correspond à la branche de vitrine statique. Une branche distincte `taktak/site-v1` existe : copie de la base TanStack/Nitro pppmtl (base historique 2eaf298). Son NOTES.md dit que la prochaine étape exacte est le rebrand complet des pages maison PPP (business/location/header/footer/home) vers la configuration Taco, puis balayage des références PPP. Cette étape précède la connexion transactionnelle; ne pas créer une troisième application parallèle. Aucun PR ouvert observé.

**Preuves et règles.** data/site.json de la vitrine exclut Hochelaga et ne liste que NDG 6280 Somerled H3X 2B6 et Saint-Léonard 5839 Jean-Talon E H1S 1M4. BLOCAGES.md note 18/198 prix intégrés au checkpoint antérieur, 180 références restantes, conflits d'heures/nom public à arbitrer, exports Canva non accessibles et aucun déploiement. Le handoff production prévoit Clover Hosted Checkout uniquement après persistance PostgreSQL durable, validation prix/options/taxes, webhook signé/idempotent et rapprochement. Les vérifications PostgreSQL/SMTP/Clover proposées n'ont pas été exécutées sur le serveur réel.

**Concurrent direct — Quesada.** Les fiches publiques Apple App Store et Google Play de Quesada annoncent Qlub, points et récompenses, scan-and-pay, suivi des points, commande à l'avance, livraison, portefeuille d'offres et cartes-cadeaux. Le menu public met en avant choix de protéines, plus de 20 garnitures, suppléments, repas enfants et kits familiaux. Opportunités Taco : parcours trilingue cohérent, disponibilité et prix par succursale, favoris/récommande, transparence des prix par canal, suivi de commande et droits de confidentialité utilisables. Aucun programme de récompenses ou rabais ne doit être inventé.

**Pendant.** Issue GitHub #3 créée pour coordonner les critères transactionnels, le rebrand de la branche existante et les preuves LIVE : https://github.com/takatakca/TACOMONTREAL.CA/issues/3. Aucun code applicatif, fusion, déploiement, paiement ou envoi client effectué dans cette passe, car le runtime authentifié Coolify/Contabo, les secrets Clover, PostgreSQL et SMTP ne sont pas disponibles ici.

**Après / prochain geste exact.** Reprendre `taktak/site-v1` au rebrand documenté PPP→Taco; exécuter tests, typecheck, build, puis review PR. Ensuite vérifier les services réels via le terminal autorisé et le coffre sans exposer de secrets; implémenter inscription/verification/récupération/consentement/droits Loi 25; rapprocher catalogue v3 complet et IDs Clover; ajouter Hosted Checkout/webhook signé et commandes idempotentes; vérifier DoorDash/Uber Eats en lecture seule; certifier photos Canva, alerte « appel en cours », hébergement et SHA déployé. Ticket Contabo 16240531435 non revérifié et donc toujours non certifié.

**Statut : NON FINALISÉ.** Aucun courriel TERMINÉ envoyé.

— ChatGPT / Taktak, 2026-12-09 13:14 EST