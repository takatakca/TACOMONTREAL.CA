# TACOMONTREAL.CA — audit live et état de reprise

**Date de vérification :** 2026-12-11 (America/Toronto)  
**Disposition :** **PARTIEL — audit public et mise à jour documentaire GitHub effectués; site de production non terminé et non certifié.**  
**Périmètre :** consultation publique du domaine, des pages ON2GO/Clover, comparaison concurrentielle et lecture du dépôt GitHub. Aucun courriel, aucune commande, réservation, transaction, achat, paiement, compte, secret, réinitialisation, suppression, déconnexion ou déploiement n'a été effectué.

## 1. Résumé exécutif

Le domaine `https://tacomontreal.ca/` est toujours une page d'attente. Le titre récupéré est **Taco Mexican**; la page affiche « Tacos et burritos — Montréal », « Notre nouveau site arrive bientôt » et un bouton qui envoie vers ON2GO. La vitrine publique ne reflète donc pas l'application plus complète présente dans le dépôt.

Le parcours public observé est :

`tacomontreal.ca` → fiche Taco Mexican sur ON2GO → Clover pour NDG.

ON2GO présente actuellement deux cuisines :
- **NDG** — 6280 avenue Somerled, Montréal QC H3X 2B6; commande en ligne par Clover.
- **Saint-Léonard** — 5839 rue Jean-Talon Est, Montréal QC H1S 1M4; fiche indiquant de passer au comptoir, sans commande via les applications.

Le lecteur Web ne permet pas d'inspecter l'application Clover au-delà de son écran de lancement. Aucun article n'a été ajouté au panier et aucun checkout ou paiement n'a été lancé.

## 2. Vérification du domaine et de l'indexation

| Contrôle | Résultat | Limite |
|---|---|---|
| Accueil HTTPS | **Page lisible — contenu provisoire** | Le code HTTP, les en-têtes et la disponibilité mesurée ne sont pas exposés. |
| Message « bientôt » | **Toujours présent** | Blocage commercial P0. |
| Variante `www` | **Non certifiée** | La consultation Web de `www.tacomontreal.ca` n'a pas fourni de page exploitable. |
| HTTP → HTTPS | **Non certifié dans cette reprise** | Aucun code 301/302/308 ni chaîne d'en-têtes conservés. |
| `robots.txt` / sitemap XML | **Non vérifiés** | L'échec de lecture n'établit pas leur absence. |
| Canonical / hreflang / OG / JSON-LD | **Non vérifiés depuis le HTML brut** | Ne pas prétendre qu'ils sont absents ou valides. |
| Lighthouse / Core Web Vitals | **Non mesurés** | Aucun LCP, INP, CLS, TTFB ou score fiable recueilli. |
| Appareil réel / accessibilité | **Non testés** | Aucun téléphone physique, lecteur d'écran ou audit clavier/contraste dans cette reprise. |

## 3. Menu et commande observés

La fiche ON2GO consultée présente 12 produits et prix de comptoir, taxes en sus. Elle précise que les plateformes de livraison peuvent afficher des tarifs différents.

| Produit ON2GO | Prix affiché |
|---|---:|
| Taco poulet | 4,79 $ |
| Taco steak | 4,79 $ |
| Taco haricots noirs | 3,89 $ |
| Burrito poulet | 9,99 $ |
| Burrito bœuf | 9,49 $ |
| Burrito steak | 9,99 $ |
| Quesadilla poulet | 12,99 $ |
| Quesadilla steak | 12,99 $ |
| Nachos poulet | 15,99 $ |
| Nachos bœuf | 14,99 $ |
| Nachos fromage en sauce | 9,99 $ |
| Trio familial | 35,99 $ |

**Écart catalogue :** le menu statique interne `data/menu.json` contient 18 entrées; ON2GO en expose 12 dans la fiche consultée. Ce décalage doit être rapproché produit par produit avant d'affirmer que les deux catalogues sont synchronisés. Les notes historiques GitHub indiquent 18/198 références prix rapprochées, 180 à examiner; cette progression doit être revérifiée sur le jeu de données actuel. Deux divergences Clover déjà consignées concernent quesadilla bœuf et quesadilla haricots noirs. Ne pas importer en bloc le catalogue commun Merchant ni appliquer deux fois une majoration.

