# Taco Montréal — revue des suppléments du 10 décembre 2026

**Décision à prendre avant toute activation.** Confirmer avec le propriétaire les deux bases ci-dessous et les 18 identifiants de choix. Vérifier, pour les deux cuisines Taco, les identifiants du marchand, les rattachements, les limites, les disponibilités et les prix actuels en lecture seule. Toute divergence doit rester bloquée. Le registre historique reste intact et aucun tarif de vente n’a été changé.

## Ce que les sources établissent

| Option sur plat seul | Base documentée | Ramassage Web | Livraison | Choix × plats |
|---|---:|---:|---:|---:|
| Trio, petite frite et breuvage | 5,00 $ | 5,75 $ | 6,00 $ | 9 × 17 = 153 |
| Combo, petite poutine et breuvage | 7,00 $ | 8,05 $ | 8,40 $ | 9 × 17 = 153 |

1. Les trois fichiers d’import Clover, initial, v2 et v3, ont une date de modification du 5 octobre. Les 18 lignes 700 à 717 sont identiques et portent 5,42 $ ou 7,58 $. La date de dépôt en novembre est distincte de la modification des fichiers.
2. Le **Catalogue produits maître v3 du 23 octobre**, règle 5, définit les deux petites portions à 5 $ et 7 $. Les règles de configuration du 24 octobre les réservent aux plats principaux seuls. Chaque groupe est facultatif avec un maximum de 1. Le trio familial est exclu des deux groupes.
3. La **spécification d’intégration site et Clover du 26 octobre**, § 1.1, donne la priorité aux prix Clover à revérifier au paiement. Les calculs illustratifs ci-dessus appliquent × 1,15 et × 1,20 au supplément. La note des 13 et 14 novembre réserve la réduction de 30 % sur DoorDash aux feuilles internes en magasin.
4. Le relevé du 29 octobre concorde avec les petites portions et les deux bases. Groupe Trio `3QY9F5VJ8QFNP`, groupe Combo `R7GHZXQY7WSFM`. Les 17 plats sont cinq nachos, quatre quesadillas, quatre tacos et quatre burritos. Les liens des documents internes figurent dans le journal Drive du projet.

## Contrôles et limites

Les quatre tests de `src/lib/brand/__tests__/taco-modifier-evidence.test.js` vérifient les quantités, les rattachements, les identifiants, la portion, le breuvage, la disponibilité historique, les écarts et le calcul des deux options. Chaque groupe doit contenir neuf choix distincts par plat. Les 613 anciennes concordances de prix restent séparées des 306 candidats sur 919 lignes. Les 306 candidats ont maintenant un appui documentaire sur les portions et les prix. **0 sur 306 approuvé pour la vente.**

Deux écarts de prix de plat restent à traiter séparément. L’import contient 13,33 $ pour Quesadillas Bœuf et 12,33 $ pour Quesadillas Haricots Noirs. Le catalogue du 23 octobre, le suivi de caisse du 25 octobre et le relevé du 29 octobre donnent respectivement 12,49 $ et 11,49 $. L’écart est de 0,84 $ par plat. Les 16 autres prix du fichier de revue concordent avec le relevé historique. Conserver la trace de l’import et contrôler le tarif courant avant publication.

## Ancien import et calculs historiques, en cents

Le tableau conserve les valeurs d’origine de `docs/taco-modifier-reconciliation.json`. Les deux dernières colonnes de prix servent à expliquer l’écart avec les calculs du premier tableau. Ces valeurs ne doivent pas alimenter la caisse.

| Groupe | Choix maître | ID Clover | Libellé Clover | Ancien import ¢ | Snapshot cents | Ancien calcul Web ¢ | Ancien calcul livraison ¢ | Articles |
|---|---|---|---|---:|---:|---:|---:|---:|
| Trio — Frite + Breuvage | Frites + Pepsi | BA2T8KPFJBA4R | PETITE FRITE + PEPSI | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Diet Pepsi | DMBGM0TH2T3FW | PETITE FRITE + DIET PEPSI | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + 7UP | Q7HG1E28JMTAE | PETITE FRITE + 7UP | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Orange Crush | 8S0YTVP2DKNCA | PETITE FRITE + ORANGE CRUSH | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Cream Soda | PMCXPWMN9JJX0 | PETITE FRITE + CREAM SODA | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Root Beer | R0A834JV33TCG | PETITE FRITE + ROOT BEER | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Ginger Ale | WDHDZ17CQYZFE | PETITE FRITE + GINGER ALE | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Coca-Cola / Coke | WNXSM5JYMY3KM | PETITE FRITE + COCA-COLA / COKE | 542 | 500 | 623 | 650 | 17 |
| Trio — Frite + Breuvage | Frites + Bouteille d’eau | 49ATXMDJX8E2C | PETITE FRITE + BOUTEILLE D’EAU | 542 | 500 | 623 | 650 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Pepsi | JKTXHMJ4J9G16 | PETITE POUTINE + PEPSI | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Diet Pepsi | XEFYH2RZH24NC | PETITE POUTINE + DIET PEPSI | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + 7UP | 3GYS1EDCG46G4 | PETITE POUTINE + 7UP | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Orange Crush | SW2JV71SHTZVR | PETITE POUTINE + ORANGE CRUSH | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Cream Soda | RPZD30PB5JZB2 | PETITE POUTINE + CREAM SODA | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Root Beer | NMRV4N73GTHYE | PETITE POUTINE + ROOT BEER | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Ginger Ale | X8G26RZ1B259E | PETITE POUTINE + GINGER ALE | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Coca-Cola / Coke | QVFQ22C5PYB5C | PETITE POUTINE + COCA-COLA / COKE | 758 | 700 | 872 | 910 | 17 |
| Combo — Poutine classique + Breuvage | Poutine classique + Bouteille d’eau | HPVVNZ8894B2G | PETITE POUTINE + BOUTEILLE D’EAU | 758 | 700 | 872 | 910 | 17 |
