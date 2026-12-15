# AVATAR — Personnalisation et motivation pédagogique
Date : 14 décembre 2026.
Statut : AVATAR-01 terminé (style A) ; AVATAR-02, AVATAR-03 et AVATAR-04 validés le 14 décembre 2026 ; AVATAR-07 installé au laboratoire le 14 décembre 2026 (moteur `avatar/07-integration-r51`, INFRA `avatar/07-integration`), en attente de la recette personnelle de l'enseignante ; aucune fusion, aucune mise en ligne.
Priorité actuelle : finalisation ergonomique et pédagogique du moteur.

## Objectifs
Avatar facultatif, esthétique moderne pour lycéens, composé de calques : formes du visage, teintes de peau, longueurs et coupes de cheveux, couleurs des cheveux et des yeux, lunettes. Toutes les caractéristiques physiques et des tenues de base accessibles dès le départ, sans catégories de genre imposées. Pas de photo ni de donnée physique réelle exigée.

## Trophées et collection
Enrichir les trophées existants par familles (poésie, grammaire, lexique, expression, culture littéraire, oral, mémorisation, persévérance, maîtrise), sous-catégories et niveaux indicatifs bronze/argent/or/platine. Valoriser découverte, progression personnelle, correction des erreurs, maîtrise et mémorisation durable. Débloquer progressivement tenues, accessoires, objets littéraires et décors. Éviter les récompenses répétables artificiellement. Conserver les acquis et réutiliser la persistance du compte.

## Ligues et coopération — piste exploratoire, non arbitrée
Participation volontaire entre utilisateurs du moteur. Étudier un classement périodique des accessoires débloqués plutôt que des notes, sans désavantager les nouveaux inscrits. Attention : même ce classement peut refléter indirectement le niveau scolaire ou le temps disponible. Préférer éventuellement des défis coopératifs avec objectif commun et récompense collective. Pseudonyme et avatar seulement, aucune note ni profil scolaire partagé, pas de messagerie initiale, possibilité de quitter et masquer son classement. Vérifier confidentialité, modération, équité, sécurité et conformité pour les mineurs avant expérimentation. Pas de classement public ouvert sur Internet.

## Garde-fous
Aucun achat, aucune pénalité d'inactivité, aucune obligation quotidienne, aucun avantage pédagogique réservé aux récompenses. Ne pas favoriser l'usage excessif. Avatar et ligues facultatifs. Pas de nouveau stockage concurrent ; vérifier les contrats et la suppression du compte avant développement.

## Lots indicatifs
- AVATAR-01 : charte graphique et calques.
- AVATAR-02 : créateur d'avatar.
- AVATAR-03 : familles et sous-catégories de trophées.
- AVATAR-04 : règles pédagogiques de déblocage.
- AVATAR-05 : garde-robe, accessoires et décors.
- AVATAR-06 : profil et tableau de bord.
- AVATAR-07 : persistance, sécurité et recette.
- AVATAR-08 : étude d'équité et de confidentialité des ligues et défis coopératifs, puis expérimentation seulement après accord.

Reprise uniquement sur demande explicite, après les priorités actuelles. Aucun changement technique, aucune installation ni mise en production. Les nombres d'options, noms de ligues et conditions de récompenses restent à définir et valider.

## Suivi des lots

### AVATAR-01 — charte graphique et calques (14 décembre 2026, aperçu de conception)

- **Résultat :** prototype interactif autonome du créateur d'avatar, dans la branche `avatar/01-createur` : `composants/experimental/avatar/AVATAR-01-createur.html`, avec sa note `README.md`.
- **Choix proposés :** visage, peau, sourcils, expression, coiffure, couleurs des cheveux et des yeux, lunettes, couvre-chef dont un foulard, tenues de base, accessoires, décors.
- **Trois propositions graphiques sur les mêmes calques :** A pastel doux (charte du moteur), B trait encré, C nuit néon.
- **Récompenses à venir :** visibles et verrouillées, avec leur famille de trophées et un niveau indicatif. Les neuf familles sont représentées. Les conditions ne sont pas définies (AVATAR-04).
- **Architecture :** catalogue déclaratif, rendu SVG par calques dans un ordre fixe, trois emplacements d'accessoires, données `mbf-avatar/1` validées par `validateAvatar`.
- **Décision de l'enseignante (14 décembre 2026) :** style graphique retenu, **A · Pastel doux** (charte du moteur). Les styles B et C sont écartés.
- **Validation pédagogique :** restent à valider le nombre d'options, ainsi que les intitulés et les familles des récompenses.
- **Tests techniques :** Edge isolé (INFRA-TEST-NAV-01), fichier local, requêtes extérieures bloquées : 11/11 réussis.
- **Intégration :** aucune. Composants communs, trophées existants, stockage et moteur non modifiés. Aucun enregistrement, aucune fusion, aucune mise en ligne.
- **Prochain lot (sur demande explicite) :** AVATAR-02, créateur d'avatar, dans le style A.

