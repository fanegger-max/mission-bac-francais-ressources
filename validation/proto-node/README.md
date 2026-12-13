# Recette PROTO sous Node

Sources épinglées à `5982dd3`, prolongées uniquement par le correctif de diagnostic dans le comparateur de jumeaux. Aucun paquet à installer, aucun serveur, navigateur ou compte utilisé.

- Rapport et annexes : [documentation/PROTO-09-node](../../documentation/PROTO-09-node/README.md).
- Recette existante préservée : `node validation/tests-verificateurs-proto08-v1.mjs`.
- Contre-épreuves (104, dont limites explicitement attendues) : `node validation/proto-node/contre-epreuves.mjs`.
- Examen des ressources figées : `node validation/proto-node/ressources.mjs`.
- Inventaire des mutations adaptées : `node validation/proto-node/recette.mjs --candidate --inventory`.
- Recette complète : `node validation/proto-node/recette.mjs --candidate --zip=<chemin-absolu-vers-files.zip>`.
- Vérification finale et provenance : `node validation/proto-node/finaliser.mjs` après la recette complète.

Le lanceur complet construit deux copies dans le répertoire temporaire du système : historique `1774fad` et candidat. Il ne modifie aucun fichier source sur place ; chaque mutation est appliquée seule puis annulée, son ancrage doit être unique, sa syntaxe valide. Les résultats sont écrits uniquement dans le dossier documentaire de cette recette. Les copies temporaires sont supprimées à la fin, y compris sur erreur.

Les quatre adaptations sémantiques des mutations historiques sont M42 (compteur incluant les exclusions) et M53–M55 (profil incluant les compétences). Les 70 autres extraits sont inchangés. Le Python historique n'est pas exécuté : seuls ses 74 tuples de données sont lus et vérifiés.

Le premier passage `resultats/` conserve le témoin V8 exact et 77 contre-épreuves initiales. Le passage final `resultats-candidat/` comporte 104 contre-épreuves renforcées. Le code `recette.mjs` représente le lanceur final ; les SHA de ses versions exécutées sont consignés dans les résultats qui les comportent. Ne pas écraser les premières preuves pour prétendre à un seul passage.

Les sondes originales renvoient toujours un code processus 0 : leurs résultats JSON, et non le seul code de sortie, déterminent les 29/40. Certaines sondes sont des notes ou limites de conception ; elles ne forment pas une suite d'homologation.
