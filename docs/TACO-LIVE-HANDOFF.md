# Taco Montréal — relève opérationnelle (source actuelle)

**Mise à jour : 10 décembre 2026 (America/Toronto)**  
**Dépôt :** `takatakca/TACOMONTREAL.CA`  
**Branche de travail :** `taktak/site-v1`  
**SHA source application vérifié :** `8bc2cc37ba7a9a81e589bd447be8b6e8fdea0fa0`  
**CI source :** [Taco technical verification #48647738979 — SUCCESS](https://github.com/takatakca/TACOMONTREAL.CA/actions/runs/48647738979)

## Décision de release

<badge>NON LIVE — ne pas annoncer TERMINÉ</badge>

La page publique `https://tacomontreal.ca/` affiche encore la page d'attente « Taco Mexican — Notre nouveau site arrive bientôt » et un lien On2Go. Le SHA `8bc2cc37` n'est pas prouvé comme revision exécutée par l'hébergeur. Aucun UUID de déploiement Coolify, log de conteneur, preuve /healthz associée au SHA ou rollback n'a été vérifié.

Aucun accès Coolify/Contabo ou terminal de production n'est disponible dans cette session. Le ticket Contabo `16240531435` est mentionné dans l'ancien blocage, mais son statut actuel n'a pas été vérifié.

## CI et lignes de code

- `taktak/site-v1` à `8bc2cc37...` : le workflow de vérification Taco #48647738979 a réussi Vitest, TypeScript, build Nitro et Chromium local mobile.
- PR #4 `taktak/pppmtl-clone` à `d28bc103...` : run #48578811589 (qualité + PostgreSQL 16/tenant isolation) et run #48578811600 (Android/iOS natif) réussis. La PR reste OPEN + DRAFT; elle n'est pas fusionnée.
- La réconciliation indique 197/57 commits propres, 95/107 chemins, 33 communs et 74 chemins exclusifs au clone encore à auditer. CI verte n'est pas une résolution de cette divergence. `site-v1` reste la base de travail; aucune branche production n'a été décidée.
- L'historique `docs/AGENT_HANDOFF.md` plus bas est une relève PPPMTL copiée avec la base. Ne pas utiliser ses secrets, noms d'application, domaines, UUID, paramètres ou tâches comme configuration Taco. Cette page est la relève Taco applicable.

## Preuves de contenu

- Catalogue de revue : 18 plats et 18 prix de base identifiés/validés dans la source, mais le fichier indique expressément « no live certification or publication ». Rien ne dit que ces prix sont affichés publiquement ou chargés dans la production.
- Photos produit : les 18 IDs Clover Taco ont chacun une paire source WebP 1200/400; le registre global a 169 IDs. `K199BVVZJ3WEP` a été ajouté au commit `7560417fd2d74257ab6ab184ec015a0d80a2f7b6`. Le logo officiel Taco reste absent.
- Modificateurs : 613 correspondances sur 919; 306 candidats non approuvés commercialement, soit 18 choix distincts sur les groupes Trio et Combo. **0/306 approuvé.** Les portions petite frite/petite poutine et la politique tarifaire de ramassage restent à décider.
- Heures canoniques de l'entreprise : 11:00–23:00 tous les jours; l'exception 16:00–03:00 s'applique uniquement à PPP NDG. Hochelaga reste exclu.

## Concurrence

Voir `docs/TACO-COMPETITOR-BENCHMARK.md`: Arriba Burrito, 322 avenue du Mont-Royal E, Uber Eats affichait 4,5/5 et 1 500+ avis; exemples menu 3 tacos birria 23,95 $, burritos 18,95–20,95 $, quesadilla 19,95 $. Le benchmark ne décide pas des prix Taco.

## Blocages qui exigent Matt

1. Nom public définitif : « Taco Mexican » affiché sur le domaine live ou « Taco Montréal » du maître et du nouveau site.
2. Logo officiel de la marque et variantes utilisables.
3. Statut/adresse exacte d'Hochelaga (pause/fermé/ouvert, code postal H1W 2E6 vs H1W 3E4); maintenir l'exclusion avant décision.
4. Périmètre de menu/catégories et approbation des 18 choix distincts de modificateurs; confirmer petites portions et prix/politique ramassage.
5. Liens de marque officiels pour les réseaux et marchés tiers; ne pas inventer les URL.
6. Accès autorisé à l'environnement de production Coolify/Contabo, résolution du ticket `16240531435`, et identification du service/domain/runner exact.

Après ces décisions et l'accès de production, il restera à vérifier dans un environnement autorisé l'état DB PostgreSQL (migration/backups/recovery et isolation), SMTP (sans envoyer avant approbation), OAuth TAKATAK tenant Taco, Clover merchant/inventory/webhook/receipt, et le rollback. Aucun secret à communiquer dans GitHub, Drive ou chat; utiliser le coffre de production.

## Actions de cette session

Aucun merge, déploiement, écriture DB de production, écriture Clover, paiement, achat, essai payant, commande réelle, modification de prix, changement d'identifiants, ou message externe n'a été exécuté. Un brouillon Gmail peut être préparé mais ne sera pas envoyé sans accord séparé de Matt.

## Documents Taco à lire

`NOTES.md` (historique et audit), `BLOCAGES.md` (décisions Matt), `docs/TACO-BRANCH-RECONCILIATION.md` (écart des branches), `docs/TACO-COMMERCIAL-DECISION.md` (choix commerciaux), `docs/TACO-COMPETITOR-BENCHMARK.md` (concurrent), et `WORKLOG.md` (statut du dernier agent).
