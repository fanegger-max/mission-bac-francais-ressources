# ARCH-04R.12 — Matrice de recette et plan de mutualisation

Statut : plan documentaire proposé, tests non exécutés. Référence : ARCH-04R-11-bilan-transversal.md et MOD-GRAM-001 à 006 v1.

## Ordre proposé
A : ergonomie, couleurs, étoiles, navigation, bilan. B : interactions paramétrables, tokenisation propre au modèle, plages imbriquées. C : évaluation et justification, barèmes spécifiques. D : aides et schémas, sans simplifier les corrections.

## Matrice de recette
| ID | Périmètre | Cas à tester | Attendu |
|---|---|---|---|
| T01 | Tous | Bonne réponse, mauvaise réponse, réponse incomplète | Score et feedback conformes au modèle |
| T02 | Tous | Validation répétée, retour, nouvelle tentative | Aucun double comptage, état cohérent |
| T03 | Tous | Trois séries, mobile, clavier | Navigation et lisibilité, couleurs et étoiles conservées |
| T04 | 002/003 | Validation en trois séries | Vérifier advanced et absence de ReferenceError |
| T05 | 003 | Deux formes, indices par forme, option aucune | Exclusivité et justification conforme |
| T06 | 004 | Temps composé avec participe séparé | Sélection complète, comptage conforme au corpus |
| T07 | 005 | Ponctuation, marqueur composé, mode erroné | Correction explicite, références vertes à contrôler |
| T08 | 001/006 | Enchâssement, bornes inversées, doublons, plages croisées | Respect des règles propres à chaque modèle |
| T09 | 006 | Zéro plage, borne en attente | Comportement existant documenté, décision avant modification |
| T10 | Tous | Corpus jumeaux, citations et index | Équivalence et absence de doublons vérifiée selon couverture |
| T11 | Tous | Comparaison moteur/enseignant | Même contrat pédagogique, résultats cohérents |
| T12 | Tous | Schémas, aides, corrections longues | Aucun débordement ni perte pédagogique |

## Garde-fous
Tester sur copies isolées, relever les écarts avant correction, ne pas modifier les outils actifs ni les contrats. Conserver les barèmes 001 spécifiques et 002–006 décrits dans leurs références; aucune harmonisation arbitraire des indices. Tests non exécutés. Les anomalies advanced sont des risques issus de lecture statique, non des erreurs reproduites. La fiche de pilotage générale reste à synchroniser.

Prochain lot proposé : ARCH-04R.13 — dossier de recette isolée et transmission technique à Codex, sans bloquer la production pédagogique documentaire.
