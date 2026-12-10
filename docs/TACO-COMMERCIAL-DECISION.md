# Taco — décisions commerciales en attente

Source: docs/taco-modifier-reconciliation.json; snapshot historique 2026-10-29. Aucun changement Clover autorisé. Les 306 occurrences se ramènent à 18 choix distincts. Valider la portion et le prix de chaque groupe avant activation.

| Groupe | Choix maître | ID Clover | Libellé Clover | Base v3 cents | Snapshot cents | Ramassage cents | Livraison cents | Articles |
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

Décision 1: confirmer que frite = petite frite et appliquer le maître 542 cents, ou documenter une autre portion.
Décision 2: confirmer que poutine classique = petite poutine et appliquer le maître 758 cents, ou documenter une autre portion.
Décision 3: confirmer la politique ramassage site vs feuille interne magasin.

Photo K199BVVZJ3WEP : résolue côté source le 10 décembre 2026. La paire officielle 1200/400 est ajoutée dans `public/menu/clover/` et dans `photos.generated.ts` (commit `7560417fd2d74257ab6ab184ec015a0d80a2f7b6`). Les 18 plats source du catalogue ont désormais tous une paire d'images. Cette résolution ne fournit pas le logo officiel et ne lève aucun blocage commercial. La CI de la branche de travail est maintenant verte au SHA `8bc2cc37ba7a9a81e589bd447be8b6e8fdea0fa0` (run `48647738979`). Catalogue toujours non publié/non activé : 0/306 approbation commerciale; les trois décisions de portion et prix ci-dessus restent requises.
