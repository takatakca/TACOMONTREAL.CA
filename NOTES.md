# Journal de travail — Taco Montréal

## 2026-12-05 — Reprise (Taktak)

**Avant (22 h 25).** Dépôt : README + COMPANY-INFORMATION v3 (31 oct.). Issue nº 1 (brief du site) fermée, aucune PR. Site en ligne : page d'attente « Taco Mexican », noindex, lien vers on2go.ca. Drive : fiche maître Taco (26 oct.), fiches annuaires, flux Merchant (198 produits), registre des règles du 5 déc.

**Pendant.** Site statique généré par `tools/build.py` à partir de `data/site.json` et `data/menu.json` (17 articles « Mexicain » du flux, sans prix). Données d'entreprise reprises de COMPANY-INFORMATION v3. Conflits consignés dans `BLOCAGES.md`.

**Après.** Branche `taktak/site-v1`, PR ouverte pour revue de Matt. Rien déployé, rien envoyé. Vérification : `python3 tools/build.py` régénère `index.html` sans écart ; JSON-LD valide ; aucune donnée en conflit publiée.

— Taktak

## 2026-12-07 — Reprise finalisation

Horaires confirmés 11:00–23:00 pour NDG et Saint-Léonard, Hochelaga exclu. Configuration commit 6f8e23f et générateur commit 21fd548. Recherche Drive du dossier Flux Merchant sans résultat enfant; dossiers de commande identifiés mais liens clients non certifiés. Prix v3, photos, SMTP, PostgreSQL, inscription, langues, aide, Loi 25, analyse concurrentielle, build et production restent à terminer. Aucun courriel final envoyé. — Taktak

### Reprise suivante — 2026-12-07
Commit 4fbd188 : sélecteur FR/EN/ES, langue navigateur, préférence locale, traduction navigation et lien aide téléphonique en bas de page. Pas encore de bulle complète. Build et LIVE non vérifiés. Recherche catalogue Drive non concluante (résultats génériques, aucun prix de base certifié). Aucun rabais inventé. SMTP/PostgreSQL, inscription, Loi 25, photos, commandes et analyse concurrentielle restent ouverts. Journal Drive non écrit. Aucun courriel final.

### 2026-12-07 — Extraction Merchant
CSV Drive 1jDQf9i4erWyX4yM9uu-VOdl9gaTbcJWI lu : 198 lignes produits, 24 références à héberger. Prix Merchant non certifiés comme base v3 : ne pas majorer de nouveau. Photos référencées, non vérifiées. Build, déploiement, journal Drive et autres fonctionnalités toujours ouverts. Aucun courriel final.

### 2026-12-07 — Rapprochement Clover v3
Source Drive clover-import-2-menu-po-poulet-v3.xlsx, ID 1TFxZ6e1STsdkwZpFL3kSZqFNeP2KIkp6, onglet articles, lignes 1121–1257 : 17 prix fixes mexicains retrouvés. Quesadillas bœuf 13,33 et haricots noirs 12,33 diffèrent des bases implicites Merchant. Commits a7bfaec (prix en cents) et ac034cc (calcul et affichage). Prix hors variantes et extras. Reste 181 lignes Merchant à rapprocher, variantes à contrôler, build Python non exécuté, LIVE non vérifié, journal Drive non écrit, autres chantiers ouverts. Aucun courriel final.

### 2026-12-07 — CI build
Workflow site-build.yml créé (67dd0c6), exécute python3 tools/build.py et conserve index.html comme artefact. État observé des runs : []. HTML non encore enregistré, LIVE non certifié. 181 références, variantes, photos, SMTP/PostgreSQL, inscription, Loi 25, concurrence, commandes et journal Drive restent ouverts. Aucun courriel final.

### 2026-12-07 — Preuve CI
Runs 47811935762 (ff8cf56e) et 47811914981 (67dd0c61) success. Job 146604286444 : Python 3.12.16, index.html écrit, contrôles horaires et tarifs réussis. Artefact 16057000037 téléchargé et inspecté : index.html 8542 octets, sélecteur et deux succursales présents, quesadilla bœuf 16,00/15,33. HTML non commité dans main, LIVE non certifié. 181 références, variantes, photos, SMTP/PostgreSQL, inscription, aide, Loi 25, concurrence et commandes restent ouverts. Aucun courriel final.

