# REF-COMP — Référentiel général MBF : migration V5.5-B → V5.6-B et raccordement

Date : 20 décembre 2026.
Statut : **en attente depuis le 20 décembre, sur décision de l'enseignante (priorité à l'hébergement réel).** MIG.01 à MIG.03 validés ; MIG.04 validé techniquement le 20 décembre, sous réserve de l'ouverture du classeur par l'enseignante. Cette validation ne confirme ni les 97 rapprochements ni les nouveaux identifiants. Les 12 lots de validation pédagogique sont préparés à part ; les deux lacunes (classes grammaticales, fonctions liées au verbe) restent à arbitrer. MIG.05 et MIG.06 non engagés.

Objectif : faire du référentiel général la source pédagogique du catalogue commun, du moteur personnel et de l'espace enseignant, et un outil de pilotage de la production, pour un véritable atelier de différenciation. Le cadre pédagogique permanent de la remédiation, validé le 19 décembre, s'applique à toutes les productions.

| Phase | Contenu | État |
|---|---|---|
| A | Migration du classeur (MIG.01 à MIG.10) | MIG.01 à MIG.04 validés (MIG.04 techniquement) ; en attente |
| B | Raccordement des productions (RAC.01 à RAC.09) | Non engagé |
| C | Exploitation technique dans l'espace enseignant | Non engagé |
| D | Recette intégrée | Non engagé |

## Règles du chantier
- Classeur V5.5-B jamais modifié. V5.6-B est une nouvelle copie, faite d'ajouts ; elle n'est jamais une refonte.
- Pas de nomenclature parallèle, de code permanent inventé, de glossaire indépendant, ni de trois niveaux artificiels.
- Une archive candidate, un manifeste ou une validation pédagogique ne vaut pas intégration.
- Le classeur, les archives candidates et les contenus réservés à la classe ne vont pas dans ce dépôt public.
- La séparation des espaces et les protections des lots CLASSE-01 restent intactes. Les indicateurs enseignants ne proviennent que des activités de classe.
- Version technique de référence : `06d45e1` (CLASSE-01, lot 5). Toute intégration sera recettée de nouveau.

## Constats principaux de MIG.01
- Les 23 empreintes du dossier de transmission sont conformes. L'audit du classeur, rejoué, donne un résultat identique : 121 onglets, 118 codes, 402 associations, 706 lignes au registre 14C. Aucune erreur de formule.
- Aucun catalogue technique (moteur, espace enseignant, exercices de classe) ne porte de code de compétence. Les liens n'existent que dans le classeur.
- Le glossaire général existe dans ce dépôt (`glossaire/`, 1 218 entrées). Il manque les notions grammaticales des remédiations. Elles y seront ajoutées, sans créer de glossaire séparé.
- Pour janvier, aucune nouvelle fonction : l'espace classe validé permet déjà l'attribution à un élève, à un groupe ou à la classe, et des groupes modifiables. Le raccordement des remédiations et la recherche par compétence ou par erreur sont reportés après le 18 janvier.

L'audit détaillé, la liste des arbitrages et le plan sont conservés hors dépôt public, dans le dossier de travail local de l'enseignante.

## Journal
- **19 décembre — chantier ouvert, MIG.01 seul autorisé.** Audit et sauvegarde réalisés en lecture seule. Arrêt pour validation de l'audit et du plan ; MIG.02 non engagé.
- **20 décembre — MIG.01 validé ; neuf arbitrages rendus ; MIG.02 seul autorisé.** Conception de la structure V5.6-B réalisée sans modifier le classeur ni migrer de données : modèle de données, onglets ajoutés, relations, validations et destinations, méthode de conservation des 121 onglets, exports, étude du périmètre de janvier. Constats : le moteur lit le glossaire à une version antérieure (891 entrées contre 1 218 ; 327 ajouts lexicaux, aucune suppression) ; aucun terme grammatical des remédiations n'existe dans le glossaire ; une liste provisoire d'identifiants de compétences grammaticales (`referentiels/grammaire-brouillon-v1.json`) est à rapprocher des codes permanents pour éviter une nomenclature parallèle. Neuf arbitrages complémentaires. Arrêt pour validation du modèle ; MIG.03 non engagé.
- **20 décembre — modèle MIG.02 validé ; arbitrages A1 à A9 rendus ; MIG.03 seul autorisé.** Copie versionnée V5.6-B créée hors dépôt, sans réécrire les 121 onglets d'origine (vérifié fichier par fichier, par empreintes de contenu, formules, liens, tableaux, styles et ouverture automatisée dans Excel sans réparation ; 10 tests négatifs détectés). Catalogue des ressources documentées : 526 ressources (identifiants techniques existants conservés, nouveaux identifiants à adopter distincts des codes de compétences et tenus dans un registre sans réattribution), 113 unités dont 104 attribuables dans l'espace classe validé, 706 lignes du registre des usages reprises avec leurs champs d'origine, correspondances des identifiants historiques réparties en trois lots de validation. Aucune donnée non résolue supprimée. Constat : seules 27 des ressources attribuables ont un rattachement documenté (8 compétences) ; un lot de rattachements proposés est nécessaire avant le guide de janvier. Étude de la livraison candidate de jumeaux d'expression écrite : non intégrable sans une publication réservée à l'espace classe, donc sans un nouveau lot technique autorisé. Aucune intégration, aucune modification du moteur, aucune fusion, aucune installation. Arrêt pour validation ; MIG.04 non engagé.
- **20 décembre — MIG.03 validé sous réserve (consultation du classeur, recette MIG.10) ; MIG.04 autorisé, avec l'analyse d'un lot technique de séparation des publications.** Nouvelle copie versionnée, sans modifier les 121 onglets d'origine (contrôles rejoués, 15 tests négatifs détectés, ouverture automatisée dans Excel sans réparation). 17 familles reprises de l'organisation existante ; 97 rapprochements proposés, regroupés par famille en 12 lots de validation, pour les 63 ressources attribuables sans rattachement documenté (correction : 63 et non 70) et les sources de jumeaux sans code ; 2 lacunes du référentiel signalées sans création de code (classes grammaticales ; fonctions liées au verbe) ; 10 groupes d'équivalence candidats pour les jumeaux d'expression écrite, non importés, équivalence non validée. Aucun rattachement confirmé ; identifiants de ressources toujours « à adopter ». Chantier PUB-01 inscrit (analyse seule). Arrêt pour validation ; MIG.05 non engagé.
- **20 décembre — MIG.04 validé techniquement ; chantier mis en attente.** Travail sauvegardé hors OneDrive (archive et empreintes). 12 lots de validation pédagogique préparés dans des fichiers indépendants (un classeur et un fichier par lot). Première série des 10 jumeaux d'expression écrite de Codex validée pédagogiquement dans sa version corrigée ; deuxième série en production. MIG.05 et MIG.06 non engagés.
