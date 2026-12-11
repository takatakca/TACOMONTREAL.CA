# Taco Montréal — Réconciliation technique PR #4 / site-v1 (revue du 10 décembre 2026)

**Complément du 10 décembre, 19 h 36 HNE.** Les [74 décisions par fichier](TACO-PR4-74.md) complètent la revue initiale et remplacent le statut « à examiner » de ce journal. Les 33 décisions initiales restent conservées. Aucune fusion.

Base de travail 7560417fd2d74257ab6ab184ec015a0d80a2f7b6 ; PR #4 d28bc103ad1ea169fab5f386bd267ec36d3e8879 ; ancêtre commun d28285ea41a00a4823210aa4fcef535a6d616d38. Comparaison bidirectionnelle : 197/57 commits propres, 95/107 chemins modifiés, 33 chemins communs. Revue des contenus aux deux SHA, différences de lignes et protections existantes. Ne constitue ni un merge Git ni une résolution exhaustive des 74 fichiers exclusifs clone. Conserver site-v1 comme base de travail, pas une décision de branche production. Portage manuel limité des 3 chemins compatibles et 3 cas de test ; aucune activation marchande. CI de cette nouvelle révision obligatoire.

| Chemin commun | Décision de réconciliation |
|---|---|
| NOTES.md | Conserver les deux historiques par référence ; lire WORKLOG et NOTES du clone ; ne pas remplacer le journal certifié. |
| src/components/franchise/brand-store.tsx | Porter le filtrage contextuel des marques par cuisine ; garder TacoPendingStore, absence de panier, prix et liens marchands. |
| src/components/layout/location-sheet.tsx | site-v1 : deux cuisines de la marque, pas de sélecteur PPP. |
| src/components/layout/order-sheet.tsx | site-v1 : téléphone et avis indisponible ; ne pas rétablir checkout partagé. |
| src/components/layout/ppp-header.tsx | site-v1 : TacoHeader distinct FR/EN/ES, garder PPP pour PPP. |
| src/context/brand.tsx | site-v1 : sémantique PPP explicite ; ne pas renommer commentaires PPP en Taco. |
| src/lib/brand/facts.ts | Porter le paramètre optionnel siteBrandId de PR4 ; garder les faits/SEO/llms et garde checkout Taco. |
| src/routes/about.tsx | site-v1 : annexes trilingues et métadonnées propres ; ne pas reprendre le rendu générique sans contrôle. |
| src/routes/account.tsx | site-v1 : notice sans compte PPP, pas de collecte. |
| src/routes/account_.forgot-password.tsx | site-v1 : redirection /account ; pas de réinitialisation non certifiée. |
| src/routes/account_.sign-in.tsx | site-v1 : redirection /account ; pas de login PPP sous nom Taco. |
| src/routes/account_.sign-up.tsx | site-v1 : redirection /account ; pas de création de compte/récompenses fictive. |
| src/routes/api/public/webhooks/provider.ts | site-v1 : refus Taco 503/no-store ; ne pas retirer garde. |
| src/routes/careers.tsx | site-v1 : redirection /support ; clone décrit pizza/rôtisserie sous Taco. |
| src/routes/checkout.tsx | site-v1 : annexe sans paiement ; clone affiche Clover/Interac non certifiés. |
| src/routes/connect.tsx | site-v1 : redirection /support ; filtrage liens vides du clone utile seulement après confirmation des canaux. |
| src/routes/contact.tsx | site-v1 : annexe trilingue sans collecte/promesse de suivi non certifiée. |
| src/routes/faq.tsx | site-v1 : FAQ Taco vérifiée et trilingue. |
| src/routes/franchise.tsx | site-v1 : redirection /support ; pas d'offre franchise non certifiée. |
| src/routes/gift-cards.tsx | site-v1 : notice sans achat ; conserver idée aperçu clone uniquement si programme validé. |
| src/routes/help.tsx | site-v1 : redirection /support. |
| src/routes/index.tsx | site-v1 : OG non certifiée retirée, pas de métadonnées pizza/poulet/poutine Taco. |
| src/routes/locations.$slug.tsx | site-v1 : redirection /locations pour ne pas exposer lieux hérités. |
| src/routes/locations.index.tsx | site-v1 : deux succursales, exclut Hochelaga et Montréal-Nord. |
| src/routes/marques.index.tsx | Porter le filtre du JSON-LD avec siteBrandId, garder redirection Taco vers accueil. |
| src/routes/menu.tsx | site-v1 : menu en vérification, vitrine isolée. Reprendre filtre produits PR4 uniquement après validation catalogue et prix. |
| src/routes/offers.tsx | site-v1 : annexe sans rabais fictif (clone mentionne poulet/pizza). |
| src/routes/order.tsx | site-v1 : annexe noindex, sans panier/commande ; filtre produits clone à revoir après preuves commerciales. |
| src/routes/phone-order.tsx | site-v1 : téléphone de marque, sans callback ni commande en ligne non certifiés. |
| src/routes/rewards.tsx | site-v1 : annexe sans points ou inscription, conserver transparence clone. |
| src/routes/support.index.tsx | site-v1 : assistance trilingue sans formulaires ou plateformes non certifiés. |
| src/routes/support.order.tsx | site-v1 : redirection /support, pas de recherche de commandes PPP. |
| src/routes/track.tsx | site-v1 : redirection /support ; clone conserve clé ppp_direct, pas de suivi LIVE Taco. |