### 2026-12-07 — Reprise GitHub uniquement
PPP src/data/catalog.generated.ts consulté : en-tête indique menu public PPP NDG, prix déjà majorés (nachos steak 19,19), non source de base Taco. Aucun import aveugle. Commit 04097cf : aide responsive, fixe sur desktop et en flux à droite sur mobile pour éviter recouvrement; test mobile réel restant. Drive autorisation en attente, non sollicitée. 181 références et autres chantiers ouverts, aucun courriel final.

### 2026-12-07 — Audit Clover GitHub
CI 47822456733 et 47822475072 success. Snapshot PPP clover-api 2026-10-29, blob 1bd184958f9da3acf176adc26202a65834d6edf3 : 178 items; config Taco 12 IDs, 13 groupes. Comparaison 17 bases v3 : 15 concordances, 2 écarts (quesadilla boeuf 1333 vs 1249, haricots 1233 vs 1149). Commit 1db847f conserve preuves audit-only. Ne pas remplacer v3 ni importer tout PPP. Trio familial 3599 concorde avec ligne v3 234; à intégrer avec variantes. Test mobile navigateur, LIVE, autres fonctionnalités non certifiés. Drive en attente non sollicité; aucun courriel final.

### 2026-12-07 — Trio familial
46f9af3 : 18e article, base 3599 livraison 4319 ramassage 4139, ID MT73HS8BAH52C, sept groupes référencés. da103fe : affichage informatif des options historiques, sans panier ni prix de suppléments certifiés. CI observée : []. 180 références restantes; LIVE et mobile non certifiés. Drive en attente conformément à la directive précédente. Aucun courriel final.

### 2026-12-07 — Sélection locale
CI 47827752292, 47827790198, 47827810753 success. Commit 6c8feef : cases à cocher pour groupes référencés du trio, contrôle min/max et retour FR/EN/ES; prévisualisation uniquement, aucun envoi Clover, aucun supplément facturé. CI nouvelle et navigateur non vérifiés. 18/198 prix intégrés, 180 restants. Drive en attente non sollicité; SMTP/PostgreSQL, inscription, Loi 25, photos, concurrence, commandes LIVE ouverts. Aucun courriel final.

### 2026-12-07 — Vérification CI 09:38
Runs 47829797650 (6c8feef) et 47829812482 (1b8b01d) terminés success. Build confirmé; sélection navigateur et transmission Clover non certifiées. 18/198 prix, 180 restants. Drive non sollicité sur ordre. Aucun courriel final.

### 2026-12-07 — Test navigateur 10:11
Artefact 16063313290 téléchargé. Chromium réel via Playwright, viewport 390x844, HTML injecté avec set_content après blocage file://. Sept groupes présents; sélection vide refusée, minimums acceptés, message espagnol correct, aucune exception JS, largeur 390. Test local uniquement, persistance langue et checkout LIVE non certifiés. Aucun envoi Clover. Drive non sollicité, autorisation en attente. Objet final demandé désormais TERMINÉ — TACOMONTREAL. Aucun courriel envoyé.

### 2026-12-07 — 10:25
315f6c1 : module pur checkout_quote.py, validation serveur des IDs, disponibilité, prix v3, limites et majoration. Non connecté à API, non testé. Documentation PPP confirme Hosted Checkout requis, pas de transfert panier vers Clover Online Ordering. Aucun ordre réel, SMTP/PostgreSQL non prouvés, 18/198 inchangé. Drive non sollicité. Aucun courriel final.

### 2026-12-07 — 11:39
Module checkout_quote.py récupéré, copie locale vérifiée git hash-object = cee4342170f5038d7a99b1d2d9b8c40351684580. Python3 exécuté sur fixture : 7/7 PASS (pickup 4283, delivery 4469, refus sélection vide, doublon, option indisponible, groupe inconnu, canal invalide). Pas de connexion authentifiée Clover ni commande, SMTP/PostgreSQL LIVE non prouvés. 18/198 prix inchangé. Drive autorisation en attente non sollicitée. Aucun courriel final.

### 2026-12-07 — 12:24
Contrôle effectif environnement local : CLOVER_API_TOKEN, CLOVER_MERCHANT_ID, CLOVER_ENV, DATABASE_URL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD absents (0/8). Ne prouve pas absence sur serveur. Aucun appel authentifié possible, aucun HTTP 401/403 observé. Sources attendues : configuration sécurisée On2GO Clover, Coolify PostgreSQL, MochaHost SMTP; ticket Contabo 16240531435. 18/198 prix inchangés. Drive autorisation en attente non renouvelée. Aucun courriel final.

