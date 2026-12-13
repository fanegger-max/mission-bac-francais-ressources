# VERS-INT.01 — Bilan de reprise et de pré-intégration

- Instructions communes V5 et protocole de production général lus sur GitHub (13 décembre 2026).
- 10 modules, 3 niveaux, 2 outils = 60 versions, archivées sous 30 HTML autonomes dans le présent ZIP.
- Récupération des 30 HTML de l’atelier; intégrité par comparaison octet-à-octet avec les fichiers locaux.
- Contrôle `node --check` de chaque script extrait, sans test de fonctionnement du navigateur.
- Approbation pédagogique **globale** des 60 versions non retrouvée. Les accords ponctuels antérieurs ne l’établissent pas.
- Anomalie persistante : bilan vert, moteur, question 12, réemploi d’Éviradnus ; aucune correction littéraire non vérifiée introduite.
- Index central `corpus/index.json` partiel et dépourvu des séries Versification dans le dernier état lu.
- `js/application.js` du dépôt revisions : catalogue `data/catalogue.json`, mini-tests 5 questions, historique `assessments` et `history`, stockage local. Les nouvelles interactions de syllabation, césure et rimes ne sont pas représentées par le simple QCM.
- `espace-prof-prototype.html` : activités `state.activities`, travaux `state.works`, tableau `js/prof-suivi.js`; persistance du prototype par localStorage. Ce prototype n’est pas le nouveau contrat de comptes PERSIST-01.P5.
- Branches réservées repérées dans infrastructure : `rev-comptes/08-compte-autonome`, `persist/01-etat-compte`, `persist/01-p5-pages-annexes`. Aucune modification de leurs fichiers.
- Les parcours, trophées, mémorisation, scores des comptes ne doivent pas être recalculés, réinitialisés ou enregistrés par un dispositif concurrent.

## Portes de contrôle

| Porte | État | Motif |
| --- | --- | --- |
| P0 | Partiel | Fiche métier et protocoles lus; modèle MOD-VERS-001 non homologué sur main. |
| P1 | Bloqué | Contrôle des corpus et références incomplet; doublon Q12. |
| P2 | Partiel | Interactions disponibles en prototypes; cohérence totale des 60 versions non homologuée. |
| P3a | Bloqué | Contrats de persistance et raccordements aux composants présents dans P5 non vérifiés. |
| P4 | Bloqué | Validation pédagogique finale de toutes les versions non documentée. |
| P5a | Partiel | Archive ZIP locale et manifestes créés, index GitHub central non mis à jour. |
| P3b / P5b | Non exécutés | Aucun test de score/reconnexion/progression sur comptes fictifs. |

## Prochain raccordement autorisé

Vérifier à la clôture PERSIST-01.P5 les contrats existants, connecter un adaptateur uniquement aux composants validés et en développement, tester zéro/partiel/maximal/abandon/reprise/répétition et isolation des comptes fictifs, sans toucher aux données existantes; ne fusionner ni publier avant autorisation.