**État de la commande :**
- NDG : lien Clover disponible; contenu de l'application, variantes, frais, disponibilité, panier et commande non vérifiables avec ce lecteur.
- Saint-Léonard : ON2GO indique comptoir seulement; aucune commande en ligne n'est publiée sur la fiche consultée.
- Aucun achat, commande, paiement ou test de carte effectué.

## 4. Conflits de données — décision du responsable requise

### Horaires

Les sources publiques ne concordent pas :
- ON2GO FR, consulté directement le 2026-12-11 : NDG **16 h–3 h**; Saint-Léonard **9 h–21 h**.
- Fiche PPP consultée directement : NDG **16 h–3 h**; Saint-Léonard **11 h–23 h**.
- Résultats ON2GO EN/FR indexés antérieurement : NDG **16 h 30–3 h 15**; Saint-Léonard **9 h–23 h**.
- `COMPANY-INFORMATION.md` v3 (2026-10-31) fixe en règle générale **11 h–23 h**; l'exception 16 h–3 h à 6280 Somerled y est explicitement réservée à **PPP NDG**. `NOTES.md` consigne aussi une confirmation historique Taco 11 h–23 h le 2026-12-07.

**Décision : STOP.** Ne pas propager automatiquement les heures de PPP à Taco en raison de l'adresse commune; demander à Matt les heures exactes pour chaque cuisine et mettre à jour les données après confirmation. En attendant, les heures doivent être qualifiées de non réconciliées.

### Hochelaga

Les anciennes notes décrivent l'emplacement au 3583 rue Sainte-Catherine E comme en pause ou fermé, avec une divergence historique de code postal (H1W 2E6 / H1W 3E4). Des résultats d'annuaire le font encore apparaître, mais les fiches directes ON2GO et PPP consultées aujourd'hui ne présentent que NDG et Saint-Léonard. **Ne pas réactiver ni publier Hochelaga** sans confirmation explicite de son statut et de son adresse exacte.

### Nom public

Le domaine et la fiche ON2GO utilisent **Taco Mexican**; le dépôt utilise **Taco Montréal**; l'ancien flux Merchant contient **Taco Mexicano**. Le nom maître public doit être confirmé avant de réécrire les titres, les données structurées, les profils ou les pages.

## 5. Concurrents — repères publics

- **Calient-Eh**, 5152 rue Sherbrooke Ouest, NDG : concurrent direct de restauration mexicaine rapide. Son site officiel présente un menu détaillé, plusieurs protéines, tacos personnalisables, burrito/bowls, photos et commande en ligne. La vitrine officielle affiche trois tacos à 13,95 $, alors que le site séparé de commande affichait 10,75 $ lors de cette vérification; le prix concurrent n'est donc pas une base de comparaison définitive. À titre de repère arithmétique seulement, trois tacos Taco Mexican à 4,79 $ chacun totalisent 14,37 $; recettes, portions et garnitures ne sont pas nécessairement comparables.
- **Carlos & Pepe's**, 6820 rue Jean-Talon Est, Saint-Léonard : offre mexicaine/Tex-Mex davantage axée restauration sur place et réservation; concurrent adjacent plutôt qu'équivalent exact du comptoir Taco.

Positionnement possible, après confirmation des heures et des prix : tacos à prix unitaire accessible et service rapide. Calient-Eh communique mieux sur le choix, la personnalisation, les photos et la commande directe; Taco doit améliorer la découvrabilité du menu, la sélection de succursale et la clarté de ses canaux.

## 6. Dépôt GitHub — état vérifié