## Modificateurs — revue de source complète des 306 candidats

Fichier original Drive 1TFxZ6e1STsdkwZpFL3kSZqFNeP2KIkp6, lignes de groupes 700–708 et 709–717, snapshot Git blob 1bd184958f9da3acf176adc26202a65834d6edf3 (29 oct.), master review blob 29cd4b4a29a2df023e4cf328943b0bfafdce4b39, registre docs/taco-modifier-reconciliation.json. Contrôles indépendants sur toutes les occurrences : 306/306 clés uniques, article/groupe maître, groupe attaché au snapshot, ID et libellé choix, disponibilité historique, prix et delta, calcul canal, boisson exacte normalisée, choix/prix dans export original. Aucun échec documentaire. Deux groupes Clover 3QY9F5VJ8QFNP (trio) et R7GHZXQY7WSFM (combo), min 0/max 1, neuf choix chacun, 17 articles chacun. Trio 153 occurrences : maître 542 vs snapshot 500, delta 42, ramassage 623/livraison 650 cents. Combo 153 : 758 vs 700, delta 58, ramassage 872/livraison 910 cents. Les portions petites dans Clover ne sont pas prouvées équivalentes au maître ; politique de ramassage magasin distincte. 0/306 commercialement approuvés ; 613/919 correspondances antérieures inchangées. Aucune modification du registre, prix, ou Clover. Décision documentée sur portions et politique de prix indispensable avant activation.

## Suite

Vérifier CI exacte du commit de portage ; conserver les protections, examiner 74 chemins exclusifs PR4 (dont identité, marketing, mobile), réconcilier sans fusion jusqu'à preuve complète. Coolify bloqué ; aucune demande d'approbation ni connexion. PostgreSQL/SMTP/Clover/LIVE non certifiés. Aucun achat/paiement/commande/déploiement/merge.

## Vérification post-portage — 2026-12-10

