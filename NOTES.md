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
## 2026-12-09 17:23 EST — Rebranding franchise Taco (ChatGPT)

**Avant.** Relecture fraîche de `NOTES.md` sur `taktak/site-v1`, `BLOCAGES.md` sur `main`, fiche maître Taco Drive et journal de reprise Drive. Point de départ demandé : commit documentaire `2b3d1307`; branche `taktak/site-v1`. Aucun contrôle Chromium rejoué (21 assertions déjà certifiées sur la vitrine statique, sans rapport avec le présent code TanStack).

**Faits code vérifiés avant modification.** `PPPHeader` et `PPPFooter` détectent déjà le contexte de marque; le logo et le pied de page sont dynamiques pour les franchises. La page d'accueil racine sert `BrandStorePage` aux marques autres que PPP. En revanche, la route `/menu` rendait l'interface PPP générique; `/offers`, `/rewards`, `/contact` et `/order` contenaient du contenu/metadata PPP, y compris un panier partagé risquant de présenter le menu PPP à Taco.

**Modifications effectuées sur `taktak/site-v1`.**
- `src/config/brands.ts`: nom public du domaine Taco changé de « Taco Mexican » à « Taco Montréal »; noms historiques « Taco Mexicano » et « Taco Mexican » conservés comme alias; description FR/EN alignée sur Taco Montréal.
- `src/routes/menu.tsx`: les domaines franchise rendent désormais `BrandStorePage` dans `FranchiseShell`, avec métadonnées SEO dynamiques; le rendu du menu PPP reste réservé à PPP.
- `src/routes/offers.tsx`, `src/routes/rewards.tsx`, `src/routes/contact.tsx`: sur un domaine franchise, ces routes n'exposent plus les offres, récompenses ou coordonnées PPP; elles rendent la page magasin propre à la marque avec metadata dynamique.
- `src/routes/order.tsx`: le parcours de commande PPP et son panier ne sont plus présentés aux franchises; en attendant la validation du checkout Taco, la route affiche le storefront Taco plutôt que le panier PPP. Aucun paiement ou commande n'a été lancé.
- Le logo de franchise est le pictogramme texte généré à partir de la marque; aucun logo officiel Canva n'a été reçu/validé dans cette session.

**Vérification.** Relecture GitHub des fichiers modifiés confirmée. Le garde-fou de la route `/order` est placé après les hooks React. Aucun run CI n'est associé aux nouveaux commits et aucun environnement local n'a été exécuté depuis ce connecteur : tests Vitest, typecheck, build et navigateur restent NON CERTIFIÉS pour ces changements. Les 21 assertions Chromium du commit 09b6c017 ne sont pas réutilisées comme preuve de cette branche.

**Non fait / blocages.** Ce rebranding couvre les principales routes commerciales et le shell commun, mais n'est pas une certification de toutes les routes secondaires; balayage complet PPP dans `src` et revue exhaustive restent nécessaires. Inscription réelle, PostgreSQL, SMTP, catalogue v3 complet, photos Canva, Clover Hosted Checkout, webhooks, DoorDash, Uber Eats, droits Loi 25 et production LIVE restent ouverts. Accès Coolify/Contabo et ticket 16240531435 non vérifiés. Les prix ne doivent venir que du catalogue maître v3. NDG et Saint-Léonard seulement; Hochelaga exclu.

**Prochain geste exact.** Exécuter dans le runtime autorisé `bun install --frozen-lockfile`, `npx vitest run`, `npx tsc --noEmit`, `NITRO_PRESET=node-server npx vite build`, puis audit visuel des routes `/`, `/menu`, `/offers`, `/rewards`, `/contact`, `/order` sous `tacomontreal.ca`. Corriger les échecs avant d'étendre le rebranding aux routes secondaires et d'implémenter l'inscription réelle.

**Statut : NON FINALISÉ.** Aucun déploiement, paiement, commande réelle ou courriel TERMINÉ. Aucun envoi externe.

— ChatGPT / Taktak, 2026-12-09 17:23 EST

