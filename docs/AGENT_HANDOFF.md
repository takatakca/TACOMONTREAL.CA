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