La révision de portage est maintenant testée : `taktak/site-v1` SHA `8bc2cc37ba7a9a81e589bd447be8b6e8fdea0fa0`, GitHub Actions [Taco technical verification #48647738979](https://github.com/takatakca/TACOMONTREAL.CA/actions/runs/48647738979) terminée SUCCESS. Le job `verify` a exécuté et réussi l'installation verrouillée, Vitest, TypeScript, build Nitro, installation Chromium et les contrôles navigateur mobile locaux. La certification concerne cette révision source et son navigateur local CI seulement.

PR #4 sur `taktak/pppmtl-clone` demeure OPEN + DRAFT, HEAD `d28bc103ad1ea169fab5f386bd267ec36d3e8879`, avec CI de qualité/PostgreSQL `48578811589` SUCCESS et CI native Android/iOS `48578811600` SUCCESS. Ces deux branches ne sont pas alignées et PR #4 n'est pas fusionnée.

La comparaison bidirectionnelle reste : 197/57 commits propres, 95/107 chemins modifiés, 33 chemins communs et 74 chemins propres au clone encore à examiner. La présente vérification CI ne ferme pas cette revue de 74 chemins et ne donne pas l'autorisation de fusionner ou de basculer la branche de production. Conserver `site-v1` comme branche de travail; aucune décision de release n'a été prise.

**Commercial / sécurité :** 18/18 articles source du master ont une paire d'images WebP 1200/400; la photo `K199BVVZJ3WEP` est présente depuis `7560417fd2d74257ab6ab184ec015a0d80a2f7b6`. Le logo officiel reste manquant. Les 18 prix de base sont revus dans le fichier JSON, mais aucun n'est certifié ou publié LIVE. Les 613 correspondances et 306 candidats de modificateurs sont documentés; 0/306 approbation commerciale. Aucun changement Clover.

**Production :** lors de la vérification publique du 10 décembre, `https://tacomontreal.ca/` servait toujours une page d'attente « Taco Mexican — Notre nouveau site arrive bientôt ». Aucun SHA d'exécution, UUID Coolify, test /healthz du nouveau runtime ni rollback n'a été capturé. CI vert ≠ déploiement LIVE. Aucun paiement, commande réelle, activation d'intégration, merge ou déploiement n'a été effectué.


## Triage des chemins exclusifs au clone — 10 décembre 2026

Une comparaison GitHub API des deux têtes contre l'ancêtre commun `d28285ea41a00a4823210aa4fcef535a6d616d38` confirme **74 chemins modifiés uniquement dans le clone PR #4**, **63 chemins uniquement dans `site-v1`** et **33 chemins communs modifiés**. Le chiffre 74 est un ensemble de chemins à réconcilier, pas un nombre de commits. Les 74 noms ont été triés par fonction; les fichiers à risque fonctionnel ci-dessous ont été lus dans le clone (HEAD `d28bc103...`) et comparés à l'architecture Taco de `site-v1`. Ce tri n'est pas une approbation de portage.

### Décisions par famille

- **Vitrine statique et gouvernance** : `static-site/**`, workflow `static-site-build.yml`, README/notes/handoff et documents de production restent un historique distinct de la vitrine statique. Ils sont conservés, mais ne remplacent pas l'application Nitro/TanStack ni ne prouvent le déploiement actuel.
- **Compte, identité et préférences** : `src/components/account/**`, `src/components/auth/identity-gate.tsx`, acquisition popup et préférences membres supposent une expérience de compte/adhésion. Aucun programme Taco ni consentement/rétention/SSO TAKATAK propre à Taco n'est certifié en production. Ne pas les réactiver par simple copie.
- **Accueil, histoire, récompenses, social et présence** : les composants clone reprennent le narratif, le pass/rewards, les liens sociaux et les coordonnées historiques de la base PPP. Les chemins externes Taco restent non renseignés tant qu'ils ne sont pas confirmés; aucune récompense, promotion ou présence sociale fictive ne doit être publiée.
- **Configuration, catalogue, cuisine et localisation** : le clone conserve des noms internes PPP, des commentaires/configurations de menu génériques et des références au catalogue partagé; son `src/routes/order.tsx` décrit notamment pizza, poulet, sous-marins, pitas et poutine pour NDG, alors que les faits et le catalogue Taco validés dans `site-v1` sont limités. La configuration `src/config/business.ts` affiche encore « Taco Mexican », qui doit attendre la décision Matt. Garder le registre Taco dédié et les 18 items du master de revue, sans reprendre aveuglément la configuration du clone.
- **Commande, livraison et compte client** : `src/routes/checkout.tsx`, `order.tsx`, `orders.index.tsx`, `orders.$orderId.tsx`, `delivery-address-form.tsx` et les feuilles/cart partagés impliquent panier, données de livraison, commandes, statuts et paiement. Ils ne sont pas activés sur Taco; l'identité centrale, l'isolement tenant et le backend de production ne sont pas certifiés.
- **Clover, Interac, webhooks et administration** : `src/lib/integration/providers/clover/catalog.ts`, tests Clover, `src/routes/admin.*` et `src/routes/dev.menu-audit.tsx` appartiennent à la plateforme transactionnelle/administrative clonée. Le catalogue Clover décrit explicitement le site PPP; les écrans d'administration utilisent des conventions d'opérations PPP. Ne pas les porter ni appeler de routes d'écriture sans autorisation tenant et environnement réel certifiés.
- **Support et traduction** : les fichiers support/FAQ et traductions du clone contiennent encore des références et promesses héritées, dont l'ordre direct et des canaux tiers « là où disponibles ». Les pages Taco de `site-v1` gardent la version factuelle/trilingue et les coordonnées vérifiées; les liens non confirmés restent supprimés.

### Résultat de la revue

Aucun des 74 chemins exclusifs au clone n'a été porté dans cette passe. Le code sensible relevé ci-dessus n'est pas un manque à corriger automatiquement : il est volontairement écarté tant que la marque, les canaux, la tarification, l'authentification et la transaction Taco ne sont pas autorisés et prouvés. Les écarts restent consignés, la PR #4 reste OPEN + DRAFT, aucune fusion n'a eu lieu. La source de travail reste `taktak/site-v1`.
