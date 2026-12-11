# Taco Montréal — examen des 74 fichiers de la PR nº 4

Le 10 décembre 2026, les 74 contenus de la [PR nº 4](https://github.com/takatakca/TACOMONTREAL.CA/pull/4) ont été contrôlés contre leurs empreintes Git. Aucun fichier du clone n’a été copié et la PR reste en brouillon.

Le calcul part de l’ancêtre `d28285ea41a00a4823210aa4fcef535a6d616d38`. Sur les 107 chemins modifiés par `d28bc103ad1ea169fab5f386bd267ec36d3e8879`, 33 sont aussi modifiés par `8bc2cc37ba7a9a81e589bd447be8b6e8fdea0fa0`. Les 74 autres suivent. La comparaison avec `0e7a8b71` déplace trois fichiers de notes vers les chemins communs. Les 71 autres restent propres au clone.

## Points qui empêchent une reprise directe

- Le clone propose des liens sociaux et de livraison vides. Ils ne prouvent aucune réponse HTTP 404.
- La génération Python dans une copie isolée produit un HTML différent de celui du clone. Le fichier suivi a zéro champ et aucune fenêtre d’inscription. Le fichier régénéré comporte 33 champs répartis en 7 groupes et une fenêtre de démonstration.
- Les libellés Clover du clone donnent « Breuvage incluse » et « Breuvages suggérées ». Limiter une future correction au texte affiché.
- La configuration partagée mélange les adresses et les services de plusieurs marques. Conserver les restrictions du site Taco sur les comptes, les paiements et les autres cuisines.

## Documentation et automatisation

| Nº | Chemin dans la PR | Empreinte | Constat et décision |
|---:|---|---|---|
| 1 | `.github/workflows/static-site-build.yml` | `51d4e8fba8` | La CI reconstruit la page, contrôle horaires et prix, puis lance deux tests Chromium. Réserver cette CI à la variante statique. |
| 2 | `BLOCAGES.md` (désormais commun) | `d9963170a4` | Le document liste les sept décisions du clone. L’accès au tableur a été rétabli pour cette revue. Conserver les constats récents de la branche active. |
| 3 | `README.md` | `03557c4577` | Le fichier décrit la copie de PPP et le répertoire static-site du clone. Ne pas annoncer cette arborescence sur site-v1. |
| 4 | `WORKLOG.md` (désormais commun) | `b2e5e98267` | Le journal suit la CI du clone à 84fca7d. Garder les deux historiques séparés et contrôler la révision exacte. |
| 5 | `docs/AGENT_HANDOFF.md` (désormais commun) | `44384f4453` | La relève rapporte 20 routes locales et 288 tests du clone. Conserver les preuves du service Taco et le suivi de site-v1. |
| 6 | `docs/ANALYSE-CONCURRENT.md` | `a4024e2b0d` | Arriba Burrito est une comparaison utile. Conserver l’analyse distincte du site et écarter les promesses de ramassage ou de régime alimentaire non vérifiées. |
| 7 | `docs/PRODUCTION_HANDOFF.md` | `dff1465b4f` | Le protocole décrit les lectures Clover, PostgreSQL et SMTP. Garder les prérequis de contrôle par succursale sans importer de configuration ni lancer de transaction. |

## Composants

| Nº | Chemin dans la PR | Empreinte | Constat et décision |
|---:|---|---|---|
| 8 | `src/components/account/auth-shell.tsx` | `bcf3795378` | Le clone renomme l’accueil et le retour du compte mais conserve pppBusiness. Garder la page Taco sans authentification locale. |
| 9 | `src/components/account/customer-moment.tsx` | `3fba22e877` | Seul le commentaire sur les félicitations change. Conserver le déclenchement sur événement réel. |
| 10 | `src/components/account/location-preference.tsx` | `6ecafd7b25` | Le texte du choix de cuisine change mais le choix reste en mémoire locale. Attendre une préférence persistante limitée aux deux cuisines Taco. |
| 11 | `src/components/account/marketing-preferences.tsx` | `0dbe05a5a7` | Le titre « Membre Taco Mexican » ne valide ni adhésion ni sauvegarde du consentement. Laisser le panneau inactif. |
| 12 | `src/components/account/member-dashboard.tsx` | `95f9761b6a` | Le tableau de bord promet des points pour les commandes directes. Écarter cette promesse qui contredit le bloc récompenses du clone. |
| 13 | `src/components/account/preferred-name-step.tsx` | `b9da378dab` | Le clone attribue au soutien Taco le déverrouillage du nom figurant sur les reçus. Attendre la politique de l’identité centrale. |
| 14 | `src/components/account/signed-out-hero.tsx` | `018efbd713` | L’écran déconnecté annonce le ramassage et la livraison sans compte déjà disponibles. Conserver l’avis d’indisponibilité. |
| 15 | `src/components/acquisition/acquisition-popup.tsx` | `3cb0e50b90` | Le clone renomme une photo de rôtisserie dans la fenêtre d’inscription. Garder le sélecteur de langue indépendant de l’acquisition. |
| 16 | `src/components/auth/identity-gate.tsx` | `e1483c91c2` | La connexion est présentée comme une façon de gagner des points Taco. Attendre la validation du programme et du rattachement des commandes. |
| 17 | `src/components/brand/brand-mark.ts` | `67ab650ffc` | Le commentaire attribue à Taco le fichier ppp-pizzeria-logo.png. Garder le pictogramme de marque indépendant de ce fichier. |
| 18 | `src/components/brand/ppp-logo.tsx` | `941b5512b0` | Le texte alternatif « Taco Mexican » serait appliqué à l’image réservée à PPP. Préserver le choix du logo selon le domaine. |
| 19 | `src/components/home/account-module.tsx` | `280197cf8f` | L’accueil invite à créer un compte Taco. Garder la redirection des inscriptions vers la page d’information. |
| 20 | `src/components/home/app-preview.tsx` | `acd860ec65` | L’aperçu rebaptise les écrans de commande et propose l’installation sur téléphone. Attendre la validation du menu, du panier et de l’application Taco. |
| 21 | `src/components/home/follow-ppp.tsx` | `4d07c2b0fc` | Les libellés sociaux changent mais les quatre liens sont vides dans le clone. Masquer les icônes sans destination vérifiée. |
| 22 | `src/components/home/franchise-careers.tsx` | `e1ed0cd586` | Les appels au franchisage et au recrutement changent de marque. Conserver les redirections de /franchise et /careers vers /support. |
| 23 | `src/components/home/fresh-from-ppp.tsx` | `e12f109ca9` | Le titre et les étiquettes sociales changent. Ne pas reprendre le filtre qui accepte une URL vide lorsqu’elle figure dans la configuration. |
| 24 | `src/components/home/gift-card-block.tsx` | `3ef1c01fb6` | La carte-cadeau porte le nom Taco Mexican et la mention NDG. Garder /gift-cards informative tant que son utilisation reste à confirmer. |
| 25 | `src/components/home/hero.tsx` | `8b1d8c77fd` | Seul le nom de la bannière change. Garder la vitrine dédiée pour éviter pizza, poulet et promotions du catalogue partagé. |
| 26 | `src/components/home/location-strip.tsx` | `1dde9b5a99` | Le bandeau annonce une expansion de Taco. Conserver uniquement les deux cuisines confirmées et la page /locations. |
| 27 | `src/components/home/locations-section.tsx` | `e689e54fa5` | Les titres des cartes et le texte alternatif de la devanture deviennent Taco NDG sans nouvelle photo. Conserver les deux fiches Taco. |
| 28 | `src/components/home/need-help.tsx` | `696b5c25e1` | Le bouton d’appel est renommé mais dépend encore de la succursale ouverte. Garder le téléphone officiel dans l’assistance Taco. |
| 29 | `src/components/home/order-your-way.tsx` | `75e77d1e78` | Le bloc valorise la commande directe et affiche les trois URL de livraison vides. Conserver la commande désactivée et masquer ces liens. |
| 30 | `src/components/home/rewards.tsx` | `38833037d6` | Le texte trilingue confirme que les points ne sont pas comptabilisés. Garder le message Taco existant sans promouvoir de cartes-cadeaux. |
| 31 | `src/components/home/story-band.tsx` | `0b88fbd381` | Le récit attribue à Taco des origines à Montréal-Nord puis un passage à Sainte-Catherine Est. Conserver les seuls faits validés. |
| 32 | `src/components/home/story-timeline.test.ts` | `d14ff3a9b7` | Le titre et l’erreur attendue sont renommés mais le test impose toujours six emplacements. Garder les tests Taco limités à son réseau. |
| 33 | `src/components/home/story-timeline.ts` | `5b8a3da9fa` | Le message d’erreur et l’origine à Montréal-Nord sont renommés. Écarter la chronologie qui inclut encore Chambly, Brossard et Sainte-Catherine Est. |
| 34 | `src/components/i18n/language-switcher.tsx` | `888c724e2b` | Seul le commentaire sur la langue de session change. Conserver le sélecteur trilingue partagé. |
| 35 | `src/components/layout/ppp-footer.tsx` | `3df1911614` | Les libellés sociaux et de commande changent dans le pied de page réservé à PPP. Garder BrandFooter pour Taco et préserver PPP. |
| 36 | `src/components/marketing/stay-in-the-loop.tsx` | `dec2ee772c` | Le clone renomme les offres par courriel mais le formulaire bloque l’envoi. Attendre une inscription et un consentement vérifiables. |
| 37 | `src/components/menu/menu-item-image.tsx` | `e77933c81e` | Le texte de secours d’une photo cassée devient Taco Mexican pour toutes les marques. Préférer le nom du domaine actif si ce composant est réutilisé. |
| 38 | `src/components/order/delivery-address-form.tsx` | `55ecefd221` | Le clone renomme la sauvegarde d’adresse locale et celle du compte. Attendre la validation de l’identité et de la conservation des données. |
| 39 | `src/components/presence/around-hero.tsx` | `4bb574e56b` | Le clone attribue à Taco une devanture de nuit et un historique de première cuisine. Garder /around-the-web redirigé vers l’assistance. |
| 40 | `src/components/presence/google-trust-card.tsx` | `326bdf8d56` | L’invitation à lire les avis suppose une fiche Google principale Taco. Attendre un lien vérifié par succursale. |
| 41 | `src/components/presence/presence-cards.tsx` | `24f34e7180` | Seul le commentaire sur les fiches historiques est renommé. Conserver le composant partagé. |
| 42 | `src/components/social/social-card.tsx` | `8f1589aca6` | La signature « De Taco Mexican » s’appliquerait aux publications éditoriales communes. Attendre la validation de leur provenance. |
| 43 | `src/components/support/ask-ppp.tsx` | `fc10ba41f8` | La recherche locale attribue les articles d’aide partagés à Taco. Garder la FAQ dédiée et ne pas promettre un suivi de commande. |
| 44 | `src/components/support/support-router.tsx` | `bb4799407f` | Le clone introduit « Taco Mexican Direct » dans le parcours d’assistance. Conserver les contacts vérifiés sans promettre un accès aux comptes. |

## Configuration, contenus et routes

| Nº | Chemin dans la PR | Empreinte | Constat et décision |
|---:|---|---|---|
| 45 | `src/config/business.ts` | `014eaddc40` | Le clone retire les avis de PPP et impose Taco Mexican à NDG. Conserver les faits Taco par domaine et attendre le nom officiel. |
| 46 | `src/config/external-presence.ts` | `5daebadfcc` | Le clone vide les liens Uber, DoorDash, Skip et sociaux de PPP. Masquer tout lien Taco non vérifié sans effacer les destinations des autres marques. |
| 47 | `src/config/locations.ts` | `88a4074b50` | Seuls les noms NDG et Saint-Léonard changent. Écarter ce registre qui garde les fiches PPP Hochelaga et Montréal-Nord et active la commande directe à NDG. |
| 48 | `src/context/ppp-store.tsx` | `f3691cc0a4` | Le commentaire donne l’anglais comme langue initiale de Taco sans modifier le code. Garder le français par défaut sur les franchises. |
| 49 | `src/data/menu.ts` | `6595436ed2` | Le nom devient dynamique et trois services sont retirés. Le canal Direct reste proposé, donc conserver le catalogue Taco distinct. |
| 50 | `src/data/support.ts` | `e424be80bc` | La FAQ rebaptise le suivi et les points de fidélité. Conserver les réponses Taco existantes tant que ces services sont inactifs. |
| 51 | `src/i18n/en.ts` | `0113c90308` | Les textes anglais de compte et d’historique recommandent encore trois plateformes. Conserver les messages de disponibilité vérifiée. |
| 52 | `src/i18n/es.ts` | `a441dec02c` | Les textes espagnols promettent une inscription et des favoris. Garder les traductions Taco sans ces promesses. |
| 53 | `src/i18n/fr.ts` | `d7ecf732c9` | Les textes français invitent à retrouver les commandes et adresses enregistrées. Différer tant que la session client Taco reste désactivée. |
| 54 | `src/i18n/types.ts` | `1cf5a97b08` | Seul le commentaire change de marque. Conserver le type de langue partagé. |
| 55 | `src/knowledge/index.ts` | `c52b7d498e` | Les réponses trilingues attribuent pizzas et poulet rôti à Taco et comptent toutes les succursales. Garder les faits propres aux deux cuisines Taco. |
| 56 | `src/lib/integration/__tests__/clover.test.ts` | `12e29ed188` | Le test attend Breuvage après retrait du code Ac-6. Reprendre ce cas avec le pluriel et l’accord masculin avant toute intégration du formatage. |
| 57 | `src/lib/integration/providers/clover/catalog.ts` | `1c26fef4e4` | Le clone remplace boisson par breuvage mais produit « Breuvage incluse » et double une règle anglaise. Adapter uniquement l’affichage Taco et préserver les données de caisse. |
| 58 | `src/routes/__root.tsx` | `a832856732` | Le clone rebaptise les métadonnées de PPP tout en annonçant pizza et récompenses. Conserver les métadonnées par domaine et la fenêtre réservée à PPP. |
| 59 | `src/routes/admin.dispatch.tsx` | `fa7388ea41` | Le titre de répartition des livreurs devient Taco sans changement de permissions. Maintenir le refus d’accès administratif sur Taco. |
| 60 | `src/routes/admin.integrations.tsx` | `2bd90555d9` | Les étiquettes Food Hub et les colonnes des succursales changent de nom. Garder l’accès fermé faute de routage Taco vérifié. |
| 61 | `src/routes/admin.interac.tsx` | `0496216c41` | Le titre Interac change mais le nom du membre du personnel reste stocké sous une clé PPP. Ne pas activer cette interface. |
| 62 | `src/routes/admin.orders.tsx` | `2abd0a8474` | Le moniteur des commandes change d’en-tête sans modifier la sélection des commandes. Conserver le blocage administratif Taco. |
| 63 | `src/routes/admin.sign-in.tsx` | `c1d07b4b00` | La connexion interne est rebaptisée sans changer l’authentification. Préserver le refus des sessions PPP sur Taco. |
| 64 | `src/routes/dev.menu-audit.tsx` | `d1cd0f8cd2` | Les métadonnées de l’audit NDG deviennent Taco sans changer les données comparées. Garder la protection de la route de développement. |
| 65 | `src/routes/orders.$orderId.tsx` | `92ad0ae2f8` | Le reçu attribue à Taco les demandes Interac en trois langues. Maintenir la redirection vers le compte avant lecture de commande. |
| 66 | `src/routes/orders.index.tsx` | `dade78d345` | Le titre de l’historique promet le suivi depuis NDG seulement. Garder la redirection parente qui bloque la consultation et la répétition des commandes. |

## Site statique

| Nº | Chemin dans la PR | Empreinte | Constat et décision |
|---:|---|---|---|
| 67 | `static-site/data/clover-brand-audit.json` | `ed0eee7f6f` | La photographie historique recense 12 articles de marque, 17 correspondances et 13 groupes. Garder les 18 références de la revue Taco et contrôler la caisse actuelle. |
| 68 | `static-site/data/menu.json` | `b7f26531e2` | Les 18 plats figurent au menu mais seul le trio familial a des identifiants de groupes. Ne pas remplacer les rattachements des 17 autres plats. |
| 69 | `static-site/data/site.json` | `d4695a2f60` | Les deux adresses et l’horaire concordent. Le fichier pointe vers On2Go. Conserver la configuration par domaine sans activer les commandes. |
| 70 | `static-site/index.html` | `3b7417f742` | La copie HTML ne contient ni fenêtre d’inscription ni champ de choix. Sa régénération fait apparaître 33 cases. Ne pas publier cette copie. |
| 71 | `static-site/tests/mobile_help.py` | `6c547b752d` | Le test provoque une collision du bouton d’aide à trois largeurs et vérifie son retour. Réutiliser le principe uniquement si le même bouton est présent. |
| 72 | `static-site/tests/signup_dialog.py` | `027bc912f7` | Le test vérifie la fenêtre en trois langues, sa fermeture et zéro champ. Ne pas le compter comme inscription réussie. |
| 73 | `static-site/tools/build.py` | `ee749548fe` | Le générateur crée sept groupes pour le trio familial et un aperçu sans transmission. Conserver le rendu Nitro et ses contrôles de navigation. |
| 74 | `static-site/tools/checkout_quote.py` | `cee4342170` | Le devis valide les choix et majore la somme avant arrondi. Vérifier la règle d’arrondi et la fraîcheur de l’inventaire avant tout calcul en caisse. |
