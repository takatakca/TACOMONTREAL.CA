# Relève agent — TACOMONTREAL.CA (remplace la relève copiée de pppmtl)

Signé : Taktak — 2026-12-09

## Dépôt
- `src/` : application copiée de pppmtl (db018e1), marque par défaut `tacomontreal` ; NDG 11 h–23 h ; Hochelaga exclu.
- `static-site/` : site statique v1 de l'agent TAKATAK MARKETING (intact). `docs/PRODUCTION_HANDOFF.md` : sa relève de production.
- Les autres fichiers de `docs/` (`PROJECT_STATUS.md`, `TASK_QUEUE.md`, `DEPLOYMENT.md`, etc.) viennent de pppmtl et décrivent PPP : à ne pas lire comme l'état de Taco.

## Vérifié (local, 2026-12-09)
`npx tsc --noEmit` sans erreur ; `npx vitest run` 288 passés / 14 ignorés ; build Nitro réussi ; serveur local : 20 routes publiques répondent 200 sur l'hôte tacomontreal.ca.

## Pas vérifié / pas fait
Aucun test en direct (Clover, paiement, courriel), aucun déploiement. Restes de PPP visibles : `/about` (histoire PPP), liste des marques sœurs sur `/` et `/marques`, `src/config/locations.ts` (Hochelaga, Montréal-Nord), présence externe (`presence-directory.ts`, `around-the-web`), mot « boisson » venant des noms Clover, intégration de livraison (`delivery-dispatch.ts`, nom d'affaire PPP encodé par les tests). Détails : `BLOCAGES.md`.

## Prochaine action exacte
1. Décisions de Matt (voir BLOCAGES.md : nom public, Hochelaga, logo, catalogue v3 lisible par le compte Drive connecté).
2. Réécrire `/about`, supprimer Hochelaga/Montréal-Nord des emplacements affichés, mapper « boisson » → « breuvage » à l'affichage.
3. Rapprocher les prix des 12 plats Taco avec le catalogue v3 (2 écarts connus : quesadilla bœuf 1333 vs 1249, haricots 1233 vs 1149, d'après NOTES.md).

## Ajout 2026-12-10 (Taktak)
- `/about` : page de marque dédiée (nom, textes `brand.about`, 2 adresses, téléphone) ; l'histoire PPP reste réservée à la marque PPP. Titre et description de l'onglet par marque.
- `/order` : filtré sur les articles de la marque (plus de menu PPP : cheeseburger, ailes). Vérifié en local : 0 « boisson », 0 cheeseburger.
- Libellés Clover : « boisson » → « breuvage » à l'affichage (règle de marque) ; test `displayGroupName` aligné.
- Contrôles locaux : tsc propre, ESLint 0 erreur, 288 tests verts, build Nitro OK.
- Reste : Hochelaga hérité dans `locations.ts`/`presence-directory.ts`, prix v3 (accès au catalogue), logo, nom public, concurrent. Voir BLOCAGES.md. Rien de vérifié en production.

## Ajout 2026-12-10 (suite) — Taktak
- Texte visible : 0 « PPP », 0 « Pizzeria », 0 « boisson » sur 20 routes publiques (/marques ne liste plus que Taco). 0 lien vide (/connect). Vérifié sur un build Nitro local, Host: tacomontreal.ca.
- `external-presence.ts` : toutes les URL PPP (réseaux, Uber Eats/DoorDash/Skip, Google/Birdeye, héritage) sont vidées — aucune URL Taco vérifiée n'existe. À fournir par Matt.
- `useOrderingChannels` et `useIsPPP` comparent maintenant à « ppp » (avant : marque par défaut, qui est devenue Taco).
- `src/data/menu.ts` : emplacement NDG nommé avec le nom de marque Taco ; services « Pickup/Delivery » seulement (musique, sports, Wi-Fi retirés : faits de PPP).
- Sections « Même cuisine » et /marques : Taco seul.
- Analyse concurrent : `docs/ANALYSE-CONCURRENT.md` (Arriba Burrito, sources publiques consultées le 2026-12-10).
- Hochelaga : toujours présent dans le code hérité (locations.ts, presence-directory.ts) — NON tranché, décision de Matt.
- Fichiers PPP encore dans `public/brand/` (logo PPP) : utilisés seulement par la marque PPP, pas affichés pour Taco.

## Vérification 2026-12-10 (après 84fca7d) — Taktak
- CI de la PR #4 sur 84fca7d : ios, android, check, schéma PostgreSQL, typecheck/lint/tests/build serveur = tous en succès. PR toujours en brouillon, mergeable, NON fusionnée (attend l'accord de Matt).
- Contrôles locaux refaits sur build frais : tsc propre, ESLint 0 erreur, 288 tests verts, 20 routes HTTP 200 avec 0 PPP / 0 Pizzeria / 0 boisson / 0 href vide.
- Toujours en attente de Matt : nom public, logo, catalogue v3, Hochelaga, liens officiels, accès production.