## 2026-12-10 05:48 EST — Reprise technique
Notes GitHub et deux documents Drive relus. Terminal Node 22.16.0 disponible, Bun absent, git ls-remote échoue DNS github.com (128). CI 22ea48ff et c51fb507 : aucun run push trouvé. Quatre contrôles non exécutés. Correction de quatre erreurs syntaxiques des fonctions head sur offers (616ab2bf), rewards (5cbc952d), contact (406012bc), order (8a40b28b). Correction c51fb507 : useIsPPP et useOrderingChannels comparent désormais explicitement à ppp, car DEFAULT_BRAND_ID=tacomontreal; évite héritage des liens marchands PPP. Corrections non compilées. Analyse Quesada déjà consignée, conservée sans doublon; pas de nouvelle vérification publique. NDG et Saint-Léonard seuls, Hochelaga exclu. Aucun achat, commande, fusion ou déploiement. Inscription, PostgreSQL, SMTP, catalogue v3, Canva, Clover, DoorDash, Uber Eats, Loi 25, Contabo et LIVE non certifiés. Prochain geste : obtenir checkout complet et Bun dans environnement autorisé, exécuter quatre contrôles, auditer routes et références PPP, puis poursuivre intégrations. NON FINALISÉ. — Taktak / ChatGPT


## 2026-12-10 — Reprise après d9188063
Notes GitHub et Drive relues. Nouveau contrôle terminal : Node 22.16.0, Bun absent, git ls-remote DNS github.com en échec; aucun checkout complet. CI d9188063 aucun run push. Quatre contrôles non exécutés. Audit ciblé root, site, shell, order-sheet, location-sheet : deux fuites PPP confirmées. Commit 2e860ea9 : dialogue commande Taco limité au téléphone confirmé et avis FR/EN/ES indisponibilité commande en ligne; pas de promesse de points ni collecte adresse. Commit ad05f002 : dialogue emplacements Taco limité aux cuisines de la marque, sans sélecteur PPP. Corrections non compilées. Audit complet, panier/recherche partagés, routes secondaires et inscription PostgreSQL/SMTP restent ouverts. Aucun achat, paiement, commande, fusion ni déploiement. Prochain geste : checkout complet avec Bun, quatre contrôles, audit des overlays panier/recherche et garde-fous serveur avant intégrations. NON FINALISÉ. Courriel final non envoyé.


## 2026-12-10 07:19 EST — Isolation transactionnelle
Notes GitHub et Drive relues. Terminal réellement retesté: Node 22.16.0, Bun absent, git ls-remote DNS github.com échoue, /mnt/data sans checkout. 0/4 contrôles exécutés. Audit panier, recherche, checkout, root, shell et fonction placeOrder. Commits 54244102 panier Taco neutralisé; c5014469 recherche PPP remplacée par lien menu Taco; b5d78a43 checkout Taco bloqué avant montage du formulaire PPP; 1bafc5e3 placeOrder refuse Taco via currentBrandId avant création de commande. Garde-fous provisoires, non compilés; ne constituent pas une isolation serveur exhaustive (host/proxy, autres endpoints, accès commandes, paiement, catalogue et état partagé à auditer). Métadonnées checkout PPP encore à corriger. Aucun paiement, commande, fusion ou déploiement. Prochain geste: CI/checkout complet avec Bun, tests/typecheck/build, audit des endpoints restants et métadonnées, puis intégrations réelles. NON FINALISÉ; courriel final non envoyé.


## 2026-12-10 — Reprise après 0ef39e86
Notes GitHub, journal et fiche maître Drive relus. Terminal retesté réellement: Node 22.16.0, Bun absent, git ls-remote échoue DNS github.com, /mnt/data sans checkout. 0/4 contrôles exécutés; aucun run push pour cd6ed235. Trois commits applicatifs: 41ef7365 métadonnées checkout Taco noindex; 4cccc954 refus Taco dans checkOrder, cancelMyOrder, listMyOrders et getOrderById; cd6ed235 option Interac indisponible pour Taco. Garde-fous non compilés, dépendants du host; endpoints admin et webhooks non certifiés. Audit menu-repository: catalogue statique partagé filtré par emplacement, pas par marque; brandItems utilise IDs Clover de marque mais prix v3 non certifiés. facts.ts primaryOrderUrl peut encore pointer vers Clover partagé: priorité suivante, avec audit item-sheet et recommandations. Audit customer/repositories: backendEnabled=false; architecture exige identité centrale TAKATAK, pas de base clients locale indépendante. Ne pas contourner cette règle: obtenir contrat API TAKATAK, projection tenant Taco, PostgreSQL/SMTP côté autorité, tests sans envoi réel. Aucun paiement, commande, fusion, déploiement ni courriel. NON FINALISÉ.


