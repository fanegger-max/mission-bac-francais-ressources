# HEB-01 — Hébergement réel : audit et installation de test

Date : 20 décembre 2026.
Statut : **HEB-03 validé le 20 décembre. Scénario B validé : R-09 avant HEB-04, puis une seule installation de la version consolidée. R-09 validé techniquement sous réserves (précisions remises, trois bloquants proposés avant l'accord 2) ; expérimentation sans échéance technique, poursuite possible jusqu'à la fin de l'année scolaire ; pré-contrôle en lecture seule préparé pour le 21 décembre ; installation non autorisée, « accord 2 » non donné.** Aucune installation, aucune modification du site, de l'abonnement ou des réglages ; aucune fusion ; aucune ouverture ; aucune dépense.

Priorité de l'enseignante (20 décembre) : l'hébergement réel passe en premier. La production pédagogique et le référentiel se poursuivent toute l'année et ne sont pas des préalables à l'expérimentation.

## Constats principaux
- Formule actuelle (WordPress.com Personnel) suffisante : extensions sur mesure, SFTP et SSH disponibles, PHP 8.4, espace disque très large, aucune dépense nécessaire.
- Pas de site de préproduction ni de second site avec extensions sans dépense : **isolement par l'hébergement impossible**. Isolement **logiciel** déjà assuré par la version validée `06d45e1` : extension inerte hors de son adresse exacte, espace fermé par défaut, inscription impossible sans code émis par l'enseignante, un seul compte de suivi.
- Sauvegardes de l'hébergeur ni consultables ni restaurables par l'enseignante : copie complète et preuve de restauration locale obligatoires avant installation.
- Cache de périphérie actif : absence de mise en cache des pages connectées à vérifier sur place.
- Trafic faible ; requêtes refusées par la plateforme : uniquement des robots.
- Centre de données non garanti : à intégrer à la réserve R-07.
- Pas de test de charge sur l'hébergement ; essai réel modeste à plusieurs appareils et réseaux.

## Corrections indispensables
- **Avant les tests à comptes fictifs : aucune.** PUB-01 n'est pas un préalable.
- **Avant les élèves réels :** suppression administrative complète des comptes élèves (R-09, lot spécifique à autoriser, avec recette complète) ; aperçus retirés de la publication installée (A-02) ; 47 phrases « espace enseignant seulement » arbitrées et traitées ; extension « Laboratoire technique » désactivée ; R-07 levée ; R-08 annoncée (mini-tests formatifs) ; comptes fictifs supprimés ; essai à plusieurs appareils réussi ; mémoire de sauvegarde mesurée (A-01).

## Lots courts proposés
| Lot | Contenu | Condition |
|---|---|---|
| HEB-02 | Paquet construit depuis `06d45e1` et vérifié ; fiche d'installation pas à pas ; répétition locale | accord de l'enseignante |
| HEB-03 | Copie complète du site et preuve de restauration locale (par l'enseignante, guidée) | — |
| HEB-04 | Installation espace fermé, contrôle, sauvegarde MBF | accord 2 |
| HEB-05 | Ouverture restreinte, comptes fictifs, recette de l'espace enseignant | accord d'ouverture restreinte |
| HEB-06 | Essai à plusieurs appareils et réseaux, relecture des métriques et du cache | après HEB-05 |

Première date réaliste de test de l'espace enseignant sur le site : **22 décembre** (prudente : 23 décembre).

Le rapport détaillé, qui contient des informations d'accès au serveur, reste hors dépôt public.

## HEB-02 — préparation de l'installation (20 décembre)
- Version `06d45e1` vérifiée (arbre `34f278ae`, intégrité du dépôt) ; paquet reconstruit, **identique fichier par fichier au paquet recetté au lot 5** (170 fichiers, sans tests ni données d'essai).
- Installation répétée sur un site jetable à l'adresse exacte, en PHP 8.4, déclaration du site par `mu-plugins` comme sur l'hébergement : **88 contrôles sur 88**. Installation, espace fermé, ouverture restreinte à comptes fictifs, fermeture, restauration MBF, cinq niveaux de retour arrière ; pages publiques identiques à chaque étape.
- Mode fermé vérifié côté serveur : routes non branchées, réponse 503 sans cache ; aucun contenu réservé pour le visiteur, l'abonné, la rédactrice ni l'administratrice, accès directs aux fichiers compris. Espace enseignant refusé à tout autre compte que celui de suivi.
- Livrés hors dépôt public : fiche d'installation pas à pas, sauvegarde et restauration complètes, retour arrière, protocole « 33 élèves derrière une même adresse » (sans test de charge sur l'hébergement), évaluation de Studio, guide de recette de l'espace enseignant (HEB-05).
- Studio ne convient pas à la recette MBF (SQLite, adresse locale, refusée par l'extension) ; preuve de restauration à faire dans l'environnement de la répétition.
- Constats : **H-02**, la suppression d'un compte élève par le menu Utilisateurs de WordPress laisse des données MBF, et une restauration MBF ultérieure le fait revenir (la suppression par l'élève est complète). Consigne posée ; suppression complète par l'enseignante à prévoir avant les élèves réels (développement à autoriser). **H-03**, procédure de retrait complète précisée. A-02 rejoué, inchangé.
- R-07 maintenue. Aucun compte d'élève réel avant la levée des réserves nécessaires.
- Recette de l'espace enseignant : classes, inscriptions, acceptation, groupes, attribution, différenciation (versification seulement), résultats existent ; ateliers méthodologiques, travail de dissertation guidé et recueil de productions rédigées n'existent pas dans la version installable.

## Journal
- **20 décembre — lot d'audit autorisé et réalisé** en lecture seule. Arrêt pour décision ; aucune installation.
- **20 décembre — audit validé comme base de travail ; HEB-02 autorisé et réalisé** sur l'ordinateur seulement. Arrêt pour présentation des résultats avant HEB-03.
- **20 décembre — HEB-02 validé ; HEB-03 autorisé.**
  - Chronologie vérifiée : MBF-000 (`5434777`, puis `1dbaa88`) précède `06d45e1` en ligne directe, et tous les lots validés y sont inclus. Le paquet contient bien les pseudonymes, les classes, le suivi, les travaux et l'accès unique de l'enseignante.
  - Réserve R-09 inscrite : suppression administrative complète, prérequis avant les élèves réels.
  - Le scénario du 18 janvier présenté dans HEB-02 est provisoire, car l'enseignante prépare MBF-DISS-01.
  - Réserves A-02, R-06, R-07 et R-08 maintenues.
- **20 décembre — HEB-03 réalisé.** Arrêt pour validation finale ; aucune installation, aucune écriture sur le site ; réserves A-02, R-06, R-07, R-08 et R-09 maintenues.
- **20 décembre — HEB-03 validé** dans son périmètre : sauvegarde intègre et restauration locale démontrée, avec ses limites et réserves.
  - Sur autorisation, suppression de la première copie défectueuse et de l'environnement temporaire de restauration. La sauvegarde valide est conservée intacte et en lecture seule, contrôlée avant et après les suppressions. Scripts, procédures, rapports et preuves sont conservés.
  - Aucune donnée sensible dans le dépôt public ni dans les dossiers synchronisés. Le laboratoire et le site réel n'ont pas été touchés.
- **20 décembre — plan de HEB-04 demandé, puis préparé**, sans engager l'installation.
  - **Objectif de l'enseignante :** premiers essais privés avec sa fille pendant les vacances, une fois levées les réserves nécessaires aux vrais comptes d'élèves.
  - **Plan :**
    - 4-A : nouvelle copie complète vérifiée, puis installation de `06d45e1` avec l'espace fermé (« accord 2 ») ;
    - 4-B : recette complète sur l'hébergement réel avec des comptes fictifs (moteur personnel, espace enseignant, espace classe côté élève, séparation des deux espaces, contrôles R-06), essais de retour arrière, fermeture ;
    - 4-C : plusieurs appareils, cache, métriques.
  - **Ensuite, avant tout vrai compte :**
    - lot R-09, développement soumis à autorisation ;
    - mise à jour du site vers la version R-09 ;
    - désactivation de « Laboratoire technique » ;
    - suppression des comptes fictifs ;
    - décisions de l'enseignante sur A-02 et R-07 pour un essai familial.
  - Réserves A-02, R-06, R-07, R-08 et R-09 maintenues.
- **20 décembre — principe et périmètre du plan HEB-04 validés** par l'enseignante : deux espaces dans une seule extension, séparation stricte. Elle a posé sept questions, auxquelles j'ai répondu.
  - **R-09 :** l'essentiel existe déjà dans le code. La suppression par l'élève est complète et inscrite dans un registre qui empêche une restauration MBF de faire revenir le compte. Il reste à ajouter :
    - une porte d'entrée administrative qui réutilise ce mécanisme ;
    - la fermeture du menu Utilisateurs pour les élèves ;
    - le refus des sauvegardes MBF de plus de 90 jours ;
    - le rejeu des suppressions après une restauration complète du site.

    Charge estimée : environ 2 jours, puis validation. Aucune dépendance à l'hébergement.
  - **Recommandation révisée :** R-09 d'abord, puis une seule installation de la version consolidée (scénario B), précédée d'un pré-contrôle en lecture seule. Ce pré-contrôle lit l'adresse réellement utilisée et la présence de sodium.
  - **Conditions de levée des réserves :** précisées pour chaque étape (installation avec l'espace fermé, comptes fictifs, vrai compte familial, classe).
  - **Restauration :** la restauration MBF sera démontrée sur le site, sans toucher au public. La restauration complète du site reste prouvée en local seulement, faute de site de préproduction.
  - **Moteur personnel :** catalogue, parcours de Seconde et de Première, progression, mémorisation et reprise ajoutés explicitement à la recette.
  - **SEC-01 :** fiche ouverte, sans action.
  - Installation non autorisée.
- **20 décembre — scénario B validé** par l'enseignante. Autorisés : la préparation du pré-contrôle en lecture seule du 21 décembre (SSH activé puis désactivé par elle ; lecture de l'adresse réellement utilisée et de sodium) et le développement de R-09 sur une nouvelle branche, sans modifier la version validée. Points de vigilance ajoutés : suppression complète dans les deux espaces, aucun contournement par WordPress, restaurations de copies antérieures (y compris au-delà de 90 jours), rejeu résistant à une restauration complète avec un registre indépendant de la copie restaurée, données minimales du registre documentées, interruptions et accès concurrents, aucun autre élève touché, rejeu de tous les tests sur la version finale exacte. SEC-01 reste distinct ; réserves maintenues.
- **20 décembre — R-09 développé et recetté, en attente de validation.** Branche dédiée du dépôt d'infrastructure ; la référence technique validée du lot 5 n'est pas modifiée ; rien de fusionné ni d'installé.
  - Suppression administrative depuis la page de l'espace élèves ou en ligne de commande ; suppression, retrait et changement de rôle d'un élève refusés par tous les chemins de WordPress.
  - Registre minimal (numéro du compte, date de création, numéro du pseudonyme, date de suppression), écrit dans la même transaction que la suppression, conservé sans limite, emporté chiffré par chaque sauvegarde MBF ; plus de refus des copies de plus de 90 jours : elles sont acceptées sans faire revenir aucun compte (prouvé à 200 jours).
  - Rejeu des suppressions après une restauration complète du site, idempotent, sans toucher un compte qui reprendrait le même numéro.
  - Recette sur la version finale exacte, quatre configurations (PHP 8.2 et 8.4, MariaDB et MySQL) : suite R-09 80/80 partout ; lots 5, MBF-000, 4, 3 bis et 2 entièrement réussis ; lot 1 88/89 avec pseudonymes installés, écart expliqué (numéros de comptes supprimés gardés retirés, voulu) et lot 1 seul 89/89 ; mutations R-09 12/12, lot 5 9/9, MBF-000 9/9, lot 4 12/12 ; contrôle statique 189/189 ; répétition d'installation sur un WordPress neuf conforme.
  - Une régression d'affichage trouvée par la première campagne a été corrigée avant la recette finale.
- **20 décembre — R-09 validé techniquement sous réserves** (ce n'est pas l'accord 2). Précisions remises : registre et sauvegarde indépendante, retour arrière, conservation des sauvegardes, qualité des tests, archivage. Branche mise à l'abri sur le dépôt d'infrastructure sans fusion ; paquet testé archivé avec ses empreintes. Constat : revenir à la version validée du lot 5 après une suppression R-09 ferait revenir les comptes supprimés ; retour arrière de secours proposé à la place. Bloquants proposés avant l'accord 2 : documentation complétée, décision sur la conservation des sauvegardes, essai local du retour arrière de secours.
- **20 décembre — durée de l'expérimentation (décision de l'enseignante).** Pas de fin au 31 janvier : du 4 au 18 janvier, première phase avec la classe de première ; inspection du 18 janvier et bilan de fin janvier = étapes intermédiaires ; poursuite possible jusqu'à la fin de l'année scolaire 2026-2027 si les résultats sont satisfaisants, dans le cadre institutionnel et RGPD applicable ; bilan global en fin d'année. Aucune suppression automatique de comptes, résultats ou parcours, aucune date d'expiration technique (vérifié : rien de tel dans le code). Exploitation sur plusieurs mois, continuité des parcours. Rotation des sauvegardes indépendante du calendrier pédagogique. Durée du registre des suppressions liée à l'existence des copies qui pourraient réintroduire des comptes supprimés. Documentation et procédures mises à jour ; modèle de demande à l'établissement mis à jour. Autres réserves inchangées.
- **20 décembre — travaux bloquants avant l'accord 2 réalisés** (autorisés par l'enseignante).
  - Politique de conservation des sauvegardes MBF validée provisoirement : cinq copies au plus, 30 jours au plus, deux supports sécurisés, chiffrement, sauvegarde après chaque suppression, rotation régulière ; registre conservé tant qu'une copie peut réintroduire un compte supprimé. Durée de conservation des sauvegardes de l'hébergeur à confirmer.
  - Essai local du retour arrière de secours (fermer, sauvegarder, désactiver, réactiver la version R-09) : 33/33. Site public identique ; espaces élèves et enseignant inaccessibles ; données et registre conservés à l'identique ; barrière revenue à la réactivation. Constaté pendant la désactivation : le menu Utilisateurs peut de nouveau supprimer un élève de façon incomplète, et un élève peut ouvrir sa page de profil WordPress (aucune donnée MBF).
  - Incompatibilité du retour à la version du lot 5 après une suppression démontrée en local : registre effacé à la première sauvegarde, compte supprimé revenu à la restauration.
  - Procédure d'exploitation en version 4.
  - Réserve maintenue, **bloquante avant les élèves réels** : pas de garantie automatique de fermeture après une restauration complète par l'hébergeur. Solutions présentées (fermeture automatique sur discontinuité de temps, réouverture conditionnée au rejeu), non développées.
  - Purge après cinq mois d'inactivité : travail ultérieur, non développé. Accord 2 non donné ; aucune installation.
