# WORKLOG — TACOMONTREAL.CA

Format : `YYYY-MM-DD | agent | branche → PR | statut | travail | prochaine étape`

2026-12-31 | Claude (cloud) | claude/zod4-20261230 → PR brouillon | revérifié en local (build, typecheck, lint, tests) ; PR ouverte pour la revue | CI, puis oui du propriétaire avant fusion
2026-12-30 | Claude (cloud) | claude/zod4-20261230 → sans PR | done | zod → ^4.6.7 (alerte haute ; audit 5 → 4 modérées) ; build node-server, typecheck, lint 0 erreur, 377 tests (35 ignorés) | Revue puis fusion si voulue ; HOLD #10 inchangé ; aucun déploiement
2026-12-26 | ChatGPT Astra | ci/tacomontreal-9-postgres-readiness → suite #9 | done | test de disponibilité inclus, 35/35 PostgreSQL locaux | vérifier la CI sur la PR

2026-12-26 14h35 EST | Claude Sonnet 5.6, lane C4 | fix/c4-deps-8 → PR (issue #8) | done : montées dans les plages (bun.lock), avis 35 → 5 | Reste zod 4 ; aucun déploiement

2026-12-25 | KLEAN (Queue C) | klean/xss-qx66-20261225 → PR | PR ouverte | Correctif XSS GHSA-qx66-fv34-fjm8 (react-start 1.168.60) | CI puis fusion; aucun déploiement fait
2026-12-25 | Claude lane C5 | fix/c5-search-ligatures-20261225 | PR ouverte | Recherche menu : « bœuf » = « boeuf » (œ/æ), surlignage aligné | CI, puis fusion si non gated
2026-12-21 | Codex / TAKATAK | taktak/pppmtl-clone → PR #4 | PR #4 — CI en attente | Correction serveur e4d7dad, environnement 526dd11 et quatre cas de régression 9c6c119; handoff a86753d | CI 50864303896 : ancien test callback PPP rouge (373 passent), corrigé par ffb3412 avec contrôle token exchange ; nouvelle CI exacte, cible Taco isolée et portes marchandes avant fusion/déploiement; paiements non activés

2026-12-16 | Taktak (Claude) | taktak/pppmtl-clone → PR #4 | PR #4 brouillon | Après le clone byte-identique du 12-14 (3bf5015, PPP revenu partout, tsc cassé) : suppression de 2 fichiers orphelins, renommage du mot PPP isolé dans le texte visible (382), menu/commande limités aux plats Taco, /connect redirigé, comptes sociaux PPP retirés | CI à vérifier ; Hochelaga, nom public, logo, v3, liens officiels, production : Matt
2026-12-10 | Taktak (Claude) | taktak/pppmtl-clone → PR #4 | PR #4 brouillon, CI 84fca7d 100 % verte (ios/android inclus) | Retrait du texte/liens PPP (accueil, contact, order, connect, marques), URL sociales/marketplaces PPP vidées, ordering channels corrigés, analyse concurrent Arriba Burrito (docs/ANALYSE-CONCURRENT.md) | Hochelaga, logo, nom public, catalogue v3, accès production : attendent Matt
2026-12-09 | Taktak (Claude) | taktak/pppmtl-clone → PR à ouvrir | PR #4 brouillon | Copie pppmtl + rebranding Taco (marque par défaut, business.ts, textes visibles, menu filtré), fusion de main (site statique v1 déplacé dans static-site/) | Remplacer /about, locations (Hochelaga/Montréal-Nord), « boisson » Clover, logo ; validation de Matt
2026-12-07 | TAKATAK MARKETING | main | done | Site statique v1 : 18 articles v3, devis Clover, Loi 25, inscription, CI | Voir docs/PRODUCTION_HANDOFF.md
