# VERS-INT.01 — Raccordement additif des séries complètes de versification

13 décembre 2026 — Préparation isolée. Aucun déploiement. Accord pour travailler sur l'intégration reçu ; homologation de chaque question et test de l'intégration encore distincts.

## Décision de l'enseignante — prioritaire
**Tous les exercices existants sont conservés sans remplacement.** Pour chaque module de versification, ajouter **les séries bleue, verte et violette complètes** dans **chacun** des deux supports : moteur autonome et espace enseignant. Chaque série inclut toutes ses questions, consignes, interactions, aides, corrections, feedback, variantes recevables et barèmes ; pas de réduction aux cinq questions d'un mini-test, pas de simple lien vers un aperçu HTML.

Les 10 modules suivis : VERS-01 décompte syllabique, VERS-02 diérèse/synérèse, VERS-03 disposition des rimes, VERS-04 richesse des rimes, VERS-05 genre des rimes, VERS-06 césure et hémistiches, VERS-07 enjambement/rejet/contre-rejet, VERS-08A strophes, VERS-08B formes poétiques, VERS-09 bilan. Total cible : **10 × 3 × 2 = 60 séries intégrales**, sans écraser les activités existantes, y compris les QCM sur la versification et le sonnet déjà présents.

## Compatibilité réelle observée
- Moteur : `data/catalogue.json` contient des modules et questions de mini-test ; `js/application.js` évalue cinq questions par mini-test et gère une sauvegarde locale dans la version main consultée. Ce contrat de mini-test ne convient pas tel quel aux interactions complexes ni aux séries intégrales. Ne pas modifier ce moteur pour y contourner la persistance de compte.
- Espace enseignant : `data/catalogue.json`, `espace-prof-prototype.html`, `js/prof-suivi.js`, `js/prof-generateur.js` existent ; la version main est un prototype avec localStorage. La branche de Claude et les contrats de persistance sont prioritaires et restent réservés.
- Infrastructure : branches `rev-comptes/08-compte-autonome`, `persist/01-etat-compte` et `persist/01-p5-pages-annexes` observées ; l'enseignante indique que PERSIST-01.P5 est en cours. Ne présumer ni son état terminé ni sa forme définitive.
- Ressources : `corpus/index.json` unique mais partiel ; fiche `pilotage/chantiers/VERSIFICATION.json` présente sur la branche pédagogique de reprise, non sur main. Version spécialisée MOD-VERS-001 non homologuée.
- Prototypes locaux : 30 HTML (2 supports par HTML), conservés dans le fichier atelier et l'archive de conversation. Leur présence ne vaut pas archivage GitHub ni intégration. 30/30 comparaisons des originaux à l'atelier et contrôles syntaxiques ont été annoncés précédemment ; pas de recette navigateur démontrée.

## Règles d'intégration
1. Catalogue et navigation : ajouter des identifiants propres à chaque module, série et support ; ne jamais réutiliser les IDs des modules/questions existants et ne jamais écraser une entrée.
2. Présenter toutes les questions de chaque série, sans découpage destructif ni dénaturation des interactions en QCM. Mini-tests et séries intégrales sont deux usages distincts.
3. Conserver les corpus distincts des jumeaux, le code couleur bleu/vert/violet et les étoiles de difficulté.
4. Utiliser uniquement les composants existants et les contrats confirmés du compte individuel pour résultats/progression ; ne créer ni moteur d'exercices, ni route serveur, ni stockage concurrent.
5. Tests futurs obligatoires : catalogue ancien inchangé ; séries complètes par support ; navigation/reprise ; aides/solutions alternatives ; comptes fictifs isolés ; score 0, partiel, maximal ; abandon/répétition ; reconnexion ; progression/trophées/mémorisation anciens inchangés. Ne pas rejouer les contrôles antérieurs sur des éléments inchangés.
6. Aucun fichier applicatif actif, aucun contrat commun, aucune fusion ni déploiement sans autorisation explicite.

## Portes et limites
P0 partiel (modèle spécialisé absent) ; P1 bloqué (doublon résiduel Éviradnus, index partiel) ; P2 non homologué sur tous les exercices ; P3a bloqué (contrats persistance/composant cible non validés sur état P5) ; P4 validation globale non prouvée, accord de préparation acquis ; P5a archivage final non fait ; P3b/P5b non exécutés. **Préparation documentaire seule autorisée**, aucune intégration d'exécution ou de résultat.

## Exigence impérative — fidélité interactive
Décision explicite de l'enseignante : conserver exactement l'interactivité de chacun des exercices créés, dans les deux supports et toutes les séries. Les prototypes HTML de référence font foi question par question : gestes, zones cliquables, sélections, couleurs, états, consignes, aides, corrections visuelles, variantes acceptées, barèmes, navigation et feedback. Aucun remplacement par QCM, simplification ou changement de comportement sans accord explicite. Recette comparative prototype/application sur chaque interaction, réponses correctes, incorrectes et alternatives, sans rejouer les contrôles inchangés. Si un composant compatible manque, bloquer le raccordement concerné et documenter le besoin structurel sans créer de moteur concurrent ni toucher aux contrats réservés. Aucun résultat de recette n'est présumé acquis.