- **21 décembre — R-10 développé et recetté (solutions B + C, autorisées par l'enseignante), en attente de validation.**
  - B : le site note l'heure dans sa base (tâche horaire et requêtes). Après un écart de plus de trois heures (restauration d'une copie plus ancienne), l'espace élèves se ferme et se verrouille dès la première requête, avant tout service.
  - C : pour lever le verrou, il faut fournir la dernière sauvegarde MBF faite avant la fermeture. Le site rejoue les suppressions et refuse si un pseudonyme est en conflit nouveau. L'espace reste fermé jusqu'à la décision de l'enseignante.
  - Défaut de conception trouvé par la campagne et corrigé : un conflit ancien bloquait la levée pour toujours.
  - Tests : suite R-10 51/51 sur quatre configurations ; mutations 14/14 ; non-régression R-09, lot 5, MBF-000, lots 4, 3 bis et 2 réussie. Lot 1 : écart connu de R-09 maintenu (88/89). Retour arrière R-09 : 33/33 après adaptation d'un contrôle trop strict sur une base à adresses jolies (rejoué sur une configuration).
  - Limites : une copie de moins de trois heures n'est pas détectée ; il faut fournir la sauvegarde la plus récente ; l'exécution horaire des tâches programmées et la limite mémoire de PHP restent à vérifier sur l'hébergement.
  - Branche poussée sans fusion. Accord 2 non donné ; aucune installation.