## 2026-12-10 — Reprise après 8fe79d3f
GitHub et deux documents Drive relus. Terminal vérifié: Node 22.16.0, Bun absent, /mnt/data vide, git ls-remote DNS github.com code 128; 0/4 contrôles. ac3fa03e: primaryOrderUrl renvoie checkout interne pour origine canonique Taco, pas Clover partagé; previews et autres appels restent à auditer. 783f7fcd: vitrine Taco masque prix/menu non certifiés, hero, ItemSheet, CartBar, SameKitchen et bouton direct; avis FR/EN/ES, téléphone conservé. Mesure provisoire non compilée, pas catalogue final. Audit admin.server: session PPP avec secrets dédiés et cookie signé, aucune portée tenant Taco explicite; current.ts privilégie X-Forwarded-Host, vérifier proxy et hôtes autorisés. Webhooks non audités exhaustivement. Contrat identité retrouvé dans Taco src/lib/security/takatak-auth.server.ts et takatakca/takatak-v1 src/lib/auth/oauth-consent.ts (main a6b859ba): OAuth 2.1/OIDC, code+PKCE S256, nonce, client_secret_basic, JWKS, issuer/audience/expiry, scopes openid email profile phone, consentement central. Client Taco, callback, projection tenant, inscription et PostgreSQL/SMTP réels non certifiés. Ne pas créer de base clients parallèle. Prochaine étape: vérifier CI et compiler, rechercher routes webhook/admin et client OAuth Taco, tester isolation host/proxy et catalogue v3, puis connecter identité centrale avec configuration autorisée. Aucun achat, commande, paiement, fusion, déploiement ou courriel. NON FINALISÉ.


## 2026-12-10 08:07 EST — CI et isolation administrative
Notes GitHub et Drive relues. Workflow dédié .github/workflows/taco-verify.yml créé bde50732, push branche uniquement, permissions lecture, aucun déploiement/secrets. Run 48552688796 SUCCESS, quatre étapes install Bun verrouillé, Vitest, TypeScript, Nitro build confirmées success par jobs. SHA antérieur aux correctifs suivants. 62dec05f retire X-Forwarded-Host comme source implicite; 8d62b2aa désactive credentials admin PPP pour Taco; cinq routes webhook refusent Taco 503 avant traitement: BMO 7d663ac7, Clover 15bae0ec, DoorDash f11bb3ab, provider deaad345, Uber c44c4c33. Proxy/host et isolation complète restent à tester; garde-fous provisoires. Run tête c44c4c33: [{"id":48552814463,"status":"in_progress","conclusion":null}]. Supabase TAKATAK pcjfahhlozsseqqevimi: SELECT métadonnées auth.oauth_clients puis recherche client_name ILIKE %taco% OU redirect_uris contenant tacomontreal.ca: 0 ligne. Aucun secret lu/affiché, aucune écriture ni création. Client OAuth Taco non retrouvé selon ces critères, inscription PostgreSQL/SMTP non certifiée. Prochain geste: certifier CI tête finale, corriger échecs, vérifier proxy et tests négatifs, obtenir décision/config client OAuth Taco autorisée, catalogue v3 et intégrations. Aucun paiement, commande, fusion, déploiement ou courriel final. NON FINALISÉ.


