# FICHE-02 — Impression adaptative des fiches de révision
Date : 15 décembre 2026.
Statut : **correction publiée le 15 décembre 2026, avec l'accord explicite de l'enseignante.** Impression physique à confirmer.
Priorité : absolue, avant les autres développements du moteur (décision de l'enseignante).

## Versions
| Version | Référence | Impression |
|---|---|---|
| **Publique, utilisée par les élèves** | `main` `b77f073`, GitHub Pages, ouverte depuis missionbacfrancais.fr | FICHE-02F, corrigée |
| Codex | `72568d4` (local), repris et complété dans `7c00ec5` | même défaut |
| Import DOCX | `90a3889` (PR nº 1) | **déjà présent** dans la version publique |
| Laboratoire | pages annexes épinglées sur `bb2f581` | même défaut |
| Copies de `construire-ma-fiche.html` dans les branches ERGO | antérieures à FICHE-02 | ne pas utiliser comme source |
| **Correction** | `fiche-02/impression-critique` `b77f073`, depuis `bb2f581` | corrigée |

## Cause
L'espace invisible en fin de ligne était compté comme un débordement. Toutes les mises en page étaient refusées, et la pagination de secours ne plaçait que quelques lignes par page. Détail : `documentation/fiche-02-impression-adaptative.md` du dépôt des révisions.

## Résultat
- Cas réel *Candide* : 10 pages avant, 1 page A4 paysage après, en 11 pt.
- Fiche complétée : recto verso, mouvements au recto, introduction et conclusion au verso.
- Fiche très longue : pages supplémentaires, sans perte ni idée coupée.

## Contrôles
- **Automatisés :** cas réels 36/36, banc Codex 30/30, conservation des fiches enregistrées 4/4, import 20/20.
- **PDF générés et contrôlés :** Edge, Chrome et Firefox.
- **Non vérifiés :** Microsoft Print to PDF, imprimante réelle, retournement recto verso, compte élève du laboratoire avec la correction.

## Banc permanent
`tests/fixtures/fiche-02/cas-reel-candide.json` et `tests/fiche-print-reel.browser.cjs`. À rejouer avant toute modification de l'impression.

## Publication
- `main` avancé de `bb2f581` à `b77f073`, sans forcer. Trois fichiers de l'outil modifiés, plus les tests et la documentation.
- Fichiers servis identiques à la correction.
- PDF générés depuis l'adresse publique avec Edge et Chrome : cas réel 1 page, fiches longues 2 pages, fiche exceptionnelle 9 pages, aucune erreur JavaScript.

## Suite
1. Confirmation de l'enseignante sur sa vraie fiche : Microsoft Print to PDF et imprimante recto verso.
2. Laboratoire : réépingler les pages annexes sur le nouveau commit de `main`, selon la procédure commune. Un seul système d'impression.