- **21 décembre — R-10 validé par l'enseignante.** Branche non fusionnée, aucune installation, accord 2 non donné. Avant les élèves réels : vérifier sur l'hébergement l'exécution horaire des tâches programmées et la limite mémoire de PHP.
- **21 décembre — pré-contrôle de l'hébergement fait, en lecture seule.** SSH activé puis désactivé par l'enseignante ; désactivation vérifiée. Aucun point ne bloque l'installation :
  - adresse effective conforme, environnement de production, pas de multisite ;
  - sodium présent ; tables transactionnelles ;
  - mémoire PHP de 512 Mo ;
  - tâches programmées lancées par l'hébergeur, aucune en retard.
  - Un complément en lecture seule a été nécessaire : l'outil de ligne de commande de l'hébergeur refuse deux options du premier script.
  - Point nouveau : cache d'objets externe, cas non testé localement par R-10. Essai de fermeture provoqué proposé pendant la recette à comptes fictifs.
  - Accord 2 non donné ; aucune installation.
- **21 décembre — pré-contrôle validé par l'enseignante.** Accord 2 non donné ; aucune installation.
- **21 décembre — accord 2 donné ; installation interrompue avant l'activation, sans effet sur le site.**
  - Copie complète vérifiée et restaurée en local.
  - Extension R-10 envoyée, restée inactive.
  - Le contrôle a révélé que la base de l'hébergement fonctionne en latin1, alors que MBF exige utf8mb4 pour ses tables.
  - Retrait fait (extension et dossier temporaire), SSH désactivé et vérifié.
  - Essai local : avec la connexion latin1 du site, des tables MBF en utf8mb4 n'apportent rien (double encodage). Des tables MBF en latin1, comme WordPress, préservent les textes octet pour octet.
  - Correctif proposé : accepter la collation du site et élargir les colonnes de texte libre. Développement soumis à l'autorisation de l'enseignante.