## 2026-12-10 08:13 EST — Régression CI admin
Notes GitHub/Drive relues. Runs 48552814463 et 48552916554 FAILURE. Logs job 149174018569: install/typecheck/Nitro SUCCESS, Vitest 280 pass, 8 fail, 14 skip; BMO 5, access 1, dispatch-admin 1, dev-route-guard 1. Cause identifiée: secrets() dépendait du host implicite Taco hors contexte HTTP, invalidant aussi vérifications pures et Request PPP. 0b8a234f sépare secrets purs des gardes session/config/connexion et conserve garde raw Request; 3cd4e0ba fixture dispatch host PPP explicite; 7966cc71 ajoute 7 tests isolation (cookie PPP refusé Taco même forwarded PPP, PPP valide, host Taco, cinq webhooks 503). CI 48553897561 queued pour premier correctif; tête tests pas encore run visible. Ne pas déclarer PASS avant résultat final. Proxy réel non certifié, OAuth Taco non créé. Aucun achat, paiement, commande, fusion, déploiement ni Gmail. Prochaine étape: récupérer CI 7966cc71 et tête documentaire, corriger éventuels échecs, vérifier tests négatifs, proxy et OAuth autorisé. NON FINALISÉ.


## 2026-12-10 08:18 EST — Régression résiduelle
GitHub/Drive relus. Runs 48553897561, 48553906675, 48553933524, 48553975257 tous FAILURE définitifs. Dernier job 149178102661: 294 PASS, 1 FAIL, 14 SKIP; install/typecheck/Nitro PASS. Les 7 tests taco-isolation.test.ts PASS (40 ms). Dernier échec dev-route-guard: adminConfigured dépend du contexte implicite; 02baeb03 utilise adminRequestAuthorized(request) explicite et conserve refus cookies dupliqués; e45e8f92 ajoute test négatif /dev Taco avec cookie PPP et forwarded host PPP. Run 48554915489 in_progress au dernier contrôle; nouvelle tête non certifiée. Proxy réel et OAuth restent bloqués, aucun client créé. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. Prochain geste: obtenir résultat final des nouvelles CI, vérifier 8 tests isolation dont /dev, puis catalogue v3 et intégrations sans geste Matt. NON FINALISÉ.


## 2026-12-10 08:34 EST — CI verte et catalogue isolé
Notes GitHub/Drive relues. Runs 48554915489, 48554935778, 48554967093 SUCCESS définitifs; job 149181627737 confirme install/Vitest/typecheck/Nitro 4/4, 296 PASS, 0 FAIL, 14 SKIP, 33 suites PASS, 4 SKIP. taco-isolation 7/7 et dev-route-guard 5/5 dont huitième test Taco PASS. Proxy LIVE non certifié. Catalogue: source historique main:data/menu.json 18 lignes (17 mexicains + trio familial), 36 calculs canal PASS par calcul JS; commit 27dfa796 crée src/data/taco-master-v3.review.json isolé, review-only, sans publication; 3b274116 rapproche 18/18 IDs site exacts avec clover-item-map.ts, pas preuve marchand LIVE. Fichier maître Drive original retrouvé 1TFxZ6e1STsdkwZpFL3kSZqFNeP2KIkp6, contenu non relu à cette reprise; ne pas certifier prix source frais. 12 IDs actuellement dans config Taco, 6 autres à réconcilier avant activation. Prochain geste: relire XLSX original, comparer 18 lignes et variantes, tester catalogue isolé, vérifier CI nouvelle tête, puis intégrations autorisées. OAuth non créé; aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 — Reprise après be0b3bac
Notes GitHub/Drive relues. CI 48557839237 et 48557881205 SUCCESS définitifs. XLSX original Drive 1TFxZ6e1STsdkwZpFL3kSZqFNeP2KIkp6 relu via fetch: 18/18 prix base concordants (indices export articles 234,1121–1257), 36 calculs canal déjà vérifiés; 12 groupes de modificateurs retrouvés avec choix/prix/min/max source. 606cd7c7 enrichit JSON review avec provenance et groupes. db78e375 ajoute six IDs exacts à allowlist Taco (NRZZ3XN458F8E,K199BVVZJ3WEP,XN2YG06BHX63W,TQ3WPBPYVFH20,CSH40D9HQ784J,PSV66A91RNA7E). af634426 ajoute 20 tests (unicité, 18 lignes prix/groupes, allowlist). Catalogue reste non publié, rapprochement choix/IDs modificateurs Clover et tarifs suppléments par canal non certifiés. Aucun achat, paiement, commande, OAuth, fusion ou déploiement. Prochain geste: CI finale, corriger régressions, rapprocher chaque choix modifier Clover et vérifier prix variantes/suppléments avant réactivation. NON FINALISÉ, courriel non envoyé.