### 2026-12-07 — 14:33 — Relève exécution
Point de reprise 58306bce. Acquis documentés : CI 47829797650 et 47829812482 vertes, Chromium local 6/6, quote Python local 7/7, 18 prix v3 intégrés. Aucune preuve de commande ou paiement réel. Le runtime de production n'est pas accessible depuis ce chat; aucun HTTP Clover authentifié obtenu. Dernier préflight local 0/8, ne prouve pas absence des secrets en production. Reprendre dans Work/Codex avec accès serveur Coolify et coffre sécurisé : vérifier CLOVER_API_TOKEN, CLOVER_MERCHANT_ID, CLOVER_ENV, effectuer GET marchand authentifié sans exposer les secrets, puis Hosted Checkout et preuve commande/paiement. Vérifier DATABASE_URL PostgreSQL et SMTP_HOST/PORT/USER/PASSWORD MochaHost, TLS et réception réelle. Ticket Contabo 16240531435. Rapprocher 180 références sans double majoration ni import hors marque, variantes, photos Canva officielles, FR/EN/ES mémorisé, popup inscription sans rabais inventé et suppression après inscription, aide mobile sans recouvrement, Loi 25 bilingue Pierre Lévesque et droits fonctionnels, concurrence et SHA LIVE. Drive fiche maître 1h3kRV2i-ORyWuHuoUUyHJ-NRusG3e2FS; journal Drive précédemment en attente. Aucun courriel final avant preuves; objet TERMINÉ — TACOMONTREAL, takatak@muse.ai.

### 2026-12-07 — 14:52 — Blocage d'accès réel
GitHub et fiche maître Drive relus. Tentative Browser list_tabs : UNKNOWN / RuntimeException: Browser access requires the originating browser context. Open ChatGPT in the browser with the connected extension and try again. Aucun connecteur Coolify/SSH/Clover accessible. Aucun HTTP Clover obtenu; absence des secrets sur serveur non établie. Transfert requis : navigateur connecté d'origine ou Work avec session Coolify autorisée et terminal du conteneur Taco, accès coffre Muse pour CLOVER_API_TOKEN, CLOVER_MERCHANT_ID (On2GO YJ4W50YPJQSQ1), CLOVER_ENV, DATABASE_URL et SMTP. GET marchand authentifié en lecture seule avant Hosted Checkout; ne jamais publier secrets. 18/198 prix, 180 restants; aucun déploiement ni commande. Aucun courriel final.

### 2026-12-07 — 15:24
Browser retry same originating browser context error. PPP config/API read: CLOVER_ENV empty production, REST alias CLOVER_API_KEY, Hosted Checkout additionally requires CLOVER_ECOMM_PRIVATE_KEY and CLOVER_WEBHOOK_SECRET. Executable transfer commands (not run in production) in docs/PRODUCTION_HANDOFF.md, commit 98cdfbd66f429b3221080e96a33a63b454f17569. No LIVE proof, no email.

### 2026-12-07 — 16:31 — Attente transfert
NOTES.md, docs/PRODUCTION_HANDOFF.md et fiche maître Drive relus. Relève prête au point 68228b92 (dossier 98cdfbd6). Transfert Work/Codex non exécuté : action utilisateur nécessaire dans interface ChatGPT, avec accès Coolify terminal et coffre Muse autorisés. Aucun nouvel essai navigateur conformément à la consigne, aucune opération de production, aucun HTTP Clover, aucun paiement, aucun déploiement. 18/198 prix, 180 références restantes; SMTP/PostgreSQL, Hosted Checkout, photos, popup, aide mobile, Loi 25, concurrence et LIVE restent ouverts. Exécuter les commandes du dossier de relève dans le runtime autorisé, consigner preuves dans les deux journaux. Courriel TERMINÉ — TACOMONTREAL non envoyé.

### 2026-12-07 — 16:35
Notes GitHub, handoff et fiche maître Drive relus. Audit JS réel des 18 articles data/menu.json : 36/36 calculs pickup/delivery conformes, zéro écart. Snapshot Clover PPP item MT73HS8BAH52C confirme description sans quantité de tacos; correction de la mention non sourcée 12 tacos par description source, commit 26c3e02c5224ee01dfc854ac30b39884b520bafc. CI et LIVE non vérifiés pour ce commit. 18/198 prix inchangé; 180 références à rapprocher. Aucun nouvel essai navigateur ni transfert; action utilisateur Work/Codex avec Coolify et Muse requise. Aucun paiement, SMTP/PostgreSQL LIVE ou déploiement certifié. Aucun courriel final.

