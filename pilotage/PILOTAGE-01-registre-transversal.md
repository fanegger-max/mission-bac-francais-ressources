# PILOTAGE-01 — Registre transversal des interventions
Date : 2026-12-11. Registre initial, couverture partielle à compléter avec les fiches de pilotage existantes. Ne remplace aucun contrat ni index pédagogique.

## Règles communes
Avant toute demande Codex, consulter ce registre et la fiche du chantier concerné. Vérifier les sources, branches et SHA actuels. Distinguer conception, validation pédagogique, recette technique et intégration active. Réserver Codex aux tâches nécessitant son environnement ou ses capacités d'exécution. Regrouper les tâches compatibles sans supprimer les points d'arrêt de sécurité. Aucun déploiement ni fusion sans validation. Données fictives uniquement en laboratoire. Ne pas publier de sauvegardes ni de secrets. Actualiser le registre après chaque intervention, sans déclarer de tests non exécutés réussis.

## File technique
| Priorité proposée | Chantier | Action | État / condition |
|---|---|---|---|
| C01 | INFRA-04.A | Tests isolés sous PHP 8.2.29, sans installation | **TERMINÉ** : 6/6 lints, 13/13 scénarios, 4/4 accès directs et Node réussis ; intégration WordPress non testée |
| C02 | INFRA-04.A | Copie inactive et refus par défaut | **Protections réussies ; écart WP-Cron expliqué** par les reprogrammations natives ; copie toujours retirée, attendre validation de la suite |
| C03 | INFRA-04.A | Consentement local puis activation | **TERMINÉE** : activation locale native, menu et diagnostic réussis ; affichage confirmé manuellement ; rapport publié, attendre validation avant C04 |
| C04 | INFRA-04.A | Autorisations/accès C04.1 ; révocation/désactivation C04.2 ; HTTPS C04.3 | **C04.1 PARTIELLE** : 14 cas réussis, deux non exécutés faute de compte sans manage_options ; aucun compte/rôle modifié. C04.2/C04.3 non autorisées |
| C05 | ARCH-04R.13 | Recette T01–T12 des six modèles sur les deux supports | En attente ; environnement isolé ; aucune refactorisation |
| C06 | ARCH | Mutualisation des composants | Après recette et arbitrage, non autorisée à ce stade |

## Constats
- MBF Laboratoire accessible. Après le retour arrière C02, C03 a été explicitement autorisée et réalisée : MBF Core actif uniquement dans le laboratoire ; configuration initiale sauvegardée hors GitHub. PR INFRA nº 1 brouillon, branches divergentes : synchronisation à traiter séparément sans écraser les décisions.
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
Les sept lots PILOTAGE-01 à 07 sont accessibles depuis [DEMARRER-ICI](DEMARRER-ICI.md). Les identifiants C01–C06 sont alignés sur PILOTAGE-06. Les fiches métier et leurs divergences restent à traiter ; les mentions de prochain lot dans les anciens documents décrivent leur état historique. C01 terminé hors WordPress ; C02 exécutée puis retour arrière, validation de reprise en attente ; C03 non autorisée. Ne pas répéter C01 si fichiers, versions et contexte inchangés.

## Mise à jour C01 — phase 1 (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 1](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase1-syntaxe-php82.md), commit `fa4f984b78f8b4463cfce6066376cbecce0bc020`. Branche `infra-04a-socle` ; source de tests `0e4eb70646f5cc3e671879a86ba2dd329ccb021d`. PHP LocalWP 8.2.29, six empreintes conformes et 6/6 lints réussis avec code de sortie 0. Les 13 scénarios, quatre accès directs et contrôles Node restent non exécutés. WordPress inchangé, extension non installée. Solde Codex utilisateur : 1 %, renouvellement annoncé dans 14 minutes. Aucune autre mission lancée.

