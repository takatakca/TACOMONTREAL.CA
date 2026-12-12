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


## Mise à jour — 2026-12-10 (supersède les états historiques ci-dessus)

**Statut global : NON LIVE.** La page publique `https://tacomontreal.ca/` affiche encore « Taco Mexican — Notre nouveau site arrive bientôt » et son lien On2Go. Aucun SHA de la branche de travail n'est prouvé en production. L'accès Coolify/Contabo et le ticket `16240531435` ne sont pas certifiés dans cette session.

| # | Sujet actualisé | Preuve / état courant | Décision ou accès Matt encore requis |
|---|---|---|---|
| 1 | Heures | La source officielle la plus récente est `COMPANY-INFORMATION.md` v3 (2026-10-31) : 11:00–23:00 tous les jours pour les restaurants. L'exception 16:00–03:00 s'applique uniquement à PPP NDG. | Pas de conflit documentaire à reconduire pour Taco; confirmer seulement toute dérogation locale avant publication. |
| 2 | Hochelaga | Toujours exclu du site. État « en pause/fermé » et postal H1W 2E6 vs H1W 3E4 non arbitrés. | Matt/Pierre : statut (pause/fermé/ouvert) et code postal légal exact. |
| 3 | Nom public | Le domaine live montre « Taco Mexican »; le référentiel maître et la branche de travail indiquent « Taco Montréal ». | Matt : confirmer le nom public définitif et la transition du domaine. |
| 4 | Prix et modificateurs | 18/18 prix de base du fichier de revue identifiés comme master vérifié, mais le fichier précise « no live certification or publication ». Reconciliation : 613 correspondances sur 919, 306 candidats non approuvés; 0/306 approbation commerciale. | Matt : portion réelle des petites frites et petites poutines, prix de base correspondant, politique ramassage (règle site vs feuille magasin). Aucun prix/ID Clover ne sera modifié sans ce choix. |
| 5 | Photos et logo | Couverture source des 18 plats du catalogue : 18/18 paires WebP (1200 et 400); photo `K199BVVZJ3WEP` ajoutée au commit `7560417fd2d74257ab6ab184ec015a0d80a2f7b6`. Logo officiel de Taco toujours absent; le pictogramme texte ne le remplace pas. | Matt : fournir/valider le logo officiel, ses variantes et l'usage de la marque. |
| 6 | Menu et canaux | Menu de travail limité aux articles explicitement identifiés; activation commerciale suspendue. Les URLs sociales et marketplace non prouvées ne sont pas inventées. | Matt : confirmer le périmètre de menu/catégories et fournir/valider les liens officiels Facebook, Instagram, TikTok, Google, Uber Eats, DoorDash, Skip, etc. |
| 7 | Alerte anti-fraude | L'extrait spécifique Taco « appel en cours » n'est pas disponible dans le dépôt. Le parcours actuel reste informatif; aucune collecte, authentification ou commande en ligne n'est annoncée comme active. | Fournir l'extrait de marque s'il doit figurer avant tout parcours sensible. |
| 8 | Réconciliation des branches | `taktak/site-v1` est la base de travail. PR #4 clone reste OPEN + DRAFT. Écart non résolu : 197/57 commits propres, 95/107 chemins et 74 chemins exclusifs au clone à examiner. | Revue technique/produit des 74 chemins puis décision explicite de branche/merge; aucun merge automatique. |
| 9 | Hébergement et LIVE | CI de la branche `site-v1` verte au SHA `8bc2cc37ba7a9a81e589bd447be8b6e8fdea0fa0` (run `48647738979`), mais domaine public toujours sur page d'attente. Pas de terminal Coolify/Contabo, de deployment UUID ni de SHA runtime. | Matt : rétablir/autoriser l'accès au véritable environnement Coolify/Contabo et confirmer le ticket `16240531435`; ensuite vérifier TLS, conteneur, SHA et rollback avant toute annonce LIVE. |
| 10 | Services transactionnels | CI PostgreSQL en base éphémère réussie sur la branche clone, mais cela ne prouve pas DB Taco appliquée/configurée en production. SMTP, OAuth TAKATAK et Clover live non vérifiés. | Accès runtime autorisé et configuration propre à Taco, via coffre sécurisé; ne pas transmettre de secrets dans GitHub, Drive ou chat. Ne pas accepter de vrais paiements avant contrôle complet. |

Aucun achat, essai payant, écriture de production, appel Clover en écriture, paiement, commande réelle, fusion, déploiement ou envoi externe n'a été effectué. La revue concurrente du 10 décembre est enregistrée dans `docs/TACO-COMPETITOR-BENCHMARK.md`. Les tests CI sont verts, mais ils ne remplacent pas la preuve de déploiement, les décisions commerciales ou les validations des services réels.

## Mise à jour — 2026-12-12 05 h HNE (Claude · Taktak ; supersède l'état « page d'attente » ci-dessus)

**Statut : le domaine est en ligne, mais pas depuis ce dépôt.** `tacomontreal.ca`, `www` et `tacomontreal.on2go.ca` servent l'application BMBD.CA (`/healthz` : service `bmbd`, commit `2d547be0…`). Les correctifs Loi 25, bulle d'aide et polices locales sont livrés et verts sur `taktak/site-v1` (`c17666d`, `4dde199`), non déployés.

| # | Sujet | Constat | Décision ou geste de Matt |
|---|---|---|---|
| 11 | Application de production | Le domaine Taco est servi par le clone BMBD (consigne §4 de Matt : sites de franchise = clones pppmtl, même menu, commande Clover). `taktak/site-v1` est une vitrine Taco distincte, menu masqué. | Confirmer que Taco reste sur le clone BMBD/ON2GO ; dire si ce dépôt et la PR nº 4 deviennent une référence seulement. |
| 12 | Loi 25 et bulle d'aide en production | Aucune politique de confidentialité, aucun lien Loi 25 et aucune bulle d'aide sur l'hôte Taco en production ; `/privacy.html` y sert la politique MontrealHub/PPP. | Oui par item pour ces changements visuels du site vivant, approbation du texte Loi 25 (à adapter au panier, à la commande, aux comptes et à Clover de BMBD), puis déploiement BMBD (jeton CD). Modèle prêt : `c17666d`, `4dde199`. |
| 13 | Nom public | Production : « Taco Mexican ». Ce dépôt : « Taco Montréal ». | Nom définitif (inchangé depuis le point 3). |
| 14 | Logo | Drive « Taco Mexicano » : « Logo Taco Montréal.png » (8 déc.), logo rond portant **6241.CA** (6241 Léger, fermé). Les 18 nouveaux logos sont dans la librairie ChatGPT (§4), inaccessible ici. | Fournir ou valider le logo Taco officiel sans 6241.CA. |
| 15 | Pop-up d'inscription | Aucun rabais nouveau client dans les notes Taco ; inscription TAKATAK non branchée sur la vitrine. | Montant du rabais nouveau client et activation de l'inscription. |
| 16 | Contact Loi 25 | Politique de `site-v1` : courriel maître du groupe `takatak.ca@gmail.com` (la boîte de marque a un accès non confirmé dans la fiche maître). | Garder cette adresse ou fournir une adresse dédiée (expéditeur SMTP par produit). |
| 17 | Résidus de marque en production | Titres « Bin Molle & Bin Dure » sur `/locations` et `/checkout` de l'hôte Taco (déjà notés « clone residue » dans BMBD.CA). | Correction dans BMBD.CA puis déploiement. |

Rien n'a été fusionné, déployé, payé, signé, envoyé ni modifié dans un compte. Aucun changement dans BMBD.CA.