- **21 décembre — correctif R-11 autorisé (« Oui, développe-le ») et développé ; à valider par l'enseignante.** Branche infra `classe/r11-encodage-latin1` (`7c96cc1`), non fusionnée, sans installation. Rapport : `documentation/CLASSE-01-r11-resultats.md` (dépôt infra).
  - Tables MBF dans la collation du site (`latin1_swedish_ci`) ; les cinq colonnes de texte libre des classes réservent 4 octets par caractère. utf8mb4 inchangé, octet pour octet.
  - Campagne de non-régression sur six configurations, dont deux en latin1 comme le site réel : mêmes résultats que R-10 partout ; R-11 39/39 partout. Lot 1 : écart déjà connu (88/89).
  - Mutations sur la version exacte : 71/71 détectées (R-11 15/15, lot 4, MBF-000, lot 5, R-09, R-10).
  - Répétition de l'installation sur un site jetable en latin1 : 90/90, retour arrière compris.
  - Avant une nouvelle tentative de 4-A : validation de R-11, nouvelle copie complète du site, confirmation explicite de l'enseignante. L'ouverture (4-B) reste soumise à un accord séparé.
- **21 décembre — R-11 validé par l'enseignante (`7c96cc1`) et choisi pour l'installation réelle.** Reprise de 4-A autorisée dans le périmètre de l'accord 2 : nouvelle copie complète et vérification d'abord ; espace fermé. 4-B soumis à un accord séparé. Aucun développement complémentaire demandé.
- **21 décembre — HEB-04, 4-A réalisé : R-11 installé sur le site réel, espace élèves FERMÉ.**
  - Nouvelle copie complète vérifiée et restaurée en local (point de retour à 15 h 11) ; fichiers envoyés identiques au paquet.
  - Extension active, 21 tables MBF en latin1 (version 7), classes, pseudonymes, une seule enseignante autorisée ; rien ne manque pour ouvrir.
  - Pages publiques inchangées ; routes MBF fermées ; accès directs refusés ; sauvegarde MBF chiffrée faite juste après.
  - Outils temporaires effacés, SSH désactivé et vérifié.
  - Constat : le cache de l'hébergeur garde un temps les adresses consultées avant l'activation (ancienne page d'accueil, sans fuite).
  - **Ouverture avec comptes fictifs (4-B) : accord séparé requis.**
- **21 décembre — 4-A validé par l'enseignante ; accord donné pour 4-B** : ouverture strictement réservée aux essais avec comptes fictifs, sans élève réel ni inscription publique. Vérifications demandées : cache, tâches programmées, encodage des textes, conservation des résultats, séparation des deux espaces. Espaces refermés à l'issue, dans l'attente de sa validation. Aucun développement, sauf problème à corriger.
- **21 décembre — 4-B réalisé avec trois comptes fictifs, espaces refermés, en attente de validation.** Aucun défaut de MBF constaté sur les points essayés.
   - Conformes : pages privées hors cache, encodage d'une consigne avec émojis, résultats conservés après retrait et retour d'un élève, séparation des deux espaces, une exécution de la tâche horaire, fermeture automatique malgré le cache d'objets, restauration d'une sauvegarde MBF.
   - À faire avant toute vraie ouverture : vider le cache de l'hébergeur, qui gardait d'anciennes pages.
   - Non vérifiés : freinage des mots de passe par appareil, récupération et changement de mot de passe, mémorisation et parcours, plusieurs appareils simultanés, désactivation de l'extension sur le site. R-06 n'est levée qu'en partie.
- **21 décembre — 4-B validé par l'enseignante**, points non vérifiés maintenus en réserve. Espaces fermés. Toute nouvelle ouverture, même avec comptes fictifs, demande un nouvel accord.
- **21 décembre — accord donné pour une seconde séance avec les seuls comptes fictifs**, y compris une désactivation puis réactivation de l'extension, espace fermé. But : essayer les points restés en réserve. Espaces refermés à l'issue.
- **21 décembre — seconde séance réalisée, espaces refermés, validation attendue.**
   - **Défaut D-01, bloquant avant tout élève réel :** dans le moteur personnel, un mini-test terminé ne peut plus être refait une fois la page rechargée ; un mini-test repris après rechargement n'est pas enregistré dans les résultats du compte. Aucun résultat enregistré n'est perdu ; mini-tests de classe non touchés. Correction proposée (R-12), non engagée.
   - Conformes : blocage des mots de passe par compte, connexions internet distinguées, changement et récupération de mot de passe, travail donné à un groupe, refus de la fiche d'un élève hors classe, désactivation et réactivation de l'extension, restauration sans affichage de la phrase secrète.
   - Reste non vérifié : révision « à revoir » (dépend de D-01), charge d'une classe entière, tâche horaire sur plusieurs jours.
- **21 décembre — bilan de la seconde séance validé par l'enseignante ; développement de R-12 autorisé**, y compris le champ ajouté à l'état du moteur personnel, sans installation.
- **21 décembre — R-12 développé et testé, validation attendue.** Rien n'est installé ni fusionné ; l'installation demandera un accord séparé.
   - Un mini-test personnel terminé peut toujours être refait ; un mini-test repris est enregistré une seule fois. Aucun fichier du serveur ne change.
   - Tests : défaut reproduit sans la correction, 37/37 avec ; WordPress local 14/14 sur six configurations ; campagne sans régression (lot 1 : écart connu 88/89) ; mutations 70/70.
   - Limite connue : le même mini-test terminé sur deux appareils à la fois peut donner deux résultats.
- **21 décembre — R-12 validé par l'enseignante.** Ni installé ni fusionné ; l'installation, espace fermé, demande un accord séparé.
- **22 décembre — guide d'installation de R-12 et recette ciblée préparés, à la demande de l'enseignante.** Deux fichiers à remplacer, espace fermé, avec contrôle complet et retour à R-11. Répétition locale : 33/34 (attente du test trop forte sur « à revoir », corrigée), puis 5/5 et 6/6. Aucune installation ni réouverture ; deux accords distincts attendus.
- **22 décembre — accords A et B donnés par l'enseignante.** A : installation de R-12, espace fermé. B : recette ciblée avec les comptes fictifs, espace refermé ensuite, puis une brève réouverture un autre jour pour les notions « à revoir ». Aucun élève réel, aucune inscription, aucune fusion.
- **22 décembre — R-12 installé sur le site réel, espace fermé (partie A).** Copie complète préalable vérifiée et restaurée en local ; deux fichiers remplacés, 173 fichiers sur 173 conformes à R-12 ; pages publiques contrôlées inchangées. La recette ciblée reste à faire.
- **22 décembre — recette ciblée de R-12 réalisée (partie B), espace refermé.** Conformes : mini-test refait, reprise après rechargement et sur un autre appareil, enregistrement unique, séparation. Un point à revérifier : après une coupure en fin de mini-test, un résultat est resté en attente ; en local, il s'enregistre à la réouverture de la notion. Partie C (« à revoir » le lendemain) à faire.
- **23 décembre — partie C de R-12 réalisée, espace refermé.** Conformes à l'écran : questions « à revoir » du lendemain, baisse après un mini-test refait, enregistrement unique du résultat resté en attente. Fermeture vérifiée de l'extérieur. Défaut ancien trouvé en local : récupération d'accès refusée environ une fois sur 47, recommencer suffit ; corrigé hors ligne, non installé.

## HEB-03 — conditions fixées par l'enseignante
- Copie complète du site (base, fichiers, réglages accessibles), en lecture seule sur les données du site.
- Vérification préalable des possibilités de l'abonnement :
  - SSH disponible, désactivé ;
  - aucune clé SSH ;
  - sauvegardes de l'hébergeur non consultables ;
  - export WordPress depuis l'administration, pour le contenu seulement.
- Aucune dépense ni changement de formule. SSH activé temporairement par l'enseignante, puis désactivé.
- Aucune installation de MBF.
- Preuve de restauration dans un environnement local isolé, avec vérification d'intégrité et procédure documentée.
- Identifiants, secrets et données personnelles jamais déposés ni publiés.

## HEB-03 — résultats (20 décembre)

**Copie, en lecture seule**
- Identité du serveur vérifiée par l'enseignante depuis un second réseau, puis imposée à chaque connexion.
- SSH activé puis désactivé par l'enseignante ; la désactivation a été vérifiée.
- Base de 13 tables : comptes de lignes identiques avant, pendant et après la copie ; export complet.
- Fichiers propres au site : 776 sur 776 identiques à leur empreinte sur le serveur.
- Thème actif : 250 fichiers sur 250 identiques.
- Copie conservée sur l'ordinateur de l'enseignante, sur un disque chiffré, hors synchronisation et hors dépôt.

**Restauration dans un environnement local isolé**
- Lignes de la base identiques octet pour octet, accents conservés.
- 127 pages publiques en statut 200, sans erreur PHP ; textes identiques à 95 % ou plus, dont 86 mot pour mot.
- Médias complets ; quiz et calendrier fonctionnels ; thème Assembler actif.

**Isolement prouvé**
- Requêtes sortantes et courriels bloqués.
- Fonctions réseau de PHP indisponibles.
- Navigateur de test cloisonné.

**Écarts avec le site réel** : tous dus aux composants de la plateforme absents en local (partage, référencement et statistiques de Jetpack, réseau de diffusion des images).

**Corrections apportées en cours de lot**
- La base doit être copiée en latin1, sans conversion : un premier export converti a été écarté.
- Les messages du serveur arrivent dans le même flux que la copie : archives et empreintes sont produites séparément.
- Commandes passées par `cmd /c`.
- Cœur WordPress local complété.

**Limites**
- Restauration prouvée en local seulement : une restauration sur le site réel le modifierait.
- Copie à refaire juste avant HEB-04.
