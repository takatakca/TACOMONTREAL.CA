# Blocages et décisions requises — Taco Montréal

Signé : Taktak — 2026-12-05 (heure de Montréal, ~22 h 40)

Chaque point est un conflit de sources ou une règle qui exige l'oui de Matt. Rien n'a été deviné : la règle « lire avant de saisir, conflit = STOP » s'applique.

| # | Sujet | Conflit constaté | Traitement dans ce dépôt | Décision requise |
|---|-------|------------------|--------------------------|------------------|
| 1 | Heures | COMPANY-INFORMATION v3 et issue nº 1 : 11:00–23:00. Fiches annuaires Drive (octobre) : NDG 16:00–03:00, Saint-Léonard 10:00–23:00. L'exception 16:00–3:00 du fichier maître vaut pour PPP NDG seulement. | Heures **non affichées** sur le site (`data/site.json`). | Matt : heures réelles de Taco NDG et Taco Saint-Léonard. |
| 2 | Hochelaga (3583 Sainte-Catherine E) | Fiche maître Drive : « en pause » ou « fermé », non tranché, ne pas utiliser. README et issue nº 1 le listent. Code postal : H1W 3E4 (README, issue) contre H1W 2E6 (COMPANY-INFORMATION, fiches Drive). | Emplacement **exclu** du site. README non modifié. | Matt/Pierre : pause, fermé ou ouvert ; code postal exact. |
| 3 | Nom de marque | Site actuel et Drive : « Taco Mexican » (Taco Mexicano dans le flux Merchant). Dépôt et issue : « Taco Montréal ». | Le site utilise « Taco Montréal » (dépôt, issue nº 1). | Matt : nom public final. |
| 4 | Prix | Le flux Merchant donne des prix « plateforme », base non confirmée. La directive de Matt fixe les règles (livraison ×1,20, ramassage ×1,15) mais le catalogue maître v3 lui-même n'est pas dans le dépôt. | La copie pppmtl utilise ses correspondances Clover. | Fournir le catalogue maître v3 (ou son emplacement Drive). |
| 5 | Photos | Exports Canva finis (bannière jaune + titre) non accessibles depuis cette session ; 29 images du flux marquées « À HÉBERGER ». | Aucune photo. | Fournir les exports Canva ou autoriser leur récupération. |
| 6 | Alerte fraude « appel en cours » | Le paquet par marque est détenu par Taktak. Le site est statique : pas de connexion, de paiement ni de confirmation de commande. | Non intégrée. | Fournir l'extrait tacomontreal.ca avant toute page sensible. |
| 7 | Menu complet | Le flux est le catalogue maître commun : seule la catégorie « Mexicain » (17 articles) est reprise. Les autres articles de Taco (frites, breuvages, etc.) ne sont pas identifiés par marque. | Menu partiel, lien vers la commande. | Matt : liste des catégories de Taco. |
| 8 | Déploiement | Coolify bloqué (ticket Contabo 16240531435, délégué par Matt). Le site en ligne est une page « bientôt » servie par nginx. | **Aucun déploiement.** Build seulement. | Après restauration du serveur et accord de Matt. |

## Règles respectées
Aucun achat. Aucun envoi externe. Aucun WordPress. Aucune base de données (site statique ; si une base devient nécessaire : PostgreSQL sur Coolify, jamais MongoDB). Aucun mode test.

## Mise à jour 2026-12-09 (Taktak) — ce qui reste bloqué

| # | Sujet | État | Ce que Matt doit fournir ou décider |
|---|-------|------|-------------------------------------|
| A | Nom public | « Taco Mexican » (application, Drive, site actuel) contre « Taco Montréal » (dépôt, issue nº 1). L'application utilise « Taco Mexican ». | Choisir un nom ; le changement est un remplacement simple. |
| B | Logo officiel | Aucun fichier fourni ; l'application utilise la marque texte générée. | Fournir le logo (fichier) ou l'accès à l'export Canva officiel. |
| C | Catalogue maître v3 | Tableur Drive 1TFxZ6e1STsdkwZpFL3kSZqFNeP2KIkp6 (cité par la relève du 7 déc.) introuvable depuis le compte Drive actuellement connecté (promohavana.ca@gmail.com). | Reconnecter le Drive takatak.ca@gmail.com ou partager le tableur au compte connecté. Écarts connus avec Clover : quesadilla bœuf, haricots. |
| D | Hochelaga | Exclu du code de Taco ; toujours présent dans `locations.ts` (hérité de PPP). | Pause, fermé ou ouvert ; code postal exact (H1W 2E6 ou H1W 3E4). |
| E | Analyse d'un concurrent direct | FAITE 2026-12-10 : Arriba Burrito, voir docs/ANALYSE-CONCURRENT.md. | Rien (valider si ce concurrent convient). |
| F | Production | Aucun accès aux secrets Clover/PostgreSQL/SMTP depuis cette session ; ticket Contabo 16240531435 délégué par Matt. | Rien de ma part : accès Coolify/coffre côté Matt ou agent Work/Codex. |

| G | Liens externes de Taco | URL PPP vidées ; aucune URL Taco (Uber Eats, DoorDash, Skip, Google, Facebook, Instagram, TikTok) vérifiée dans le dépôt. | Fournir les liens officiels de Taco. |