## 2026-12-10 08:46 EST — CI catalogue et rapprochement modificateurs
Notes GitHub/Drive relues. CI 48559005320 et 48559034918 FAILURE définitifs; 315 PASS, 1 FAIL, 14 SKIP; 20/20 nouveaux tests catalogue PASS, typecheck/build PASS. Ancien plafond 12 produits franchise incompatible Taco 18; 9f6fb67d impose exactement 18 Taco et conserve plafond autres marques et contrôles photos/slots. 8ae61a0e crée docs/taco-modifier-reconciliation.json, rapprochement strict noms normalisés groupe/choix parmi groupes attachés à chaque article snapshot Clover 2026-10-29. 919 occurrences article/groupe/choix, 242 correspondances uniques prix identique, 677 non résolues; aucune association approximative. Prix canal calculés pour revue, pas certifiés transactionnellement. Catalogue toujours neutralisé; prochaine étape CI finale, analyser alias groupes/choix avec preuve et écarts, photos Canva non inspectées. Aucun achat, paiement, commande, OAuth, fusion, déploiement ni Gmail. NON FINALISÉ.


## 2026-12-10 — Reprise après 56d2caa4
Notes GitHub/Drive relues. Runs 48559952573,48560004005,48560044961 FAILURE définitifs; 315 PASS,1 FAIL,14 SKIP, catalogue 20/20 PASS. Échec photo K199BVVZJ3WEP (tacos bœuf haché), seule référence absente photos.generated parmi 18; test conservé. Canva recherche Tacos Bœuf: candidat DAHL_-9YXhM Tacos Boeuf, page 1 PBWJNwny0WdgKdFQ, 1600x1200, thumbnail retourné mais non inspecté visuellement; aucune intégration. Commit 653cbdf9: six alias groupes documentés par groupes attachés et listes choix, rapprochement strict choix normalisés: 613/919 prix identiques, 306 non résolus, +371. Tarifs canal calculés, non certifiés LIVE. Reste notamment trio/combo et variantes libellés boissons; ne pas forcer équivalence. Prochain geste: inspection visuelle Canva et export binaire officiel, vérifier CI, réconciliation trio/combo avec preuves, garder catalogue désactivé. Aucun achat, paiement, commande, OAuth, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 09:32 EST — Candidats trio/combo et photo
Notes GitHub/Drive relues. CI 48560698010 FAILURE définitif. Canva DAHL_-9YXhM read_design et get_design_pages retournent texte Tacos Boeuf et URL miniature uniquement, pas pixels ni export binaire; inspection visuelle non réalisée, aucune intégration. 87fe71e9 documente 306/306 candidats restants via groupe attaché et boisson exacte normalisée: 153 trio frites maître 542 vs petite frite Clover 500 (+42 cents), 153 combo poutine classique maître 758 vs petite poutine Clover 700 (+58 cents). Portion/équivalence non prouvée; 613/919 correspondances certifiées documentaires inchangées, 306 candidats non approuvés. Prix calculés uniquement, pas activation. Prochain geste: accès rendu/export officiel Canva, validation portion/écart trio combo par source ou Matt, CI finale. Aucun achat, paiement, commande, OAuth, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 09:59 EST — Sources commerciales complémentaires
GitHub relu; Docs API 429, relecture Drive réussie via fetch. CI tête b6766918 run 48569047813 FAILURE définitif. PDF interne feuille-prix-emporter-taco-mexican.pdf (1n3Fu9QgVwAs0FfHqDTBFwfwLkBhB1utf) relu: politique distincte DoorDash moins 30% pour ramassage magasin, ne confirme ni portions ni prix des deux modificateurs; ne pas substituer au maître v3. Référence Canva Drive 1jm8qILYpf0nWdhX2GUvQgO6a12FQFWhJ relue: inventaire historique 73 designs, dossier Mexicain 2 logos, ne confirme pas DAHL_-9YXhM. Tentative téléchargement miniature Canva refusée par environnement (URL non préalablement ouverte); aucune inspection ni export officiel, aucune photo intégrée. 613/919 validés, 306 candidats restent bloqués par portions et prix. Catalogue désactivé. Prochaine étape accès authentifié rendu/export Canva et décision documentaire portions/politique commerciale; ne pas répéter recherches déjà effectuées. Aucun achat, paiement, commande, OAuth, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 10:07 EST — Consolidation des décisions
GitHub/Drive relus. CI 48574611023 FAILURE définitif, logs 315 PASS,1 FAIL,14 SKIP; unique échec photo K199BVVZJ3WEP. 6d840375 crée docs/TACO-COMMERCIAL-DECISION.md: 306 occurrences = 18 choix distincts (9 trio,9 combo), chacun sur 17 articles; IDs et tarifs détaillés, décisions portions et politique ramassage. 613/919 validés inchangés, 306 candidats non approuvés. Aucun nouveau rendu Canva disponible, test photo conservé, catalogue désactivé. Aucun achat, paiement, commande, OAuth, fusion, déploiement ou Gmail. Prochain geste: obtenir export officiel Canva et décision documentée sur deux portions/prix et politique ramassage; ne pas répéter audit sans nouvelle preuve. NON FINALISÉ.