### 2026-12-07 — 17:10
GitHub et fiche maître Drive relus. CI push confirmée via GitHub Actions : ba439608 run 47926321886 completed/success, 26c3e02c run 47926284330 completed/success. Build seulement, pas de preuve LIVE. Transfert Work/Codex non déclenchable depuis ce Chat : utilisateur doit ouvrir environnement autorisé Coolify/Muse et exécuter docs/PRODUCTION_HANDOFF.md. Aucun nouvel essai navigateur, aucune transaction ni SMTP/PostgreSQL LIVE. 18/198 prix, 180 références restantes. Aucun courriel final.

### 2026-12-07 — 17:54
Notes GitHub/Drive relus. CI 528c174e run 47931074970 completed/success. Commit 565e17166eaeb306bb4264e0df600723e3c58715 ajoute avis confidentialité FR/EN/ES, Pierre Lévesque, lien footer traduit et demandes par courriel. Avis limité au site vitrine; réception et traitement des droits, consentement traceurs futurs, formulaires et conformité Loi 25 complète non certifiés. CI nouvelle non vérifiée. 18/198 prix inchangé; 180 références à rapprocher, photos/popup/aide/concurrence ouverts. Aucun transfert navigateur retenté; aucun LIVE, aucun courriel final.

### 2026-12-07 — 18:09
Notes GitHub/Drive relus. CI 565e1716 run 47938861040 et e60e411e run 47938884653 completed/success. Commit 79e0fa78e855652ea4d3428e29730ce1ad25f91d : bulle mobile fixe bas droite avec safe-area et masquage lors de collision avec liens/boutons/champs, recalcul scroll/resize/langue/toggle. CI et test navigateur mobile non encore exécutés pour cette modification. 18/198 prix inchangé; photos/popup/droits Loi25/concurrence et LIVE ouverts. Aucun accès production ni courriel final.

### 2026-12-07 — 18:41
Notes GitHub/Drive relus. CI 79e0fa78 run 47941601231 et fe92eba3 run 47941624240 success. Terminal local: Playwright installé, /usr/bin/chromium disponible, git ls-remote échoue exit 128 Could not resolve host: github.com. Test réel Chromium préparé tests/mobile_help.py (6db20b98), CI exécute désormais test sur 320/390/430 px (8c497f0b). Résultat nouveau run observé : {"workflow_runs":[{"id":47946738215,"name":"Site build","status":"in_progress","conclusion":null,"run_number":32,"jobs_url":"https://api.github.com/repos/takatakca/TACOMONTREAL.CA/actions/runs/47946738215/jobs","logs_url":"https://api.github.com/repos/takatakca/TACOMONTREAL.CA/actions/runs/47946738215/logs","workflow_id":444065406}]}. Ne pas certifier navigateur avant succès du test. 18/198 prix, autres fonctionnalités et LIVE ouverts; aucun courriel final.

### 2026-12-07 — Certification mobile
Notes GitHub et fiche maître Drive relus. CI 6db20b98 run 47946732471, 8c497f0b run 47946738215, 16e5f638 run 47946766893 : completed/success. Jobs 147074066916 et 147074166080, logs lus : Chrome for Testing 159.0.8154.6 / Playwright Chromium v1255, Python 3.12.16, PASS mobile Chromium 320/390/430 px dans les deux runs. 4 assertions par largeur, 24/24 cumulées (position fixe, masquage collision synthétique, restauration, absence débordement). Artefacts 16117075950 et 16115883747, 5522 octets chacun. Emulation mobile CI, pas téléphone physique ni LIVE. Avertissement dépréciation Node20 des actions v4/v5, non bloquant. 18/198 prix, 180 références restantes, popup/photos/Loi25 complète/concurrence et services LIVE ouverts. Aucun courriel final.

### 2026-12-07 — 19:52
Notes GitHub/Drive relus. Commit aea25b2308990136ec578db2a640125f16e1fd4f : dialogue inscription FR/EN/ES, ouverture manuelle, fermeture et lien confidentialité, inscription explicitement indisponible, aucune collecte ni rabais inventé. Backend PostgreSQL/SMTP, reconnaissance et suppression automatique pour inscrits non implémentés; CI nouvelle non vérifiée. Tests mobiles antérieurs conservés. 18/198 prix inchangé, 180 références restantes, photos/concurrence/Loi25 complète et LIVE ouverts. Aucun courriel final.

