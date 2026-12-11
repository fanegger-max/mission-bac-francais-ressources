# PILOTAGE-01 — Registre transversal des interventions
Date : 2026-12-11. Registre initial, couverture partielle à compléter avec les fiches de pilotage existantes. Ne remplace aucun contrat ni index pédagogique.

## Règles communes
Avant toute demande Codex, consulter ce registre et la fiche du chantier concerné. Vérifier les sources, branches et SHA actuels. Distinguer conception, validation pédagogique, recette technique et intégration active. Réserver Codex aux tâches nécessitant son environnement ou ses capacités d'exécution. Regrouper les tâches compatibles sans supprimer les points d'arrêt de sécurité. Aucun déploiement ni fusion sans validation. Données fictives uniquement en laboratoire. Ne pas publier de sauvegardes ni de secrets. Actualiser le registre après chaque intervention, sans déclarer de tests non exécutés réussis.

## File technique
| Priorité proposée | Chantier | Action | État / condition |
|---|---|---|---|
| C01 | INFRA-04.A | Tests isolés sous PHP 8.2.29, sans installation | **TERMINÉ** : 6/6 lints, 13/13 scénarios, 4/4 accès directs et Node réussis ; intégration WordPress non testée |
| C02 | INFRA-04.A | Copie inactive et refus par défaut | **Prochaine étape ; attendre autorisation distincte** avant écriture dans le laboratoire |
| C03 | INFRA-04.A | Consentement local puis activation | Accord distinct après C02 |
| C04 | INFRA-04.A | Diagnostic, permissions, REST, désactivation, retour arrière, HTTPS | Autorisations distinctes selon plan ; aucun outil actif |
| C05 | ARCH-04R.13 | Recette T01–T12 des six modèles sur les deux supports | En attente ; environnement isolé ; aucune refactorisation |
| C06 | ARCH | Mutualisation des composants | Après recette et arbitrage, non autorisée à ce stade |

## Constats
- MBF Laboratoire accessible en lecture et HTTP selon rapport Codex. Socle non installé. PR INFRA nº 1 brouillon, branches divergentes : synchronisation à traiter séparément sans écraser les décisions.
- 11 décembre : utilisatrice confirme export ZIP du laboratoire et réimportation dans MBF Restauration Test, affichage et administration avec mêmes réglages. Vérification manuelle rapportée, pas de contrôle automatisé ni d'intégrité exhaustive. ZIP hors Git. Arrêt de la copie recommandé, non confirmé.
- PHP 8.4.24 isolé : 17 tests et lint 6/6 consignés. PHP 8.2.29 isolé : C01 terminé et réussi (6/6 lints, 13/13 scénarios, 4/4 accès directs, Node) ; **intégration réelle WordPress non validée**.
- ARCH : six modèles, 18 séries, 216 questions décrites selon bilan R.11 ; parité non établie.
- Quota Codex indiqué à 1 % avant la fin de C01 ; état actuel non vérifié. Éviter les missions concurrentes.

## Travail documentaire et pédagogique possible sans Codex
Poursuivre les corpus jumeaux, citations, corrections, schémas et index selon protocole ; préparer glossaire et littérature sans présumer leur état actuel. Ne pas modifier les modèles validés arbitrairement. Les autres chantiers doivent être recensés depuis leurs fiches réelles avant attribution de statuts.

## Sources
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-MBF-Laboratoire-preparation.md
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/pull/1
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-11-bilan-transversal.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json

## Clôture documentaire initiale
Les sept lots PILOTAGE-01 à 07 sont accessibles depuis [DEMARRER-ICI](DEMARRER-ICI.md). Les identifiants C01–C06 sont alignés sur PILOTAGE-06. Les fiches métier et leurs divergences restent à traiter ; les mentions de prochain lot dans les anciens documents décrivent leur état historique. C01 terminé hors WordPress ; prochaine étape C02 sous autorisation séparée. Ne pas répéter C01 si fichiers, versions et contexte inchangés.

## Mise à jour C01 — phase 1 (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 1](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase1-syntaxe-php82.md), commit `fa4f984b78f8b4463cfce6066376cbecce0bc020`. Branche `infra-04a-socle` ; source de tests `0e4eb70646f5cc3e671879a86ba2dd329ccb021d`. PHP LocalWP 8.2.29, six empreintes conformes et 6/6 lints réussis avec code de sortie 0. Les 13 scénarios, quatre accès directs et contrôles Node restent non exécutés. WordPress inchangé, extension non installée. Solde Codex utilisateur : 1 %, renouvellement annoncé dans 14 minutes. Aucune autre mission lancée.

## Mise à jour C01 — clôture des tests isolés (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 2](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase2-finalisation.md), commit `38f93efa16f270d79b5b2494823669829d9326cf`. PHP LocalWP 8.2.29, 13/13 scénarios, 4/4 accès directs, Node réussis et sept empreintes conformes ; 6/6 lints de phase 1 conservés sans répétition. C01 achevé pour les tests **hors WordPress uniquement**. Aucune copie, activation, fusion, modification du site ni déploiement. Prochaine décision : C02 (copie inactive et garde par défaut), requiert accord distinct ; intégration WordPress réelle toujours non validée. Statut du quota Codex non confirmé à cet instant.