## 2026-12-10 10:17 EST — Recherche alternative photo
GitHub/Drive relus. CI 48576305530 FAILURE définitif, logs 315 PASS,1 FAIL,14 SKIP, photo K199BVVZJ3WEP uniquement. Recherche Drive noms Tacos Boeuf/Bœuf, ID et slug puis Boeuf/Bœuf: 0 résultat. Recherche GitHub organisation ID: uniquement mapping et snapshot PPP/BMBD et audit Taco, aucune référence photo retrouvée. Canva candidat DAHL_-9YXhM déjà documenté; aucun export officiel inspectable nouveau. Test conservé. 613/919 validés, 306 candidats en attente des trois décisions commerciales Matt, catalogue désactivé. Prochain geste: fournir export officiel ou accès authentifié Canva, vérifier visuellement puis intégrer binaire et CI; ne pas répéter recherches sans nouvelle source. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 10:22 EST — Média source Canva identifié
GitHub/Drive relus. CI 48578560118 FAILURE définitif. Canva read_design transaction lecture seule 314650917980651350 (aucune édition) révèle page PBWJNwny0WdgKdFQ: fond MAEvNwyAea8, bannière MAEcRF-Fl5g, photo centrale MAHL_7diZuU, texte Tacos Boeuf. get_assets confirme photo image.png 1254x1254, propriétaire identique au design, tags tortilla/food/plate; miniature URL uniquement, pas pixels ni export officiel. Ne pas confondre média source avec rendu officiel 1600x1200. Aucune intégration ni affaiblissement test. 613/919, 306 candidats en attente Matt. Prochain geste: export PNG page 1 authentifié ou fichier fourni, inspection visuelle, conversion WebP et commit binaire, CI. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 10:30 EST — Préparation intégration photo
GitHub/Drive relus. CI 48579556266 FAILURE définitif. Recherche Drive exacte DAHL_-9YXhM / MAHL_7diZuU: 0 fichier. Aucun outil Canva export PNG disponible; aucun rendu inspecté. Script scripts/clover/photos.ts relu: sortie K199BVVZJ3WEP-1200.webp 1200x900 qualité 72 et -400.webp 400x300 qualité 70, fit cover centre. Attention script régénère toute liste photos depuis _list.tsv, ne pas l'exécuter avec une seule ligne sans préserver les 17 autres et les autres marques. Prochain geste: export PNG officiel authentifié, inspection, conversion deux fichiers, ajout ID à liste existante sans perte, CI. 613/919 validés, 306 en attente Matt, aucune décision. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 10:34 EST — Protection registre photos
GitHub/Drive relus. CI 48581351782 FAILURE définitif. 07824689 corrige scripts/clover/photos.ts: registre reconstruit depuis toutes paires 1200/400 présentes sur disque et IDs snapshot, non uniquement lot importé. Pas exécuté faute PNG officiel, pas encore certifié CI; présence fichiers ne certifie pas leur contenu. Aucun nouvel export Canva accessible via outils actuels. Photo 17/18, 613/919 modificateurs, 306 candidats en attente Matt sans sollicitation. Prochain geste: obtenir PNG officiel, inspecter, convertir, vérifier registre avant/après et CI. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 10:40 EST — Tests registre photo
GitHub/Drive relus. CI 48581968237 et 48582017482 FAILURE définitifs; logs premier 315 PASS,1 FAIL,14 SKIP, photo K199BVVZJ3WEP uniquement. e54deca7 extrait registeredPhotoIds, 9c5da92b l'utilise dans photos.ts, 926c20b2 ajoute deux tests préservation paires existantes et refus paires incomplètes/IDs inconnus. CI nouvelle tête à certifier. Aucun nouvel export PNG officiel disponible; pas de conversion ni intégration, test photo conservé. 17/18 photos, 613/919 modificateurs, 306 candidats en attente Matt sans sollicitation. Prochain geste: certifier tests registre, obtenir export authentifié, inspecter et convertir, vérifier registre réel et CI. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 — Certification tests registre
GitHub/Drive relus. CI 48583294622 et 48583353431 FAILURE définitifs. Logs tête aa6d03a9: photo-registry.test.ts 2/2 PASS, 317 PASS,1 FAIL,14 SKIP, install/typecheck/Nitro PASS; unique échec K199BVVZJ3WEP photo. Aucun export PNG officiel nouveau, aucune conversion/intégration. Registre testé sur fixtures, conservation réelle après import non certifiée. 613/919, 306 candidats en attente Matt sans sollicitation. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. Prochain geste uniquement avec nouvelle source: export officiel Canva, inspection, conversion et CI. NON FINALISÉ.


