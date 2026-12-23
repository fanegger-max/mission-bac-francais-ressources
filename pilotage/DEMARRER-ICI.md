# Mission Bac Français — Démarrer ici
Version 7 — 14 décembre 2026. Point d'entrée documentaire commun. Ne remplace pas les contrats métier, ne confère aucune autorisation technique supplémentaire et ne déclenche aucune action automatiquement.

## 1. Au début de chaque conversation
Identifier le chantier demandé. Lire les références actuelles ci-dessous et sa fiche métier ; vérifier les versions, branches et derniers lots. Si un document est inaccessible, signaler la limite et ne pas inventer son contenu. Reprendre le dernier lot réellement confirmé, pas simplement le dernier lot annoncé. En cas de divergence, conserver les décisions antérieures et demander arbitrage si nécessaire. Pour « lot suivant », poursuivre le chantier courant, sans changer de périmètre.

## 2. Références transversales
- [Registre des interventions](PILOTAGE-01-registre-transversal.md)
- [Inventaire des dépôts](PILOTAGE-02-inventaire.md)
- [Regroupement des tâches](PILOTAGE-03-deduplication.md)
- [Dépendances et validations](PILOTAGE-04-dependances.md)
- [Organisation des missions Codex](PILOTAGE-06-missions-codex.md)
- [Programme pédagogique](PILOTAGE-07-programme-pedagogique.md)
- [Modèle de fiche de chantier](modele-fiche-chantier-v1.json)
- [Charte graphique commune](references/CHARTE-GRAPHIQUE-MBF.md) : référence permanente pour tout nouvel écran ou outil MBF (décision de l'enseignante, 17 décembre 2026)
- [ARCH](chantiers/ARCH.json) ; [INDEX](chantiers/INDEX.json) ; [ERGO-04](chantiers/ERGO-04.md) ; [CLASSE-01](chantiers/CLASSE-01.md) ; [ERGO-ENS](chantiers/ERGO-ENS.md)
- [Recette grammaticale](../modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md)
- [Protocole de production jumelle](../modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json)
- [Index des corpus](../corpus/index.json) ; [index lexical](../glossaire/index.json)
Les fiches privées INFRA et espace enseignant sont à consulter via accès autorisé, selon les chemins de l'inventaire. Les fiches manquantes restent à localiser. Ne pas recopier de données confidentielles dans ce dépôt public.

## 3. Production pédagogique
**Ordre obligatoire de reprise à chaque lot :** consulter le programme pédagogique et son état PROTO, la fiche propriétaire, le protocole général, la [grille de recette commune](../validation/protocole-recette-modeles-v1.json) (section production_generale), le modèle spécifique et l'index/catalogues pertinents. Relire les versions courantes et reprendre les remarques non résolues. Avant de produire, indiquer brièvement le lot et les prérequis vérifiés; si une référence indispensable manque, suspendre l'étape concernée. Appliquer les contrôles spécialisés et les portes P0, P1, P2, P3a, P4, P5a, P3b, P5b selon leur moment. Renseigner les preuves dans la fiche métier existante; aucun succès présumé. Ne pas confondre aperçu, validation, archivage, intégration, connexion au compte et contribution réelle à la progression. Reprise pédagogique autorisée explicitement par l'utilisatrice le 13 décembre 2026 (PROTO-09.A.7). Les chantiers peuvent reprendre conception, aperçus, validation et archivage selon les portes applicables. Intégration de développement uniquement si compatible et autorisée, sans contourner les blocages P3a/P3b/P5b ni les réservations INFRA/ARCH/Codex. Aucun déploiement implicite.

**Obligatoire à chaque lot, même « lot suivant » :** lire et appliquer le [protocole général de production pédagogique](../modeles-pedagogiques/protocole-production-general.md), ses portes bloquantes P0–P5 et le bilan de conformité. Ne pas déclarer une étape terminée si un contrôle obligatoire reste bloqué. La compatibilité avec les contrats existants et la contribution réelle à la progression sont des exigences distinctes de la validation pédagogique. Pendant REV-COMPTES.07, ne pas modifier les composants réservés à Codex.

Inventorier avant de créer. Réutiliser les modèles validés et préserver l'ergonomie, les couleurs, les interactions, les aides et schémas propres aux modèles. Vérifier les citations et références ; signaler toute source incertaine. Ne pas confondre exemple construit et citation. Contrôler l'index central et signaler sa couverture partielle. **Règle générale obligatoire de production jumelle (tous domaines)** : tout nouvel exercice donne lieu à deux exercices jumeaux, l'un pour le moteur de révision autonome, l'autre pour l'espace enseignant. Ils partagent les compétences, objectifs, difficulté, progression, consignes, interactions, principes d'aide, de correction et de notation ; leurs corpus, phrases, citations ou questions sont distincts et pédagogiquement équivalents. Cette règle s'applique notamment aux figures de style, à la versification, aux registres, au vocabulaire, à la syntaxe et aux exercices sur les œuvres. Les cours seuls ne sont pas concernés. Une exception exige une demande explicite de l'utilisatrice. Pour la grammaire, conserver en outre le protocole spécifique : trois séries bleue, verte, violette par support, 12 questions par série par défaut. Ne pas imposer ces trois séries aux autres domaines sans modèle ou demande correspondante. Vérifier les exercices existants et ne produire que les ressources ou jumeaux manquants. Archiver les deux exercices avec identifiants distincts et lien de jumelage dans le référentiel existant, actualiser les index et distinguer leurs états de validation et d'intégration. Intégrer aux versions de développement en réutilisant les composants existants lorsque compatible, sans modification structurelle ni déploiement non autorisé ; signaler les blocages techniques dans le registre existant. Soumettre les nouveautés à validation pédagogique avant intégration.

**Règle permanente : homologation obligatoire des exercices interactifs (décision de l'enseignante, 14 décembre 2026).** Elle s'applique à ChatGPT, Claude et Codex, sans rappel, à tout exercice déjà produit comme à toute production future.

Pour chaque exercice intégré au moteur de révision :
- intégrer toutes ses séries (bleue, verte, violette lorsque le modèle les prévoit) ;
- respecter les validations pédagogiques et les barèmes ;
- procéder à son homologation technique ;
- activer l'enregistrement des résultats et des états de reprise ;
- prendre en compte ces résultats dans le tableau de bord, les recommandations et les trophées ;
- garantir le même fonctionnement en révision libre et dans les parcours ;
- maintenir la séparation des jumeaux du moteur et de l'espace enseignant (PROTO-09).

Ces étapes s'appuient sur le mécanisme commun existant, décrit dans le protocole général (PROTO-10) et dans `exercices-interactifs/LISEZMOI.md`. Ce mécanisme : déclaration, statut `apercu` puis `publie`, homologation, enregistrement V7 et progression PERSIST. Aucun système parallèle, aucune modification d'architecture inutile, aucun contrôle déjà documenté rejoué.

L'aperçu reste permis pendant la conception et la validation, mais il n'est pas une intégration définitive. Aucune homologation sans validation pédagogique explicite de l'enseignante. Aucune mise en production publique sans son accord.

**Un chantier pédagogique n'est entièrement terminé que lorsque ses exercices sont intégrés, homologués et leurs résultats effectivement enregistrés.** Tout écart entre production, intégration et enregistrement est inscrit dans la fiche du chantier, avec l'étape manquante, jusqu'à sa résorption.

## 4. Intervention technique
Consulter le registre avant toute demande Codex. Privilégier ChatGPT pour la conception, la documentation et les tâches réalisables avec les outils disponibles ; réserver Codex aux exécutions nécessaires. Ne pas présumer du quota. Vérifier la version exacte avant modification. Ne pas écraser une branche ni créer de système concurrent. Tests isolés, données fictives, sauvegarde adaptée, points d'arrêt et accord explicite avant installation, migration, fusion ou déploiement. Aucun secret, compte réel ou sauvegarde complète dans GitHub. Les comptes réels nécessitent validations sécurité et conformité. Les tests autonomes ARCH ne dépendent pas tous d'INFRA.

### 4 bis. Moteur et laboratoire : règles permanentes (décision de l'enseignante, 14 décembre 2026)

Ces règles s'appliquent à Claude et à Codex.

1. **Référence unique du moteur.** La dernière version complète du moteur et son manifeste INFRA sont indiqués dans la section « Référence unique du moteur » du registre PILOTAGE-01. Tout travail sur le moteur part de cette référence.
2. **Une seule intervention à la fois dans le laboratoire.** Une seule conversation, Claude ou Codex, agit sur les fichiers du laboratoire à un moment donné. Les chantiers peuvent avancer en parallèle sur leurs branches. Les installations sont coordonnées et ne se font qu'avec l'accord de l'enseignante.
3. **Vérification des modifications concurrentes avant chaque installation.** Avant d'installer, il faut :
   - comparer le laboratoire à la version indiquée dans le registre ;
   - rechercher les nouveaux commits sur toutes les branches du moteur et d'INFRA, Codex compris ;
   - en cas d'écart, s'arrêter et le présenter à l'enseignante.
4. **Conservation systématique des développements précédents.** Une installation part de la référence unique et y réunit tout travail fait ailleurs. Elle ne retire aucune fonctionnalité installée ou validée. On ne restaure jamais aveuglément une ancienne sauvegarde. La sauvegarde complète précède toujours l'installation.
5. **Actualisation de la référence unique après chaque installation validée.** Le registre est mis à jour aussitôt : branche, commit du moteur, manifeste INFRA, contenu, contrôles, et fonctionnalités en attente de validation.

En cas de doute sur la version installée, on n'installe pas, et on demande à l'enseignante.

## 5. Fin de chaque lot
Actualiser la fiche propriétaire selon son modèle, sans écraser historique ni décisions ; mettre à jour le registre si la file technique change. Indiquer : identifiant du lot, résultat concret, fichiers et liens, version/SHA si pertinent, validation pédagogique, tests techniques (réussi/échoué/bloqué/non exécuté), intégration effective, état d'homologation et d'enregistrement des exercices (aperçu, homologué, enregistré), limites et prochain lot. Ne pas déclarer un chantier terminé tant que ses exercices ne sont pas homologués et enregistrés (section 3). Ne jamais présenter une conception, un aperçu ou un commit comme une mise en production. Si aucune écriture n'a été possible, le préciser. Ne pas déclarer une mise à jour automatique entre conversations.

## 6. Reprise
Message minimal : « Mission Bac Français — consulte la version actuelle de DEMARRER-ICI.md et la fiche du chantier [nom], applique le protocole et la grille de recette à chaque lot, puis reprends le dernier lot confirmé. »
La lecture effective du document est nécessaire ; ce fichier ne garantit pas la mémoire ni l'accès GitHub d'une autre conversation.

## 7. Contrôles statiques
Appliquer la section PROTO-08.G du protocole général : exécuter les vérificateurs compatibles, documenter leurs limites et conserver les contrôles manuels et portes existantes. Statut expérimental jusqu'à recette et audit; ne jamais assimiler un test statique à une validation pédagogique ou applicative.
