# PILOTAGE-01 — Registre transversal des interventions
Date : 2026-12-11. Registre initial, couverture partielle à compléter avec les fiches de pilotage existantes. Ne remplace aucun contrat ni index pédagogique.

## Règles communes
Avant toute demande Codex, consulter ce registre et la fiche du chantier concerné. Vérifier les sources, branches et SHA actuels. Distinguer conception, validation pédagogique, recette technique et intégration active. Réserver Codex aux tâches nécessitant son environnement ou ses capacités d'exécution. Regrouper les tâches compatibles sans supprimer les points d'arrêt de sécurité. Aucun déploiement ni fusion sans validation. Données fictives uniquement en laboratoire. Ne pas publier de sauvegardes ni de secrets. Actualiser le registre après chaque intervention, sans déclarer de tests non exécutés réussis.

## File technique
| Priorité proposée | Chantier | Action | État / condition |
|---|---|---|---|
| C01 | INFRA-04.A | Rejouer lint, 13 scénarios, 4 accès directs et contrôles Node avec PHP 8.2.29, sans installation | À faire après renouvellement quota ; SHA à vérifier et figer avant exécution |
| C02 | INFRA-04.A | Copie inactive et refus par défaut | Accord distinct après C01 |
| C03 | INFRA-04.A | Consentement local puis activation | Accord distinct après C02 |
| C04 | INFRA-04.A | Diagnostic, permissions, REST, désactivation, retour arrière, HTTPS | Autorisations distinctes selon plan ; aucun outil actif |
| C05 | ARCH-04R.13 | Recette T01–T12 des six modèles sur les deux supports | En attente ; environnement isolé ; aucune refactorisation |
| C06 | ARCH | Mutualisation des composants | Après recette et arbitrage, non autorisée à ce stade |

## Constats
- MBF Laboratoire accessible en lecture et HTTP selon rapport Codex. Socle non installé. PR INFRA nº 1 brouillon, branches divergentes : synchronisation à traiter séparément sans écraser les décisions.
- 11 décembre : utilisatrice confirme export ZIP du laboratoire et réimportation dans MBF Restauration Test, affichage et administration avec mêmes réglages. Vérification manuelle rapportée, pas de contrôle automatisé ni d'intégrité exhaustive. ZIP hors Git. Arrêt de la copie recommandé, non confirmé.
- PHP 8.4.24 isolé : 17 tests et lint 6/6 consignés ; PHP 8.2 et intégration réelle non validés.
- ARCH : six modèles, 18 séries, 216 questions décrites selon bilan R.11 ; parité non établie.
- Quota Codex initialement déclaré 2 % ; dernier délai annoncé par l'utilisatrice : 24 minutes. Renouvellement non confirmé ; aucune mission lancée.

## Travail documentaire et pédagogique possible sans Codex
Poursuivre les corpus jumeaux, citations, corrections, schémas et index selon protocole ; préparer glossaire et littérature sans présumer leur état actuel. Ne pas modifier les modèles validés arbitrairement. Les autres chantiers doivent être recensés depuis leurs fiches réelles avant attribution de statuts.

## Sources
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-MBF-Laboratoire-preparation.md
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/pull/1
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-11-bilan-transversal.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json

## Clôture documentaire initiale
Les sept lots PILOTAGE-01 à 07 sont accessibles depuis [DEMARRER-ICI](DEMARRER-ICI.md). Les identifiants C01–C06 sont alignés sur PILOTAGE-06. Les fiches métier et leurs divergences restent à traiter ; les mentions de prochain lot dans les anciens documents décrivent leur état historique. Prochaine action : C01 après confirmation du quota et absence de mission concurrente. Aucun test technique exécuté lors de cette revue.