## 2026-12-10 — Métadonnées publiques Taco
GitHub/Drive relus. CI e53ad086 run 48586092457 FAILURE définitif. Browser list_tabs refuse contexte navigateur originel; aucun outil export Canva disponible. 594ac855 corrige SEO/llms.txt Taco pour ne pas promettre commande ni afficher prix historiques; 9b57b3a2 retire offres/menu/actions et images hero du JSON-LD Taco pendant attente, autres marques inchangées. Deux tests métadonnées ajoutés, CI non certifiée. 17/18 photos, 613/919 modificateurs, 306 en attente Matt sans sollicitation. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. Prochain geste CI exacte, corriger régression éventuelle, obtenir export officiel via contexte authentifié. NON FINALISÉ.


## 2026-12-10 11:00 EST — Certification métadonnées
GitHub/Drive relus. CI 48586684564 tête 6a55c7d3 FAILURE définitif; taco-metadata.test.ts 2/2 PASS, 319 PASS,1 FAIL,14 SKIP; install/typecheck/Nitro PASS. Unique échec photo K199BVVZJ3WEP. Aucun nouveau contexte authentifié ni export Canva disponible; ne pas répéter les tentatives identiques. Aucun PNG/WebP intégré. 17/18 photos, 613/919 modificateurs, 306 en attente Matt. Prochain geste sur nouvelle source: PNG officiel page 1 DAHL_-9YXhM, inspection, conversion, intégration et CI. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 — Périmètre succursales Taco
GitHub/Drive relus. CI 48587302866 FAILURE définitif. Aucun nouvel accès export Canva authentifié. Travail indépendant: 2062da23 retire Hochelaga du registre Taco et descriptions FR/EN conformément exclusion documentée; a3c1a921 adapte test historique toutes marques Hochelaga pour exception Taco et vérifie liste NDG/SL, llms et JSON-LD. Autres marques inchangées, contrôle photo intact. CI nouvelle tête à certifier. 17/18 photos, 613/919 modificateurs, 306 en attente Matt. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. Prochain geste CI et export PNG officiel, inspection, WebP. NON FINALISÉ.


## 2026-12-10 — Certification périmètre succursales
GitHub/Drive relus. CI 48588543691 tête 68be85c6 FAILURE définitif, test exclusion Hochelaga PASS, 319 PASS/1 FAIL/14 SKIP, install/typecheck/Nitro PASS; unique échec photo K199BVVZJ3WEP. Aucun nouveau PNG officiel inspectable. Documentation Canva confirme export depuis éditeur authentifié Partager > Télécharger > PNG, page 1; aucun achat autorisé. Aucun changement code requis pour cette CI hors photo. 17/18 photos, 613/919 modificateurs, 306 candidats en attente. Prochaine reprise uniquement avec export officiel ou accès authentifié nouveau, inspection puis WebP et CI. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 11:32 EST — API catalogue public
GitHub/Drive relus. CI 48592432176 FAILURE définitif. Nouvelle tentative Browser list_tabs refus contexte originel, PNG non obtenu. Correctif API /api/public/clover-menu: Taco retourne 503 no-store avant import fournisseur, évite exposition inventaire partagé non certifié. Autres marques inchangées; CI à certifier, test négatif dédié à ajouter. Route gift-cards contient encore PPP, prochain chantier indépendant. 17/18 photos, 613/919 modificateurs, 306 en attente Matt. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. NON FINALISÉ.


