# ERGO-ENS et ERGO-ELEVE — Espace enseignant et espace classe de l'élève

Mise à jour : 23 décembre 2026. Développement hors ligne seulement : rien n'est installé, ni fusionné.

- Bordereau de recette : [ERGO-ENS-02 et ERGO-ELEVE-01, 23 décembre 2026](../archives/bordereaux/ERGO-ENS-02-ERGO-ELEVE-01-2026-12-23.md). Il complète celui du 22 décembre, sans le remplacer.
- Fiche liée : [CLASSE-01](CLASSE-01.md), pour la séparation des deux espaces et la sécurité.

## Références

- Ergonomie : V55 consolidée, `f1073f2` (dépôt enseignant). Ne pas reconstruire une troisième interface.
- Technique : lot B `6614f3e` ; lots 1 et 2 `9aa72eb` (branches locales du dépôt infrastructure).

## Validations du 23 décembre 2026

| Objet | État |
|---|---|
| Groupes, sélection des élèves, recherche, compteurs, couleurs, présélection, répartition en séries | Validés ergonomiquement |
| Attribution en quatre étapes : Choisir, Composer, Destinataires, Vérifier | Validée dans son principe, améliorations demandées |
| Principes des parcours de la V55 | Validés sur le plan ergonomique, non raccordés |
| Lot B : tableau de bord, prénoms dans le navigateur | Validation définitive toujours réservée |

## Décisions

- « Activités » devient « Travaux » : attribuer un travail, suivre les travaux attribués.
- Avancement, résultat, compréhension d'une notion et maîtrise d'une compétence restent quatre informations distinctes.
- Mini-tests et exercices interactifs : non notés, indicateurs formatifs. Ils ne valident jamais une compétence.
- La maîtrise d'une compétence est validée par l'enseignant·e, à partir de travaux corrigés. Une rubrique distincte est à prévoir.
- Niveaux de preuve P1 à P5 : étude de raccordement au référentiel V5.6-B avant toute intégration. Jamais déduits d'une couleur de série ni d'un pourcentage. P4 et P5 demandent l'appréciation de l'enseignant·e.
- Reprise d'une copie : nouvelle version ; la production initiale n'est jamais écrasée.
- Espace classe de l'élève : présentation de la V55, dans l'architecture sécurisée actuelle.
- Le professeur n'accède jamais au compte d'un élève. La simulation ne produit aucune donnée.
- Interface définitive de correction : conçue progressivement avec l'enseignant·e, pas à partir des activités fictives de la V55.

## Travaux restant à réaliser

| Ordre | Lot | Contenu | État |
|---|---|---|---|
| 1 | 2 bis | Ajustements de l'espace enseignant, sans donnée nouvelle | Proposé, en attente d'accord |
| 2 | Élève 1 | Enveloppe V55 de « Mon espace classe », sans donnée nouvelle | Proposé, en attente d'accord |
| 3 | 3 | Brouillon, remise, copies, retour ; modalités temporelles, clôture et archivage ; reprise d'une activité interrompue | Audit fait, développement non autorisé |
| 4 | Contenus | Questionnaires méthodologiques, puis dissertation | Dépend du lot 3 et du prototype final de dissertation |
| 5 | Parcours et banque | Raccordement des écrans de la V55 | Dépend du lot 3 |
| 6 | Référentiel | Compétences et niveaux de preuve | Dépend de MIG.10 |

## Constats

- **Titres accentués mal affichés :** la cause est le réglage de connexion des sites d'essai locaux, différent de celui du site réel. Les données sont intactes. Aucune conversion à faire.
- **Activité interrompue :** un mini-test ou un exercice non terminé n'est pas enregistré, et reste ouvert une heure au maximum. À traiter avant l'ouverture à la classe.

## Conditions du calendrier

- Comptes d'élèves le 4 janvier 2027 : seulement avec l'accord de l'établissement. La demande est à compléter pour les productions écrites et leur correction.
- Règles de conservation des productions : à valider avant toute vraie copie.
- En cas de retard, reporter d'abord les parcours, la banque, le référentiel et les niveaux de preuve.