### AVATAR-02 — créateur d'avatar intégrable (14 décembre 2026, aperçu avant intégration)

- **Décisions de l'enseignante :** style A pastel doux confirmé ; le nombre actuel d'options suffit pour une première version évolutive ; AVATAR-02 autorisé.
- **Résultat :** composant réutilisable dans `composants/experimental/avatar/avatar-02/` (branche `avatar/02-createur-integrable`) :
  - catalogue déclaratif ;
  - rendu SVG par calques ;
  - éditeur `createEditor` ;
  - styles préfixés `.mbfa` ;
  - page d'aperçu montrant l'avatar dans le bandeau du compte (32 px), le tableau de bord (56 px) et la future carte de profil (120 px).
- **Interface :**
  - sept onglets (Visage, Cheveux, Yeux et lunettes, Tenue, Accessoires, Décor, Ma garde-robe), avec un aperçu permanent ;
  - avatar facultatif, modifiable à tout moment ;
  - « Ne plus afficher d'avatar » conserve la garde-robe.
- **Garde-robe anticipée :** éléments disponibles et à débloquer par emplacement, nombre de récompenses obtenues. Une récompense obtenue n'est jamais perdue ; aucun achat ; aucun avantage pédagogique.
- **Récompenses :** intitulés, familles, niveaux et conditions provisoires, à valider en AVATAR-03 et AVATAR-04.
- **Validation pédagogique :** aperçu interactif à valider par l'enseignante avant toute intégration.
- **Tests techniques :** Edge isolé (INFRA-TEST-NAV-01), fichiers locaux, requêtes extérieures bloquées : 19/19 sur les nouveautés. Le contrôle d'AVATAR-01 (11/11) n'est pas rejoué : son prototype est inchangé.
- **Intégration :** aucune. Le moteur actif, les trophées existants et PERSIST ne sont pas modifiés ; aucune fusion, aucune mise en ligne.
- **Prochains lots (sur demande explicite) :** AVATAR-03, familles et sous-catégories de trophées ; AVATAR-04, règles de déblocage ; intégration et persistance en AVATAR-07.

**Validation d'AVATAR-02 (14 décembre 2026).** L'enseignante valide le lot et demande de lancer les suivants.

### AVATAR-03 et AVATAR-04 — familles et règles de déblocage (14 décembre 2026, proposition)

- **Résultat :** `composants/experimental/avatar/avatar-03-04/` (branche `avatar/03-04-recompenses`) contient deux fichiers :
  - `recompenses.js`, avec les données et une fonction `evaluate` pure, sans stockage ;
  - un simulateur fondé sur des profils fictifs.
- **AVATAR-03 :**
  - neuf familles : Poésie, Grammaire, Lexique, Expression, Culture littéraire, Oral, Mémorisation, Persévérance, Maîtrise ;
  - des sous-catégories et quatre niveaux indicatifs (bronze, argent, or, platine), sans classement ;
  - une valeur reconnue par badge ;
  - les dix trophées actuels conservés tels quels et seulement rangés ;
  - 26 badges proposés, soit 36 au total ;
  - chaque élément d'avatar rattaché à un seul badge.
- **AVATAR-04 :**
  - indicateurs cumulés d'éléments distincts, calculés à partir des données existantes, sans nouveau stockage ;
  - aucune série de jours consécutifs ;
  - reprise après une pause valorisée ;
  - acquis jamais retirés ;
  - exercices homologués seuls comptés ;
  - oral et « Construire mes phrases » verrouillés tant que leurs données n'existent pas.
- **Points à confirmer :** précision du rappel « 7 jours après » selon les dates de `history`.
- **Tests techniques :** Edge isolé, requêtes extérieures bloquées : 13/13. AVATAR-02 (19/19) n'est pas rejoué : ses fichiers sont inchangés.
- **Intégration :** aucune. Le moteur, les trophées existants et PERSIST ne sont pas modifiés ; aucune fusion, aucune mise en ligne.
- **Prochaine étape :** validation de la proposition par l'enseignante, puis intégration et persistance en AVATAR-07 sur demande explicite.

**Validation d'AVATAR-03 et AVATAR-04 (14 décembre 2026).** L'enseignante valide la proposition telle quelle :

- les neuf familles, les sous-catégories et les quatre niveaux indicatifs ;
- les 36 badges, soit les dix trophées actuels inchangés et 26 nouveaux ;
- le rattachement des 14 éléments d'avatar ;
- les règles de déblocage et leurs garde-fous.

