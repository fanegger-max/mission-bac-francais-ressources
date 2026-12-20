# REF-COMP — Référentiel général MBF : migration V5.5-B → V5.6-B et raccordement

Date : 20 décembre 2026.
Statut : **MIG.01 validé le 20 décembre. MIG.02 (conception de la structure V5.6-B) réalisé, en attente de validation du modèle.** MIG.03 non engagé.

Objectif : faire du référentiel général la source pédagogique du catalogue commun, du moteur personnel et de l'espace enseignant, et un outil de pilotage de la production, pour un véritable atelier de différenciation. Le cadre pédagogique permanent de la remédiation, validé le 19 décembre, s'applique à toutes les productions.

| Phase | Contenu | État |
|---|---|---|
| A | Migration du classeur (MIG.01 à MIG.10) | MIG.01 validé ; MIG.02 réalisé, à valider |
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
- **20 décembre — MIG.01 validé ; neuf arbitrages rendus ; MIG.02 seul autorisé.** Conception de la structure V5.6-B réalisée sans modifier le classeur ni migrer de données : modèle de données, onglets ajoutés, relations, validations et destinations, méthode de conservation des 121 onglets, exports, étude du périmètre de janvier. Constats : le moteur lit le glossaire à une version antérieure (891 entrées contre 1 218 ; 327 ajouts lexicaux, aucune suppression) ; aucun terme grammatical des remédiations n'existe dans le glossaire ; une liste provisoire d'identifiants de compétences grammaticales (eferentiels/grammaire-brouillon-v1.json) est à rapprocher des codes permanents pour éviter une nomenclature parallèle. Neuf arbitrages complémentaires. Arrêt pour validation du modèle ; MIG.03 non engagé.
