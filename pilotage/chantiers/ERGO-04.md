# ERGO-04 — Harmonisation graphique du parcours élève

Date : 17 décembre 2026.
Statut : **lots 1 à 4 validés et intégrés à leur branche ; lot 5 (pages de compte) en aperçu, à valider.** Rien n'est installé, fusionné ni mis en ligne.
Objectif : un parcours élève cohérent et stable pour les tests en classe prévus du 4 au 18 janvier 2027.

Charte de référence permanente : [CHARTE-GRAPHIQUE-MBF](../references/CHARTE-GRAPHIQUE-MBF.md).

## Lots
| Lot | Contenu | État |
|---|---|---|
| 1 | Direction graphique d'après l'espace enseignant V55 | Validé |
| 2 | Accueil, tableau de bord, notions, séances, fiches, options | Validé, intégré à la branche |
| 3 | Recherche, parcours, cours, mini-test, bilan, lexique, trophées | Validé, intégré à la branche |
| 4 | Avatar, options, œuvres, vocabulaire, lectures guidées | Validé, intégré à la branche |
| 5 | Connexion, inscription, compte, récupération | **Aperçus à valider** |

## Versions
| Dépôt | Branche | Commit | Base |
|---|---|---|---|
| Révisions | `ergo/04-harmonisation-graphique` | `3969624` | `e8df356` |
| Infrastructure | `ergo/04-comptes-harmonisation` | `88af91d` | `e572fe3` |

La référence installée au laboratoire ne change pas : `e8df356` et `e572fe3`.

## Décisions de l'enseignante
- V55 est la référence graphique commune.
- L'harmonisation n'entraîne aucune perte fonctionnelle. Comptes, sécurité, V7, PERSIST, barèmes et contenus ne sont pas modifiés. FICHE-02 est préservé.
- Pages de compte : style seulement, dans une copie indépendante.
- Aucune installation ni fusion dans `main` sans son accord.

## Contrôles du lot 5
- Contenu des pages identique avant et après, style retiré : 19 états sur 19.
- Tests PHP des comptes : mêmes résultats, tous réussis.
- Suites navigateur hors laboratoire : 10 sur 12, contre 8 avant. Les deux autres ont des contrôles périmés.
- Réserve 1 de la recette ergonomique (avatar replié atteignable au clavier) corrigée sur la branche, non installée.
- Non testé : téléphone réel, navigateurs autres qu'Edge, laboratoire.

## À faire
1. Validation des aperçus du lot 5.
2. Décisions sur les défauts qui touchent un texte ou un lien des pages de compte.
3. Restes du mini-test et du lexique ; atelier de fiche dans un lot séparé.
4. Version candidate, puis recette globale graphique et fonctionnelle.
5. Accord d'installation.

**Point bloquant pour la classe :** le laboratoire est local et réservé aux comptes fictifs. L'accès des élèves en janvier reste à décider.

Détail, dans le dépôt infrastructure : `documentation/ERGO-04-COMPTES-resultats.md`, `ERGO-04-inventaire-ecrans.md` et `ERGO-04-recette-globale.md`.

**Attention pour l'installation :** les 26 pages annexes harmonisées sont à reporter sur une branche partant de `main` `b77f073`. La branche du moteur contient d'anciens fichiers FICHE-02 et ne doit pas servir de source pour elles.
