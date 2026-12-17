# ERGO-04 — Harmonisation graphique du parcours élève

Date : 17 décembre 2026.
Statut : **lots 1 à 5 validés et intégrés à leurs branches.** Rien n'est installé, fusionné ni mis en ligne.
Objectif : un parcours élève cohérent et stable pour les tests en classe prévus du 4 au 18 janvier 2027.

Charte de référence permanente : [CHARTE-GRAPHIQUE-MBF](../references/CHARTE-GRAPHIQUE-MBF.md).

## Lots
| Lot | Contenu | État |
|---|---|---|
| 1 | Direction graphique d'après l'espace enseignant V55 | Validé |
| 2 | Accueil, tableau de bord, notions, séances, fiches, options | Validé, intégré à la branche |
| 3 | Recherche, parcours, cours, mini-test, bilan, lexique, trophées | Validé, intégré à la branche |
| 4 | Avatar, options, œuvres, vocabulaire, lectures guidées | Validé, intégré à la branche |
| 5 | Connexion, inscription, compte, récupération | Validé le 17 décembre 2026, intégré à la branche |
| 6 | Finitions : corrections et résultats du mini-test et du lexique | **Aperçus à valider** |

## Versions
| Dépôt | Branche | Commit | Base |
|---|---|---|---|
| Révisions | `ergo/04-harmonisation-graphique` | `3969624` | `e8df356` |
| Infrastructure | `ergo/04-comptes-harmonisation` | `db8f3aa` | `e572fe3` |
| Révisions, candidat | `ergo/04-finitions` | `5523ff4` | `3969624` |
| Révisions, candidat | `ergo/04-annexes` | `741045b` | `main` `b77f073` |
| Infrastructure, candidat | `candidat/classe-01` | tête de la branche | `61ad52f` |

La référence installée au laboratoire ne change pas : `e8df356` et `e572fe3`.

## Décisions de l'enseignante
- V55 est la référence graphique commune.
- L'harmonisation n'entraîne aucune perte fonctionnelle. Comptes, sécurité, V7, PERSIST, barèmes et contenus ne sont pas modifiés. FICHE-02 est préservé.
- Pages de compte : style seulement, dans une copie indépendante.
- Aucune installation ni fusion dans `main` sans son accord.
- Test en classe sur l'hébergement actuel, sans dépense nouvelle, pour 33 élèves ; espace enseignant pour l'enseignante seule ; aucune protection réduite. **Le suivi individualisé est une fonction fondamentale et il est maintenu**, avec pseudonymes et accès limité aux élèves rattachés. Hébergement réexaminé après le 18 janvier 2027.

## Contrôles de la version candidate
- Douze suites navigateur sur douze, Edge seulement ; tests PHP des comptes réussis sous PHP 8.2.
- Non testé : PHP 8.4, téléphone réel, autres navigateurs, FICHE-02 (fichiers inchangés), laboratoire, site.

## Contrôles du lot 5
- Contenu des pages identique avant et après, style retiré : 19 états sur 19.
- Tests PHP des comptes : mêmes résultats, tous réussis.
- Suites navigateur hors laboratoire : 10 sur 12, contre 8 avant. Les deux autres ont des contrôles périmés.
- Réserve 1 de la recette ergonomique (avatar replié atteignable au clavier) corrigée sur la branche, non installée.
- Non testé : téléphone réel, navigateurs autres qu'Edge, laboratoire.

## À faire
1. Valider les aperçus du lot 6.
2. Accord sur les protections du site public et sur le suivi individualisé (rattachement, consultation, attribution), puis relecture et tests. Écran de suivi à coordonner avec Codex.
3. Décisions sur les défauts qui touchent un texte ou un lien des pages de compte ; atelier de fiche dans un lot séparé.
4. Recette globale, puis accord d'installation.

**Point bloquant pour la classe :** le moteur est encore réservé au laboratoire. Conditions d'ouverture dans le dépôt infrastructure : `documentation/CLASSE-01-plan-ouverture.md`.

Détail, dans le dépôt infrastructure : `documentation/ERGO-04-COMPTES-resultats.md`, `ERGO-04-inventaire-ecrans.md` et `ERGO-04-recette-globale.md`.

**Assemblage :** les pages annexes harmonisées viennent de `ergo/04-annexes`, jamais de la branche du moteur, dont les fichiers FICHE-02 sont anciens.
