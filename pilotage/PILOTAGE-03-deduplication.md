# PILOTAGE-03 — Déduplication des interventions
11 décembre 2026. Propositions de coordination, sans modification des contrats ni des applications.

## Références supplémentaires vérifiées
- pilotage/chantiers/INDEX.json : index unique, couverture partielle, GRAM-05.1 annoncé.
- pilotage/modele-fiche-chantier-v1.json : référencé par INDEX, contenu non vérifié.
- glossaire/index.json : index lexical v2 présent ; ne pas le confondre avec l'index des phrases.
- modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json : deux variantes, trois séries chacune, 12 questions par série par défaut, mêmes contrats pédagogiques, corpus distincts.
- Les fiches spécifiques glossaire, moteur et littérature n'ont pas été localisées aux chemins essayés ; cela ne prouve pas leur absence.

## Regroupements proposés
| ID | Travail | Référence unique / règle | Limite |
|---|---|---|---|
| D01 | Modèles grammaticaux et exercices jumeaux | ARCH définit le modèle ; INDEX contrôle les usages ; GRAM produit les corpus | Ne pas confondre modèle commun et corpus identiques |
| D02 | Recette des interactions | ARCH-04R.13, rapport unique avec résultats distincts par support et série | Pas de mutualisation de code avant recette |
| D03 | Aide lexicale | Glossaire central comme source de sens ; chaque outil garde son contexte d'affichage | Vérifier résolution et intégration séparément |
| D04 | Comptes, droits, stockage | INFRA comme chantier de référence ; besoins des outils transmis au socle | Ne pas créer de comptes réels ni de système parallèle |
| D05 | Import et impression des fiches | Dépôt revisions comme propriétaire du correctif ; espace prof référence son état | Vérifier version et PR avant tout nouveau correctif |
| D06 | Indexation des citations | corpus/index.json et fiche INDEX ; pas de second index concurrent | Couverture partielle, absence de doublons non garantie |
| D07 | Sauvegarde et restauration | Procédure par environnement ; preuve réutilisée uniquement pour le même périmètre | Restauration du laboratoire ne valide pas celle de l'espace prof ni de la production |
| D08 | Figures de style et littérature | Inventorier les exercices existants avant rédaction de compléments | Ne pas imposer le protocole grammatical à la littérature sans décision |

## Règle de tri
Avant création d'une tâche, chercher son identifiant, sa compétence, son support et sa référence existante. Si même objectif et même périmètre, rattacher à la tâche existante ; si même objectif mais support ou scénario distinct, conserver un sous-test distinct. Une seule fiche propriétaire, liens depuis les autres. Ne jamais annuler une tâche sur simple ressemblance. Aucun doublon de code n'a été démontré dans ce lot.

Prochain lot PILOTAGE-04 : cartographie des dépendances et points de validation. Les références manquantes restent à rechercher. Aucun code, index, contrat ou fiche métier modifié.
