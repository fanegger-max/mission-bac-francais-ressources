# ERGO-ENS et ERGO-ELEVE — Espace enseignant et espace classe de l'élève

Mise à jour : 23 décembre 2026. Développement hors ligne seulement : rien n'est installé, ni fusionné.

- Bordereau de recette : [ERGO-ENS-02 et ERGO-ELEVE-01, 23 décembre 2026](../archives/bordereaux/ERGO-ENS-02-ERGO-ELEVE-01-2026-12-23.md). Il complète celui du 22 décembre, sans le remplacer.
- Fiche liée : [CLASSE-01](CLASSE-01.md), pour la séparation des deux espaces et la sécurité.

## Références

- Ergonomie : V55 consolidée, `f1073f2` (dépôt enseignant). Ne pas reconstruire une troisième interface.
- Technique : lot B `6614f3e` ; lots 1 et 2 `9aa72eb` ; lots 2 bis et Élève 1 `c4a801b` ; lot E `a01c64f` ; lot F `588c326`, essais complets au `6855b5a` (branches locales du dépôt infrastructure, jamais envoyées).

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
| 1 | 2 bis | Ajustements de l'espace enseignant, sans donnée nouvelle | Développé hors ligne, à valider |
| 2 | Élève 1 | Enveloppe V55 de « Mon espace classe » ; reprise d'une activité interrompue | Développé hors ligne, à valider |
| 3 | 3 | Brouillon, remise, copies, retour ; dates, clôture et archivage | Autorisé le 23 décembre, première version développée hors ligne, essais en cours |
| 4 | Contenus | Questionnaires méthodologiques, puis dissertation | Dépend du lot 3 et du prototype final de dissertation |
| 5 | Parcours et banque | Raccordement des écrans de la V55 | Autorisés le 23 décembre, première version développée hors ligne, essais en cours |
| 6 | F | Les sept décisions : séries, mots du suivi, correction et reprise, note facultative, temps | Développé hors ligne, essais automatiques terminés le 23 décembre, recette à faire |
| 7 | Référentiel | Compétences et niveaux de preuve | Dépend de MIG.10 |

## Constats

- **Titres accentués mal affichés :** la cause est le réglage de connexion des sites d'essai locaux, différent de celui du site réel. Les données sont intactes. Aucune conversion à faire. Réglage corrigé sur les sites d'essai.
- **Activité interrompue :** un mini-test ou un exercice non terminé n'est pas enregistré, et reste ouvert une heure au maximum. Traité hors ligne : l'élève reprend où il s'est arrêté. Non installé.

## Conditions du calendrier

- Comptes d'élèves le 4 janvier 2027 : accord écrit de l'établissement obtenu. Son périmètre exact est à vérifier avant d'ouvrir les productions écrites et leur correction.
- Règles de conservation des productions : à valider avant toute vraie copie.
- Objectif maintenu : outil complet essayé en conditions réelles avant le 18 janvier 2027. Le report systématique des parcours et de la banque n'est pas validé.
- La partie C de R-12, préalable à l'ouverture des comptes réels, est faite le 23 décembre.

## Les sept décisions, validées le 23 décembre 2026

| N° | Retenu |
|---|---|
| 1 | Aucune série choisie d'office ; une série, plusieurs séries obligatoires, ou différenciation. Le récapitulatif compte les exercices et les versions |
| 2 | Rubrique « Compréhension des notions » : réussite satisfaisante, à consolider, à retravailler, non testé. Aucune compétence validée automatiquement |
| 3 | Avatar de base commun aux deux espaces, visible par l'élève seul ; récompenses strictement séparées. Chantier distinct, qui ne bloque pas les comptes |
| 4 | Ouverture à l'heure, temps limité et échéance, combinables ; remise automatique garantie par le serveur ; règle de priorité validée le 23 décembre |
| 5 | Toutes les versions gardées pendant l'année ; retour simple ou reprise demandée ; annotations et comparaison. Durée maximale à formaliser |
| 6 | Correction avec ou sans note, barème facultatif. Aucun pourcentage d'exercice changé en note |
| 7 | Réponses provisoires gardées pendant l'année, dans la durée maximale ; état d'enregistrement toujours dit à l'élève |

Règle de priorité validée : la première limite atteinte l'emporte ; la marge ne dépasse jamais l'échéance. Restent à décider : le sort d'une activité inachevée à la fin du temps, la durée maximale de conservation, les départs en cours d'année et les sauvegardes.