Dépôt : [takatakca/TACOMONTREAL.CA](https://github.com/takatakca/TACOMONTREAL.CA)

- Branche par défaut `main`; notes principales présentes : `NOTES.md`, `BLOCAGES.md`, `COMPANY-INFORMATION.md`, `data/site.json`, `data/menu.json` et `docs/PRODUCTION_HANDOFF.md`.
- **PR #4** — [Clone de pppmtl pour Taco](https://github.com/takatakca/TACOMONTREAL.CA/pull/4) — est encore **ouverte et en brouillon**, branche `taktak/pppmtl-clone`. Elle n'est pas fusionnée. Son handoff décrit des contrôles locaux (TypeScript, 288 tests, build et 20 routes), mais ce ne sont pas des preuves de mise en production.
- `docs/AGENT_HANDOFF.md` sur la branche PR décrit notamment la réécriture de `/about`, le filtrage de `/order`, la suppression du contenu PPP hérité et des contrôles locaux. Les blocs hérités d'emplacements et les liens de plateformes restent à vérifier selon ce handoff.
- Le site live reste une page d'attente : aucune correspondance entre un SHA de production et la branche/PR n'a été établie.

**Décision de sûreté :** notes documentaires mises à jour sur `main`; PR #4 laissée en brouillon et non fusionnée; aucun déploiement, changement de données commerciales, de secrets ou de configuration de production.

## 7. Correctifs priorisés

### P0 — prérequis de lancement
1. Remplacer la page d'attente par la vitrine effectivement approuvée; confirmer d'abord le nom public et les données de succursales.
2. Faire confirmer par Matt les heures Taco NDG et Saint-Léonard; ne pas emprunter l'exception PPP NDG.
3. Confirmer l'état de Hochelaga et le code postal; garder l'emplacement masqué jusqu'à décision.
4. Réconcilier le menu maître / Clover / Merchant / ON2GO et les prix de base, suppléments et règles de canal sans double majoration.
5. Clarifier le parcours par succursale : commande Clover NDG; comptoir Saint-Léonard si cette règle est confirmée.

### P1 — conversion et contenu
6. Publier un menu indexable avec photos officielles, descriptions, options, allergènes et prix validés.
7. Ajouter pages locales, adresses vérifiées, itinéraires, téléphones, horaires confirmés et boutons distincts.
8. Ajouter un sélecteur FR/EN réel et traductions complètes; harmoniser le nom de marque.
9. Vérifier l'intégralité du checkout Clover dans un environnement de test autorisé, sans charge réelle.

### P2 — SEO, performance et accessibilité
10. Vérifier HTTP/HTTPS, hôte canonique, redirections, `robots.txt`, sitemap, canonical, hreflang, OG et schema depuis le code source ou un outil approprié.
11. Mesurer Lighthouse/PageSpeed mobile et bureau; enregistrer LCP/INP/CLS/TTFB.
12. Tester tailles 320/360/390/430 px, clavier, focus, contrastes, lecteur d'écran, zoom et formulaires.
13. Configurer/consulter Search Console pour indexation et requêtes locales.

## 8. Blocages exacts à 100 %

1. **Production :** accès Coolify/serveur et état du ticket Contabo 16240531435 non disponibles dans cette session; le site public sert encore la page « bientôt ». Aucun déploiement n'a été exécuté.
2. **Revue :** PR #4 est encore en brouillon et non fusionnée; attendre revue/accord de Matt plutôt que fusionner ou publier implicitement.
3. **Données :** nom public, heures par cuisine, statut/code postal Hochelaga, catalogue complet et divergences de prix/options nécessitent validation avec les sources propriétaires.
4. **Commande :** Clover rend seulement une coquille JavaScript au lecteur Web; aucune session marchand/sandbox autorisée n'a permis de valider les options et le panier. Aucun checkout n'a été soumis, conformément à la consigne sans achat.
5. **SEO / qualité :** statut HTTP exact, redirections, DNS/TLS détaillés, métadonnées brutes, sitemap/robots, performances et essais mobile/accessibilité restent non mesurés.
6. **Google Drive :** le connecteur Google Drive est désactivé par l'administrateur et sa politique indique que l'installation n'est pas disponible. Aucun accès Drive alternatif autorisé n'est offert dans cette session; la note Drive n'a donc pas pu être modifiée.

## 9. Sources publiques utilisées

- https://tacomontreal.ca/
- https://www.tacomontreal.ca/
- https://on2go.ca/restaurants/taco-mexican/
- https://on2go.ca/en/restaurants/taco-mexican/
- https://www.pppmtl.com/marques/taco-mexican
- https://www.clover.com/online-ordering/6280
- https://calient-eh.com/
- https://carlosandpepes.com/

---

**Disposition finale : PARTIEL — ne pas annoncer « TERMINÉ — TACOMONTREAL.CA ».**  
**Aucune communication externe, aucun achat, paiement ou ordre; aucun déploiement ni reset.**
