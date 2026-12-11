# PILOTAGE-02 — Inventaire initial des dépôts et fiches
11 décembre 2026. Six dépôts MBF visibles via GitHub ; ma-boussole exclu du périmètre par hypothèse. Inventaire non exhaustif des fichiers. Les commits observés ne prouvent pas un déploiement.

| Périmètre | Dépôt (sous fanegger-max) | Dernier commit observé sur main | Référence de pilotage |
|---|---|---|---|
| Exercices site | mission-bac-exercices | a6645f0ad21ed14ebafdd2b787675f962aecbd08 | Non localisée ; corrections figures de style observées |
| Moteur et fiches | mission-bac-francais-revisions | 9d739420088da9c29e49f487947a6b3685971902 | Non localisée ; impression A4 observée |
| Ressources, ARCH, glossaire | mission-bac-francais-ressources | bc1c892ae4463ea7713cdb9dfdf004a37484412a | pilotage/chantiers/ARCH.json ; registre PILOTAGE-01 |
| Espace enseignant | mission-bac-francais-espace-prof | e31add7fc9441ccc77707b148b3833e0f7af66a9 | documentation/tableau-pilotage-espace-enseignant.md |
| Diagnostic de déploiement | mission-bac-francais-deploiement-test | d007c9358d9bd5c7b02fae8afd559b9376939c8c | Non localisée ; diagnostic V0.2.0 lecture seule |
| Infrastructure | mission-bac-francais-infrastructure | ec4fe0578177a08680d2808f5a8ef929a5bfd2de | pilotage/INFRA.json sur main et infra-04a-socle |

## Écarts documentaires constatés
- ARCH.json annonce encore R.10 alors que R.11–R.13 sont publiés. Recette non exécutée selon dossier R.13. Synchronisation documentaire à préparer.
- INFRA.json sur main annonce encore le lancement de 04.A ; la branche infra-04a-socle contient le socle et le plan laboratoire. Ne pas écraser les conceptions 04.B–E de main.
- Tableau espace enseignant : 20 fonctionnalités recensées, nombreux états non vérifiés ; import DOCX en PR brouillon, 20/20 contrôles ciblés rapportés, validation/fusion à confirmer. Ce correctif concerne le dépôt revisions : ne pas le dupliquer.
- Glossaire, littérature, moteur autonome, site WordPress et fiches : retrouver leurs pilotages et versions avant de fixer un état global. Le site WordPress n'est pas assimilé à un dépôt Git.
- Les dépôts exercices, revisions et ressources sont publics : aucune information confidentielle ni détail d'infrastructure privée à recopier dans le registre.

## Références consultées
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/pilotage/chantiers/ARCH.json
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md
- Fiches privées espace enseignant et INFRA : chemins ci-dessus, accès autorisé requis.

Prochain lot : PILOTAGE-03 — identifier les doublons de tâches et dépendances, compléter les références manquantes. Aucun changement de code ni de fiche métier dans ce lot.
