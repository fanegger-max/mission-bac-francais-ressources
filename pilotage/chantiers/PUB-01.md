# PUB-01 — Séparation des publications du moteur personnel et de l'espace classe

Date : 20 décembre 2026.
Statut : **principe architectural validé le 20 décembre (publication distincte pour l'espace classe, protégée côté serveur). Développement non autorisé.** Pas un préalable aux tests à comptes fictifs sur l'hébergement réel (HEB-01). Les anomalies des trois aperçus et des 47 phrases « espace enseignant seulement » doivent être résolues avant l'ouverture aux élèves réels. La version technique validée de l'espace classe (`06d45e1`) n'est pas modifiée.

Origine : constat de REF-COMP (MIG.03, MIG.04). Le moteur personnel et l'espace classe lisent le même fichier de publication des exercices interactifs, et tout élève connecté le reçoit en entier, corrections comprises. Il n'existe donc aucun moyen de diffuser une ressource réservée à la classe sans la transmettre au moteur personnel.

## Principe permanent rappelé
Catalogue pédagogique commun ; destinations et autorisations de diffusion indépendantes. Une ressource réservée à l'espace classe, et sa correction, ne sont jamais transmises au moteur personnel, même si son interface ne les affiche pas. La protection est assurée côté serveur, jamais par simple masquage graphique.

## Garanties attendues (décision de l'enseignante, 20 décembre)
1. Diffusion indépendante des ressources du moteur personnel et de l'espace classe.
2. Respect des autorisations définies dans le référentiel (destinations par ressource, version et unité).
3. Aucune transmission des corpus réservés à la classe aux utilisateurs non autorisés.
4. Protection côté serveur, et non uniquement masquage graphique.
5. Conservation du catalogue pédagogique commun.
6. Préservation de l'intégralité des protections et de la séparation des résultats déjà validées.
7. Intégration progressive possible des exercices jumeaux et des remédiations.

## Constats de l'analyse
- Aucune ressource réservée à la classe n'est exposée aujourd'hui, faute d'en avoir : l'espace classe validé n'attribue que des ressources communes, et l'outil d'assemblage du moteur refuse toute ressource qui ne lui est pas destinée.
- Les exercices en aperçu, non homologués, sont transmis à tout élève connecté alors que l'interface ne les montre qu'au laboratoire (masquage graphique).
- 47 phrases indexées « espace enseignant seulement » figurent dans le catalogue du moteur (constat du lot 3 bis, à arbitrer dans REF-COMP).
- Les bonnes réponses des mini-tests attribués en classe sont lisibles à l'avance dans le catalogue commun ; le score reste recalculé par le serveur. Hors du périmètre de PUB-01, car il faudrait modifier le moteur ; inscrit comme réserve R-08.

## Principe de solution proposé (à valider)
Deux publications produites par le même outil d'assemblage : celle du moteur, inchangée, et une publication de classe, rangée hors du moteur, protégée côté serveur et lue seulement par le lecteur de l'espace classe après les contrôles d'appartenance, d'attribution et de version. Aperçus retirés de la publication installée sur le site. Contrôles automatiques et tests de mutation rejoués sur la version finale exacte ; non-régression des lots 1 à 5, MBF-000 et REV-COMPTES.

Estimation : 1,5 à 2 jours de développement et de tests, puis environ 1 jour de recette. Risque moyen : réouverture d'une version validée juste avant l'ouverture.

## Calendrier proposé
- Décision d'engager le développement : au plus tard le 22 décembre.
- Validation pédagogique des jumeaux d'expression écrite : au plus tard le 27 décembre.
- Validation du lot : 30 décembre ; installation après accord explicite, entre le 31 décembre et le 3 janvier.
- À défaut : ouverture le 4 janvier sur `06d45e1`, avec le guide de différenciation seul ; jumeaux après le 18 janvier.

L'analyse détaillée est conservée hors dépôt public, dans le dossier de travail local de l'enseignante.

## Journal
- **20 décembre — lot inscrit à la demande de l'enseignante ; analyse seule autorisée.** Analyse réalisée en lecture seule sur `06d45e1`. Arrêt pour décision ; aucun développement.
- **20 décembre — principe architectural validé ; développement non autorisé.** Les anomalies des aperçus et des 47 phrases sont à résoudre avant l'ouverture aux élèves réels ; R-08 : mini-tests de classe en usage formatif seulement. Anticipation demandée d'une procédure d'importation normalisée des ressources validées (voir règles communes du registre transversal), non développée.