### 2026-12-07 — Reprise inscription
Notes GitHub/Drive relus. CI aea25b23 run 47957667486 job 147111650864 et 903a25ab run 47957700034 job 147111763565 success; logs PASS mobile 320/390/430 dans les deux, 24 étapes CI. Ces runs ne testent pas le dialogue. Test dédié FR/EN/ES Chromium ajouté 16c3a0b3 et workflow 09b6c017. Etat observé {"workflow_runs":[{"id":47964649723,"name":"Site build","status":"queued","conclusion":null,"run_number":38,"jobs_url":"https://api.github.com/repos/takatakca/TACOMONTREAL.CA/actions/runs/47964649723/jobs","logs_url":"https://api.github.com/repos/takatakca/TACOMONTREAL.CA/actions/runs/47964649723/logs","workflow_id":444065406}]}. Ne pas certifier dialogue avant logs PASS; backend PostgreSQL/SMTP/Clover non commencé conformément à ordre de validation préalable. Aucun rabais ni collecte, 18/198 prix, 180 restants, LIVE non certifié, aucun courriel final.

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

### 2026-12-11 — Reprise audit live et journal GitHub

Audit public rafraîchi le 2026-12-11 : `tacomontreal.ca` sert toujours l'écran « Notre nouveau site arrive bientôt » sous le titre public « Taco Mexican » et renvoie vers ON2GO. ON2GO présente NDG (Clover) et Saint-Léonard (comptoir seulement) et 12 produits; le menu statique `data/menu.json` compte 18 entrées. La fiche Clover ne rend qu'une application JavaScript au lecteur Web; aucun panier, commande ou paiement vérifié. Aucun achat effectué.

**Conflits P0 — ne pas deviner :** horaires publics contradictoires (ON2GO direct FR : NDG 16 h–3 h / Saint-Léonard 9 h–21 h; PPP direct : NDG 16 h–3 h / Saint-Léonard 11 h–23 h; Company Information v3 et confirmation historique Taco du 7 déc. : 11 h–23 h). L'exception 16 h–3 h du Company Information appartient explicitement à PPP NDG, pas automatiquement à Taco NDG. Demander à Matt les heures exactes par cuisine. Hochelaga reste masqué : statut et code postal non tranchés; les fiches directes consultées aujourd'hui n'affichent que deux cuisines. Nom public divergent : Taco Mexican (live/ON2GO), Taco Montréal (dépôt), Taco Mexicano (ancien flux Merchant).

Menu : ON2GO publie 12 produits; data/menu.json contient 18; notes historiques 18/198 références rapprochées, 180 à réexaminer; écarts Clover déjà notés pour quesadilla bœuf et haricots noirs. Ne pas importer les autres références du catalogue commun sans rattachement de marque ni appliquer deux fois les majorations.

GitHub : dépôt relu; PR #4 `taktak/pppmtl-clone` toujours OPEN/DRAFT, non fusionnée. Handoff de branche rapporte TypeScript, 288 tests, build et routes localement validés; ne constitue pas une preuve de production. Main documenté par `docs/LIVE_AUDIT_2026-12-11.md` et ce journal. Aucun merge, aucun déploiement, aucune modification de données opérationnelles.

Google Drive : connecteur Google Drive identifié mais **DISABLED_BY_ADMIN / NOT_AVAILABLE**; aucune note Drive modifiée. Note complète conservée dans le document GitHub; le connecteur Drive n'a pas permis d'en déposer une copie.

Bloqueurs à 100 % : déploiement / Coolify (ticket Contabo 16240531435) et remplacement de la page live; revue explicite et fusion ultérieure de PR #4; confirmation du nom, heures, Hochelaga et catalogue complet; accès marchand test autorisé pour valider Clover sans charge réelle; vérifications SEO HTTP/DNS/TLS/metadata, Lighthouse et essais mobile/accessibilité; réactivation administrative de Drive. Aucun courriel envoyé ni préparé, aucun achat/commande/paiement, aucun accès aux secrets, aucune action destructive ou reset.

Compte rendu détaillé : `docs/LIVE_AUDIT_2026-12-11.md`.
