# CLASSE-01 — Essai avec une classe, du 4 au 18 janvier 2027

Date : 19 décembre 2026.
Statut : **lots 1 et 2 validés avec réserves ; correctif réalisé ; lot 3 remplacé par le lot 3 bis, validé le 19 décembre ; lot 4 révisé validé définitivement le 19 décembre (principe architectural, résultats techniques, puis pédagogie et ergonomie après examen des six parcours) ; prochain lot : « pseudonymes MBF-000 », obligatoire avant janvier ; lot 5 non engagé.** Rien n'est installé, fusionné ni ouvert aux élèves.
Objectif : faire travailler une classe de 33 élèves avec le moteur de révision relié à l'espace enseignant, sur l'hébergement actuel, sans dépense nouvelle.

| Lot | Contenu | État |
|---|---|---|
| 1 | Protections, sauvegarde, restauration, coupure | Validé le 18 décembre, réserves : hébergement réel et environnements non essayés |
| 1 bis | Correctif : signe % et mini-tests simultanés ; essais PHP 8.4 | Fait, envoyé sur GitHub, non fusionné |
| 2 | Classes, code de classe, approbations, refus, révocation, retrait | Validé le 18 décembre, avec réserves (voir plus bas) ; branche envoyée sur GitHub, non fusionnée |
| 3 | Suivi : vue de la classe, fiche de l'élève, résultats et progression, acquis et fragilités, synthèse des difficultés | Validé le 19 décembre, puis **à corriger** : il lit les révisions autonomes, ce que la décision du 19 décembre interdit. Branche envoyée, à ne pas installer en l'état |
| 3 bis | Séparation : stockage propre à l'espace classe, suivi recâblé, accueil à deux espaces, conservation après retrait et effacement | **Validé le 19 décembre.** Branche `classe/03bis-separation` (`91b2e5f`) envoyée sur GitHub, non fusionnée. Lien « Accueil » du moteur reporté dans le pont versionné sur la branche dédiée `classe/03bis-lien-accueil` (`baf2f73`, locale) |
| 4 révisé | Lecteur de mini-tests indépendant, exercices interactifs dans l'espace classe, attribution à la classe, à un groupe ou à un élève, différenciation bleu, vert et violet, attribution depuis le diagnostic, suivi des activités attribuées, résultats formatifs | **Validé définitivement le 19 décembre** : principe architectural, puis validation pédagogique et ergonomique après examen des six parcours d'aperçu. Branches `classe/04-revise` et `classe/03bis-lien-accueil` envoyées sur GitHub, sans fusion. Version finale `c2a3a9e` : lot 4 113/113, lots 3 bis, 2 et 1 sans régression (PHP 8.2 et 8.4, MariaDB et MySQL), statique 189/189, mutations 12/12, tous rejoués sur cette version exacte. Aperçu des six parcours : `apercu/classe-01-lot4/`. Résultats : `documentation/CLASSE-01-lot4-resultats.md` |
| P | Pseudonymes automatiques MBF-000 | **Obligatoire avant l'expérimentation de janvier**, lot séparé du lot 4, à faire après sa validation |
| 5 | Recette globale enseignant et élève | À faire |

La remise et la correction des copies sont reportées après le 18 janvier.

## Réserves inscrites
- Essai sur l'hébergement réel.
- Essai sur de vrais téléphones et d'autres navigateurs qu'Edge.
- Contrôle REV-COMPTES nécessitant une véritable base MySQL, non rejoué.
- Création du code d'inscription depuis une interface sécurisée.
- Suppression ou clôture d'une classe.
- Lot 3 : aucune correspondance encore déclarée entre les notions du moteur et le référentiel central ; décision nécessaire pour ARCH et INDEX.
- Index central : 47 phrases réservées à l'espace enseignant présentes dans le moteur personnel et 46 usages sans niveau ; inventaire dans [`CLASSE-01-inventaire-ecarts-index.md`](../inventaires/CLASSE-01-inventaire-ecarts-index.md), à traiter dans le chantier du référentiel central.
- Conservation de 30 jours après retrait : provisoire, sous réserve de la politique de conservation.
- Sauvegarde : consommation mémoire (anomalie A-01 du registre transversal). Lot 5 : mesure sur l'hébergement réel, étude d'une sauvegarde par lots ou en flux.
- Résultats de classe : les points des séries interactives viennent du navigateur et peuvent être falsifiés par un élève averti ; les réponses des mini-tests sont accessibles à l'élève connecté. Détail des protections et limites : `documentation/CLASSE-01-securite-resultats.md` (dépôt infrastructure). Séries = indicateurs de travail, jamais des notes.
- Différenciation : seule la versification a aujourd'hui des exercices publiés en bleu, vert et violet.
- Attribution des travaux (vérification du 19 décembre) : pas de prévisualisation des exercices, pas de récapitulatif ni d'annulation avant confirmation, prévention partielle des doubles attributions. Inscrit au registre transversal (améliorations E-01 à E-04), sans développement engagé.
- Validation ergonomique du lot 4 : obtenue le 19 décembre après examen des six parcours (attribution simple, attribution différenciée, création et modification d'un groupe, résultats côté enseignant, réception et réalisation d'un travail, navigation entre espace personnel et espace classe sur ordinateur et téléphone).

