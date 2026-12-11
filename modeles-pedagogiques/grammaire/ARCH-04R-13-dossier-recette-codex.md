# ARCH-04R.13 — Dossier de recette isolée pour Codex

Statut : instructions prêtes, exécution non lancée.

## Mission à transmettre
Consulter les six MOD-GRAM-001 à 006 v1 dans modeles-pedagogiques/grammaire/, ARCH-04R-11-bilan-transversal.md, ARCH-04R-12-matrice-tests.md et modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json du dépôt fanegger-max/mission-bac-francais-ressources. Consulter le pilotage général existant et le chantier INFRA avant toute intervention.

Identifier les versions réellement utilisées dans fanegger-max/mission-bac-francais-revisions et fanegger-max/mission-bac-francais-espace-prof. Relever branches, SHA, chemins, provenance et écarts avec les références V55/V6. Si source introuvable, signaler le blocage, ne pas reconstruire ni substituer silencieusement une version.

Créer des branches de recette distinctes si nécessaire, sans modifier main ni déployer. Ne pas utiliser de données élèves réelles. Utiliser des données fictives et un environnement isolé. Ne pas modifier les contrats, corpus, barèmes ni index. Ne pas lancer de refactorisation dans cette phase.

Exécuter T01–T12 de la matrice, sur les deux supports et trois séries lorsque disponibles. Priorité : reproduire ou écarter les risques advanced de 002/003. Tester réponses correctes, erronées, incomplètes, verrouillage, navigation, clavier, mobile, schémas et remontée des scores. Contrôler références littéraires et couverture index sans déclarer une absence de doublons certaine si couverture partielle.

## Rapport attendu
Pour chaque test : ID, modèle, support, série, SHA, scénario, attendu, observé, statut PASS/FAIL/BLOQUE/NON_APPLICABLE, preuve (log ou capture sans données personnelles), gravité et proposition de correction. Fournir chemins et liens de la PR brouillon si des fichiers de tests sont ajoutés. Séparer défaut reproduit et risque statique. Fournir tableau de parité et liste des sources manquantes. Actualiser le pilotage en distinguant recette et validation pédagogique. Ne pas fusionner sans accord.

## Critère de sortie
Tous les cas applicables exécutés ou blocages explicités; aucun changement actif; rapport vérifiable. Les corrections et la mutualisation logicielle constituent des lots ultérieurs, après arbitrage. Ce dossier ne prouve pas que les tests ont été exécutés.

Prochain lot proposé : ARCH-04R.14 — consolidation du pilotage et reprise de la production pédagogique à partir des modèles existants.
