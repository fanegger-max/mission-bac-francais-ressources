# PILOTAGE-01 — Registre transversal des interventions
Date : 2026-12-11. Registre initial, couverture partielle à compléter avec les fiches de pilotage existantes. Ne remplace aucun contrat ni index pédagogique.

## Règles communes
Avant toute demande Codex, consulter ce registre et la fiche du chantier concerné. Vérifier les sources, branches et SHA actuels. Distinguer conception, validation pédagogique, recette technique et intégration active. Réserver Codex aux tâches nécessitant son environnement ou ses capacités d'exécution. Regrouper les tâches compatibles sans supprimer les points d'arrêt de sécurité. Aucun déploiement ni fusion sans validation. Données fictives uniquement en laboratoire. Ne pas publier de sauvegardes ni de secrets. Actualiser le registre après chaque intervention, sans déclarer de tests non exécutés réussis.

## File technique
| Priorité proposée | Chantier | Action | État / condition |
|---|---|---|---|
| C01 | INFRA-04.A | Terminer 13 scénarios, 4 accès directs et contrôles Node sous PHP 8.2.29, sans installation | Phase 1 attestée : 6/6 lints réussis ; contrôles restants non exécutés ; quota à confirmer |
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
- Quota Codex descendu à 1 % selon l'utilisatrice, renouvellement annoncé dans 14 minutes ; C01 phase 1 exécutée ; ne pas relancer avant renouvellement.

## Travail documentaire et pédagogique possible sans Codex
Poursuivre les corpus jumeaux, citations, corrections, schémas et index selon protocole ; préparer glossaire et littérature sans présumer leur état actuel. Ne pas modifier les modèles validés arbitrairement. Les autres chantiers doivent être recensés depuis leurs fiches réelles avant attribution de statuts.

## Sources
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-MBF-Laboratoire-preparation.md
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/pull/1
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-11-bilan-transversal.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json

## Clôture documentaire initiale
Les sept lots PILOTAGE-01 à 07 sont accessibles depuis [DEMARRER-ICI](DEMARRER-ICI.md). Les identifiants C01–C06 sont alignés sur PILOTAGE-06. Les fiches métier et leurs divergences restent à traiter ; les mentions de prochain lot dans les anciens documents décrivent leur état historique. Prochaine action : finir C01 (13 scénarios, 4 accès directs et contrôles Node) après renouvellement du quota. Les six lints PHP 8.2.29 ne seront pas rejoués si fichiers et contexte inchangés.

## Mise à jour C01 — phase 1 (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 1](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase1-syntaxe-php82.md), commit `fa4f984b78f8b4463cfce6066376cbecce0bc020`. Branche `infra-04a-socle` ; source de tests `0e4eb70646f5cc3e671879a86ba2dd329ccb021d`. PHP LocalWP 8.2.29, six empreintes conformes et 6/6 lints réussis avec code de sortie 0. Les 13 scénarios, quatre accès directs et contrôles Node restent non exécutés. WordPress inchangé, extension non installée. Solde Codex utilisateur : 1 %, renouvellement annoncé dans 14 minutes. Aucune autre mission lancée.
