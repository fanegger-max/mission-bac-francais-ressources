# ARCH-04R.15 — Reprise pédagogique sans duplication

Audit documentaire sur main, 11 décembre 2026. Ne remplace aucun modèle ni index.

| Modèle | Preuve existante | Travail restant |
|---|---|---|
| 001 | MOD-GRAM-001, tests Chromium réponses attendues rapportés | Barèmes, parité, erreurs et accessibilité |
| 002 | validation/gram-002-recette-v6-v1.json : 36+36, aucun doublon exact dans comparaison, scores 12/12/24 | Cinq sources non reconfirmées, diversité violette, navigateur |
| 003 | validation/gram-003-arbitrage-v1.json : verte V4 et violette V4 retenues provisoirement | Validation humaine, navigateur, corpus et index |
| 004 | validation/gram-004-recette-v4.json : 12 sources attestées selon rapport, scores 12/12/24 | Parité exhaustive, IDs corpus, validation et navigateur |
| 005 | validation/gram-005-synchronisation-v1.json : 24 questions, aucun hit index ni erreur offset rapportés | Verte non validée, navigateur, parité |
| 006 | MOD-GRAM-006 v1 : extraction statique V55 | Retrouver corpus et variantes, recette |

## Composants existants à réutiliser
La cartographie composants/experimental/cartographie-mutualisation-v1.json préexiste aux identifiants candidats CP-GRAM de R.11. Ne pas créer de bibliothèque concurrente. La fiche ARCH référence justification-core.mjs, selection-session.mjs, syntax-view.mjs et exercise-report.mjs. Le rapport composants/experimental/validation-arch-04r57e.json consigne 15 contrôles logiques positifs sur données construites; navigateur et persistance non testés. Ne pas assimiler ces preuves historiques à une recette globale. Utiliser validation/protocole-recette-modeles-v1.json conjointement à R.12/R.13.

## Reprise
PILOTAGE-07 et INDEX désignent GRAM-05.1 (expansions du nom) comme chantier pédagogique à réconcilier. Ne pas confondre GRAM-05 avec MOD-GRAM-005 (liaisons). Avant rédaction, retrouver les maquettes et corpus des deux supports, vérifier modèle, index courant et lacunes; ne produire que les manques. ARCH conserve la responsabilité des composants et de la recette. Pas de nouveau corpus dans ce lot. File technique inchangée, R.13 en attente. Prochain lot ARCH-04R.16 : audit des références existantes de GRAM-05 et préparation de la transmission au chantier GRAM/INDEX, sans changer de périmètre ni créer de second index.

Aucun test réexécuté, aucune validation pédagogique nouvelle, aucun outil actif modifié.
