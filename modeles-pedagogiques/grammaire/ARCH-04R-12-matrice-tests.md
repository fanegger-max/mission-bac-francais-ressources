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



## C05 — Résultats de recette isolée du 12 décembre 2026

Les critères initiaux ci-dessus sont conservés comme historique. **Recette exécutée avec anomalies et blocages, aucune homologation globale ni correction.** Références et niveaux de validation détaillés dans [ARCH-04R.13](ARCH-04R-13-dossier-recette-codex.md#c05--recette-exécutée-le-12-décembre-2026).

**280 cas ciblés : 255 PASS, 17 FAIL, 8 BLOQUE.** Un cas PASS ne signifie pas que tout le test Txx est validé sur tous les supports. Les échecs représentent des occurrences/séries de quatre constats distincts ; les blocages de couverture ci-dessous restent ouverts en plus des lignes atomiques.

| Test | PASS | FAIL | BLOQUE |
|---|---:|---:|---:|
| T01 | 78 | 0 | 0 |
| T02 | 55 | 0 | 0 |
| T03 | 43 | 4 | 0 |
| T04 | 6 | 12 | 0 |
| T05 | 5 | 0 | 0 |
| T06 | 3 | 0 | 1 |
| T07 | 6 | 0 | 0 |
| T08 | 8 | 0 | 0 |
| T09 | 8 | 0 | 0 |
| T10 | 11 | 1 | 0 |
| T11 | 0 | 0 | 7 |
| T12 | 32 | 0 | 0 |

### Couverture et blocages conservés

- 240 réponses attendues testées par commandes DOM sur les copies V55 (004–006) et variantes moteur (002–005 disponibles) ; 36 questions du moteur de correction de la branche ergo évaluées séparément, avec rendu des corrections finales. Le 170/170 historique V6 n'a pas été rejoué.
- T01/T02/T12 pour 002/003 V55 : suites complètes et bilan bloqués dès Q1 par advanced ; aucune simulation de correction ne remplace la validation échouée. T05 : exclusivité testable avant validation et justification par forme moteur testée ; score enseignant bloqué.
- Original enseignant 001 absent : T01/T02/T03/T08/T10/T11/T12 de cette version restent bloqués sur les trois séries. L'archive moteur placée dans le dépôt Espace-prof ne remplace pas cet original.
- Moteur 006 absent : T01/T02/T03/T08/T09/T10/T11/T12 de cette variante bloqués sur les trois séries ; aucune reconstruction.
- Moteur 005 verte absente : T01/T02/T03/T07/T10/T11/T12 correspondants bloqués. T06 bleue V55 : aucun cas composé séparé identifié dans cette série ; les cas séparés disponibles en violette ont été testés sans ajouter de phrase.
- T10 : comparaison normalisée exacte des 11 paires de séries disponibles, comptage des références et lecture de l'index partiel (338 entrées). Pas de doublon exact entre ces corpus appariés ; cela ne prouve ni équivalence de difficulté, ni absence de doublons partiels/globaux. Les variantes moteur examinées ne présentent aucun rapprochement exact avec les entrées de cet index ; couverture explicitement partielle. Vérification indépendante exhaustive des citations non exécutée, attestations archivées conservées.
- T11 : non homologuée pour les six modèles, malgré les concordances techniques observées. Les interfaces complètes des branches main/develop ne peuvent pas être remplacées silencieusement par les copies V55 ou variantes Ressources ; remontée vers un suivi intégré/persistant non validée.
- T03 : clavier Espace et mobile 390×844, séries disponibles, couleurs/étoiles selon les scénarios explicités. Aucun audit d'accessibilité exhaustif, de lecteur d'écran ou de tous les appareils. T12 : corrections/schémas observés selon les cas, pas de validation pédagogique automatique.
- NON_APPLICABLE hors portée : T04 sauf 002/003, T05 sauf 003, T06 sauf 004, T07 sauf 005, T08 sauf 001/006, T09 sauf 006 (comparaison 001 explicitée). Ces combinaisons ne sont pas ajoutées artificiellement au nombre de tests exécutés.

### Défauts et écarts reproduits

| Constat | Preuve / occurrence | Gravité | Suite proposée, non effectuée |
|---|---|---|---|
| advanced non défini, V55 002/003 | 12 FAIL T04 : Q1 correcte/erronée × trois séries × deux modèles ; ReferenceError réel du callback dans Chrome | Bloquante pour score/bilan | Corriger uniquement après autorisation ; comparer avec les variantes moteur qui déclarent advanced localement |
| Étoiles absentes, V6 locale 001 | 3 FAIL T03 ; navigation « Série bleue/verte/violette », aucune étoile | Ergonomie | Préserver le focus V6 et les étoiles du prototype ergo lors d'un futur arbitrage, sans substitution actuelle |
| Focus perdu, prototype ergo 001 | 1 FAIL T03 ; Espace sélectionne la borne mais le focus quitte le bouton recréé | Accessibilité / ergonomie | Examiner la conservation du focus déjà disponible dans V6, sans appliquer de correctif en C05 |
| Références absentes, V55 005 verte | 1 FAIL T10 ; 0 référence sur 12 questions | Validation pédagogique / traçabilité | Retrouver ou valider les sources, ne rien inventer et ne pas changer le corpus |

### Matrice atomique et preuves expurgées

Chaque ligne ci-dessous est un résultat réellement consigné, avec attendu/observé. Correspondance des sources/SHA : V55 = S1 ; GRAM04 V6 = S2 ; ergo = S3 ; prototypes moteur 002/003/004/005 = S4/S5/S6/S7 dans le dossier R.13. Les callbacks et fonctions du moteur sont ceux des fichiers indiqués, sans doublure de leur logique d'évaluation. Les fixtures d'état, enregistrements et compteurs de persistance sont fictifs en mémoire : ils ne prouvent pas une écriture dans un outil actif.

| Cas | Test | Modèle | Support | Série | Scénario | Attendu | Observé (preuve) | Statut |
|---|---|---|---|---|---|---|---|---|
| C05-001 | T01 | 002 | V55 local enseignant — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-002 | T04 | 002 | V55 local enseignant — intégration dépôt non établie | bleue | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-003 | T04 | 002 | V55 local enseignant — intégration dépôt non établie | bleue | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-004 | T01 | 002 | V55 local enseignant — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-005 | T04 | 002 | V55 local enseignant — intégration dépôt non établie | verte | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-006 | T04 | 002 | V55 local enseignant — intégration dépôt non établie | verte | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-007 | T01 | 002 | V55 local enseignant — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-008 | T04 | 002 | V55 local enseignant — intégration dépôt non établie | violette | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-009 | T04 | 002 | V55 local enseignant — intégration dépôt non établie | violette | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-010 | T01 | 003 | V55 local enseignant — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-011 | T04 | 003 | V55 local enseignant — intégration dépôt non établie | bleue | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-012 | T04 | 003 | V55 local enseignant — intégration dépôt non établie | bleue | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-013 | T01 | 003 | V55 local enseignant — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-014 | T05 | 003 | V55 local enseignant — intégration dépôt non établie | verte | option aucune exclusive | aucune exclusive dans les deux sens | {"exclusive":true,"bidirectional":true} | PASS |
| C05-015 | T04 | 003 | V55 local enseignant — intégration dépôt non établie | verte | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-016 | T04 | 003 | V55 local enseignant — intégration dépôt non établie | verte | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-017 | T01 | 003 | V55 local enseignant — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-018 | T05 | 003 | V55 local enseignant — intégration dépôt non établie | violette | option aucune exclusive | aucune exclusive dans les deux sens | {"exclusive":true,"bidirectional":true} | PASS |
| C05-019 | T04 | 003 | V55 local enseignant — intégration dépôt non établie | violette | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-020 | T04 | 003 | V55 local enseignant — intégration dépôt non établie | violette | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"error":"ReferenceError: advanced is not defined"} | FAIL |
| C05-021 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-022 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | réponse attendue Q1 | score maximal | {"answer":{"verbs":[4],"selected":[],"n":1,"type":"simple","verbOK":true,"typeOK":true,"justOK":true,"points":1},"disabled_controls":true} | PASS |
| C05-023 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| C05-024 | T12 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-025 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":12,"max":12,"first":12,"attempts":1},"done":1} | PASS |
| C05-026 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-027 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification fausse | {"answer":{"verbs":[0],"selected":[],"n":2,"type":"simple","verbOK":false,"typeOK":false,"justOK":true,"points":0},"disabled_controls":true} | PASS |
| C05-028 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-029 | T12 | 004 | V55 local enseignant — intégration dépôt non établie | bleue | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-030 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-031 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | verte | réponse attendue Q1 | score maximal | {"answer":{"verbs":[4,6],"selected":[],"n":1,"type":"simple","verbOK":true,"typeOK":true,"justOK":true,"points":1},"disabled_controls":true} | PASS |
| C05-032 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | verte | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| C05-033 | T12 | 004 | V55 local enseignant — intégration dépôt non établie | verte | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-034 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | verte | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":12,"max":12,"first":12,"attempts":1},"done":1} | PASS |
| C05-035 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | verte | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-036 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | verte | réponse incorrecte Q1 | identification fausse | {"answer":{"verbs":[0],"selected":[],"n":2,"type":"simple","verbOK":false,"typeOK":false,"justOK":true,"points":0},"disabled_controls":true} | PASS |
| C05-037 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | verte | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-038 | T12 | 004 | V55 local enseignant — intégration dépôt non établie | verte | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-039 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-040 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | violette | réponse attendue Q1 | score maximal | {"answer":{"verbs":[4],"selected":[0,1],"n":1,"type":"simple","verbOK":true,"typeOK":true,"justOK":true,"points":2},"disabled_controls":true} | PASS |
| C05-041 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | violette | validation répétée | pas de double comptage | {"answers":1,"points":2} | PASS |
| C05-042 | T12 | 004 | V55 local enseignant — intégration dépôt non établie | violette | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-043 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | violette | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":24,"max":24,"first":24,"attempts":1},"done":1} | PASS |
| C05-044 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | violette | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-045 | T01 | 004 | V55 local enseignant — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification fausse | {"answer":{"verbs":[0],"selected":[3,4,5],"n":2,"type":"simple","verbOK":false,"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| C05-046 | T02 | 004 | V55 local enseignant — intégration dépôt non établie | violette | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-047 | T12 | 004 | V55 local enseignant — intégration dépôt non établie | violette | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-048 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-049 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | réponse attendue Q1 | score maximal | {"answer":{"links":[7],"m":{"7":"J"},"selected":[],"typeOK":true,"justOK":true,"points":1},"disabled_controls":true} | PASS |
| C05-050 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| C05-051 | T12 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-052 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":12,"max":12,"first":12,"attempts":1},"done":1} | PASS |
| C05-053 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-054 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification fausse | {"answer":{"links":[7],"m":{"7":"C"},"selected":[],"typeOK":false,"justOK":true,"points":0},"disabled_controls":true} | PASS |
| C05-055 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-056 | T12 | 005 | V55 local enseignant — intégration dépôt non établie | bleue | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-057 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-058 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | verte | réponse attendue Q1 | score maximal | {"answer":{"links":[5,15],"m":{"5":"J","15":"C"},"selected":[],"typeOK":true,"justOK":true,"points":1},"disabled_controls":true} | PASS |
| C05-059 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | verte | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| C05-060 | T12 | 005 | V55 local enseignant — intégration dépôt non établie | verte | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-061 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | verte | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":12,"max":12,"first":12,"attempts":1},"done":1} | PASS |
| C05-062 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | verte | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-063 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | verte | réponse incorrecte Q1 | identification fausse | {"answer":{"links":[5,15],"m":{"5":"C","15":"S"},"selected":[],"typeOK":false,"justOK":true,"points":0},"disabled_controls":true} | PASS |
| C05-064 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | verte | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-065 | T12 | 005 | V55 local enseignant — intégration dépôt non établie | verte | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-066 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-067 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | violette | réponse attendue Q1 | score maximal | {"answer":{"links":[6,17,29],"m":{"6":"S","17":"C","29":"C"},"selected":[0,4],"typeOK":true,"justOK":true,"points":2},"disabled_controls":true} | PASS |
| C05-068 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | violette | validation répétée | pas de double comptage | {"answers":1,"points":2} | PASS |
| C05-069 | T12 | 005 | V55 local enseignant — intégration dépôt non établie | violette | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-070 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | violette | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":24,"max":24,"first":24,"attempts":1},"done":1} | PASS |
| C05-071 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | violette | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-072 | T01 | 005 | V55 local enseignant — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification fausse | {"answer":{"links":[6,17,29],"m":{"6":"J","17":"S","29":"S"},"selected":[1,2],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| C05-073 | T02 | 005 | V55 local enseignant — intégration dépôt non établie | violette | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-074 | T12 | 005 | V55 local enseignant — intégration dépôt non établie | violette | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-075 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-076 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | réponse attendue Q1 | score maximal | {"answer":{"ranges":[[5,8]],"selected":[],"typeOK":true,"justOK":true,"points":1},"disabled_controls":true} | PASS |
| C05-077 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| C05-078 | T12 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-079 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":12,"max":12,"first":12,"attempts":1},"done":1} | PASS |
| C05-080 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-081 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification fausse | {"answer":{"ranges":[[0,0]],"selected":[],"typeOK":false,"justOK":true,"points":0},"disabled_controls":true} | PASS |
| C05-082 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-083 | T12 | 006 | V55 local enseignant — intégration dépôt non établie | bleue | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-084 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-085 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | verte | réponse attendue Q1 | score maximal | {"answer":{"ranges":[[0,4],[8,14]],"selected":[],"typeOK":true,"justOK":true,"points":1},"disabled_controls":true} | PASS |
| C05-086 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | verte | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| C05-087 | T12 | 006 | V55 local enseignant — intégration dépôt non établie | verte | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-088 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | verte | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":12,"max":12,"first":12,"attempts":1},"done":1} | PASS |
| C05-089 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | verte | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-090 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | verte | réponse incorrecte Q1 | identification fausse | {"answer":{"ranges":[[0,0]],"selected":[],"typeOK":false,"justOK":true,"points":0},"disabled_controls":true} | PASS |
| C05-091 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | verte | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-092 | T12 | 006 | V55 local enseignant — intégration dépôt non établie | verte | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-093 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-094 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | violette | réponse attendue Q1 | score maximal | {"answer":{"ranges":[[3,11],[6,9]],"selected":[0,2],"typeOK":true,"justOK":true,"points":2},"disabled_controls":true} | PASS |
| C05-095 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | violette | validation répétée | pas de double comptage | {"answers":1,"points":2} | PASS |
| C05-096 | T12 | 006 | V55 local enseignant — intégration dépôt non établie | violette | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-097 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | violette | série complète réponses attendues | 12/12 ou 24/24 et une tentative | {"score":{"score":24,"max":24,"first":24,"attempts":1},"done":1} | PASS |
| C05-098 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | violette | nouvelle tentative | index 0, réponses effacées, historique conservé | {"index":0,"answers":0,"attempts":1} | PASS |
| C05-099 | T01 | 006 | V55 local enseignant — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification fausse | {"answer":{"ranges":[[0,0]],"selected":[1,3],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| C05-100 | T02 | 006 | V55 local enseignant — intégration dépôt non établie | violette | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| C05-101 | T12 | 006 | V55 local enseignant — intégration dépôt non établie | violette | correction Q1 mobile 390px | schéma/mémo présents sans dépassement | {"over":0,"memo":true,"diagram":true} | PASS |
| C05-102 | T01 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-103 | T03 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#476b9d","series":"bleue"} | PASS |
| C05-104 | T02 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-105 | T04 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-106 | T12 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":false,"memo":true} | PASS |
| C05-107 | T02 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-108 | T01 | 002 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":false} | PASS |
| C05-109 | T01 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-110 | T03 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#50785b","series":"verte"} | PASS |
| C05-111 | T02 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-112 | T04 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-113 | T12 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":false,"memo":true} | PASS |
| C05-114 | T02 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-115 | T01 | 002 | prototype moteur Ressources — intégration dépôt non établie | verte | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":false} | PASS |
| C05-116 | T01 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-117 | T03 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#74558f","series":"violette"} | PASS |
| C05-118 | T02 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-119 | T04 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":24,"questions":12} | PASS |
| C05-120 | T12 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":false,"memo":true} | PASS |
| C05-121 | T02 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-122 | T01 | 002 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":false} | PASS |
| C05-123 | T01 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-124 | T03 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#476b9d","series":"bleue"} | PASS |
| C05-125 | T02 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-126 | T04 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-127 | T12 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":false,"memo":true} | PASS |
| C05-128 | T02 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-129 | T01 | 003 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":false} | PASS |
| C05-130 | T01 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-131 | T03 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#50785b","series":"verte"} | PASS |
| C05-132 | T05 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | aucune exclusive | exclusivité bidirectionnelle | {"exclusive":true} | PASS |
| C05-133 | T02 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-134 | T04 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-135 | T12 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":false,"memo":true} | PASS |
| C05-136 | T02 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-137 | T01 | 003 | prototype moteur Ressources — intégration dépôt non établie | verte | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":false} | PASS |
| C05-138 | T01 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-139 | T03 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#74558f","series":"violette"} | PASS |
| C05-140 | T05 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | aucune exclusive | exclusivité bidirectionnelle | {"exclusive":true} | PASS |
| C05-141 | T02 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-142 | T04 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":24,"questions":12} | PASS |
| C05-143 | T12 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":false,"memo":true} | PASS |
| C05-144 | T02 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-145 | T01 | 003 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":false} | PASS |
| C05-146 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-147 | T03 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#608abf","series":"bleue"} | PASS |
| C05-148 | T02 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-149 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-150 | T12 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":true,"memo":true} | PASS |
| C05-151 | T02 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-152 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":0} | PASS |
| C05-153 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-154 | T03 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#6b9b72","series":"verte"} | PASS |
| C05-155 | T02 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-156 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-157 | T12 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":true,"memo":true} | PASS |
| C05-158 | T02 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-159 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | verte | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":0} | PASS |
| C05-160 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-161 | T03 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"#9474b7","series":"violette"} | PASS |
| C05-162 | T02 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-163 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":24,"questions":12} | PASS |
| C05-164 | T12 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":true,"memo":true} | PASS |
| C05-165 | T02 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | nouvelle tentative | résultats remis à zéro | {"results":0} | PASS |
| C05-166 | T01 | 004 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":0} | PASS |
| C05-167 | T01 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-168 | T03 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"","series":"bleue"} | PASS |
| C05-169 | T02 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-170 | T01 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":12,"questions":12} | PASS |
| C05-171 | T12 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":true,"memo":true} | PASS |
| C05-172 | T02 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | bilan répété | une seule tentative historisée | {"attempts":1} | PASS |
| C05-173 | T01 | 005 | prototype moteur Ressources — intégration dépôt non établie | bleue | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":0} | PASS |
| C05-174 | T01 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse vide | validation désactivée | {"disabled":true} | PASS |
| C05-175 | T03 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | couleurs, étoiles et mobile 390px | navigation séries étoilée et sans débordement horizontal | {"stars":true,"page_width":390,"viewport":390,"accent":"","series":"violette"} | PASS |
| C05-176 | T02 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | validation répétée | pas de double résultat | {"count":1} | PASS |
| C05-177 | T01 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | 12 réponses attendues | 12/12 ou 24/24 sans erreur JS | {"score":24,"questions":12} | PASS |
| C05-178 | T12 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | correction longue Q12 mobile | mémo, correction et schéma sans débordement | {"overflow":0,"diagram":true,"memo":true} | PASS |
| C05-179 | T02 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | bilan répété | une seule tentative historisée | {"attempts":1} | PASS |
| C05-180 | T01 | 005 | prototype moteur Ressources — intégration dépôt non établie | violette | réponse incorrecte Q1 | identification refusée | {"score":0,"identification":0} | PASS |
| C05-181 | T09 | 006 | V55 local enseignant | bleue | zéro plage | validation désactivée | {"disabled":true} | PASS |
| C05-182 | T09 | 006 | V55 local enseignant | bleue | borne en attente | validation désactivée | {"disabled":true,"status":true} | PASS |
| C05-183 | T08 | 006 | V55 local enseignant | bleue | bornes inversées et doublon | délimitation correcte et doublon ignoré | {"duplicate_ignored":true,"typeOK":true} | PASS |
| C05-184 | T08 | 006 | V55 local enseignant | bleue | plages croisées | saisie possible, comparaison exacte refuse la réponse | {"ranges":[[0,3],[2,5]],"typeOK":false} | PASS |
| C05-185 | T09 | 006 | V55 local enseignant | verte | zéro plage | validation désactivée | {"disabled":true} | PASS |
| C05-186 | T09 | 006 | V55 local enseignant | verte | borne en attente | validation désactivée | {"disabled":true,"status":true} | PASS |
| C05-187 | T08 | 006 | V55 local enseignant | verte | bornes inversées et doublon | délimitation correcte et doublon ignoré | {"duplicate_ignored":true,"typeOK":true} | PASS |
| C05-188 | T08 | 006 | V55 local enseignant | verte | plages croisées | saisie possible, comparaison exacte refuse la réponse | {"ranges":[[0,3],[2,5]],"typeOK":false} | PASS |
| C05-189 | T09 | 006 | V55 local enseignant | violette | zéro plage | validation désactivée | {"disabled":true} | PASS |
| C05-190 | T09 | 006 | V55 local enseignant | violette | borne en attente | validation désactivée | {"disabled":true,"status":true} | PASS |
| C05-191 | T08 | 006 | V55 local enseignant | violette | bornes inversées et doublon | délimitation correcte et doublon ignoré | {"duplicate_ignored":true,"typeOK":true} | PASS |
| C05-192 | T08 | 006 | V55 local enseignant | violette | plages croisées | saisie possible, comparaison exacte refuse la réponse | {"ranges":[[0,3],[2,5]],"typeOK":false} | PASS |
| C05-193 | T06 | 004 |  | bleue | temps composé séparé | corpus contenant auxiliaire et participe séparés | "cas non identifié par la recherche ciblée" | BLOQUE |
| C05-194 | T06 | 004 | V55 local enseignant | verte | temps composé — token attendu oublié | identification refusée si ensemble verbal incomplet | {"question":6,"expected_tokens":["a","préparé","a","dressé"],"verbOK":false,"typeOK":false} | PASS |
| C05-195 | T06 | 004 | V55 local enseignant | violette | temps composé — token attendu oublié | identification refusée si ensemble verbal incomplet | {"question":2,"expected_tokens":["ont","été","fermées","lève"],"verbOK":false,"typeOK":false} | PASS |
| C05-196 | T01 | 001 | GRAM04 V6 moteur blob baea266 | bleue | réponse vide | analyse bloquée ; délimitation zéro autorisée sous confirmation | {"phase":"analysis","disabled":true} | PASS |
| C05-197 | T03 | 001 | GRAM04 V6 moteur blob baea266 | bleue | étoiles de difficulté visibles | étoiles visibles avec les séries | {"stars":false,"text":"Série bleueSérie verteSérie violette"} | FAIL |
| C05-198 | T01 | 001 | GRAM04 V6 moteur blob baea266 | verte | réponse vide | analyse bloquée ; délimitation zéro autorisée sous confirmation | {"phase":"analysis","disabled":true} | PASS |
| C05-199 | T03 | 001 | GRAM04 V6 moteur blob baea266 | verte | étoiles de difficulté visibles | étoiles visibles avec les séries | {"stars":false,"text":"Série bleueSérie verteSérie violette"} | FAIL |
| C05-200 | T01 | 001 | GRAM04 V6 moteur blob baea266 | violette | réponse vide | analyse bloquée ; délimitation zéro autorisée sous confirmation | {"phase":"limits","disabled":false} | PASS |
| C05-201 | T03 | 001 | GRAM04 V6 moteur blob baea266 | violette | étoiles de difficulté visibles | étoiles visibles avec les séries | {"stars":false,"text":"Série bleueSérie verteSérie violette"} | FAIL |
| C05-202 | T08 | 001 | GRAM04 V6 moteur blob baea266 | violette | bornes inversées/doublon V6 UI | bornes normalisées, doublon ignoré | {"ranges":[[5,8]],"count":1,"duplicate_ignored":true} | PASS |
| C05-203 | T09 | 001 | GRAM04 V6 moteur blob baea266 | violette | borne en attente V6 | validation désactivée | {"disabled":true} | PASS |
| C05-204 | T09 | 001 | GRAM04 V6 moteur blob baea266 | violette | zéro plage moteur V6 | zéro accepté et comparé, contrairement à 006 | {"phase":"analysis","limits":{"matched":0,"expected":1,"extra":0,"correct":false}} | PASS |
| C05-205 | T08 | 001 | GRAM04 V6 moteur blob baea266 | violette | plages croisées V6 | plages non attendues comptées en erreurs | {"limits":{"matched":0,"expected":1,"extra":2,"correct":false}} | PASS |
| C05-206 | T01 | 001 | GRAM04 V6 moteur blob baea266 | bleue | soumission vide moteur | exception contrôlée sans progression | {"rejected":true} | PASS |
| C05-207 | T02 | 001 | GRAM04 V6 moteur blob baea266 | bleue | validation après correction | pas de double comptage, opération rejetée | {"rejected":true,"partial_score":0} | PASS |
| C05-208 | T02 | 001 | GRAM04 V6 moteur blob baea266 | bleue | navigation après erreur | question suivante accessible | {"index":1} | PASS |
| C05-209 | T01 | 001 | GRAM04 V6 moteur blob baea266 | verte | soumission vide moteur | exception contrôlée sans progression | {"rejected":true} | PASS |
| C05-210 | T02 | 001 | GRAM04 V6 moteur blob baea266 | verte | validation après correction | pas de double comptage, opération rejetée | {"rejected":true,"partial_score":0} | PASS |
| C05-211 | T02 | 001 | GRAM04 V6 moteur blob baea266 | verte | navigation après erreur | question suivante accessible | {"index":1} | PASS |
| C05-212 | T01 | 001 | GRAM04 V6 moteur blob baea266 | violette | soumission vide moteur | exception contrôlée sans progression | {"rejected":true} | PASS |
| C05-213 | T02 | 001 | GRAM04 V6 moteur blob baea266 | violette | validation après correction | pas de double comptage, opération rejetée | {"rejected":true,"partial_score":0} | PASS |
| C05-214 | T02 | 001 | GRAM04 V6 moteur blob baea266 | violette | navigation après erreur | question suivante accessible | {"index":1} | PASS |
| C05-215 | T06 | 004 | V55 local enseignant | violette | Q10 auxiliaire m’as et participe recommandé séparés par si vivement ; participe omis | verbes et identification refusés | {"omitted":"recommandé","verbOK":false,"typeOK":false,"expected_tokens":["as","recommandé","semble"]} | PASS |
| C05-216 | T07 | 005 | V55 local enseignant | bleue | élément sélectionné sans mode | validation désactivée | {"disabled":true} | PASS |
| C05-217 | T07 | 005 | V55 local enseignant | bleue | marqueur composé atomique | un bouton par marqueur composé | {"question":3,"compound":["parce que"],"available":true} | PASS |
| C05-218 | T07 | 005 | V55 local enseignant | verte | élément sélectionné sans mode | validation désactivée | {"disabled":true} | PASS |
| C05-219 | T07 | 005 | V55 local enseignant | verte | marqueur composé atomique | un bouton par marqueur composé | {"question":4,"compound":["avant que"],"available":true} | PASS |
| C05-220 | T07 | 005 | V55 local enseignant | violette | élément sélectionné sans mode | validation désactivée | {"disabled":true} | PASS |
| C05-221 | T07 | 005 | V55 local enseignant | violette | marqueur composé atomique | un bouton par marqueur composé | {"question":2,"compound":["parce que"],"available":true} | PASS |
| C05-222 | T10 | 005 | V55 local enseignant | verte | références affichables de la série verte | références disponibles pour contrôle littéraire | {"references":0,"questions":12} | FAIL |
| C05-223 | T05 | 003 | prototype moteur 003 v5 | violette | deux formes correctes mais indices couvrant une seule forme | identification acquise, justification refusée | {"question":"gram003-m-p-1","score":1,"criteria":[{"id":"identification","ok":true},{"id":"justification","ok":false}]} | PASS |
| C05-224 | T12 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | bleue | correction finale mobile | aucun débordement correction | {"overflow":0} | PASS |
| C05-225 | T01 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | bleue | 36 réponses attendues — moteur de correction, série bleue | score conforme 45/45,45/45,80/80 | {"score":45,"max":45,"correct":12,"total":12} | PASS |
| C05-226 | T03 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | bleue | séries et étoiles branche ergo | étoiles présentes | {"text":"Série bleue★Série verte★★Série violette★★★","stars":true} | PASS |
| C05-227 | T12 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | verte | correction finale mobile | aucun débordement correction | {"overflow":0} | PASS |
| C05-228 | T01 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | verte | 36 réponses attendues — moteur de correction, série verte | score conforme 45/45,45/45,80/80 | {"score":45,"max":45,"correct":12,"total":12} | PASS |
| C05-229 | T03 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | verte | séries et étoiles branche ergo | étoiles présentes | {"text":"Série bleue★Série verte★★Série violette★★★","stars":true} | PASS |
| C05-230 | T12 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | violette | correction finale mobile | aucun débordement correction | {"overflow":0} | PASS |
| C05-231 | T01 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | violette | 36 réponses attendues — moteur de correction, série violette | score conforme 45/45,45/45,80/80 | {"score":80,"max":80,"correct":12,"total":12} | PASS |
| C05-232 | T03 | 001 | revisions ergo/01c-couleurs-accueil gram04-preview-v3 blob 3f45449 | violette | séries et étoiles branche ergo | étoiles présentes | {"text":"Série bleue★Série verte★★Série violette★★★","stars":true} | PASS |
| C05-233 | T03 | 001 | revisions ergo preview v3 | violette | activation clavier Espace et maintien du focus | borne en attente et focus conservé | {"pending":true,"focus_retained":false} | FAIL |
| C05-234 | T03 | 002 | V55 local enseignant | verte | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-235 | T03 | 002 | V55 local enseignant | violette | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-236 | T03 | 003 | V55 local enseignant | verte | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-237 | T03 | 003 | V55 local enseignant | violette | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-238 | T03 | 004 | V55 local enseignant | verte | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-239 | T03 | 004 | V55 local enseignant | violette | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-240 | T03 | 005 | V55 local enseignant | verte | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-241 | T03 | 005 | V55 local enseignant | violette | activation clavier Espace | sélection activée | {"selected":true,"pending":false} | PASS |
| C05-242 | T03 | 006 | V55 local enseignant | verte | activation clavier Espace | borne sélectionnée | {"selected":false,"pending":true} | PASS |
| C05-243 | T03 | 006 | V55 local enseignant | violette | activation clavier Espace | borne sélectionnée | {"selected":false,"pending":true} | PASS |
| C05-244 | T03 | 002 | prototype moteur Ressources | bleue | activation clavier Espace | sélection activée | {"selected":true,"focused":"INPUT"} | PASS |
| C05-245 | T03 | 002 | prototype moteur Ressources | verte | activation clavier Espace | sélection activée | {"selected":true,"focused":"INPUT"} | PASS |
| C05-246 | T03 | 002 | prototype moteur Ressources | violette | activation clavier Espace | sélection activée | {"selected":true,"focused":"INPUT"} | PASS |
| C05-247 | T03 | 003 | prototype moteur Ressources | bleue | activation clavier Espace | sélection activée | {"selected":true,"focused":"INPUT"} | PASS |
| C05-248 | T03 | 003 | prototype moteur Ressources | verte | activation clavier Espace | sélection activée | {"selected":true,"focused":"INPUT"} | PASS |
| C05-249 | T03 | 003 | prototype moteur Ressources | violette | activation clavier Espace | sélection activée | {"selected":true,"focused":"INPUT"} | PASS |
| C05-250 | T03 | 004 | prototype moteur Ressources | bleue | activation clavier Espace | sélection activée | {"selected":true,"focused":"BODY"} | PASS |
| C05-251 | T03 | 004 | prototype moteur Ressources | verte | activation clavier Espace | sélection activée | {"selected":true,"focused":"BODY"} | PASS |
| C05-252 | T03 | 004 | prototype moteur Ressources | violette | activation clavier Espace | sélection activée | {"selected":true,"focused":"BODY"} | PASS |
| C05-253 | T03 | 005 | prototype moteur Ressources | bleue | activation clavier Espace | sélection activée | {"selected":true,"focused":"BODY"} | PASS |
| C05-254 | T03 | 005 | prototype moteur Ressources | violette | activation clavier Espace | sélection activée | {"selected":true,"focused":"BODY"} | PASS |
| C05-255 | T03 | 001 | moteur V6 | bleue | activation clavier Espace | sélection activée | {"selected":true,"focused":"BUTTON"} | PASS |
| C05-256 | T03 | 001 | moteur V6 | verte | activation clavier Espace | sélection activée | {"selected":true,"focused":"BUTTON"} | PASS |
| C05-257 | T03 | 002 | V55 local enseignant | bleue | activation au clavier Espace, mobile 390px | sélection activée au clavier | {"selected":true,"pending":false,"horizontal_overflow":false} | PASS |
| C05-258 | T03 | 003 | V55 local enseignant | bleue | activation au clavier Espace, mobile 390px | sélection activée au clavier | {"selected":true,"pending":false,"horizontal_overflow":false} | PASS |
| C05-259 | T03 | 004 | V55 local enseignant | bleue | activation au clavier Espace, mobile 390px | sélection activée au clavier | {"selected":true,"pending":false,"horizontal_overflow":false} | PASS |
| C05-260 | T03 | 005 | V55 local enseignant | bleue | activation au clavier Espace, mobile 390px | sélection activée au clavier | {"selected":true,"pending":false,"horizontal_overflow":false} | PASS |
| C05-261 | T03 | 006 | V55 local enseignant | bleue | activation au clavier Espace, mobile 390px | borne sélectionnée au clavier | {"selected":false,"pending":true,"horizontal_overflow":false} | PASS |
| C05-262 | T03 | 001 | moteur GRAM04 V6 | violette | activation clavier après stabilisation du rendu | borne en attente et focus conservé | {"before":{"token":"0"},"pending":true,"focus_retained":true} | PASS |
| C05-263 | T10 | 002 | comparaison V55 / prototype moteur | bleue | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":0} | PASS |
| C05-264 | T10 | 002 | comparaison V55 / prototype moteur | verte | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":6,"motor_references":12} | PASS |
| C05-265 | T10 | 002 | comparaison V55 / prototype moteur | violette | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":7,"motor_references":0} | PASS |
| C05-266 | T10 | 003 | comparaison V55 / prototype moteur | bleue | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":0} | PASS |
| C05-267 | T10 | 003 | comparaison V55 / prototype moteur | verte | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":12,"motor_references":12} | PASS |
| C05-268 | T10 | 003 | comparaison V55 / prototype moteur | violette | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":0} | PASS |
| C05-269 | T10 | 004 | comparaison V55 / prototype moteur | bleue | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":0} | PASS |
| C05-270 | T10 | 004 | comparaison V55 / prototype moteur | verte | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":12} | PASS |
| C05-271 | T10 | 004 | comparaison V55 / prototype moteur | violette | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":0} | PASS |
| C05-272 | T10 | 005 | comparaison V55 / prototype moteur | bleue | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":0,"motor_references":0} | PASS |
| C05-273 | T11 | 005 |  | verte |  | variante moteur disponible | "série absente du prototype récupéré" | BLOQUE |
| C05-274 | T10 | 005 | comparaison V55 / prototype moteur | violette | distinctivité exacte des corpus jumeaux | pas de phrase identique sur même compétence sauf mutualisation validée | {"teacher_questions":12,"motor_questions":12,"exact_normalized_pairs":[],"teacher_references":3,"motor_references":0} | PASS |
| C05-275 | T11 | 001 | V55/V6, prototypes et branches main/develop/ergo distingués | toutes | parité complète des deux supports intégrés | contrat, barème, difficulté et intégration comparables sur des références homologuées | {"blocker":"original enseignant GRAM04 distinct toujours absent ; archive enseignante contient la copie moteur V6"} | BLOQUE |
| C05-276 | T11 | 002 | V55/V6, prototypes et branches main/develop/ergo distingués | toutes | parité complète des deux supports intégrés | contrat, barème, difficulté et intégration comparables sur des références homologuées | {"blocker":"validation enseignant bloquée par advanced ; parité des scores impossible","type_distribution":{"bleue":{"teacher":[4,4,4],"motor":[4,4,4]},"verte":{"teacher":[4,4,4],"motor":[4,4,4]},"violette":{"teacher":[4,4,4],"motor":[4,4,4]}}} | BLOQUE |
| C05-277 | T11 | 003 | V55/V6, prototypes et branches main/develop/ergo distingués | toutes | parité complète des deux supports intégrés | contrat, barème, difficulté et intégration comparables sur des références homologuées | {"blocker":"validation enseignant bloquée par advanced ; équivalence de difficulté non homologuée","form_distributions":{"bleue":{"teacher":[3,3,3,2,3,0],"motor":[3,3,3,2,3,0],"teacher_double":2,"motor_double":2},"verte":{"teacher":[6,1,1,2,3,2],"motor":[3,2,2,2,2,2],"teacher_double":3,"motor_double":1},"violette":{"teacher":[3,2,2,2,2,4],"motor":[3,1,2,2,3,4],"teacher_double":3,"motor_double":3}}} | BLOQUE |
| C05-278 | T11 | 004 | V55/V6, prototypes et branches main/develop/ergo distingués | toutes | parité complète des deux supports intégrés | contrat, barème, difficulté et intégration comparables sur des références homologuées | {"blocker":"barèmes compatibles et suites positives réussies ; conventions de corpus et citations à valider, aucun raccordement intégré homologué"} | BLOQUE |
| C05-279 | T11 | 005 | V55/V6, prototypes et branches main/develop/ergo distingués | toutes | parité complète des deux supports intégrés | contrat, barème, difficulté et intégration comparables sur des références homologuées | {"blocker":"série verte moteur absente du prototype ; références vertes enseignant absentes"} | BLOQUE |
| C05-280 | T11 | 006 | V55/V6, prototypes et branches main/develop/ergo distingués | toutes | parité complète des deux supports intégrés | contrat, barème, difficulté et intégration comparables sur des références homologuées | {"blocker":"variante moteur autonome non retrouvée ; ne pas la reconstruire"} | BLOQUE |


## Correctif minimal advanced — 12 décembre 2026

Autorisation utilisateur après C05 : quota limité, uniquement les 12 échecs advanced et les non-régressions directement nécessaires. **12/12 cas T04 réussis, 12/12 contrôles T02 réussis, aucune erreur JavaScript.** Les 280 cas de C05 n'ont pas été relancés. Source corrigée distincte, jamais substituée à une interface active ; les totaux historiques 255 PASS / 17 FAIL / 8 BLOQUE restent conservés pour la source originale. Les 12 échecs advanced sont levés **sur la copie corrigée seulement** ; parité et intégration non homologuées.

Fichier local livré : `exports/C05/sources/enseignant-V55-advanced-corrige.html`. SHA256 : `4897a41d324459efa2b98b217c8e9de9c8e5b4a1b31f27975f14bc11e0ec04fb`. Source originale intacte : `db22a07dd33be9b2095ff416fd6c3d2b78c6745a68318e8d54dce72c1377a94a`. L'inversion des deux seules insertions restitue exactement les octets originaux. Les corpus, barèmes et autres fonctions sont inchangés. Harnais C05 réutilisé et limité à 002/003, Q1 correcte/incorrecte × trois séries ; parcours des séries complètes, tests de mise en page et anciens tests d'exclusivité désactivés dans cette reprise. Verrouillage des contrôles confirmé dans les 12 cas ; aucun double comptage après répétition.

| Cas | Test | Modèle | Série | Scénario | Attendu | Observé | Statut |
|---|---|---|---|---|---|---|---|
| ADV-01 | T04 | 002 | bleue | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"answer":{"type":"d","selected":[],"typeOK":true,"justOK":false,"points":1},"disabled_controls":true} | PASS |
| ADV-02 | T02 | 002 | bleue | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| ADV-03 | T04 | 002 | bleue | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"answer":{"type":"q","selected":[],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| ADV-04 | T02 | 002 | bleue | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| ADV-05 | T04 | 002 | verte | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"answer":{"type":"d","selected":[],"typeOK":true,"justOK":false,"points":1},"disabled_controls":true} | PASS |
| ADV-06 | T02 | 002 | verte | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| ADV-07 | T04 | 002 | verte | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"answer":{"type":"q","selected":[],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| ADV-08 | T02 | 002 | verte | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| ADV-09 | T04 | 002 | violette | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"answer":{"type":"d","selected":[1,3],"typeOK":true,"justOK":true,"points":2},"disabled_controls":true} | PASS |
| ADV-10 | T02 | 002 | violette | validation répétée | pas de double comptage | {"answers":1,"points":2} | PASS |
| ADV-11 | T04 | 002 | violette | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"answer":{"type":"q","selected":[0],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| ADV-12 | T02 | 002 | violette | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| ADV-13 | T04 | 003 | bleue | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"answer":{"forms":[0],"selected":[],"typeOK":true,"justOK":false,"points":1},"disabled_controls":true} | PASS |
| ADV-14 | T02 | 003 | bleue | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| ADV-15 | T04 | 003 | bleue | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"answer":{"forms":[1],"selected":[],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| ADV-16 | T02 | 003 | bleue | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| ADV-17 | T04 | 003 | verte | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"answer":{"forms":[0],"selected":[],"typeOK":true,"justOK":false,"points":1},"disabled_controls":true} | PASS |
| ADV-18 | T02 | 003 | verte | validation répétée | pas de double comptage | {"answers":1,"points":1} | PASS |
| ADV-19 | T04 | 003 | verte | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"answer":{"forms":[1],"selected":[],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| ADV-20 | T02 | 003 | verte | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |
| ADV-21 | T04 | 003 | violette | réponse attendue Q1 | aucune ReferenceError ; score conforme | {"answer":{"forms":[5],"selected":[0],"typeOK":true,"justOK":true,"points":2},"disabled_controls":true} | PASS |
| ADV-22 | T02 | 003 | violette | validation répétée | pas de double comptage | {"answers":1,"points":2} | PASS |
| ADV-23 | T04 | 003 | violette | réponse incorrecte Q1 | aucune ReferenceError ; score conforme | {"answer":{"forms":[1],"selected":[2,3],"typeOK":false,"justOK":false,"points":0},"disabled_controls":true} | PASS |
| ADV-24 | T02 | 003 | violette | validation répétée | pas de double comptage | {"answers":1,"points":0} | PASS |


## C06.2 — Étoiles et focus, copies isolées — 12 décembre 2026

**36/36 contrôles ciblés réussis, zéro échec restant et zéro erreur JavaScript applicative observée.** Quatre cas T03 précédemment échoués rejoués : étoiles V6 dans les trois séries et focus ergo en violette ; 32 vérifications directement affectées (clavier, focus, séries/couleurs, rendu de Q1). Aucune relance des 280 cas ni des séries complètes. Totaux historiques C05 conservés pour leurs sources originales ; ces réussites concernent exclusivement les deux nouvelles copies.

V6 : ajout de ★/★★/★★★ dans les seuls libellés de série, mécanisme de focus existant conservé. Ergo : reprise ciblée du mécanisme de focus V6 (clés stables de tokens/choix/boutons, restauration après rendu ; focus au titre lors d'un changement d'étape), avec clé de phase incluant la série. Étoiles, reprise des séries et interactions ergo conservées. Fonctions d'évaluation, données, barèmes et aides inchangés : l'inversion des seules modifications restitue chaque original à l'octet près ; empreintes revérifiées après tests.

Les premières observations de transition avec Entrée n'étaient pas concluantes (clic non déclenché par le harnais) ; elles ont été remplacées par une activation Espace, avec contrôle du focus préalable et du changement réel d'étape. Trois contrôles de correction ergo utilisaient une classe CSS propre à V6 : seuls ces cas ont été repris avec les éléments h3/p.correct présents dans ergo. Historiques conservés localement ; aucun changement applicatif pour satisfaire un sélecteur. Les autres résultats concluants ont été réutilisés.

Les corrections de Q1 ont été rendues depuis un état fictif évalué avec les fonctions existantes : score observé 4/4 dans les six cas, aides et absence de débordement à 390×844 constatées. Cela ne remplace pas une nouvelle recette des 36 questions ou un audit clavier/accessibilité exhaustif. Les acquis C05 et C06.1 restent conservés ; parité intégrée non homologuée.

| Cas | Copie | Série | Scénario | Attendu | Observé | Statut |
|---|---|---|---|---|---|---|
| C062-01 | V6 | bleue | étoiles, série et lisibilité mobile | 1/2/3 étoiles ; série correcte, pas de débordement | {"labels":["Série bleue ★","Série verte ★★","Série violette ★★★"],"stars":[1,2,3],"series":"bleue","width":390,"viewport":390,"accent":"#608abf"} | PASS |
| C062-02 | V6 | bleue | premier mot sélectionné avec Espace | sélection effective et focus conservé sur le même token | {"focused":true,"pending":false,"selected":1,"ranges":0,"phase":"analysis"} | PASS |
| C062-03 | V6 | bleue | deuxième Espace sur le même mot | focus conservé ; désélection ou fermeture de la plage sans perte | {"focused":true,"pending":false,"selected":0,"ranges":0} | PASS |
| C062-04 | V6 | bleue | focus du titre et correction de Q1 | correction conservée, score conforme à son barème, focus au titre | {"heading_focused":true,"feedback":true,"cards":1,"score":4,"max":4,"help_controls":2,"overflow":false} | PASS |
| C062-05 | V6 | verte | étoiles, série et lisibilité mobile | 1/2/3 étoiles ; série correcte, pas de débordement | {"labels":["Série bleue ★","Série verte ★★","Série violette ★★★"],"stars":[1,2,3],"series":"verte","width":390,"viewport":390,"accent":"#6b9b72"} | PASS |
| C062-06 | V6 | verte | premier mot sélectionné avec Espace | sélection effective et focus conservé sur le même token | {"focused":true,"pending":false,"selected":1,"ranges":0,"phase":"analysis"} | PASS |
| C062-07 | V6 | verte | deuxième Espace sur le même mot | focus conservé ; désélection ou fermeture de la plage sans perte | {"focused":true,"pending":false,"selected":0,"ranges":0} | PASS |
| C062-08 | V6 | verte | focus du titre et correction de Q1 | correction conservée, score conforme à son barème, focus au titre | {"heading_focused":true,"feedback":true,"cards":1,"score":4,"max":4,"help_controls":2,"overflow":false} | PASS |
| C062-09 | V6 | violette | étoiles, série et lisibilité mobile | 1/2/3 étoiles ; série correcte, pas de débordement | {"labels":["Série bleue ★","Série verte ★★","Série violette ★★★"],"stars":[1,2,3],"series":"violette","width":390,"viewport":390,"accent":"#9474b7"} | PASS |
| C062-10 | V6 | violette | premier mot sélectionné avec Espace | sélection effective et focus conservé sur le même token | {"focused":true,"pending":true,"selected":0,"ranges":0,"phase":"limits"} | PASS |
| C062-11 | V6 | violette | deuxième Espace sur le même mot | focus conservé ; désélection ou fermeture de la plage sans perte | {"focused":true,"pending":false,"selected":0,"ranges":1} | PASS |
| C062-12 | V6 | bleue | validation Espace et changement de phase/étape | validation déclenchée et focus transféré au nouveau titre | {"initial":{"phase":"analysis","step":0,"disabled":false,"focused":true},"heading_focused":true,"phase":"analysis","step":1,"index":0} | PASS |
| C062-13 | V6 | bleue | choix grammatical au clavier | choix activé, focus conservé | {"focused":true,"choice":"nom","pressed":"true"} | PASS |
| C062-14 | V6 | verte | validation Espace et changement de phase/étape | validation déclenchée et focus transféré au nouveau titre | {"initial":{"phase":"analysis","step":0,"disabled":false,"focused":true},"heading_focused":true,"phase":"analysis","step":1,"index":0} | PASS |
| C062-15 | V6 | verte | choix grammatical au clavier | choix activé, focus conservé | {"focused":true,"choice":"nom","pressed":"true"} | PASS |
| C062-16 | V6 | violette | validation Espace et changement de phase/étape | validation déclenchée et focus transféré au nouveau titre | {"initial":{"phase":"limits","step":0,"disabled":false,"focused":true},"heading_focused":true,"phase":"analysis","step":0,"index":0} | PASS |
| C062-17 | V6 | violette | choix grammatical au clavier | choix activé, focus conservé | {"focused":true,"choice":"nom","pressed":"true"} | PASS |
| C062-18 | V6 | violette | focus du titre et correction de Q1 | correction conservée, score conforme à son barème, focus au titre | {"heading_focused":true,"feedback":true,"cards":1,"score":4,"max":4,"help_controls":2,"overflow":false} | PASS |
| C062-19 | ergo | bleue | étoiles, série et lisibilité mobile | 1/2/3 étoiles ; série correcte, pas de débordement | {"labels":["Série bleue★","Série verte★★","Série violette★★★"],"stars":[1,2,3],"series":"bleue","width":390,"viewport":390,"accent":"#608abf"} | PASS |
| C062-20 | ergo | bleue | premier mot sélectionné avec Espace | sélection effective et focus conservé sur le même token | {"focused":true,"pending":false,"selected":1,"phase":"analysis"} | PASS |
| C062-21 | ergo | bleue | deuxième Espace sur le même mot | focus conservé ; désélection ou fermeture de la plage sans perte | {"focused":true,"pending":false,"selected":0,"ranges":0} | PASS |
| C062-22 | ergo | bleue | validation Espace et changement de phase/étape | validation déclenchée et focus transféré au nouveau titre | {"initial":{"phase":"analysis","step":0,"disabled":false,"focused":true},"heading_focused":true,"phase":"analysis","step":1,"index":0} | PASS |
| C062-23 | ergo | bleue | choix grammatical au clavier | choix activé, focus conservé | {"focused":true,"choice":"nom","pressed":"true"} | PASS |
| C062-24 | ergo | bleue | focus du titre et correction de Q1 | correction conservée, score conforme à son barème, focus au titre | {"heading_focused":true,"feedback":true,"correction_sections":2,"correct_rows":4,"score":4,"max":4,"help_controls":1,"overflow":false} | PASS |
| C062-25 | ergo | verte | étoiles, série et lisibilité mobile | 1/2/3 étoiles ; série correcte, pas de débordement | {"labels":["Série bleue★","Série verte★★","Série violette★★★"],"stars":[1,2,3],"series":"verte","width":390,"viewport":390,"accent":"#6b9b72"} | PASS |
| C062-26 | ergo | verte | premier mot sélectionné avec Espace | sélection effective et focus conservé sur le même token | {"focused":true,"pending":false,"selected":1,"phase":"analysis"} | PASS |
| C062-27 | ergo | verte | deuxième Espace sur le même mot | focus conservé ; désélection ou fermeture de la plage sans perte | {"focused":true,"pending":false,"selected":0,"ranges":0} | PASS |
| C062-28 | ergo | verte | validation Espace et changement de phase/étape | validation déclenchée et focus transféré au nouveau titre | {"initial":{"phase":"analysis","step":0,"disabled":false,"focused":true},"heading_focused":true,"phase":"analysis","step":1,"index":0} | PASS |
| C062-29 | ergo | verte | choix grammatical au clavier | choix activé, focus conservé | {"focused":true,"choice":"nom","pressed":"true"} | PASS |
| C062-30 | ergo | verte | focus du titre et correction de Q1 | correction conservée, score conforme à son barème, focus au titre | {"heading_focused":true,"feedback":true,"correction_sections":2,"correct_rows":4,"score":4,"max":4,"help_controls":1,"overflow":false} | PASS |
| C062-31 | ergo | violette | étoiles, série et lisibilité mobile | 1/2/3 étoiles ; série correcte, pas de débordement | {"labels":["Série bleue★","Série verte★★","Série violette★★★"],"stars":[1,2,3],"series":"violette","width":390,"viewport":390,"accent":"#9474b7"} | PASS |
| C062-32 | ergo | violette | premier mot sélectionné avec Espace | sélection effective et focus conservé sur le même token | {"focused":true,"pending":true,"selected":0,"phase":"limits"} | PASS |
| C062-33 | ergo | violette | deuxième Espace sur le même mot | focus conservé ; désélection ou fermeture de la plage sans perte | {"focused":true,"pending":false,"selected":0,"ranges":1} | PASS |
| C062-34 | ergo | violette | validation Espace et changement de phase/étape | validation déclenchée et focus transféré au nouveau titre | {"initial":{"phase":"limits","step":0,"disabled":false,"focused":true},"heading_focused":true,"phase":"analysis","step":0,"index":0} | PASS |
| C062-35 | ergo | violette | choix grammatical au clavier | choix activé, focus conservé | {"focused":true,"choice":"nom","pressed":"true"} | PASS |
| C062-36 | ergo | violette | focus du titre et correction de Q1 | correction conservée, score conforme à son barème, focus au titre | {"heading_focused":true,"feedback":true,"correction_sections":2,"correct_rows":4,"score":4,"max":4,"help_controls":1,"overflow":false} | PASS |