## Décisions de l'enseignante
- Le compte appartient à l'élève, indépendamment de sa classe.
- Le suivi individualisé est maintenu, avec des pseudonymes et un accès limité aux élèves rattachés, **dans l'espace classe seulement**.
- **19 décembre — exigence permanente :** le moteur de révision personnel et l'espace classe sont strictement indépendants, avec un compte et une connexion uniques. L'enseignant ne voit ni ne peut déduire aucune donnée des révisions autonomes ; il ne voit que les activités qu'il a attribuées à sa classe et leurs résultats. Séparation garantie côté serveur. Les anciens résultats autonomes ne sont jamais requalifiés. Cette décision remplace celle du 17 décembre sur les résultats autonomes.
- **19 décembre — décisions sur la mise en œuvre :** lecteur de mini-tests propre à l'espace classe, moteur personnel intact, mêmes composants, catalogue, questions, barèmes et corrections (pas de second moteur à maintenir). Scores autocorrigés des exercices interactifs remontés comme indicateurs formatifs, pas comme notes ; renforcement de la correction serveur à faire plus tard. Retrait distinct de la suppression : retrait = accès enseignant coupé aussitôt, résultats de classe conservés sans accès pour un éventuel retour dans la même classe, jamais transmis à une autre classe, puis effacés après une durée à fixer ; progression personnelle jamais touchée. Tables propres aux essais et résultats de classe, distinctes des futures remises de copies. Jumeaux, identifiants et niveaux bleu, vert et violet conservés ; ressources personnelles, réservées à la classe ou communes ; une ressource réservée à la classe n'est pas servie par le moteur personnel. Cloisonnement vérifié aussi sur les fonctions partagées et les accès indirects.
- **19 décembre — identité :** un seul identifiant et un seul mot de passe pour les deux espaces ; ni second compte, ni second mot de passe, ni seconde authentification ; le code de classe sert seulement au rattachement initial validé par l'enseignant ; navigation libre entre les deux espaces une fois connecté ; changer ou quitter une classe ne modifie ni le compte, ni le pseudonyme, ni le mot de passe, ni la progression autonome.
- **19 décembre — validation du lot 3 bis :** conservation des résultats de classe après retrait fixée provisoirement à 30 jours pour l'expérimentation de janvier, sous réserve de la politique de conservation. Catalogue du moteur et index central non modifiés ; les écarts relevés sont inventoriés et seront traités dans le chantier du référentiel central. Pseudonymes automatiques MBF-000 : lot complémentaire obligatoire avant janvier, distinct du lot 4. Lien « Accueil » reporté dans le dépôt versionné sur une branche dédiée, sans autre modification fonctionnelle du moteur personnel. Lot 4 révisé autorisé, recette générale rejouée sur la version finale consolidée.
- **19 décembre — validation définitive du lot 4 :** après examen des six parcours d'aperçu, le lot 4 révisé est validé sur les plans pédagogique et ergonomique (version `c2a3a9e`). Aucune fusion dans main, aucune installation, aucune ouverture aux élèves. Lot suivant : pseudonymes MBF-000 ; lot 5 non engagé.
- **19 décembre — lot 4 :** principe architectural validé, résultats des tests techniques pris en compte ; validation pédagogique et ergonomique définitive suspendue à l'examen des aperçus. Envoi autorisé de `classe/04-revise` et `classe/03bis-lien-accueil`, sans fusion dans main ni installation. Lot 5 non engagé avant la validation définitive.
- **19 décembre — catalogue et différenciation :** le chantier de production pédagogique continue en parallèle ; le référentiel général MBF V5.6-B est en préparation (dix lots préparatoires validés, migration du classeur non commencée) ; les exercices nouvellement produits ont des fiches de livraison normalisées. Ne créer ni référentiel parallèle, ni codes de compétences, ni niveaux de difficulté, ni correspondances entre exercices jumeaux sans validation pédagogique. Une notion sans contenus réellement différenciés n'est jamais présentée comme trois niveaux ; son attribution simple reste possible.
- **19 décembre — sécurité des résultats :** possibilités de falsification, protections et limites documentées ; les séries interactives restent des indicateurs de travail, non des notes.
- **19 décembre — isolation, exigence absolue :** indépendance complète des deux espaces maintenue dans toutes les futures fonctionnalités, y compris diagnostics, statistiques et exports. Tests de mutation rejoués sur la version finale exacte.
- Aucune protection réduite. Aucune installation, ouverture ni dépense sans son accord explicite.
- Les données et composants existants du moteur sont réutilisés.
- 18 décembre : code de classe distinct du code d'inscription ; approbation groupée et individuelle, refus, expiration, révocation, retrait. Le retrait ne fait perdre aucune progression à l'élève.
- La charte graphique commune est intégrée à `main` du dépôt de pilotage.
- 18 décembre : lot 2 validé ; lot 3 lancé (suivi en lecture seule des résultats enregistrés par le moteur, sans nomenclature parallèle).

## Pour les autres chantiers
- Tout nouvel écran suit la [charte graphique commune](../references/CHARTE-GRAPHIQUE-MBF.md).
- Le suivi de classe ne lit plus les résultats du moteur personnel : il ne lit que les activités attribuées dans l'espace classe (décision du 19 décembre).
- Tout chantier qui touche aux résultats, au suivi ou à l'espace enseignant (dont V55, sous la responsabilité de Codex) applique cette séparation.
- ARCH et INDEX : le suivi utilise les notions du catalogue du moteur. Le référentiel central (grammaire, brouillon) ne les relie à aucune compétence ; les exercices interactifs ont un champ `competences` vide. Le relevé et les pistes à confirmer sont dans `documentation/CLASSE-01-lot3-correspondances.md` (dépôt infrastructure).

Détail dans le dépôt infrastructure, accès autorisé : documents `documentation/CLASSE-01-…`. Branches : `classe/01-protections`, `classe/01-correctif-enregistrement`, `classe/02-rattachement`, `classe/03-suivi` (à ne pas installer en l'état), `classe/separation-espaces` (analyse), `classe/03bis-separation`, `classe/03bis-lien-accueil` (local), `classe/04-revise` (local).