## Mise à jour C01 — clôture des tests isolés (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 2](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase2-finalisation.md), commit `38f93efa16f270d79b5b2494823669829d9326cf`. PHP LocalWP 8.2.29, 13/13 scénarios, 4/4 accès directs, Node réussis et sept empreintes conformes ; 6/6 lints de phase 1 conservés sans répétition. C01 achevé pour les tests **hors WordPress uniquement**. Aucune copie, activation, fusion, modification du site ni déploiement. Prochaine décision : C02 (copie inactive et garde par défaut), requiert accord distinct ; intégration WordPress réelle toujours non validée. Statut du quota Codex non confirmé à cet instant.

## Mise à jour C02 — protections et retour arrière (11 décembre 2026)
Mission explicitement autorisée dans le seul laboratoire. Extension reconnue inactive, refus d'activation obtenu, absence de services MBF et accès au laboratoire vérifiés. Une variation du calendrier global WordPress a été détectée après les contrôles HTTP, sans tâche MBF ; cause non établie, aucun défaut du plugin déduit. Retour arrière appliqué par précaution : seule la copie du plugin a été retirée. Configuration inchangée, laboratoire accessible, jamais d'activation effective. C02 non validée ; attendre décision avant reprise, ne pas commencer C03. C01 conservé sans répétition. Preuves et limites dans le [rapport privé INFRA](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [5bbab0c](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/5bbab0ce9184ae31b026d45462df8d80291d8f67). Aucun secret, identifiant de compte, cookie, sauvegarde ou détail de connexion publié. Aucun outil actif modifié, aucune fusion ni exécution Actions.

## C02 — Écart WP-Cron expliqué (11 décembre 2026)
Vérification ciblée terminée, sans répétition des tests positifs. L'écart historique correspond exactement à la reprogrammation normale de quatre événements du cœur WordPress ; aucune tâche MBF ajoutée. Les mêmes types de requêtes HTTP, sur le laboratoire sans MBF, ne changent pas le calendrier lorsqu'aucun événement n'est échu. Les preuves historiques et résultats positifs sont conservés dans le [rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [24a8e97](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/24a8e977404356ee64b84a2511d839c0ab10f967). Le motif technique lié à cet écart est levé ; le retrait précédent du plugin reste appliqué. Attendre validation sur la suite, aucune nouvelle copie/activation ni C03. Aucun changement de configuration ni restauration.

## C03 — Activation locale et finalisation après interruption (11 décembre 2026)
Activation native de MBF Core 0.1.0 réussie uniquement dans le laboratoire, consentement local strict, persistance confirmée. Menu et diagnostic minimal avec connexion base réussis ; accès anonyme refusé, réponse privée no-store ; aucune ressource MBF créée. Affichage de la page et connexion base également confirmés manuellement par l'utilisatrice. La reprise n'a fait que récupérer les preuves et vérifier l'état : sources et environnement inchangés, aucune réinstallation, réactivation ni répétition des tests. [Rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [3296340](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/32963402059311d85d363a1c493722d802562694). C03 terminée ; validation attendue avant C04, non commencée. Aucun outil actif modifié, aucun secret ou sauvegarde publié, aucune fusion, aucun déploiement public ni GitHub Actions.

## C04.1 — Contrôle des autorisations et accès (11 décembre 2026)
Mission limitée au laboratoire : page administrateur et REST testés dans la session WordPress déjà ouverte, nonce valide accepté, absent/invalide refusés même avec session ; refus visiteurs, no-store et contenu minimal vérifiés. Erreur SQL de lecture contrôlée traitée sans écriture de base. Bilan : 14 cas réussis, aucun échec, deux cas sans manage_options non exécutés car aucun compte adéquat disponible ; aucune création ni modification de rôle effectuée. Matrice et limites dans le [rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [5daf0ef](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/5daf0ef907c89fb109c3b319eeb212dd8be76f04). MBF Core reste actif, configuration et code inchangés, laboratoire accessible. Attendre validation et autorisation distincte pour tout compte de test nécessaire ; C04.2/C04.3 non commencées. Aucun secret, cookie, nonce ou identifiant publié ; aucun outil actif modifié, aucune fusion, aucun déploiement ni GitHub Actions.