Cette validation ne lève pas les réserves suivantes, qui seront vérifiées dans le moteur au moment de l'intégration (AVATAR-07) :

- la précision du rappel « 7 jours après », selon les dates conservées dans `history` ;
- le calcul exact des trophées existants, dont les conditions restent celles du moteur.

Aucune intégration n'est faite et aucune fusion n'a lieu.

### AVATAR-07 — intégration au moteur (14 décembre 2026)

- **Demande :** l'enseignante lance AVATAR-07.
- **Résultat :** branche `avatar/07-integration` du dépôt moteur (00c5983), partie de 0b450ca. La branche ERGO est intacte.
  - Modules `js/avatar/` repris d'AVATAR-02 à 04, plus `avatar-moteur.js` (raccordement), et `css/avatar.css`.
  - Une carte « Mon avatar (facultatif) » se trouve sous le tableau de bord, au-dessus des trophées. Elle affiche l'avatar ou une pastille, le nombre de badges obtenus sur 36 et le nombre de récompenses de la garde-robe sur 14. Elle donne aussi « Mes badges par famille » et ouvre l'éditeur en fenêtre.
  - Les indicateurs du tableau de bord restent juste sous le bandeau (règle d'ERGO-03.2).
- **Données :** l'avatar et les badges obtenus sont ajoutés à l'état du moteur (`mission-bac-francais-revisions-v1`), que PERSIST enregistre déjà comme une chaîne opaque. Il n'y a ni nouveau stockage, ni changement du contrat commun, du schéma V7 ou de PERSIST. Un état ancien sans avatar se charge sans changement. À la lecture, une valeur inconnue ou une récompense non obtenue revient à la valeur par défaut. Un badge obtenu n'est jamais retiré. Les trophées existants sont inchangés. L'export et l'import conservent l'avatar.
- **Indicateurs non raccordés :**
  - « questions réussies de nouveau 7 jours après » : `history` ne garde que le jour de la dernière réponse ;
  - « mots retrouvés après une erreur » : le lexique efface l'erreur une fois le mot retrouvé.
  Leurs badges (Ça me revient, Étoile de mémoire, Mots retrouvés) restent verrouillés, tout comme ceux de l'oral et de « Construire mes phrases ». Le jour actif et les reprises après une pause sont calculés à partir des jours connus : ce sont des minima.
- **Tests techniques :** émulateur (`persist-annex-server`), moteur assemblé avec une copie de l'outillage INFRA, sans modifier le manifeste réel. Edge isolé (INFRA-TEST-NAV-01), comptes fictifs, requêtes extérieures bloquées.
  - Test ciblé AVATAR-07 : 16/16.
  - Non-régression ERGO-03.2 (tableau de bord), rejouée parce que le moteur est modifié : 38/38.
  - Les autres contrôles ERGO ne sont pas rejoués.
- **Laboratoire :** non installé, parce que le laboratoire porte la recette personnelle d'ERGO-03.2 en attente. L'installation demande l'accord de l'enseignante, ainsi que l'épinglage de la nouvelle source moteur dans le manifeste INFRA.
- **Intégration publique :** aucune fusion, aucune mise en ligne.

**Décision de l'enseignante (14 décembre 2026) :** AVATAR-07 sera installé au laboratoire **après** sa recette personnelle d'ERGO-03.2. D'ici là, rien n'est installé et le manifeste INFRA n'est pas modifié.

**Nouvelle décision de l'enseignante (14 décembre 2026) :** finalement, installation d'AVATAR-07 tout de suite, sans attendre la recette ERGO-03.2.

### AVATAR-07 — installation au laboratoire (14 décembre 2026)

- **Écart constaté et corrigé avant l'installation :** ERGO-R51 (catalogue Lexique, moteur 3f9965f) avait été installé au laboratoire entre-temps. Installer la branche `avatar/07-integration`, construite sur 0b450ca, aurait retiré R51. AVATAR-07 a donc été reporté sur R51 dans une nouvelle branche `avatar/07-integration-r51` (2377c76). Le seul conflit, la version des scripts dans `index.html`, a été résolu en gardant R51. L'ancienne branche reste en place.
- **INFRA :** branche dédiée `avatar/07-integration`, partie de dad6fd4 (le moteur y est épinglé, avec les tests et les résultats). La branche ERGO d'INFRA n'est pas modifiée.
- **Émulateur, moteur combiné :** AVATAR-07 16/16 ; non-régression ERGO-03.2 38/38 et ERGO-R51 14/14.
- **Laboratoire :**
  - code d'inscription désactivé ;
  - sauvegarde complète `mbf-laboratoire-sauvegarde-avatar07` ;
  - seuls les 9 fichiers d'AVATAR-07 ont été installés ;
  - vérification V7 réussie avant et après la recette ;
  - recette ciblée 8/8 (création, déconnexion puis reconnexion, retrait de l'avatar, téléphone, suppression du compte), nettoyage complet ;
  - nouveau code d'inscription généré, transmis hors du dépôt.
- **Effet sur la recette ERGO-03.2 :** le laboratoire porte désormais ERGO-03.2, R51 et AVATAR-07. La carte « Mon avatar » apparaît sous le tableau de bord.
- **Prochaine étape :** recette personnelle de l'enseignante.

### AVATAR-07 — accès au créateur d'avatar (14 décembre 2026)

- **Signalement :** l'enseignante ne voyait pas l'avatar dans son espace élève.
- **Diagnostic, en lecture seule :** AVATAR-07 est bien présent dans la version consolidée installée (R53, moteur 3daea04).
  - Il fonctionne avec un compte créé avant AVATAR-07, sans nouveau compte.
  - Aucune condition ne bloque l'affichage, et le cache n'est pas en cause.
  - Cause : le seul accès était une carte en bas du tableau de bord (environ 2,3 écrans à descendre sur ordinateur, 6 sur téléphone), sans aucun signal sur l'accueil.
- **Correction (accord de l'enseignante) :**
  - branche moteur `avatar/07-acces` (0269261), partie de la référence consolidée ;
  - pastille et bouton « Créer mon avatar » sur l'accueil, sous « Bonjour … ! » ;
  - carte « Mon avatar » juste après les indicateurs du tableau de bord.
  - INFRA : branche `avatar/07-acces`, partie de e8ed2fd (manifeste épinglé, test adapté).
- **Tests dans l'émulateur :** AVATAR-07 19/19, non-régression ERGO-03.2 38/38.
- **Laboratoire, installé le 14 décembre 2026 avec l'accord de l'enseignante :**
  - base vérifiée au préalable : version consolidée R53 (moteur 3daea04, INFRA e8ed2fd), inchangée depuis le diagnostic ;
  - code d'inscription désactivé, puis sauvegarde `mbf-laboratoire-sauvegarde-avatar07-acces` ;
  - 4 fichiers installés ;
  - empreinte V7 conforme ;
  - recette 9/9, nettoyage complet ;
  - nouveau code d'inscription, conservé hors dépôt.
- **État actuel du laboratoire :** moteur `avatar/07-acces` (0269261) = R53 + accès à l'avatar ; manifeste INFRA `avatar/07-acces` (2e commit de cette branche). Aucune fusion, aucune mise en ligne.
- **Reste à décider :** l'avatar dans le bandeau du compte (pont INFRA commun), qui demande une autorisation à part.

### AVATAR-08 — avatar permanent dans le bandeau : clôture de l'intervention secondaire (15 décembre 2026)

- **Autorisation :** l'enseignante a autorisé les modifications du pont INFRA commun strictement nécessaires à l'intégration permanente de l'avatar. Le point « Reste à décider » ci-dessus est donc réglé.
- **Référence archivée :** moteur `c97ae00a543e2101d35148b62866eb34ff339b69`, parti de `0269261`. Ce commit était sur la branche locale `avatar/08-bandeau`, jamais poussée sous ce nom. Il est conservé sur GitHub dans l'historique de `ergo/recette-lot1` (ancêtre de `e8df356`).
- **Reprise :** lot 1 ergonomique de la session principale, moteur `e8df356` et INFRA `eb135be`. Le pont commun y est repris à partir du commit `e301f9c`. Toute suite part de la référence unique du registre.
- **Vérification avant suppression, par comparaison des fichiers :**
  - module avatar du moteur identique ;
  - dimensions du grand avatar ajustées par le lot 1 ;
  - pont commun repris, avec en plus le bandeau conservé en plein écran ;
  - une seule ligne du pont remplacée : l'effacement de l'avatar du bandeau quand le grand avatar est à l'écran (`visibility:hidden` devient une largeur nulle et une opacité nulle).
- **Réserves transmises à la session principale :**
  - avatar effacé du bandeau : d'après le code, il reste atteignable au clavier sans être visible ; à vérifier ;
  - manifeste du moteur : le champ `branch` indique encore `avatar/08-bandeau`, alors que le commit épinglé est sur `ergo/recette-lot1` ;
  - INFRA `eb135be` n'était pas encore sur GitHub au moment de cette vérification (la branche distante s'arrêtait à `6543a57`).
- **Clôture :** aucun nouveau développement, aucune recette, aucune installation. Les sauvegardes du laboratoire sont conservées.
