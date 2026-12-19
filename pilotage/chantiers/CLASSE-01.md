# CLASSE-01 — Essai avec une classe, du 4 au 18 janvier 2027

Date : 18 décembre 2026.
Statut : **lots 1 et 2 validés avec réserves ; correctif réalisé ; lot 3 validé le 19 décembre ; lot 4 à commencer.** Rien n'est installé, fusionné ni ouvert aux élèves.
Objectif : faire travailler une classe de 33 élèves avec le moteur de révision relié à l'espace enseignant, sur l'hébergement actuel, sans dépense nouvelle.

| Lot | Contenu | État |
|---|---|---|
| 1 | Protections, sauvegarde, restauration, coupure | Validé le 18 décembre, réserves : hébergement réel et environnements non essayés |
| 1 bis | Correctif : signe % et mini-tests simultanés ; essais PHP 8.4 | Fait, envoyé sur GitHub, non fusionné |
| 2 | Classes, code de classe, approbations, refus, révocation, retrait | Validé le 18 décembre, avec réserves (voir plus bas) ; branche envoyée sur GitHub, non fusionnée |
| 3 | Suivi : vue de la classe, fiche de l'élève, résultats et progression, acquis et fragilités, synthèse des difficultés | Validé le 19 décembre ; branche envoyée sur GitHub, non fusionnée |
| 4 | Attribution à la classe ou à certains élèves, séries différenciées | À faire |
| 5 | Recette globale enseignant et élève | À faire |

La remise et la correction des copies sont reportées après le 18 janvier.

## Réserves inscrites
- Essai sur l'hébergement réel.
- Essai sur de vrais téléphones et d'autres navigateurs qu'Edge.
- Contrôle REV-COMPTES nécessitant une véritable base MySQL, non rejoué.
- Création du code d'inscription depuis une interface sécurisée.
- Suppression ou clôture d'une classe.
- Lot 3 : aucune correspondance encore déclarée entre les notions du moteur et le référentiel central ; décision nécessaire pour ARCH et INDEX.

## Décisions de l'enseignante
- Le compte appartient à l'élève, indépendamment de sa classe.
- Le suivi individualisé est maintenu, avec des pseudonymes et un accès limité aux élèves rattachés.
- Aucune protection réduite. Aucune installation, ouverture ni dépense sans son accord explicite.
- Les données et composants existants du moteur sont réutilisés.
- 18 décembre : code de classe distinct du code d'inscription ; approbation groupée et individuelle, refus, expiration, révocation, retrait. Le retrait ne fait perdre aucune progression à l'élève.
- La charte graphique commune est intégrée à `main` du dépôt de pilotage.
- 18 décembre : lot 2 validé ; lot 3 lancé (suivi en lecture seule des résultats enregistrés par le moteur, sans nomenclature parallèle).

## Pour les autres chantiers
- Tout nouvel écran suit la [charte graphique commune](../references/CHARTE-GRAPHIQUE-MBF.md).
- Le lot 3 affiche les résultats déjà enregistrés par le moteur. Un exercice non homologué n'y apparaît donc pas.
- ARCH et INDEX : le suivi utilise les notions du catalogue du moteur. Le référentiel central (grammaire, brouillon) ne les relie à aucune compétence ; les exercices interactifs ont un champ `competences` vide. Le relevé et les pistes à confirmer sont dans `documentation/CLASSE-01-lot3-correspondances.md` (dépôt infrastructure).

Détail dans le dépôt infrastructure, accès autorisé : documents `documentation/CLASSE-01-…`. Branches : `classe/01-protections`, `classe/01-correctif-enregistrement`, `classe/02-rattachement`, `classe/03-suivi`.
