# ARCH-EXO.01 — Protocole de migration publique V1
17 décembre 2026 — recette vocabulaire validée par l’enseignante.

Périmètre : exercices interactifs publics existants, sans compte ni stockage de résultats. Ne pas modifier moteur, enseignant, corpus, barèmes ou interactions. Conserver les URL WordPress et identifiants. Source technique unique dans mission-bac-exercices ; aucun index concurrent.

1. Inventorier tous les exercices et scripts, y compris sections sans id externe.
2. Sauvegarder le HTML original public, relire à l’identique ; aucune donnée privée dans GitHub.
3. Extraire les sections intégrales, vérifier dépendances et stockage ; ajouter seulement enveloppe HTML responsive et pont de hauteur ResizeObserver/postMessage vers https://missionbacfrancais.fr.
4. Regrouper les fichiers du lot en un commit unique, préserver les chemins historiques.
5. Attendre le succès du déploiement Pages ; tester les URL réelles. En cas de cache ou erreur, suspendre.
6. Comparer les sections originales aux fichiers distants.
7. Tester dans le brouillon WordPress 2847 : listener unique avant iframes, origine et source contrôlées, hauteur numérique positive bornée, pas de défilement interne gênant.
8. Obtenir validation explicite avant migration publique.
9. Relire la page actuelle, arrêter si divergence ; remplacer uniquement les sections validées, préserver ancres, autres contenus et statut. Relire après écriture.
10. Recette globale : conformité, navigation, indépendance, affichage ordinateur/mobile et délai de chargement perçu ; consigner les limites et actualiser la fiche EXP. Restauration depuis sauvegarde après vérification des changements concurrents.

## Bilan vocabulaire
Page 2759 : 15/15 migrés ; 15 sections identiques aux originaux, 15 URL distinctes, 6 ancres valides, un listener ; HTTP 200 public. HTML WordPress 115726 → 8531 caractères. Recette utilisateur globale 6/6 confirmée le 17 décembre ; aucune mesure chronométrée indépendante. Incident temporaire exercice 15 résolu selon utilisatrice. Déploiement final 50071475276 réussi. Sauvegarde : pilotage/sauvegardes/ARCH-EXO-01/page-2759-original-2026-12-17.html. Aucun effet sur moteur/enseignant, homologation et stockage hors périmètre.
