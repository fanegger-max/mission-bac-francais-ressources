# PILOTAGE-04 — Dépendances et points de validation
11 décembre 2026. Carte de coordination proposée ; ne modifie aucun contrat ni autorisation.

## Dépendances
| Travail | Prérequis | Peut avancer indépendamment |
|---|---|---|
| Production grammaticale jumelle | Modèle pédagogique vérifié, contrôle corpus, validation enseignante | INFRA ; recette technique pour rédaction uniquement |
| Littérature et cours | Inventaire existant, vérification sources, validation pédagogique | INFRA et ARCH grammatical |
| Glossaire | Index lexical et règles de sens, contrôle entrées | INFRA ; intégration dans chaque outil reste à tester |
| ARCH-04R.13 | Sources exactes des deux supports, matrice T01–T12, environnement isolé | INFRA-04.A pour tests autonomes ; remontée serveur réelle si indisponible = bloquée |
| Mutualisation logicielle ARCH | Rapport recette, arbitrage des écarts, accord | Pas de refactorisation anticipée |
| Fiches import/impression | Version exacte, PR existante, essais utilisateur, accord de fusion | INFRA pour fonctions locales sans données serveur |
| INFRA-04.A | Restauration manuelle rapportée ; tests PHP 8.2 ; accords distincts copie/activation/diagnostics ; bilan | Production pédagogique |
| Comptes et stockage réels | Socle validé, implémentation ultérieure des contrats, tests isolation/authentification, conformité et hébergement validés | Conception et prototypes fictifs seulement |
| Déploiement | Recette propre au périmètre, sauvegarde adaptée, accord explicite | Aucun déploiement automatique |

## Ordonnancement
Priorité proposée au retour du quota : INFRA tests hors WordPress, puis décision séparée sur copie inactive. ARCH recette autonome peut être menée indépendamment si ressources disponibles ; priorité INFRA est un choix de gestion du quota, pas une dépendance technique universelle. Ne pas traiter les tests serveur indisponibles comme réussis. Les étapes 04.B–E restent de conception tant que non implémentées. Aucun compte réel, aucune migration, aucune fusion autorisés par ce document.

## Sources
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/pilotage/PILOTAGE-03-deduplication.md
- Plan laboratoire INFRA, branche de travail (dépôt privé, consulté).
- PILOTAGE-02 : inventaire partiel ; dépendances à compléter après localisation des fiches manquantes.

Prochain lot PILOTAGE-05 : instructions communes et point d'entrée unique pour les conversations. Aucun code ni contrat modifié.