## 2026-12-10 — Isolation API et cartes-cadeaux
GitHub/Drive relus. f31845f0 ajoute test GET Clover menu Taco 503/no-store même x-forwarded-host PPP. 3e137ee5 isole gift-cards Taco avec notice FR/EN/ES sans formulaire ni achat, métadonnées noindex, autres marques inchangées. CI à certifier. Aucun nouvel export Canva officiel accessible, 17/18 photos, 613/919 modificateurs, 306 candidats en attente Matt. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. Prochain geste CI exacte et export officiel si nouvelle source. NON FINALISÉ.


## 2026-12-10 11:53 EST — Isolation API mobile et preuves production
GitHub/Drive relus. CI 48595859010 tête 7450b076 FAILURE définitif: 320 PASS/1 FAIL/14 SKIP; install/typecheck/Nitro PASS, seul échec K199BVVZJ3WEP; nouveau test Clover inclus. Après retour quota Work signalé, Browser list_tabs refuse toujours contexte navigateur originel, aucun PNG exporté. Audit routeTree: cinq routes API mobile non protégées; commits 2e2a4cb0 (catalog), 308f028b (place), cfc179ab (check), 61e60b51 (status), 7ea08d05 (cancel) refus Taco HTTP 503/no-store avant imports fournisseur ou lecture body; af97208a ajoute cinq tests négatifs avec forwarded PPP. CI 48598462219 en cours, pas certifiée. /marques/$brandId reste à auditer (affichage intermarque). Relève docs/PRODUCTION_HANDOFF.md relue sur main, absente branche travail; SELECT 1 et SMTP TLS/auth sans envoi nécessitent conteneur réel, pas de connexion terminal disponible; aucun résultat PostgreSQL/SMTP/Clover LIVE. Lecture web accueil tacomontreal.ca (cache 5 jours) affiche ancien écran nouveau site bientôt, /healthz inaccessible via outil; aucun SHA LIVE certifié. 17/18 photos, 613/919 modificateurs, 306 candidats en attente Matt. Aucun achat, paiement, commande, fusion, déploiement ou Gmail. Prochain geste: certifier 5 tests mobile et CI, isoler /marques intermarque, obtenir export PNG authentifié, preuves runtime read-only selon relève. NON FINALISÉ.


## 2026-12-10 12:18 EST — Certification mobile et routes intermarques
GitHub/Drive relus. CI 48598462219 (af97208a) et 48598623016 (6af33bc6) FAILURE définitifs: 325 PASS/1 FAIL/14 SKIP, taco-mobile-isolation 5/5 PASS, install/typecheck/Nitro PASS; unique échec photo K199BVVZJ3WEP. 4cde757b refuse /marques/$brandId autre que Taco sur hôte Taco par notFound, c6338ac3 redirige /marques/ Taco vers accueil sans afficher panier/menu partagé; autres domaines inchangés. 83d84606 ajoute trois tests de navigation (refus PPP/OOEUF, Taco autorisé et redirection liste, maintien PPP); CI nouvelle tête non certifiée. Aucun nouveau PNG officiel ou contexte navigateur authentifié fourni; pas de nouvel essai identique. PostgreSQL/SMTP/Clover/production non certifiés faute accès runtime autorisé. 17/18 photos, 613/919 modificateurs, 306 candidats en attente Matt. Aucun achat, paiement, commande réelle, fusion, déploiement ou Gmail. Prochain geste: vérifier CI exacte et 3 tests intermarques, corriger régressions, audit routes account/auth/locations, export officiel si nouveau contexte, preuves runtime lecture seule. NON FINALISÉ.
