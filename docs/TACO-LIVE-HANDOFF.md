# Taco Montréal — relève opérationnelle (source actuelle)

**Mise à jour : 12 décembre 2026, 05 h HNE (America/Toronto) — Claude (Taktak)**  
**Dépôt :** `takatakca/TACOMONTREAL.CA`  
**Branche de travail :** `taktak/site-v1`  
**Dernier correctif applicatif vérifié** [06c54be17738c7154e898d75b4860dbcfe8d120b](https://github.com/takatakca/TACOMONTREAL.CA/commit/06c54be17738c7154e898d75b4860dbcfe8d120b)

## État du 12 décembre 2026 à 05 h HNE — la production n'est pas ce dépôt

**Ce qui est en ligne (lecture seule, GET du 12 déc. 09:38 UTC).** `https://tacomontreal.ca`, `https://www.tacomontreal.ca` et `https://tacomontreal.on2go.ca` répondent 200 et servent l'application multimarque du dépôt [`takatakca/BMBD.CA`](https://github.com/takatakca/BMBD.CA) : `/healthz` = `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}` (commit du 11 déc. 15 h 00, « menu: service traiteur NOEL »). C'est l'application des sous-domaines ON2GO décrite dans `docs/INSTRUCTIONS-MATT.md` de BMBD.CA (§4 : chaque site de franchise est un clone de pppmtl.com, même menu, commande Clover). La page d'attente nginx du 10 décembre n'est plus servie.

Constats sur l'hôte Taco en production : nom affiché « Taco Mexican » ; menu commun complet avec prix et boutons « Ajouter » sur `/menu` ; pages `/order` et `/checkout` (panier vide, aucun formulaire soumis) ; **aucune politique de confidentialité ni lien Loi 25** ; **aucune bulle d'aide** ; sélecteur EN/FR/ES présent ; `/privacy.html` sert la politique MontrealHub/PPP (fichier statique) ; titres de marque BMBD sur `/locations` (« Bin Molle & Bin Dure Locations ») et `/checkout` (« Checkout | Bin Molle & Bin Dure NDG »). Contrôle `python tests/taco_http.py --live --commit 4a68b67…` : 1/20 (seul `/robots.txt` passe ; les autres échouent parce que la production n'est pas la branche Taco).

**Livré sur `taktak/site-v1` (non déployé).**
- `c17666d` — politique `/confidentialite` FR/EN/ES (responsable Pierre Lévesque, président de Quadro Holdings Ltée ; contact `takatak.ca@gmail.com`, (450) 999-4999, 5837 rue Jean-Talon E ; droits, 30 jours, CAI), `/privacy` → 301, lien de pied de page, sitemap ; bulle d'aide en bas à droite (case réservée de la barre mobile ; flottante sur ordinateur). CI [48958241601](https://github.com/takatakca/TACOMONTREAL.CA/actions/runs/48958241601) verte.
- `4dde199` — polices Anton/Barlow servies localement (`/fonts/taco`, OFL) : zéro requête tierce sur les pages Taco. CI [48958685873](https://github.com/takatakca/TACOMONTREAL.CA/actions/runs/48958685873) verte.
- Preuves : 383 tests réussis / 14 ignorés ; tsc ; 22 contrôles HTTP locaux ; Chromium 15 pages × 3 langues × 320/390/430 px + 9 pages à 1280 px, bulle sans recouvrement, zéro requête tierce.

**Pour que ces correctifs atteignent la production (Matt).** Ils doivent être portés dans l'application qui sert réellement le domaine (BMBD.CA), avec un texte Loi 25 adapté à ce qu'elle traite (panier, commande, comptes, Clover) — les notes de BMBD.CA listent déjà « Loi 25 et conditions FR/EN non approuvées ». C'est un changement visuel d'un site vivant (oui de Matt par item) suivi d'un déploiement BMBD (jeton CD et autorisation). Aucun port n'a été poussé dans BMBD.CA.

## État du 10 décembre 2026 à 19 h 37 HNE (historique)

**NON FINALISÉ.** La page publique est toujours une page d’attente. Les domaines avec et sans www servent le même HTML (200, 1 889 octets). Le lien https://on2go.ca/restaurants/taco-mexican/ retourne 200 avec le titre Taco Mexican. Aucune commande n’a été engagée.

Les contrôles directs sont issus des routes du dépôt et de ses tests. Aucune liste distincte de 404 n’a été retrouvée dans les commentaires GitHub ou le journal Drive. Les 17 chemins suivants sur https://tacomontreal.ca répondent tous HTTP 404 avec le même corps nginx de 153 octets.

| Portée | Chemins |
|---|---|
| Santé et indexation | `/healthz`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` |
| Information | `/menu`, `/locations`, `/about`, `/support`, `/faq`, `/phone-order`, `/contact` |
| Pages informatives sans transaction | `/order`, `/checkout`, `/account`, `/gift-cards`, `/offers`, `/rewards` |

Les routes existent sur la branche. L’hôte public ne fournit aucune preuve qu’il sert cette application. Ne pas rediriger les 404 vers l’accueil ni fabriquer de réponse de santé statique.

## Vérifications du code

- [CI 48647738979](https://github.com/takatakca/TACOMONTREAL.CA/actions/runs/48647738979/job/149514395788), révision `8bc2cc37`. Les 17 étapes ont réussi. 368 tests réussis, zéro échec, 14 ignorés. Le fichier de routage intermarques réussit 6/6 dont les trois nouveaux cas. Chromium local réussit 9/9.
- [CI 48682636847](https://github.com/takatakca/TACOMONTREAL.CA/actions/runs/48682636847/job/149637183486), révision `06c54be1`. Les 17 étapes ont réussi. 372 tests réussis, zéro échec, 14 ignorés. Les quatre tests de rapprochement, TypeScript, Nitro et les neuf configurations Chromium sont verts. Les 19 contrôles HTTP locaux ont réussi, dont les 17 chemins initiaux en comptant l’accueil et deux contrôles de santé supplémentaires. Le service indique désormais `tacomontreal` pour Taco et conserve `pppmtl` pour PPP.
- La révision suivante ajoute `/llms.txt` au contrôle HTTP. Vérifier sa CI sur le SHA exact dans le [journal du projet](https://github.com/takatakca/TACOMONTREAL.CA/issues/1).
- Les [74 chemins de la PR nº 4](TACO-PR4-74.md) ont été examinés individuellement à `d28bc103`. Il s’agit du périmètre initial, dont trois fichiers de documentation devenus communs dès `0e7a8b71`. PR en brouillon, aucune fusion ni copie du clone. Les notes de PPP après l’avis de tête dans AGENT_HANDOFF sont historiques.

## Prochain contrôle en production

Maintenir le blocage du déploiement indiqué au ticket nº 1. Après rétablissement et autorisation, identifier l’application, la branche servie, le SHA et le retour arrière. Vérifier que le domaine pointe vers le serveur Nitro Taco pour toutes les routes. Depuis la révision choisie, exécuter `python tests/taco_http.py --live --commit "$(git rev-parse HEAD)"`. Le script effectue uniquement des GET sur le domaine Taco, refuse les redirections et vérifie le SHA, les types de contenu et la marque. La CI utilise exclusivement la boucle locale. Les services marchands nécessitent ensuite leurs propres preuves.

## Preuves de contenu

- Catalogue de revue : 18 plats et 18 prix de base identifiés/validés dans la source, mais le fichier indique expressément « no live certification or publication ». Rien ne dit que ces prix sont affichés publiquement ou chargés dans la production.
- Photos produit : les 18 IDs Clover Taco ont chacun une paire source WebP 1200/400; le registre global a 169 IDs. `K199BVVZJ3WEP` a été ajouté au commit `7560417fd2d74257ab6ab184ec015a0d80a2f7b6`. Le logo officiel Taco reste absent.
- Modificateurs : 613 correspondances sur 919; 306 candidats non approuvés commercialement, soit 18 choix distincts sur les groupes Trio et Combo. **0/306 approuvé.** Les portions et la formule de ramassage Web ont un appui documentaire. Voir [la décision commerciale](TACO-COMMERCIAL-DECISION.md) pour les preuves, les deux écarts de prix des quesadillas et le contrôle actuel de la caisse à obtenir.
- Heures canoniques de l'entreprise : 11:00–23:00 tous les jours; l'exception 16:00–03:00 s'applique uniquement à PPP NDG. Hochelaga reste exclu.

## Concurrence

Voir `docs/TACO-COMPETITOR-BENCHMARK.md`: Arriba Burrito, 322 avenue du Mont-Royal E, Uber Eats affichait 4,5/5 et 1 500+ avis; exemples menu 3 tacos birria 23,95 $, burritos 18,95–20,95 $, quesadilla 19,95 $. Le benchmark ne décide pas des prix Taco.

## Blocages qui exigent Matt

1. Nom public définitif : « Taco Mexican » affiché sur le domaine live ou « Taco Montréal » du maître et du nouveau site.
2. Logo officiel de la marque et variantes utilisables.
3. Statut/adresse exacte d'Hochelaga (pause/fermé/ouvert, code postal H1W 2E6 vs H1W 3E4); maintenir l'exclusion avant décision.
4. Périmètre de menu/catégories et approbation des 18 choix distincts de modificateurs; confirmer les bases de 5 $ et 7 $ et vérifier les rattachements actuels en caisse.
5. Liens de marque officiels pour les réseaux et marchés tiers; ne pas inventer les URL.
6. Accès autorisé à l'environnement de production Coolify/Contabo, résolution du ticket `16240531435`, et identification du service/domain/runner exact.

Après ces décisions et l'accès de production, il restera à vérifier dans un environnement autorisé l'état DB PostgreSQL (migration/backups/recovery et isolation), SMTP (sans envoyer avant approbation), OAuth TAKATAK tenant Taco, Clover merchant/inventory/webhook/receipt, et le rollback. Aucun secret à communiquer dans GitHub, Drive ou chat; utiliser le coffre de production.

## Actions de cette session

Aucun merge, déploiement, écriture DB de production, écriture Clover, paiement, achat, essai payant, commande réelle, modification de prix, changement d'identifiants, ou message externe n'a été exécuté. Le courriel final demeure non envoyé jusqu’à la vérification complète.

## Documents Taco à lire

`NOTES.md` (historique et audit), `BLOCAGES.md` (décisions Matt), `docs/TACO-BRANCH-RECONCILIATION.md` (écart des branches), `docs/TACO-COMMERCIAL-DECISION.md` (choix commerciaux), `docs/TACO-COMPETITOR-BENCHMARK.md` (concurrent), et `WORKLOG.md` (statut du dernier agent).
