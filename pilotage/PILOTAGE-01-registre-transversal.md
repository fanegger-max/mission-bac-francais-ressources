# PILOTAGE-01 — Registre transversal des interventions
Date : 2026-12-11. Registre initial, couverture partielle à compléter avec les fiches de pilotage existantes. Ne remplace aucun contrat ni index pédagogique.

## Règles communes
Avant toute demande Codex, consulter ce registre et la fiche du chantier concerné. Vérifier les sources, branches et SHA actuels. Distinguer conception, validation pédagogique, recette technique et intégration active. Réserver Codex aux tâches nécessitant son environnement ou ses capacités d'exécution. Regrouper les tâches compatibles sans supprimer les points d'arrêt de sécurité. Aucun déploiement ni fusion sans validation. Données fictives uniquement en laboratoire. Ne pas publier de sauvegardes ni de secrets. Actualiser le registre après chaque intervention, sans déclarer de tests non exécutés réussis.

**Règles permanentes sur les ressources (décision de l'enseignante, 20 décembre 2026).**

- **Production indépendante.** Codex et Ada produisent exercices, jumeaux, remédiations et ressources à leur rythme ; cette production ne dépend pas du rythme de développement. Une ressource validée entre dans les espaces élèves par une **procédure d'importation normalisée**, à concevoir sans la développer pour l'instant : format de livraison unique, identifiant de ressource et version, rattachements au référentiel, destination (moteur personnel, espace classe ou commune), statut de validation, preuves, contrôles automatiques avant publication, et aucune ressource réservée à la classe dans la publication du moteur.
- **Diversité et unicité des corpus.** Chaque ressource MBF a ses propres corpus. Un contrôle des doublons et des similitudes, à l'échelle de l'ensemble des ressources MBF (moteur, espace classe, site public, jumeaux, remédiations), précède toute validation et toute importation ; une reprise volontaire (jumeau, variante) est déclarée et justifiée.
**Coordination du laboratoire (décision de l'enseignante, 14 décembre 2026).**

- Une seule conversation, Claude ou Codex, intervient à la fois sur les fichiers du laboratoire.
- Les chantiers avancent en parallèle sur leurs branches respectives, mais toute installation au laboratoire est coordonnée. Avant d'installer, il faut :
  - vérifier dans ce registre la version installée ;
  - partir de cette version, pour ne retirer aucune fonctionnalité déjà installée ;
  - faire une sauvegarde complète ;
  - mettre à jour la section « État du laboratoire » juste après.
- Aucune installation sans l'accord de l'enseignante.

## Référence unique du moteur (commune à Claude et Codex)

**Dernière version complète, installée au laboratoire le 14 décembre 2026 à 16 h 31 (recette ergonomique, lot 1) :**
- moteur : branche `ergo/recette-lot1`, commit `e8df356`. Elle part de `0269261` (accès à l'avatar), avec en plus le travail AVATAR-08 `c97ae00` ;
- INFRA : branche `fiche-02/impression-labo`, commit `e572fe3` (15 décembre 2026) : pages annexes épinglées sur `b77f073`, correction d'impression FICHE-02F installée. Elle part de `ergo/recette-lot1`, commit `9bc7d06`, décrit ci-après. Elle contient le manifeste du moteur, le pont commun et l'outil d'assemblage. Elle prolonge `eb135be`, le commit de l'installation, avec seulement le manifeste rectifié, un contrôle et les réserves : rien à installer.

Tout travail suivant part de ces deux commits. La branche `avatar/08-bandeau` est entièrement reprise dans ce lot : elle ne doit plus être installée seule.

**Vérification du 15 décembre 2026 :** le moteur assemblé depuis ces deux commits est identique au laboratoire (112 fichiers sur 112), et les classes PHP de l'extension aussi. Les deux commits sont sur GitHub.

**Priorité actuelle, décidée par l'enseignante :** FICHE-02, problèmes d'impression rencontrés par les élèves, dans une session dédiée. Les autres développements du moteur sont suspendus.

**Réserves ergonomiques du lot 1**, détaillées dans `documentation/RECETTE-LOT1-resultats.md` (INFRA) :
- avatar replié du bandeau encore atteignable au clavier : correction proposée, non intégrée ;
- bandeau non contrôlé pendant une séance d'exercices, un mini-test et dans toutes les pages annexes ;
- validation à l'usage par l'enseignante.

Elle contient :
- ERGO-03.2 jusqu'à R50 ;
- ERGO-R51, le guide de bienvenue (Codex) ;
- ERGO-R52, l'harmonisation du Lexique ;
- ERGO-R53, la consolidation ;
- AVATAR-07, avec l'accès sur l'accueil et le tableau de bord ;
- la recette ergonomique, lot 1 : charte des cinq espaces et avatar permanent (principes permanents, section 6) ;
- la correction de l'identifiant de connexion.

**Travail en cours, non installé :** ERGO-04, harmonisation graphique, branches `ergo/04-harmonisation-graphique` (révisions, `3969624`) et `ergo/04-comptes-harmonisation` (infrastructure, `db8f3aa`). Elle part de la référence ci-dessus et corrige la réserve sur l'avatar replié. Fiche : [ERGO-04](chantiers/ERGO-04.md).

**Règles permanentes :** DEMARRER-ICI, section 4 bis.
- Tout travail part de cette référence.
- Tout travail fait ailleurs y est réuni avant d'être installé.
- Cette section est mise à jour après chaque installation validée.

**Numérotation fixée par l'enseignante :**
- ERGO-R51 : guide de bienvenue ;
- ERGO-R52 : harmonisation du Lexique ;
- ERGO-R53 : consolidation Claude et Codex.

Les anciens commits et quelques documents antérieurs nomment encore « R51 » l'harmonisation du Lexique.

## File technique
| Priorité proposée | Chantier | Action | État / condition |
|---|---|---|---|
| C01 | INFRA-04.A | Tests isolés sous PHP 8.2.29, sans installation | **TERMINÉ** : 6/6 lints, 13/13 scénarios, 4/4 accès directs et Node réussis ; intégration WordPress non testée |
| C02 | INFRA-04.A | Copie inactive et refus par défaut | **Protections réussies ; écart WP-Cron expliqué** par les reprogrammations natives ; copie toujours retirée, attendre validation de la suite |
| C03 | INFRA-04.A | Consentement local puis activation | **TERMINÉE** : activation locale native, menu et diagnostic réussis ; affichage confirmé manuellement ; rapport publié, attendre validation avant C04 |
| C04 | INFRA-04.A | Autorisations C04.1 ; désactivation/révocation C04.2 ; HTTPS C04.3 | **C04.1 et C04.2 terminées. C04.3 réalisée avec limites** : certificat local reconnu, HTTPS et dix contrôles HTTP réussis ; cookies navigateur non inspectés, accueil HTTP encore disponible ; contrôle hors environnement local non exécuté. MBF Core actif/autorisé ; arrêt avant C05, validation requise. |
| C05 | ARCH-04R.13 | Recette T01–T12 des six modèles sur les deux supports | **EXÉCUTÉE AVEC ANOMALIES/BLOCAGES** : 255 PASS, 17 FAIL, 8 BLOQUE sur copies isolées ; versions main/ergo/develop/V55/V6 distinguées. Parité intégrée non homologuée ; arrêt avant correction/C06. |
| C06 | ARCH | Mutualisation des composants | Après recette et arbitrage, non autorisée à ce stade |

## Constats
- MBF Laboratoire accessible. Après le retour arrière C02, C03 a été explicitement autorisée et réalisée : MBF Core actif uniquement dans le laboratoire ; configuration initiale sauvegardée hors GitHub. PR INFRA nº 1 brouillon, branches divergentes : synchronisation à traiter séparément sans écraser les décisions.
- 11 décembre : utilisatrice confirme export ZIP du laboratoire et réimportation dans MBF Restauration Test, affichage et administration avec mêmes réglages. Vérification manuelle rapportée, pas de contrôle automatisé ni d'intégrité exhaustive. ZIP hors Git. Arrêt de la copie recommandé, non confirmé.
- PHP 8.4.24 isolé : 17 tests et lint 6/6 consignés. PHP 8.2.29 isolé : C01 terminé et réussi (6/6 lints, 13/13 scénarios, 4/4 accès directs, Node) ; **intégration réelle WordPress non validée**.
- ARCH : six modèles, 18 séries, 216 questions décrites selon bilan R.11 ; parité non établie.
- Quota Codex indiqué à 1 % avant la fin de C01 ; état actuel non vérifié. Éviter les missions concurrentes.

## Travail documentaire et pédagogique possible sans Codex
Poursuivre les corpus jumeaux, citations, corrections, schémas et index selon protocole ; préparer glossaire et littérature sans présumer leur état actuel. Ne pas modifier les modèles validés arbitrairement. Les autres chantiers doivent être recensés depuis leurs fiches réelles avant attribution de statuts.

## Sources
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-MBF-Laboratoire-preparation.md
- https://github.com/fanegger-max/mission-bac-francais-infrastructure/pull/1
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/grammaire/ARCH-04R-11-bilan-transversal.md
- https://github.com/fanegger-max/mission-bac-francais-ressources/blob/main/modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json

## Clôture documentaire initiale
Les sept lots PILOTAGE-01 à 07 sont accessibles depuis [DEMARRER-ICI](DEMARRER-ICI.md). Les identifiants C01–C06 sont alignés sur PILOTAGE-06. Les fiches métier et leurs divergences restent à traiter ; les mentions de prochain lot dans les anciens documents décrivent leur état historique. C01 terminé hors WordPress ; C02 exécutée puis retour arrière, validation de reprise en attente ; C03 non autorisée. Ne pas répéter C01 si fichiers, versions et contexte inchangés.

## Mise à jour C01 — phase 1 (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 1](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase1-syntaxe-php82.md), commit `fa4f984b78f8b4463cfce6066376cbecce0bc020`. Branche `infra-04a-socle` ; source de tests `0e4eb70646f5cc3e671879a86ba2dd329ccb021d`. PHP LocalWP 8.2.29, six empreintes conformes et 6/6 lints réussis avec code de sortie 0. Les 13 scénarios, quatre accès directs et contrôles Node restent non exécutés. WordPress inchangé, extension non installée. Solde Codex utilisateur : 1 %, renouvellement annoncé dans 14 minutes. Aucune autre mission lancée.

## Mise à jour C01 — clôture des tests isolés (11 décembre 2026)
Compte rendu privé vérifié : [C01 phase 2](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C01-phase2-finalisation.md), commit `38f93efa16f270d79b5b2494823669829d9326cf`. PHP LocalWP 8.2.29, 13/13 scénarios, 4/4 accès directs, Node réussis et sept empreintes conformes ; 6/6 lints de phase 1 conservés sans répétition. C01 achevé pour les tests **hors WordPress uniquement**. Aucune copie, activation, fusion, modification du site ni déploiement. Prochaine décision : C02 (copie inactive et garde par défaut), requiert accord distinct ; intégration WordPress réelle toujours non validée. Statut du quota Codex non confirmé à cet instant.

## Mise à jour C02 — protections et retour arrière (11 décembre 2026)
Mission explicitement autorisée dans le seul laboratoire. Extension reconnue inactive, refus d'activation obtenu, absence de services MBF et accès au laboratoire vérifiés. Une variation du calendrier global WordPress a été détectée après les contrôles HTTP, sans tâche MBF ; cause non établie, aucun défaut du plugin déduit. Retour arrière appliqué par précaution : seule la copie du plugin a été retirée. Configuration inchangée, laboratoire accessible, jamais d'activation effective. C02 non validée ; attendre décision avant reprise, ne pas commencer C03. C01 conservé sans répétition. Preuves et limites dans le [rapport privé INFRA](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [5bbab0c](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/5bbab0ce9184ae31b026d45462df8d80291d8f67). Aucun secret, identifiant de compte, cookie, sauvegarde ou détail de connexion publié. Aucun outil actif modifié, aucune fusion ni exécution Actions.

## C02 — Écart WP-Cron expliqué (11 décembre 2026)
Vérification ciblée terminée, sans répétition des tests positifs. L'écart historique correspond exactement à la reprogrammation normale de quatre événements du cœur WordPress ; aucune tâche MBF ajoutée. Les mêmes types de requêtes HTTP, sur le laboratoire sans MBF, ne changent pas le calendrier lorsqu'aucun événement n'est échu. Les preuves historiques et résultats positifs sont conservés dans le [rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [24a8e97](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/24a8e977404356ee64b84a2511d839c0ab10f967). Le motif technique lié à cet écart est levé ; le retrait précédent du plugin reste appliqué. Attendre validation sur la suite, aucune nouvelle copie/activation ni C03. Aucun changement de configuration ni restauration.

## C03 — Activation locale et finalisation après interruption (11 décembre 2026)
Activation native de MBF Core 0.1.0 réussie uniquement dans le laboratoire, consentement local strict, persistance confirmée. Menu et diagnostic minimal avec connexion base réussis ; accès anonyme refusé, réponse privée no-store ; aucune ressource MBF créée. Affichage de la page et connexion base également confirmés manuellement par l'utilisatrice. La reprise n'a fait que récupérer les preuves et vérifier l'état : sources et environnement inchangés, aucune réinstallation, réactivation ni répétition des tests. [Rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [3296340](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/32963402059311d85d363a1c493722d802562694). C03 terminée ; validation attendue avant C04, non commencée. Aucun outil actif modifié, aucun secret ou sauvegarde publié, aucune fusion, aucun déploiement public ni GitHub Actions.

## C04.1 — Contrôle des autorisations et accès (11 décembre 2026)
Mission limitée au laboratoire : page administrateur et REST testés dans la session WordPress déjà ouverte, nonce valide accepté, absent/invalide refusés même avec session ; refus visiteurs, no-store et contenu minimal vérifiés. Erreur SQL de lecture contrôlée traitée sans écriture de base. Bilan : 14 cas réussis, aucun échec, deux cas sans manage_options non exécutés car aucun compte adéquat disponible ; aucune création ni modification de rôle effectuée. Matrice et limites dans le [rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [5daf0ef](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/5daf0ef907c89fb109c3b319eeb212dd8be76f04). MBF Core reste actif, configuration et code inchangés, laboratoire accessible. Attendre validation et autorisation distincte pour tout compte de test nécessaire ; C04.2/C04.3 non commencées. Aucun secret, cookie, nonce ou identifiant publié ; aucun outil actif modifié, aucune fusion, aucun déploiement ni GitHub Actions.

## C04.1 bis — Refus natif et nettoyage (11 décembre 2026)
Un seul Abonné fictif autorisé a été créé et authentifié, sans manage_options. La page a refusé l'accès en 404 avec no-store ; le harnais attendait uniquement 403 et a interrompu les tests avant l'appel REST. Le code WordPress 7.2 explique ce statut pour une page non enregistrée dans ce contexte ; aucune autorisation indue démontrée. Le compte créé, ses sessions et le fichier privé de mot de passe ont été supprimés après contrôle d'identité ; comptes initiaux et rôles inchangés, aucune ressource temporaire sensible restante. Les 14 réussites précédentes sont conservées ; un écart de critère est consigné et le cas REST reste non exécuté. [Rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [0828645](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/082864503fd08076cd94cbb42159c1ee7bc434b3). MBF Core reste actif, laboratoire accessible. Attendre validation sur la suite et nouvelle autorisation si un autre compte temporaire est nécessaire ; C04.2 non commencée. Aucun secret ni identifiant publié, aucun outil actif modifié, aucune fusion, aucun déploiement ni GitHub Actions.

## C04.1 ter — Clôture des contrôles d'autorisation (11 décembre 2026)
L'utilisatrice valide le refus natif 404 de WordPress 7.2 ; seul le critère du harnais local a été corrigé, sans toucher à WordPress ou MBF Core. Le seul test manquant a réussi : session WordPress réelle d'un Abonné fictif sans manage_options, nonce natif valide, route MBF refusée en 403 avec message générique et no-store. Les 14 tests précédents et la page 404 n'ont pas été rejoués. Bilan cumulé : 16 réussites, zéro échec restant, zéro cas manquant. Le seul compte créé pour cette phase, ses sessions et ses fichiers privés ont été supprimés après contrôle d'identité ; comptes et rôles initiaux inchangés, aucune ressource temporaire sensible restante. [Rapport privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), commit [5d5daad](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/5d5daad3acf486db7b558314f149cddfa7a6a2a3). MBF Core actif, laboratoire accessible. Arrêt avant C04.2, validation distincte requise ; aucune fusion, aucun déploiement, aucun GitHub Actions ni intervention sur les outils actifs. Aucun identifiant, cookie, nonce ou secret publié.

## C04.2 — Désactivation et révocation locale (11 décembre 2026)
Mission réalisée dans MBF Laboratoire : désactivation native puis réactivation de MBF Core 0.1.0 réussies ; consentement local temporairement retiré avec disparition du menu et route REST renvoyant 404, puis restauré. Configuration finale restaurée à l’octet près, huit empreintes du plugin conformes ; comptes, rôles, tables inchangés et aucune tâche MBF. État final : extension active et autorisée dans le seul laboratoire, diagnostic réussi, HTTP 200. C04.1 non répété ; HTTPS et tests hors environnement local non exécutés. [Rapport INFRA privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md) · [Preuves C04.2](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C04-2-resultats.json) · [Commit e784f19](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/e784f196ebf174a0292db9c0ddb5957ed0621018). Mise à jour documentaire uniquement dans ce registre ; aucune intervention sur l'installation, aucune fusion, aucun déploiement, aucun GitHub Actions. C04.3 non autorisé à ce stade.


## C04.3 — HTTPS local et bilan du socle (11 décembre 2026)
L'utilisatrice a autorisé puis effectué manuellement Trust pour le seul certificat de MBF Laboratoire. Certificat reconnu sans contournement ; seules les options natives home/siteurl ont été passées en HTTPS après sauvegarde privée. Site, administration et diagnostic HTTPS accessibles ; session WordPress native temporaire du compte administrateur existant et nonce valide acceptés, nonces absent/invalide et accès anonymes refusés avec no-store. Dix contrôles HTTP ciblés réussis ; session de test et fichier privé supprimés. Huit empreintes conformes ; wp-config, comptes (hors métadonnées des sessions attendues), rôles, tables et fichiers applicatifs préservés ; aucune ressource MBF créée. L'administration HTTP redirige vers HTTPS ; l'accueil HTTP reste 200. **Limites** : attributs réels des cookies du navigateur non inspectés, contrôle de contenu mixte limité aux pages testées ; intégration hors environnement local non exécutée, toute copie ou modification supplémentaire exige accord distinct. Les comptes élèves applicatifs, classes, activités et stockage pédagogique restent à développer. Bilan C01–C04.3 et preuves : [rapport INFRA privé](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/INFRA-04A-resultats.md), [preuves C04.3](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/infra-04a-socle/documentation/C04-3-resultats.json), commit [9efedaf](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/9efedaf5d141cb41e536b44d364fb9bc7c263f3f). C01–C04.2 conservés sans répétition générale. Aucun secret, cookie, nonce, identifiant ou sauvegarde publié. Aucun outil actif modifié, aucune fusion, aucun déploiement, tunnel public ou GitHub Actions. **Arrêt après C04.3, C05 non commencé.** Cette mise à jour documentaire est limitée à ce fichier, expressément autorisé.



## C05 — Recette grammaticale isolée (12 décembre 2026)
T01–T12 examinés dans leur périmètre : 280 cas ciblés, 255 réussis, 17 échoués et 8 bloqués. Versions main des deux dépôts, revisions/ergo, espace-prof/develop, archive V6 et prototypes locaux V55/V6 distingués ; aucun numéro de version assimilé à une homologation pédagogique. Défauts/écarts reproduits : advanced non défini pour 002/003 V55, étoiles absentes de V6, perte de focus dans le prototype ergo, références absentes de 005 verte V55. Les autres interactions, corrections, scores et cas clavier/mobile testés sont consignés dans la [matrice](../modeles-pedagogiques/grammaire/ARCH-04R-12-matrice-tests.md) et le [dossier de recette](../modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md), avec SHA et niveaux de preuve. Original enseignant 001, variante moteur 006 et verte moteur 005 manquants ; aucune reconstruction. Parité complète des deux outils et validation pédagogique globale non établies ; index partiel et citations restant à confirmer. Les améliorations divergentes sont conservées pour arbitrage ultérieur, sans correction ni mutualisation. Aucun outil actif, laboratoire MBF, INFRA, contrat, corpus ou barème modifié ; aucune fusion, aucun déploiement ni GitHub Actions. Seuls les quatre documents ARCH autorisés sont actualisés. **Arrêt après C05, validation attendue avant C06.**


## Suite C05 — Correctif advanced isolé (12 décembre 2026)
Autorisation limitée après C05 : deux déclarations locales ajoutées dans une nouvelle copie V55, source originale et outils actifs préservés. Les 12 cas advanced échoués et 12 non-régressions directes réussissent, zéro erreur JavaScript ; aucune relance des 280 cas. Livrable fonctionnel local, pas d'intégration ni de déploiement. Preuves et empreintes dans la [matrice R.12](../modeles-pedagogiques/grammaire/ARCH-04R-12-matrice-tests.md#correctif-minimal-advanced--12-décembre-2026) et le [dossier R.13](../modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md#correctif-minimal-advanced--12-décembre-2026). Les autres constats et blocages de C05 restent inchangés ; aucune mutualisation C06, fusion, Actions ni intervention INFRA. Attendre validation avant intégration ou suite.


## C06.2 — Étoiles et focus isolés (12 décembre 2026)
Deux copies séparées MOD-GRAM-001 : étoiles 1/2/3 ajoutées dans V6, mécanisme de focus V6 repris dans ergo sans remplacer ses interactions ni ses étoiles. Originaux et empreintes conservés ; correction, corpus, barèmes et aides inchangés. Quatre échecs T03 concernés rejoués et 32 non-régressions directes, **36/36 réussis**, zéro erreur JavaScript applicative observée ; pas de relance des 280 cas. Deux aperçus HTML et preuves locaux, empreintes et résultats dans la [matrice R.12](../modeles-pedagogiques/grammaire/ARCH-04R-12-matrice-tests.md#c062--étoiles-et-focus-copies-isolées--12-décembre-2026) et le [dossier R.13](../modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md#c062--deux-aperçus-mod-gram-001-avec-étoiles-et-focus--12-décembre-2026). Aucun outil actif, contrat, corpus ou INFRA modifié ; aucune intégration, mutualisation générale, fusion, publication applicative ou GitHub Actions. Arrêt après C06.2, validation attendue.


## Suite C06.2 — Validation et rectification autonome (12 décembre 2026)
Deux aperçus MOD-GRAM-001 validés par l'utilisatrice sur situations ciblées. Délimitation incorrecte bloquante, crochets conservés, premier résultat conservé dans le bilan distinct. Règle consignée dans [MOD-GRAM-001](../modeles-pedagogiques/grammaire/MOD-GRAM-001.json), empreintes des copies dans [ARCH](chantiers/ARCH.json). HTML locaux à archiver ; aucune intégration active ni homologation globale. Prochaine mission : sécuriser les copies, adapter les composants existants sur branches de développement, tests ciblés, arrêt avant fusion/déploiement. Ne pas rejouer les 280 cas ni reconstruire les corpus.


## Reprise comptes élèves — inventaire préalable (12 décembre 2026)
Demande : pilote individuel d'une élève de seconde, accès hors domicile, progression multi-appareils et signalement pédagogique. Relecture de DEMARRER-ICI v2, INFRA/ARCH, contrat API/SQL et du moteur. Constats : moteur `mission-bac-francais-revisions` main sauvegarde `localStorage` (`mission-bac-francais-revisions-v1`) avec export/import JSON manuel ; aucune synchronisation par compte identifiée dans le point d'entrée actif ; `docs/architecture-comptes-classes.md` est de conception. Branches moteur relevées : `main`, `ergo/01c-couleurs-accueil`, `codex/fix-fiche-import`, `fiche-02e-integration`. PR ergonomie nº 2 et import nº 1 encore en brouillon. Une arborescence expérimentale navigation/socle existe sur branche ergo : ne pas la confondre avec l'application publique. INFRA `infra-04a-socle` PR nº 1 en brouillon, MBF Core actif uniquement en LocalWP, C04.3 réalisé ; contrat API `provisional_not_implemented`, schéma SQL `provisional_not_deployed`. ARCH C06.2 : aperçus validés mais non intégrés ; ne pas fusionner/refactoriser par anticipation. Projet pilote : réutiliser WordPress et le schéma/contrat existants, commencer par comptes fictifs (identité/sessions, progression/sync, signalement), tester ensuite en contexte HTTPS externe, sauvegardes/restauration, isolation et conformité mineurs avant compte réel. Aucun compte réel, migration, fusion, tunnel public ni déploiement autorisé ou exécuté. Tests de cette reprise : lecture statique GitHub uniquement ; aucun test navigateur, serveur ou sécurité exécuté. Prochaine action sous INFRA : préparer tests de compatibilité 04.B et implémentation 04.C–F sur branches isolées après autorisations par lot ; vérifier hébergeur et DPA pour ouverture réelle. Pas de nouveau chantier ni système concurrent.


## INFRA-04.E — récupération assistée et orientation d'hébergement (12 décembre 2026)

Décision de l'utilisatrice : privilégier l'abonnement **WordPress.com Personnel actuel, 48 €/an**, sans dépense supplémentaire tant que le nombre d'utilisateurs ne le justifie pas. La future expérimentation privée est à étudier en priorité sur l'installation WordPress existante, sous réserve de faisabilité technique, contractuelle et de sécurité ; préserver le site public, isoler les données individuelles, vérifier sauvegarde/restauration et conserver une migration portable. MBF Laboratoire reste indépendant pour développement et tests fictifs. Un second hébergement n'est pas un prérequis : seulement une évolution ou un dernier recours après blocage démontré et signalé avant toute proposition payante. Aucun changement d'abonnement, DNS ou déploiement n'est autorisé.

Récupération assistée réalisée **en local CLI uniquement** : identité WordPress et profils V6 existants, secret temporaire haché valable dix minutes et usage unique, cinq essais erronés maximum, remplacement obligatoire du mot de passe, révocation des anciennes sessions, dernier événement minimal audité sans secret. Deux nouveaux fichiers isolés, aucun fichier partagé INFRA-04.F/exercices/stockage modifié ; aucune table, route publique, identité ou stockage concurrent créé. **32/32 contrôles ciblés WordPress/MySQL réussis**, syntaxe PHP 8.2.29 3/3 ; comptes temporaires supprimés, comptes/usermeta/rôles/tables/données initiaux conservés, laboratoire HTTPS accessible et Core actif. Les 42 contrôles antérieurs ne sont pas rejoués.

[Commit INFRA 8611cf8](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/8611cf84959c690d943506ea1b40c1037500cf7c), [rapport existant complété](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/8611cf84959c690d943506ea1b40c1037500cf7c/documentation/INFRA-04A-resultats.md#infra-04e--récupération-assistée-locale--12-décembre-2026), [preuves expurgées](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/8611cf84959c690d943506ea1b40c1037500cf7c/documentation/INFRA-04E-resultats.json). Première exécution interrompue après 21 réussites, cause non établie, nettoyage complet ; reprise et version finale réussies. Terminal interactif, parcours HTTP de récupération, concurrence/panne réelle et accès distant non validés. Après expiration ou blocage, nouvelle vérification assistée nécessaire. Raccordement navigateur suspendu : autorisation distincte requise avant fichier partagé ou point d'accès. Aucune fusion, Actions, modification d'hébergement, ouverture ou compte réel. Arrêt après ce lot local ; travaux INFRA-04.F de l'autre chat préservés.


## INFRA-04.E — récupération navigateur locale validée (12 décembre 2026)

Le service de récupération assistée existant est raccordé à un formulaire distinct, exclusivement dans MBF Laboratoire : émission sous session administrateur et vérification humaine indépendante, changement obligatoire sans courriel personnel ni connexion préalable, secret haché dix minutes/usage unique/cinq erreurs, révocation des sessions. **32 contrôles navigateur Edge réussis plus un contrôle supplémentaire d'absence de connexion automatique**, PHP 4/4 et syntaxe Node réussis. Deux nouvelles fixtures GRAM-04 : progression A 26/45 (58 %) et B 10/45 (22 %) conservées après récupération et reconnexion, profils/tentatives/progression/reçus identiques ; comptes initiaux et données conservés, fixtures et session administrateur temporaire nettoyées. Les 32 contrôles CLI et 42 contrôles antérieurs ne sont pas rejoués.

[Commit INFRA 262f4ff](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/262f4ffeeabf9aef889e56d855906f728ff829c6) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/262f4ffeeabf9aef889e56d855906f728ff829c6/documentation/INFRA-04A-resultats.md#infra-04e--raccordement-navigateur-local--12-décembre-2026) — [preuves expurgées](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/262f4ffeeabf9aef889e56d855906f728ff829c6/documentation/INFRA-04E-resultats.json). Deux lignes dans mbf-core.php, garde du service adaptée et nouvel adaptateur ; bootstrap, connexion, session, lecture, stockage et GRAM-04 intacts. Défaut initial Origin:null dû à no-referrer reproduit et corrigé par same-origin, contrôle d'origine strict conservé. Historique des arrêts et nettoyages documenté ; aucun échec final restant reproduit. Aucun lien ajouté à la page de connexion préservée : adresse locale dédiée communiquée dans le rapport. Concurrence/panne et accès distant non validés. INFRA-04.F.48 et orientation Personnel 48 €/an préservés ; aucune modification d'hébergement, ouverture, fusion, déploiement distant ou Actions. Arrêt après ce raccordement local ; validation attendue avant la suite.


## INFRA-04.F.67 — récupération compatible V6/V7, candidat non installé (12 décembre 2026)

Codex a modifié uniquement les deux gardes de récupération pour accepter strictement 6 et 7, et adapté les prérequis des recettes correspondantes. Logique de sécurité inchangée. **50/50 contrôles simulés** (aucun WordPress/MySQL) et **32/32 contrôles sous WordPress/MySQL V6 réels**, service candidat chargé sous un nom de classe distinct seulement en mémoire, sans installation ; syntaxe PHP 8.2.29 **6/6**. Fixtures nettoyées, comptes/usermeta/rôles/tables/données MBF initiaux conservés, 45 fichiers installés inchangés, laboratoire HTTPS 200. Aucun changement de schéma/option de version, aucune migration, inscription, progression ou GRAM-04 modifiée.

[Commit f4e51eb](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/f4e51eb25d8fe07b65aea33cb77d8fa9b812ff0e) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/f4e51eb25d8fe07b65aea33cb77d8fa9b812ff0e/documentation/INFRA-04A-resultats.md#infra-04f67--compatibilité-récupération-v6v7--12-décembre-2026) — [preuves](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/f4e51eb25d8fe07b65aea33cb77d8fa9b812ff0e/documentation/INFRA-04E-resultats.json), champ schema_compatibility_f67. Travaux d'inscription F67 et tests F68 de ChatGPT conservés. **V7 réelle et navigateur candidat NON EXÉCUTÉS** ; après migration distinctement autorisée et installation coordonnée : recettes de récupération, sessions/refus/no-store, comparaison des progressions de deux versions et deux comptes, puis nettoyage. Les versions invalides restent testées hors base réelle. Les 42 anciens contrôles ne sont pas rejoués. Aucun déploiement, fusion, Actions, hébergement ou accès distant modifié. Arrêt F67 ; validation attendue avant la suite.


## INFRA-04.F.71 — Validation technique globale V7 candidate (12 décembre 2026)

Validation sur les fichiers exacts de la branche INFRA `infra-04a-socle`, source `45bc3a1781b276dfbfef8f857609569960e32614` : 92 blobs conformes. **129 assertions distinctes réussies** (110 PHP isolées et 19 sur MySQL 8.4 jetable indépendant du laboratoire), **67/67 fichiers PHP sans erreur de syntaxe** sous PHP 8.2.29. Les 9 assertions de schéma et 11 de lecture annoncées par ChatGPT sont confirmées. Migration/reprise après interruption, verrous, rollback, isolation de deux propriétaires, déduplication après purge, cinq dernières tentatives toutes versions confondues et agrégats distincts par version couverts. Les **82 contrôles F67 ne sont pas rejoués**. Aucune livraison F70 identifiée dans les sources consultées ; ne pas lui attribuer ces résultats.

[Commit INFRA F71 — 85d6f42](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/85d6f427bf107ee251254b53fe27d8f5ab707028) — [preuves et limites](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/85d6f427bf107ee251254b53fe27d8f5ab707028/documentation/INFRA-04F71-resultats.json) — [manifeste](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/85d6f427bf107ee251254b53fe27d8f5ab707028/documentation/INFRA-04F71-installation-manifest.json) — [procédure existante de sauvegarde, installation, migration et retour arrière actualisée](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/85d6f427bf107ee251254b53fe27d8f5ab707028/documentation/INFRA-MBF-Laboratoire-preparation.md). Paquet candidat V7 constitué et livré localement, 69 entrées vérifiées ; quatre scripts de recette adaptés à V7 et quatre tests ajoutés, aucun PHP applicatif modifié F71. Pilotage propriétaire actualisé, historique conservé.

Conservation GRAM-04 étayée sur données fictives MySQL et HTML existant conservé à l'octet ; contrôle des résultats effectivement enregistrés à effectuer sur le laboratoire après migration autorisée. **45/45 fichiers installés inchangés**, aucun accès à la base du laboratoire pendant F71. Restent à vérifier : sauvegarde V6 actuelle et restauration isolée, arrêt effectif de toutes écritures, puis recette WordPress/navigateur V7 avec deux comptes fictifs. L'allowlist demeure limitée à une version inscriptible par exercice ; pas de validation d'un catalogue multi-version complet ni de coupure brutale en plein DDL/COMMIT. Retour arrière par restauration conjointe base/fichiers/configuration V6, jamais ALTER inverse après multi-version.

**Arrêt avant installation et migration réelle : aucune installation, migration du laboratoire, fusion, modification des outils actifs ou mise en production autorisée ou effectuée.** L'autorisation du 12 décembre porte exclusivement sur l'ajout documentaire de ce compte rendu au présent registre ; validation distincte attendue pour toute opération technique ultérieure.


## Décision de priorité — moteur autonome et identité commune (12 décembre 2026)

Décision utilisatrice : rendre le moteur de révision accessible aux élèves le plus rapidement possible pour le travail autonome ; reporter le développement fonctionnel de l'espace enseignant. L'ouverture du moteur ne dépend pas de la livraison des classes, invitations ou tableaux de bord enseignants. Conserver impérativement une identité individuelle unique et pérenne, réutilisable lors de la future adhésion à une classe, sans recréation de compte ni perte de progression. Respecter les contrats existants, la séparation des données personnelles de révision et des activités assignées, et ne pas créer de stockage ou système d'identité concurrent.

Ordre prioritaire : finaliser F84, raccorder le moteur existant au socle commun, inscription et récupération sécurisées, persistance des résultats et mémorisation, validation sécurité/hébergement et protection des mineurs, expérimentation privée puis ouverture progressive aux élèves. Les fonctions enseignantes sont différées, non abandonnées. Les protections locales ne sont pas levées pour accélérer l'ouverture ; aucune mise en production ni modification d'abonnement autorisée par cette décision.

État local F83 : migration V7 réalisée, 35 fichiers conformes, huit empreintes concordantes avec le relevé présenté comme antérieur, comptes fictifs conservés, GRAM-04 bleue 58 % et verte 78 % enregistrées pour Camille, isolation manuelle Alex confirmée. Actualisation automatique à corriger et régressions automatisées V7 à compléter en F84. Voir [pilotage INFRA F83](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/53b483791bce7b378da7a3b26f89c9a269d8026c). Aucun accès distant validé.


## INFRA-04.F.84 — Clôture de la recette V7 (13 décembre 2026)

**169/169 contrôles finaux réussis sur le WordPress V7 réellement installé**, exécutés le 12 décembre : 92 régressions identité/sessions/autorisations/écritures/versions, 32 récupération service, 32 récupération HTTP Edge et 13 actualisation de l'espace élève. La reprise du 13 décembre clôture les preuves et la publication sans rejouer ces contrôles, ni la migration, ni les manipulations manuelles F83 déjà validées. Vérification statique finale : 4 fichiers PHP et 2 scripts JavaScript valides.

Défaut d'actualisation reproduit puis corrigé dans la seule page élève : au retour depuis un autre onglet/fenêtre ou l'historique, les résultats serveur apparaissent sans actualisation manuelle. Vérification dans Edge, absence de doublon et isolation confirmées. Six fichiers de code conservés et publiés ; HTML pédagogique, contrats et architecture générale inchangés. Comptes et résultats initiaux intégralement préservés après nettoyage des nouveaux comptes fictifs, des sessions créées et des profils/fichiers d'identifiants temporaires. Les attentes F83 concernant régression V7 et actualisation sont remplacées par ce bilan, sans effacement de leur historique.

[Commit INFRA F84 — bee1622](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/bee1622536ac27d23636661491f2027a12fade82) — [rapport existant complété](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/bee1622536ac27d23636661491f2027a12fade82/documentation/INFRA-04A-resultats.md) — [preuves et limites F84](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/bee1622536ac27d23636661491f2027a12fade82/documentation/INFRA-04F84-resultats.json). Deux assertions supplémentaires combinant récupération et plusieurs versions ont été préparées après les 169 réussites mais jamais exécutées : leur lancement avant interruption n'a pas passé le contrôle automatique indisponible faute de quota, sans décision d'insécurité ; elles sont explicitement exclues du total et non relancées lors de la clôture. Les versions et la récupération sont validées séparément. Allowlist limitée à une version inscriptible par exercice, interface générale limitée à vingt lignes, scores autonomes client non certifiés ; aucune homologation d'un catalogue complet multi-version ou d'une ouverture distante.

**Priorité utilisateur confirmée le 13 décembre : ouverture rapide du moteur de révision autonome aux élèves ; développement fonctionnel enseignant reporté, identité individuelle unique et pérenne compatible avec le futur espace enseignant conservée.** Cette confirmation complète la décision de priorité existante sans en changer les garde-fous. Aucun nouveau chantier technique n'est commencé dans cette clôture. **Arrêt après F84, sans fusion, mise en production, ouverture distante, modification du site public ou d'abonnement.**


## REV-COMPTES.07 — Intégration moteur/comptes, candidat préparé non installé (13 décembre 2026)

Candidat d'intégration du moteur de révision autonome aux comptes élèves, issu de F84 (`bee1622`), des prototypes `rev-comptes/04b-version-mini-tests` et du moteur `ergo/01c-couleurs-accueil` épinglé à `7d58232`. La transaction F84 est mutualisée sans changement de logique ; s'y ajoutent une façade compte (session native, contexte signé, validation serveur, version épinglée) et une page laboratoire derrière la garde existante. Aucune table ni identité nouvelle ; `score_verified` inchangé ; identité individuelle compatible avec le futur espace enseignant.

Tests exécutés par Codex avant l'interruption de son quota : **208 isolés, 16 F84 complémentaires (dont les deux assertions F84 en attente), 37 navigateur** sur la base V7 réelle avec deux comptes fictifs. Les routes candidates étaient interceptées vers un adaptateur CLI ; nettoyage et restauration ont été confirmés. Ces totaux sont distincts des 169 F84.

Reprise par Claude, sans rejouer ces séries :
- Deux tests F84 `student-recovery` écrasés par des prototypes antérieurs ont été restaurés à l'identique de `bee1622`.
- La constante de test a été retirée de `Mini_Test_Account::policy()` ; le harnais fournit désormais la politique via le filtre `query`. Nouveau test isolé 16/16, lint PHP 4/4.
- Paquet d'installation local vérifié : 3 fichiers remplacés et 68 ajoutés, empreintes avant/après.
- Procédure rédigée : sauvegarde testée, installation, politique, recette bornée R1–R3, retour arrière.

[Commit INFRA a4eb11d — archivage](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/a4eb11d69ada71eacd0210b527ec703cb2ff2456) — [commit 69718e4 — préparation](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/69718e4ce194b23391ac025e6eaefdd2b0ed895e) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/69718e4ce194b23391ac025e6eaefdd2b0ed895e/documentation/REV-COMPTES-07-resultats.md) — [procédure](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/69718e4ce194b23391ac025e6eaefdd2b0ed895e/documentation/REV-COMPTES-07-procedure-installation.md) — [manifeste](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/69718e4ce194b23391ac025e6eaefdd2b0ed895e/documentation/REV-COMPTES-07-installation-manifest.json). Branche `codex/rev-comptes-07-integration`, non fusionnée.

Limites et réserves : routes réelles nginx/PHP-FPM non encore éprouvées ; mémorisation et état détaillé limités à la session ; corrigés présents dans le catalogue public, acceptables en révision autonome seulement ; accès à la base du laboratoire par Codex pendant ses essais sans autorisation explicite retrouvée (données restaurées selon les preuves). Fichier orphelin non chargé constaté dans le plugin installé, laissé intact. **Aucune installation, migration, fusion, modification du laboratoire ou mise en production. Prochaine étape soumise à autorisation explicite : application de la procédure d'installation.**

## REV-COMPTES.07 — Clôture fonctionnelle, installé au laboratoire local (13 décembre 2026)

Installation autorisée dans le laboratoire local, selon la procédure, après une sauvegarde complète du site et de la base (hors dépôt). 71 fichiers installés sans suppression, empreintes avant/après conformes ; politique de version enregistrée ; schéma V7 inchangé.

**Recette 57/57 :** R1 parcours sur routes réelles 25/25 (connexion, vrai moteur, mini-test enregistré, reconnexion, isolation, refus des fraudes), R2 GRAM-04 par la transaction commune 19/19, R3 actualisation de l'espace élève 13/13. La base a été comparée intégralement avant et après chaque essai : comptes, rôles, résultats et données préservés, deux sessions administrateur intactes ; différences techniques expliquées (session déjà expirée purgée par WordPress, compteur anti-intrusion, cache de thème).

Réserves : R3 automatique ne réussit qu'au premier plan (difficulté d'automatisation, pas défaut applicatif) ; corrigés présents dans le catalogue public, acceptables en révision autonome seulement ; mémorisation limitée à la session ; fichier orphelin laissé intact.

**Incident traité :** les profils Edge de test étaient créés dans OneDrive et connectés automatiquement au compte Microsoft de l'utilisatrice, avec synchronisation. Cinq profils supprimés ; aucun identifiant fictif enregistré ; aucun profil ni identifiant sur GitHub.

**Correctif prioritaire distinct : INFRA-TEST-NAV-01**, sécurisation du navigateur de test (profils hors OneDrive, sans compte Microsoft, sans synchronisation, sans enregistrement des mots de passe, nettoyage automatique). **Aucun test automatisé utilisant Edge avant sa résolution.** Le code fonctionnel validé n'est pas modifié.

[Commit INFRA c44171f — clôture](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/c44171fb6b1a59846359d3a3f234ed8412fcd19a) — [rapport final](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/c44171fb6b1a59846359d3a3f234ed8412fcd19a/documentation/REV-COMPTES-07-resultats.md). Branche `codex/rev-comptes-07-integration`, non fusionnée. **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion ni mise en production.**

## INFRA-TEST-NAV-01 — Navigateur de test sécurisé (13 décembre 2026)

Correctif prioritaire issu de REV-COMPTES.07, limité à l'outillage de test : ni le code fonctionnel, ni les réglages personnels de navigation, ni les stratégies Windows ne sont modifiés. Un module commun, `tests/lib/edge-test-profile.cjs`, devient le seul point d'entrée pour lancer Edge dans un test :
- profils dans le dossier temporaire local, tout dossier OneDrive (personnel ou scolaire), Dropbox ou Google Drive étant refusé ;
- aucune connexion au compte Microsoft, aucune synchronisation, aucun enregistrement des mots de passe ;
- suppression vérifiée, même en cas d'échec, et purge des profils abandonnés.

Trois tests branchés (actualisation R3, parcours R1, récupération F84). Une garde statique refuse désormais tout lancement direct de navigateur.

**Validation :** 21/21 sans navigateur ; 15/15 sur un Edge réel, page locale neutre, sans site ni base du laboratoire (attente de 25 s puis de 60 s). Aucun compte lié, aucune synchronisation, 0 identifiant, aucun profil restant. Les 57 contrôles REV-COMPTES.07 n'ont pas été rejoués. Les scripts ponctuels hors dépôt sont recensés, non modifiés.

**Règle pour tous les chantiers :** tout test navigateur passe par ce module. L'interdiction des tests Edge est levée sous cette condition.

[Commit INFRA 3727008](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/37270080e92361170a1c3f97e54e095d6071cbcd) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/37270080e92361170a1c3f97e54e095d6071cbcd/documentation/INFRA-TEST-NAV-01-resultats.md). Branche `infra/test-nav-01-navigateur-isole`, issue de `c44171f`, non fusionnée. **Chantier proposé ensuite, sur décision :** création et gestion autonome d'un compte élève dans le laboratoire, sans hébergement ni mise en ligne.

## REV-COMPTES.08 — Comptes élèves autonomes, clos avec réserves (13 décembre 2026)

Création et gestion autonomes d'un compte élève fictif dans le laboratoire local, sans hébergement ni mise en ligne. Le travail s'est fait en six lots :
- inscription libre avec un code d'inscription temporaire, sans rattachement à une classe ni à un enseignant ;
- changement du mot de passe, avec révocation de toutes les sessions ;
- suppression immédiate du compte, dans une transaction InnoDB unique (suppression complète ou rien) ;
- rubrique « Mon compte » ;
- recette dans le laboratoire ;
- clôture.

Le stockage V7, les contrats communs et le moteur ne sont pas modifiés.

**Recette dans le laboratoire :**
- une seule installation de 6 fichiers, après sauvegarde ;
- vrai MySQL : 31/31 ;
- navigateur isolé (INFRA-TEST-NAV-01) : 22/22 ;
- comparaison complète de la base : seuls les compteurs de tentatives prévus diffèrent ;
- données préexistantes intactes.

**Recette personnelle :** confirmée par l'utilisatrice. Elle a révélé une boucle de rechargement de l'espace élève, héritée de F84, qui provoquait des erreurs 502 dans Local. Elle a été corrigée de façon ciblée (`8b13859`), puis confirmée.

**Réserves :**
- **prioritaire :** le parcours personnalisé, son avancement et les trophées ne sont pas retrouvés après reconnexion. Un diagnostic de persistance est ouvert ; FICHE-02 est reportée ;
- Local sous Windows : chaque processus php-cgi s'arrête après 500 requêtes ;
- outillage de test : R3 n'est automatisable qu'au premier plan, et les anciens tests `run.php` et `static-checks.cjs` restent à corriger ;
- règles à fixer avant toute ouverture à de vrais élèves.

[Commit INFRA fed741a — clôture](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/fed741a6354fba7083ed2292c8802db263def52c) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/fed741a6354fba7083ed2292c8802db263def52c/documentation/REV-COMPTES-08-resultats.md). Branche `rev-comptes/08-compte-autonome`, issue de `3727008`, non fusionnée. **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion ni mise en production.**

## PERSIST-01 — Conservation de la progression individuelle, P1 à P4 validés (13 décembre 2026)

Diagnostic ouvert après REV-COMPTES.08 : le pont du moteur gardait l'état en mémoire de page, d'où la perte du parcours à la reconnexion. Correction sur le stockage existant : une métadonnée native WordPress par compte (`_mbf_revision_state_v1`), sans modification du schéma V7, des contrats communs ni des fonctions pédagogiques. Quatre lots :
- P1 : stockage serveur avec contrôle de révision (isolé 30/30, MySQL du laboratoire 26/26) ;
- P2 : raccordement du pont (navigateur isolé 18/18) ;
- P3 : écritures simultanées (7/7), vrai moteur et pont (11/11), trois textes du moteur corrigés ;
- P4 : installation de quatre fichiers au laboratoire après sauvegarde ; vraies routes WordPress 18/18, non-régression REV-COMPTES.08 22/22.

**Recette personnelle :** validée par l'utilisatrice. Après déconnexion, fermeture du navigateur privé et reconnexion : parcours, notions, activités, position, trophées, mémorisation et scores conservés.

**Réserves :**
- erreurs 502 au premier passage P4, au redémarrage simultané des processus PHP de Local (limite connue de 500 requêtes par php-cgi) ;
- régression V7 non exécutée (empreinte préalable absente) ; données préexistantes vérifiées identiques par les recettes ;
- pages annexes (œuvres, lecture guidée, bibliothèque des fiches) non raccordées : **P5 ouvert**, diagnostic et plan d'abord, en coordination avec FICHE-02, qui reste reportée.

[Commit INFRA 9396b7d](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/9396b7df56f0d6e0323d2acf8f63139082fe742c) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/9396b7df56f0d6e0323d2acf8f63139082fe742c/documentation/PERSIST-01-resultats.md). Branche `persist/01-etat-compte`, issue de `fed741a`, non fusionnée. **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion ni mise en production.**

## PERSIST-01 — Clôture (13 décembre 2026)

P5 raccorde au compte de l'élève les pages annexes : œuvres, parcours Rimbaud, 21 lectures guidées, construction de fiche (version `main`, FICHE-02E), vocabulaire et entraînement au lexique. Il réutilise le stockage natif par compte, réparti en domaines (œuvres, lectures, fiches, préférences), sans modification du schéma V7 ni des contrats communs. Les anciennes données du navigateur ne sont ni importées ni effacées.
- P5a : domaines serveur (isolé 90/90, MySQL du laboratoire 36/36).
- P5b : pages servies sous le compte et pont par domaine (navigateur isolé 24/24, route PHP 20/20).
- P5d : installation au laboratoire après sauvegarde et empreinte V7. Vraies routes 25/25 ; régression V7 en 6 recettes et 94 contrôles ; recette P4 rejouée 18/18.

**Recette personnelle :** neuf contrôles validés par l'utilisatrice, « Tout fonctionne ». **PERSIST-01 est clos.**

**Comptes du laboratoire :**
- Camille fictive et Alex fictif sont conservés.
- Le compte de test personnel est conservé.
- Aucun compte de recette automatique ne reste.
- Le code d'inscription est désactivé.

**Réserves :**
- erreur 502 de Local, non réapparue en P5d : limite de l'environnement local ;
- limites des pages annexes : alerte possible sur un retour arrière rapide, sans perte ; lexique et moteur partagent un domaine ;
- correction d'import DOCX non intégrée : FICHE-02, reportée.

La réserve sur la régression V7 est levée.

**Priorité suivante :** ERGO/NAV, finalisation ergonomique du moteur, avant FICHE-02. Un plan sera présenté avant tout lot.

[Commit INFRA c4ed0fd — clôture](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/c4ed0fd75965017f9712383338cffd95d9e6a606) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/c4ed0fd75965017f9712383338cffd95d9e6a606/documentation/PERSIST-01-resultats.md). Branche `persist/01-p5-pages-annexes`, issue de `persist/01-etat-compte`, non fusionnée. **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion ni mise en production.**

## ERGO-02 — Finalisation ergonomique du moteur, ERGO-02A et ERGO-02B installés (13 décembre 2026)

Priorité donnée à ERGO/NAV avant FICHE-02. Aucune fiche ERGO/NAV n'existait. L'historique se trouve dans les commits de `ergo/01c-couleurs-accueil` (ERGO-01C à NAV-08B, `7d58232`), qui est la version installée au laboratoire. Une partie des travaux NAV reste inactive : 32 modules expérimentaux (séries colorées et étoiles, temps de révision, indicateurs, recommandations, aides). Leur validation reste à confirmer avant les lots ERGO-02B à 02D.

**Branches :**
- moteur : `ergo/02-finalisation` du dépôt des révisions, issue de `7d58232` ;
- pont et assemblage : `ergo/02a-bandeau-compte` d'INFRA.

Aucune fusion.

**Coordination avec la versification** (`integration/versification-20261213-preparation`) :
- les lots ERGO ne touchent ni `data/`, ni le catalogue, ni le contenu des exercices ;
- la versification ne touche ni `css/`, ni `js/parcours-workspace.js`, ni `js/application-memorisation-20261201.js` ;
- les deux se rejoignent dans l'assemblage épinglé.

**ERGO-02A :**
- les cinq vues du moteur sont visibles sur téléphone ;
- les notions sont listées sans coupure ;
- les titres vides sont masqués ;
- textes et éléments à toucher ont des tailles minimales ;
- un seul bandeau du compte, en haut de toutes les pages, avec le retour à l'espace de révision ;
- le lien de la fiche ouvre le moteur.

Les exercices, leurs corrections et les données sont inchangés.

**Tests et installation :**
- affichage 16/16, avec les tests PERSIST rejoués (24, 18 et 11) ;
- installation au laboratoire de 6 fichiers, après sauvegarde et empreinte V7 (identique après) ;
- vraies routes : pages annexes 25/25, moteur 18/18, REV-COMPTES.08 22/22.

La recette personnelle est à faire.

[Commit INFRA 6dd9224](https://github.com/fanegger-max/mission-bac-francais-infrastructure/commit/6dd922474e79bbbed29fad06d90e681591dbbef1) — [rapport](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/6dd922474e79bbbed29fad06d90e681591dbbef1/documentation/ERGO-02-resultats.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion ni mise en production.**

**Réserve ERGO-02A (en-tête), installée :**
- espace du compte compact dans l'en-tête du moteur : icône, « Progression enregistrée » discret, déconnexion discrète ;
- résultats enregistrés déplacés dans le tableau de bord, en barres colorées avec pourcentages ;
- recettes : affichage 18/18, P5d 25/25, P4 18/18, REV-COMPTES.08 22/22 ; empreinte V7 identique.

**ERGO-02B — Exercices interactifs rattachés aux notions, installé :**
- **Rattachement :** toute notion peut recevoir des exercices complets à l'étape « Je m'entraîne », créée si elle manque.
  - Le nombre d'exercices est variable, et chacun a ses séries : bleue / verte / violette avec étoiles, ou séries sans niveau.
  - Les exercices existants sont conservés.
  - L'élève peut quitter une série et la reprendre.
  - Un même exercice peut être rattaché à plusieurs notions sans copie.
- **Exercices et sources :** déclarations dans `exercices-interactifs/` ; procédure d'ajout pour ChatGPT et Codex dans `exercices-interactifs/LISEZMOI.md` ; contrat additif `contrat-exercice-interactif-v1.json`. Le HTML validé est repris tel quel, dans un cadre isolé.
- **Modifications communes additives :**
  - champs d'affichage et de barème par série ;
  - message de résultat `mbf-exercice/1` par canal privé ;
  - domaine PERSIST `exercises` ;
  - enregistrement V7 des séries publiées (`EXO:<id>`), avec validation serveur du statut, de la version, de la série, du barème et des bornes.

  Le schéma V7 est inchangé.
- **Recalcul des scores :** le serveur ne recalcule pas le score à partir des réponses : `score_verified=false`. Une note dans l'espace enseignant exigera un corrigé et un recalcul côté serveur.
- **Premier essai limité, en aperçu de laboratoire** (non homologué, rien n'est enregistré) :
  - VERS-04 version 2, sur les séries corrigées par Codex (`5076062`), les originaux étant gardés en historique ;
  - VERS-07 ;
  - VERS-08B, rattaché aussi au sonnet.
- **Pas d'intégration massive** des 60 séries avant la validation pédagogique finale.
- **Tests :**
  - émulateur : 23/23, plus les tests existants touchés ;
  - laboratoire, sur les vraies routes : ERGO-02B 19/19, enregistrement V7 20/20, P5d 25/25, P4 18/18, REV-COMPTES.08 22/22 (après une relance sans changement) ;
  - sauvegarde complète ; empreinte V7 identique après chaque recette.
- **Branches :**
  - moteur `ergo/02-finalisation` `b9d5214` ;
  - INFRA `ergo/02b-exercices-interactifs` `06f03b3` ;
  - ressources `ergo/02b-exercices-interactifs` `f2ca088`.

  Aucune fusion.

**Harmonisation graphique des exercices de lexique, installée :**
- **Pages :** `lexique-entrainement` et les trois pages de vocabulaire des œuvres partagent une feuille commune du moteur, `css/lexique-harmonise.css`. L'assemblage n'ajoute que le lien.
- **À l'écran :**
  - vert sauge, mot étudié encadré ;
  - réponses, validations et navigation bien distinctes ;
  - coups de pouce avec ampoule, dans un encadré dépliable ;
  - barre de progression arrondie ;
  - retour aux domaines en haut ;
  - correction avant l'autoévaluation ;
  - mise en page adaptée au téléphone.
- **Inchangés :** contenus, interactions, aides, corrections, barèmes et sauvegarde.
- **Tests :**
  - émulateur : 22 captures avant et 22 après, pages annexes 24/24, affichage 18/18 ;
  - laboratoire : 5 fichiers installés après sauvegarde (fichiers, base, empreinte V7) ; P5d 25/25 ; empreinte V7 identique.
- **Branches :** moteur `ergo/02-finalisation` `4b89ab8` ; INFRA `ergo/02-lexique-harmonise` `fe278dd`. Aucune fusion.

**Recette personnelle :** l'utilisatrice a validé les 17 contrôles d'ERGO-02B et du lexique.

**ERGO-02V — versification intégrée en aperçu, jumeaux séparés (installé) :**
- **Règle permanente de l'enseignante.** Le moteur ne reçoit que le jumeau de révision autonome. Le jumeau de l'espace enseignant est un fichier distinct, jamais servi par le moteur : ni données enseignant, ni bascule, ni mention des jumeaux ou mention technique. Les prototypes réunissant les deux supports restent archivés pour la conception. La règle est consignée à trois endroits :
  - PROTO-09 du protocole de production ;
  - `exercices-interactifs/LISEZMOI.md` ;
  - le contrat additif.

  L'assemblage refuse toute série non conforme.
- **Séparation :** les 30 prototypes donnent 60 jumeaux (`versification/jumeaux/`). Les banques sont copiées à l'identique, les originaux ne sont pas modifiés et le relevé figure dans `separation.json`.
- **Intégration :** dix exercices, VERS-01 à VERS-09 (30 séries), sont rattachés à la versification ; VERS-08B l'est aussi au sonnet.
  - Tous sont **en aperçu** : aucune validation pédagogique finale n'est documentée.
  - Ils passeront en `publie` sur validation de l'enseignante, avec la preuve dans la déclaration.
  - Les anciens exercices des notions sont conservés.
- **Validations manquantes :**
  - validation finale P4 des 30 séries du moteur, puis des 30 séries de l'espace enseignant ;
  - contrôle du corpus P1.
- **Réserves** (relevé de Codex, non réaudité, détaillé dans `versification/jumeaux/LISEZMOI.md`) :
  - le passage *Éviradnus* est réemployé dans le moteur (VERS-07 verte Q6 et VERS-09 verte Q12) ;
  - deux autres passages réemployés ne figurent plus que dans l'espace enseignant ;
  - 14 rapprochements avec l'index ;
  - plusieurs séries sont marquées « à valider » ou « provisoire » par leurs auteurs ;
  - des remarques d'audit portent sur VERS-09.
- **Constats :**
  - VERS-07 bleue compte 6 questions, soit un bilan sur 12, et non 3 questions sur 6 ; le total réel est de 312 questions ;
  - l'original de VERS-09 violette affichait « Série verte ».
- **Tests :**
  - parité des 60 jumeaux avec leurs originaux : 60/60 (Edge isolé ; scores transmis égaux aux scores affichés) ;
  - émulateur 24/24 ;
  - laboratoire : publication seule installée après sauvegarde ; recette 20/20 ; empreinte V7 identique.
- **Branches :** ressources `ergo/02v-versification-jumeaux` `fa4256b` ; INFRA `ergo/02v-versification` `5f73439`. Aucune fusion.

**Suite :** recette personnelle de la versification, puis finalisation ergonomique générale (ERGO-02C à 02F).

[Rapport ERGO-02](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/5f73439721bd57470932f55253f55ca8a24e107a/documentation/ERGO-02-resultats.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion ni mise en production.**

**ERGO-02C à 02F — charte, confort, temps de révision et suivi (installé, reprise autonome) :**
- **02C — charte et confort :**
  - chaque étape prend la couleur de son type de travail : cours en bleu brume, entraînement en vert sauge, mémorisation et citations en lavande, oral et atelier en terracotta ;
  - l'aide au cours et l'écran partagé accompagnent aussi « Je m'entraîne », donc les séries ;
  - le glossaire est consultable à la demande dans chaque série.
- **02D — temps :**
  - durée estimée de chaque étape ;
  - carte « Ma séance » (15 à 60 min), fondée sur les modules existants du moteur ;
  - mémorisation : la valeur prudente et réglable est conservée (au moins 8 min, plus 45 s par question). **La durée cible de l'enseignante reste à fixer.**
- **02E — suivi :**
  - jour de chaque réponse (champ facultatif ; anciens historiques valides) ;
  - révisions espacées à 1, 3, 7, 14 puis 30 jours, avec un bloc « À revoir aujourd'hui » ;
  - dernière révision par notion ;
  - erreurs qui reviennent signalées dans « Mes prochaines missions ».
  - **La question de l'export et de l'import des pages d'œuvres reste ouverte.**
- **02F — harmonisation :** l'entraînement différencié n'efface plus l'en-tête de son étape (défaut antérieur révélé par le test).
- **Tests :**
  - émulateur `ergo-02c-ergonomie` 20/20 ;
  - non-régression ERGO-02A, ERGO-02B 24/24, P5b, moteur PERSIST-01 ;
  - laboratoire, après sauvegarde : cinq fichiers du moteur installés, P5d 25/25, ERGO-02B 20/20, empreinte V7 identique avant et après ;
  - code d'inscription désactivé pendant les recettes, puis renouvelé.
  - Non rejouée : l'ancienne recette REV-COMPTES.08, qui dépend d'un dossier de lot antérieur ; le chemin d'enregistrement des mini-tests n'a pas changé.
- **Branches :** revisions `ergo/02-finalisation` `d4dbab8` ; INFRA `ergo/02c-02f-ergonomie` `c6fa00b`. Aucune fusion.

**En attente de l'enseignante :**
- recette de la versification et validations pédagogiques ;
- recette des lots 02C à 02F ;
- durée cible de mémorisation ;
- question de l'export et de l'import.

[Rapport ERGO-02C à 02F](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/c6fa00b374b946e9aa1257ddbd0fe8c417a8b851/documentation/ERGO-02-resultats.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion.**

**ERGO-03.1 — entrée dans le moteur, accueil, parcours multiples (lots H, A, B ; installé au laboratoire) :**
- **Organisation d'ERGO-03.** État des lieux et maquettes validés. L'ordre :
  - 03.1 : H, A, B ;
  - 03.2 : tableau de bord et données du lexique ;
  - 03.3 : concentration et présentation du lexique ;
  - 03.4 : grammaire ;
  - 03.5 : expression écrite.
- **H — connexion :**
  - après connexion, l'élève arrive directement dans le moteur, et aussi quand il rouvre la page de connexion ;
  - accueil personnalisé avec son pseudonyme ;
  - « Mon compte » est atteint depuis le pseudonyme : mot de passe, suppression, déconnexion ;
  - la déconnexion ramène à la page de connexion, harmonisée avec la charte.
  - L'ancienne page intermédiaire ne subsiste que comme vue technique protégée du laboratoire (`&mbf_technique=1`), pour les recettes. Les résultats GRAM-04, la sécurité, la récupération et la création de compte sont inchangés.
- **A — accueil adaptatif :**
  - salutation selon l'état de l'élève (première connexion, révisions dues, retour) ;
  - « Reprendre là où tu t'es arrêté » ;
  - missions du jour, avec une puce colorée par type ;
  - « Ma séance » pour un parcours ou laissée au moteur ;
  - cartes des parcours ;
  - révision libre.
  - L'en-tête est compacté.
- **B — parcours multiples dans l'état existant du moteur.** Même clé, aucun nouveau stockage, schéma V7 inchangé, résultats partagés par notion.
  - Création, renommage, date objectif, réordonnancement, retrait, archivage et réactivation.
  - États « terminée / en cours / à faire ».
  - Reprise à la dernière notion de chaque parcours.
  - Un lien enseignant crée un parcours à part.
  - La sélection existante est migrée en « Mon parcours ».
- **Tests :**
  - émulateur : ERGO-03.1 26/26 ; non-régression ERGO-02C 20/20, 02A 19/19, 02B 25/25, P5b 25/25, moteur PERSIST-01 11/11, pont 19/19 ;
  - PHP : changement de mot de passe 48, suppression 78, inscription 85 ;
  - laboratoire, après sauvegarde complète : entrée élève 16/16, P5d 25/25, ERGO-02B 20/20, récupération INFRA-04.E 32/32 ;
  - empreinte V7 identique après installation ;
  - code d'inscription désactivé pendant les recettes, puis renouvelé.
- **Procédures communes actualisées :**
  - une recette qui a besoin de l'ancienne page de laboratoire l'ouvre par `/?mbf_fixture_login=1&mbf_technique=1` ;
  - un élève connecté qui ouvre `/?mbf_fixture_login=1` est redirigé vers le moteur ;
  - l'empreinte V7 se calcule avec `php tests/v7-regression-local.php baseline|verify <fichier>`, et non par `wp eval-file`, qui ne lui transmet pas ses arguments.
- **Écart accepté par l'enseignante.** La recette de récupération connecte l'administrateur ; WordPress réécrit alors sa ligne `session_tokens`. La valeur n'est pas restaurée.
  - Seule la comparaison finale de cette recette exclut cette ligne. Les sessions de l'administrateur y sont contrôlées une à une : session de la recette retirée, sessions valides intactes, aucune nouvelle.
  - Le contrôle général V7 est inchangé ; la prochaine installation reprend une empreinte de référence.
  - Règle vérifiée hors laboratoire 6/6 ; la recette sera rejouée à la prochaine installation.
- **Branches :** revisions `ergo/03-1-entree-parcours` `112fa14` ; INFRA `ergo/03-1-entree-parcours` `4a003e9`. Aucune fusion.

[Rapport ERGO-03](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/4a003e9/documentation/ERGO-03-resultats.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion.**

**ERGO-03.1 — clôturé :** recette personnelle validée par l'enseignante le 14 décembre 2026 (accueil, navigation, parcours multiples). Réserve maintenue : la recette technique de récupération sera rejouée au laboratoire avec sa comparaison adaptée.

### ERGO-03.2 — Tableau de bord et recommandations (installé au laboratoire, recette personnelle attendue)

- **Tableau de bord :**
  - cinq indicateurs sous le bandeau, qui servent aussi de filtres ;
  - filtres par domaine et par parcours, hors-parcours compris ;
  - tout le travail de l'élève est pris en compte ;
  - entraînement lexical intégré à « Mes progrès par domaine », données inchangées ;
  - une seule liste de notions, une recommandation par carte, résultats détaillés dépliables ;
  - quatre dimensions distinctes : avancement, réussite, maîtrise, mémorisation.
- **Maîtrise :** toutes les questions réussies au dernier essai, sur au moins deux jours différents ; un seul jour donne « En bonne voie ». Ni nouveau stockage ni changement V7.
- **Recommandations unifiées :** une seule règle sert aux cartes du tableau de bord et aux missions du jour de l'accueil ; « Ma séance » privilégie aussi les révisions dues et les erreurs récurrentes.
- **Contrôles rejoués (composants modifiés seulement) :**
  - émulateur : ERGO-03.2 22/22, ERGO-03.1 26/26, 02A 18/18, 02C 20/20, 02B exercices 25/25 ;
  - recette laboratoire de l'accueil installé : 16/16 ;
  - empreinte V7 conforme après installation et après recette.
- **Laboratoire :** sauvegarde `mbf-laboratoire-sauvegarde-ergo03-2` avant installation ; trois fichiers du moteur remplacés ; code d'inscription désactivé pendant la recette puis renouvelé, communiqué hors dépôt.
- **Branches :** revisions `ergo/03-2-tableau-de-bord` `4aaf5b6` ; INFRA `ergo/03-2-tableau-de-bord` `4f7781c`. Aucune fusion.

[Rapport ERGO-03](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/4f7781c/documentation/ERGO-03-resultats.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion.**

**ERGO-03.2 — recette personnelle :** principe validé ; validation définitive conditionnée aux corrections ERGO-R36 à R48, regroupées dans un seul lot.

### ERGO-03.2 — Corrections R36 à R48 (installées au laboratoire, recette personnelle attendue)

- **Mes progrès par domaine :**
  - tous les domaines du catalogue, calculés automatiquement, avec les totaux du domaine entier ;
  - cartes identiques et cliquables (consultation du domaine sans encombrer le suivi) ;
  - lexique traité comme les autres domaines, ses statistiques dans sa carte et son détail ;
  - rubrique « Mes œuvres » à part.
- **Mes notions et mes prochaines étapes :**
  - suivi personnel seulement (notions commencées, dans un parcours actif ou hors parcours) ;
  - une ligne par parcours pour les notions à découvrir ;
  - cartes compactes, sans double mention, résultats détaillés seulement s'ils existent.
- **Indicateurs :** couleurs pastel rétablies, bordure pour le filtre actif, périmètre de suivi affiché.
- **Nom des parcours :** nom demandé à la création, crayon de renommage, mécanisme unique réutilisé.
- **Constat :** les 18 notions lexicales de la liste étaient enregistrées dans le premier parcours du compte de recette ; aucune donnée modifiée.
- **Contrôles :**
  - émulateur : ERGO-03.2 29/29 (quatre profils d'élève), 03.1 26/26, 02A 18/18, 02C 20/20, 02B exercices 25/25 ;
  - laboratoire : recette de l'accueil 16/16 au second passage (premier passage arrêté sur un délai d'attente, sans erreur de page au second) ;
  - empreinte V7 conforme.
- **Laboratoire :** sauvegarde `mbf-laboratoire-sauvegarde-ergo03-2b` ; trois fichiers du moteur ; code d'inscription renouvelé hors dépôt.
- **Branches :** revisions `ergo/03-2-tableau-de-bord` `6f31c45` ; INFRA `ergo/03-2-tableau-de-bord` `ad9ed50`. Aucune fusion.
- **Réserve ouverte :** recette technique de récupération des comptes au laboratoire.

### ERGO-03.2 — Correction R50 : supprimer un parcours (validée et clôturée le 14 décembre 2026)

- Demande de l'enseignante du 14 décembre 2026, rattachée au lot de corrections ERGO-03.2.
- « Supprimer ce parcours », avec confirmation explicite, pour chaque parcours actif ou archivé.
- Seuls le parcours choisi et son organisation sont effacés. Les résultats, les notions travaillées, la mémorisation, les états de reprise, les trophées et les autres parcours sont conservés.
- Une notion travaillée reste dans le suivi, hors parcours. Le dernier parcours peut être supprimé sans recréation automatique.
- Renommer, Archiver et Supprimer sont distingués.
- Mécanisme existant des parcours et de PERSIST, sans stockage supplémentaire.
- Règle permanente : principes du moteur, section 4.
- **Contrôles :**
  - émulateur : 03.2 38/38, 03.1 26/26, 02B 25/25, 02C 20/20, 02A 18/18 ;
  - laboratoire : entrée 18/18, dont la suppression retrouvée après déconnexion et reconnexion, et exercices 21/21 ;
  - empreinte V7 conforme.
- **Recette personnelle de l'enseignante :** les 11 contrôles personnels sont validés (« Tout fonctionne »). ERGO-R50 est définitivement clôturé dans ERGO-03.2. Les contrôles déjà réussis ne sont pas rejoués.
- **Règle permanente confirmée :** supprimer un parcours ne doit jamais effacer les acquis de l'élève.
- Aucune fusion ni mise en ligne à ce stade.

### Expression écrite (ERGO-R49) — inventaire

- **Produite :** seule « Construire mes phrases » (10 exercices, 80 questions), dont la seule source est la page publique.
- **Annoncées seulement :** les sept autres rubriques.
- **Non retrouvé :** le corpus de 26 phrases.
- **Raccordement :** prévu en ERGO-03.5, par le système de publication d'ERGO-02B, espace enseignant à part.

### Priorité ajoutée — Homologation et enregistrement des exercices interactifs

- **Priorité :** passe avant les futurs développements de personnalisation et de motivation. Mécanisme existant (ERGO-02B/02V), à réutiliser comme procédure permanente.
- **Blocage :** aucune validation pédagogique finale documentée ; les 30 séries VERS sont en aperçu. Aucune homologation sans l'accord explicite de l'enseignante, série par série.
- **Réserves à trancher :** VERS-08B verte et violette, VERS-09 (trois séries), passage *Éviradnus* (VERS-07 verte, VERS-09 verte).
- **Après accord :**
  - publication des séries validées ;
  - résultats intégrés au tableau de bord (réussite aux exercices distincte de la maîtrise), aux indicateurs, aux recommandations et aux trophées ;
  - recette de laboratoire sur une série réellement homologuée (reconnexion, second appareil, bandeau retiré pour elle seule) ;
  - même procédure ensuite pour la grammaire, les figures de style, le roman, le théâtre et les autres domaines.

[Rapport ERGO-03](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/ad9ed50/documentation/ERGO-03-resultats.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion.**

### Homologation de la versification, révision libre (installées au laboratoire, recette personnelle attendue)

- **Règle permanente de l'enseignante : le parcours est facultatif.**
  - Toute notion se révise seule, depuis le catalogue, la recherche, l'accueil ou le tableau de bord, avec toutes les fonctionnalités : cours, vidéos, exercices, mini-tests, mémorisation, reprise, enregistrement, recommandations, trophées.
  - La progression est attachée au compte et à la notion. Les résultats ne sont pas dupliqués entre parcours, et ajouter ou retirer une notion n'efface aucun acquis.
  - Le tableau de bord compte tout le travail, révisions libres comprises.
- **Écart corrigé :** ouvrir une notion hors parcours l'ajoutait au parcours actif, ou créait « Mon parcours ». Le même espace de travail s'ouvre désormais en mode « révision libre », sans parcours, et le catalogue propose « Réviser » sur chaque notion.
- **Homologation (« Séries sans réserve »).**
  - Publiés : VERS-01 à VERS-06 et VERS-08A.
  - En aperçu : VERS-07, VERS-08B, VERS-09.
  - Pour les exercices publiés : enregistrement réel dans le compte, retour après reconnexion et sur un autre appareil, bandeau retiré.
  - Les résultats alimentent le tableau de bord (réussite aux exercices, distincte de la maîtrise), les activités, les recommandations et le trophée « Main à la pâte ».
  - La procédure devient la procédure permanente pour tous les domaines.
- **Contrôles :**
  - émulateur : tableau de bord 32/32, exercices 25/25, 03.1 26/26, 02C 20/20, 02A 18/18 ;
  - laboratoire, après sauvegarde complète : entrée 16/16, exercices 21/21 ;
  - empreinte V7 identique.

[Rapport ERGO-03](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/af0ab49/documentation/ERGO-03-resultats.md) · [Principes permanents du moteur](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/af0ab49/documentation/MOTEUR-principes-permanents.md). **Aucune mise en ligne, aucun accès d'élève réel, aucune fusion.**

**Décisions de l'enseignante (14 décembre 2026) :**
- VERS-07 reste en aperçu jusqu'à la validation de sa série verte, sans modification du contrat commun ;
- les validations de VERS-07, VERS-08B et VERS-09 se terminent dans le chantier versification de l'enseignante ;
- le mécanisme permanent d'homologation et la règle du parcours facultatif sont conservés.

**En attente :** recette personnelle des corrections d'ERGO-03.2, de la révision libre et des exercices homologués.

**Ensuite, dans l'ordre :**
1. ERGO-03.3, selon le programme établi ;
2. intégration et homologation des exercices de grammaire déjà produits, par le même mécanisme et sans les recréer ;
3. raccordement de l'expression écrite.

Aucune modification du contrat commun, aucune fusion ni mise en production publique pour l'instant.

### PROTO-10 — Homologation obligatoire des exercices interactifs (règle permanente, 14 décembre 2026)

La règle est inscrite dans :
- [DEMARRER-ICI](DEMARRER-ICI.md), section 3 (version 6) ;
- le [protocole général](../modeles-pedagogiques/protocole-production-general.md), PROTO-10 ;
- les [principes permanents du moteur](https://github.com/fanegger-max/mission-bac-francais-infrastructure/blob/67a8ad0/documentation/MOTEUR-principes-permanents.md).

Un chantier pédagogique n'est terminé que lorsque ses exercices sont intégrés, homologués et leurs résultats enregistrés.

**Versification : validations encore manquantes (P4 de l'enseignante)**

- **VERS-07** (en aperçu ; bleue et violette validées) :
  - série verte, question 6 : le passage de Hugo, *Éviradnus*, est réemployé dans VERS-09 verte, question 12. Il faut choisir l'exercice qui le garde et faire valider un remplacement pour l'autre ;
  - puis la validation de la série verte.
- **VERS-08B** (en aperçu) :
  - bleue : aucune réserve documentée, mais elle ne figurait pas parmi les séries validées le 14 décembre. Une validation explicite suffit ;
  - verte : marquée « corpus littéraire complet — à valider » par son auteur ;
  - violette : marquée « structures et pièges — à valider » par son auteur ;
  - verte et violette : certaines questions affichent un support schématique, désigné comme « provisoire » dans les prototypes, au lieu des strophes.
- **VERS-09** (en aperçu ; aucune série validée) :
  - bleue : marquée « Aperçu à valider ». Remarques d'audit antérieures : questions 3 et 8 à corriger, question 7 à recontrôler ;
  - verte : marquée « corrections groupées (provisoire) ». Remarques d'audit : questions 3, 8, 9-10 et banque 2. Elle contient aussi le réemploi *Éviradnus* (question 12) ;
  - violette : marquée « corrections groupées (provisoire) ». Son étiquette erronée « Série verte » est corrigée dans les jumeaux ;
  - rien n'indique si les versions archivées (bleue v3, verte v11) règlent ces remarques. Une relecture et une validation explicites sont nécessaires.
- Sources : `versification/jumeaux/LISEZMOI.md` et relevés VERS-INT-01 et VERS-INT-02.

**Exercices déjà produits, hors moteur (inventaire du 14 décembre 2026, d'après les fiches) :**

| Domaine | Ce qui existe | État |
|---|---|---|
| Grammaire (ARCH) | GRAM-002 à 005 et GRAM-04 en trois séries, sur `main` (`variantes/moteur/`) | Prototypes non homologués. Blocages de la fiche ARCH : référence GRAM-04 définitive, barèmes vert et violet, parité. Aucune déclaration au moteur |
| Roman (ROM) | Prototypes ROM-02 | Validation pédagogique en cours (ROM-02.F.9) |
| Théâtre (THEATRE) | Paires TH-03 | Consolidation pédagogique en cours, non validée |
| Figures de style | Lot 01 de figures de construction, en aperçu sur une branche de production | Non validé, non intégré |
| Vocabulaire | Lots Rimbaud 10a à 10e | Servis par le mécanisme du lexique du moteur, hors contrat des exercices interactifs. Le raccordement reste à vérifier au regard de PROTO-10 |
| Expression écrite | « Construire mes phrases » (10 exercices), sur la page publique seulement | Sans source dans les dépôts. Raccordement prévu en ERGO-03.5 |

Ordre déjà fixé par l'enseignante :
1. sa recette personnelle ;
2. ERGO-03.3 ;
3. intégration et homologation de la grammaire déjà produite, sans la recréer ;
4. les autres domaines, à mesure de leurs validations pédagogiques.

### ERGO-03.2 — Correction R51 : harmonisation du catalogue Lexique (14 décembre 2026)

- **Demande :** l'enseignante a demandé le 14 décembre 2026 que le Lexique ait dans le catalogue la même présentation que les autres domaines.
- **Origine de la différence :** le moteur dessinait une interface propre au groupe « Grammaire — Lexique », en dehors du composant commun.
- **Correction :**
  - les cinq familles (formation des mots, relations de sens, sens des mots, relations de forme, analyse lexicale d'un texte) utilisent désormais les groupes communs : mêmes cadres et compteurs, même sélection, même « Réviser », même dépliage, même recherche, même affichage sur téléphone ;
  - une table unique fait correspondre chaque notion à sa famille, pour tous les domaines, actuels et futurs.
- **Conservé :** aucune notion, aucun cours, aucun exercice, aucun mini-test et aucune donnée n'est supprimé.
- **Différence visible :** la case pour sélectionner toute une famille d'un coup disparaît, comme dans les autres domaines.
- **Règle permanente :** principes du moteur, section 5.
- **Contrôle ciblé :** émulateur, 14/14. Installé au laboratoire le 14 décembre 2026 avec AVATAR-07 (voir « État du laboratoire ») ; recette personnelle attendue.
- **Branches :** révisions `ergo/03-homologation-exercices` `3f9965f` ; INFRA `ergo/03-homologation-exercices` `dad6fd4`. Aucune fusion.

## État du laboratoire — version installée (14 décembre 2026, après 16 h 31)

Ce qui est installé au laboratoire correspond exactement à la « Référence unique du moteur » ci-dessous. Installations successives du 14 décembre 2026, chacune faite avec l'accord de l'enseignante, une seule à la fois, après vérification des modifications concurrentes et sauvegarde complète :

| Ordre | Installation | Contenu | Sauvegarde préalable |
|---|---|---|---|
| 1 | AVATAR-07 | moteur `2377c76`, qui contient R52 (Lexique) | `mbf-laboratoire-sauvegarde-avatar07` |
| 2 | ERGO-R53, consolidation | moteur `3daea04`, qui réunit le guide de bienvenue R51 de Codex | `mbf-laboratoire-sauvegarde-r53-consolidation` |
| 3 | REV-COMPTES, identifiant de connexion | INFRA `e8ed2fd`, deux fichiers de l'extension | `mbf-laboratoire-sauvegarde-rev-comptes-identifiant` |
| 4 | AVATAR-07, accès | moteur `0269261` et INFRA `547dc2d` : pastille et bouton « Créer mon avatar » sur l'accueil, carte « Mon avatar » juste sous les indicateurs du tableau de bord ; 4 fichiers | `mbf-laboratoire-sauvegarde-avatar07-acces` |
| 5 | Recette ergonomique, lot 1 | moteur `e8df356` et INFRA `eb135be` : charte des cinq espaces, guide aux cinq couleurs, en-têtes neutres, avatar permanent dans le bandeau (76/52 px, cliquable, toujours visible, actualisé immédiatement, compact en concentration, pages annexes), grand avatar du tableau de bord à 100-120 px ; 7 fichiers | `mbf-laboratoire-sauvegarde-recette-lot1` |

- **Vérification croisée par la session de pilotage :**
  - `0269261` contient bien `3daea04` et ne modifie que 4 fichiers ;
  - `547dc2d` contient bien `e8ed2fd` ;
  - au laboratoire, `index.html`, `css/avatar.css` et `js/avatar/avatar-moteur.js` sont identiques à la branche ;
  - le moteur assemblé contient les changements de `0269261`, ainsi que le guide R51, le Lexique R52 et R50.
- **Contrôles de chaque installation :**
  - empreinte V7 conforme avant et après ;
  - recettes réussies : consolidation 18/18 et 8/8, identifiant 9/9, accès à l'avatar 9/9, lot 1 avatar 10/10 et entrée 18/18. La recette d'entrée du lot 1 est réussie à la relance ; le premier passage avait dépassé le délai au premier chargement ;
  - nettoyage complet après chaque recette.
- **Code d'inscription :** seul le dernier code généré est valable. Il est conservé hors dépôt.
- **Aucune fusion, aucune mise en ligne.**

### Installé, mais en attente de la validation personnelle de l'enseignante

Ces validations se font séparément.

**1. Ergonomie du moteur**
- ERGO-03.2 : tableau de bord et recommandations.
- Corrections ERGO-03.2 R36 à R48.
- Révision libre, avec le parcours facultatif.
- Exercices de versification homologués : VERS-01 à VERS-06 et VERS-08A.
- ERGO-R52 : harmonisation du catalogue Lexique.

R50, le guide ERGO-R51 et la consolidation ERGO-R53 sont validés.

**2. Système d'avatars (AVATAR-07, accès compris)**
- Pastille et bouton « Créer mon avatar » sur l'accueil.
- Carte « Mon avatar » sous les indicateurs du tableau de bord.
- Éditeur en fenêtre, avec la garde-robe.
- Badges AVATAR-03/04 par famille.
- Enregistrement dans le compte, conservé après reconnexion ; retrait de l'avatar ; affichage sur téléphone.
- Badges encore verrouillés, faute de données :
  - « Ça me revient » et « Étoile de mémoire » (rappels à 7 jours) ;
  - « Mots retrouvés » ;
  - oral ;
  - « Construire mes phrases ».

**3. Recette ergonomique, lot 1** (aperçus validés, version installée à valider à l'usage)
- Charte des cinq espaces.
- Guide aux cinq couleurs.
- En-têtes neutres.
- Fiches en bleu ciel, y compris l'atelier de fiche.
- Avatar permanent dans le bandeau et grand avatar du tableau de bord.

**4. Connexion :** la connexion réelle avec le nouveau compte de l'enseignante reste à confirmer.

**Toujours en aperçu, hors validation :** VERS-07, VERS-08B et VERS-09.

**Réserve ouverte :** recette technique de récupération des comptes au laboratoire.

## ALERTE du 14 décembre 2026 — guide de bienvenue écrasé au laboratoire

- **Ce qui s'est passé :** Codex avait installé au laboratoire, vers 10 h 41, le guide de bienvenue (`ergo/r51-guide`, `c362eb8`). L'installation d'AVATAR-07, à 11 h, a utilisé un moteur construit sans ce guide, et l'a donc écrasé.
- **Le reste est intact :**
  - seuls trois fichiers du moteur diffèrent de la sauvegarde `mbf-laboratoire-sauvegarde-avatar07`, et six fichiers d'AVATAR-07 sont ajoutés ;
  - les autres fichiers des extensions et les données des comptes sont identiques.
- **Mesures prises :**
  - installations suspendues ;
  - aucune sauvegarde restaurée et aucune donnée modifiée ;
  - version consolidée préparée (voir « Référence unique du moteur ») et testée dans l'émulateur :

| Test | Résultat |
|---|---|
| Guide de bienvenue | 10/10 |
| AVATAR-07 | 16/16 |
| Catalogue Lexique | 14/14 |
| Exercices 02B | réussi |
| Tableau de bord 03.2 | arrêté à 26/38 |

- **Tableau de bord 03.2 :** l'arrêt s'explique par le retrait volontaire, par le guide de Codex, du bouton « Créer mon premier parcours » de l'accueil. Ce choix est à confirmer par l'enseignante avant d'adapter le test.
- **En attente :** l'accord de l'enseignante pour installer la référence unique au laboratoire, avec une sauvegarde préalable.

## ERGO-R53 — Consolidation Claude et Codex installée au laboratoire (14 décembre 2026)

- **Validation de l'enseignante :**
  - version consolidée validée ;
  - cinq cadres du guide conformes : Séances, Missions, Tableau de bord, Fiches de mémorisation, Trophées. Il n'y a pas de sixième cadre, car fiches et mémorisation sont fusionnées volontairement ;
  - ancien bouton « Créer mon premier parcours » remplacé par les deux choix du guide.
- **Contrôles adaptés et terminés dans l'émulateur :**

| Contrôle | Résultat |
|---|---|
| Tableau de bord 03.2 | 38/38 |
| Entrée 03.1, relancé car il attendait l'ancien bouton | 26/26 |
| Guide de bienvenue | 10/10 |
| AVATAR-07 | 16/16 |
| Lexique R52 | 14/14 |
| Exercices 02B | réussi |

- **Installation au laboratoire :**
  - vérification préalable : aucune modification concurrente ;
  - code d'inscription désactivé ;
  - sauvegarde complète `mbf-laboratoire-sauvegarde-r53-consolidation` ;
  - deux fichiers installés : `index.html` et le moteur.
- **Contrôles au laboratoire :**

| Contrôle | Résultat |
|---|---|
| Empreinte V7, après l'installation et après les recettes | conforme ; comptes et données inchangés |
| Recette d'entrée, par le guide, avec la suppression d'un parcours après reconnexion | 18/18 |
| Recette AVATAR-07 | 8/8 |

- **Nettoyage :** complet. Le nouveau code d'inscription est conservé hors dépôt.
- **Laboratoire actuel :** il correspond exactement à la référence unique ci-dessus. La section « État du laboratoire » plus haut décrit l'installation précédente.

**Installé, en attente de la validation personnelle de l'enseignante :**
1. **Ergonomie du moteur :**
   - ERGO-03.2, tableau de bord et recommandations ;
   - corrections R36 à R48 ;
   - révision libre ;
   - exercices de versification homologués ;
   - ERGO-R52, Lexique.

   Le guide ERGO-R51 et la consolidation ERGO-R53 sont validés.
2. **Système d'avatars :** AVATAR-07.

**Toujours ouvert :**
- connexion avec le nouveau compte de l'enseignante : diagnostiquée, ce n'est pas une régression. Le préfixe `mbf_test_` a été tapé dans le choix d'identifiant et s'est donc retrouvé doublé ; le compte est intact. La correction (branche INFRA `rev-comptes/identifiant-connexion`, `e8ed2fd`) a été installée au laboratoire après accord, vérification des modifications concurrentes et sauvegarde complète `mbf-laboratoire-sauvegarde-rev-comptes-identifiant`. La recette réussit à 9/9 et l'empreinte V7 est conforme. Le compte est joignable par l'identifiant tapé à l'inscription comme par l'identifiant complet. La connexion réelle reste à confirmer par l'enseignante ;
- réserve sur la récupération des comptes ;
- VERS-07, VERS-08B et VERS-09 en aperçu.

**Aucune fusion vers les branches de production et aucune mise en ligne.**

## FICHE-02F — Anomalie d'impression en production, correction prête (15 décembre 2026)

- **Constat :** une fiche à peine commencée s'imprimait sur 10 pages dans l'outil public (`bb2f581`). Les corrections de Codex y étaient bien présentes, mais leur calcul de débordement était faux pour tout texte avec retours à la ligne automatiques.
- **Correction :** branche `fiche-02/impression-critique` `b77f073` du dépôt des révisions, issue de `main`. Le cas réel tient sur une page A4 paysage en 11 pt.
- **Contrôles :** cas réels 36/36, banc Codex 30/30, fiches enregistrées 4/4, import 20/20 ; PDF Edge, Chrome et Firefox contrôlés.
- **Non vérifiés :** Microsoft Print to PDF et impression physique.
- **Laboratoire :** non modifié. Il a le même défaut, car ses pages annexes sont épinglées sur `bb2f581`.
- **En attente :** essai puis accord explicite de l'enseignante avant publication. Détail : [FICHE-02](chantiers/FICHE-02.md).

**Aucune fusion, aucune mise en ligne.**

### FICHE-02F — Publiée (15 décembre 2026)

- **Accord explicite de l'enseignante**, puis `main` du dépôt des révisions avancé de `bb2f581` à `b77f073`. Cette section remplace la mention « en attente » ci-dessus.
- **Contrôle en ligne :** fichiers servis identiques à la correction ; PDF Edge et Chrome générés depuis l'adresse publique (1, 2, 2 et 9 pages attendues et obtenues).
- **Retour arrière :** rétablir les trois fichiers de l'outil depuis `bb2f581`.
- **Reste à faire :** impression physique par l'enseignante ; laboratoire à réépingler de `bb2f581` sur `b77f073`, selon la procédure commune. Le nouveau moteur n'est ni fusionné ni mis en ligne.

### FICHE-02F — Installée au laboratoire (15 décembre 2026)

- **Accord explicite de l'enseignante.** INFRA `e572fe3`, moteur inchangé `e8df356` ; 3 fichiers installés. Le laboratoire et le site public ont maintenant la même impression.
- **Sauvegarde :** `mbf-laboratoire-sauvegarde-fiche02f`. **Empreinte V7 :** conforme.
- **Recettes :** impression depuis un compte élève 11/11 ; pages annexes P5d 24/25. L'écart concerne un lien vers le lexique attendu sur l'accueil et déplacé par ERGO-03.2 : test à adapter.
- **Reste à faire :** impression physique et Microsoft Print to PDF, par l'enseignante.

### CLASSE-01 — Décisions des 17 et 18 décembre 2026

- **17 décembre :** essai avec une classe de 33 élèves du 4 au 18 janvier 2027, sur l'hébergement actuel, sans dépense. Suivi individualisé maintenu (pseudonymes, accès limité aux élèves rattachés). Cinq lots, chacun suivi d'une validation. Remise et correction des copies reportées après le 18 janvier.
- **18 décembre :** lot 1 validé avec réserves (hébergement réel, environnements non essayés). Correctif autorisé et réalisé : signe % conservé, mini-tests simultanés enregistrés sans perte ni doublon. PHP 8.4.29 essayé à part, sans changer le laboratoire.
- **18 décembre :** branches `classe/01-protections` (`bd5fe61`) et `classe/01-correctif-enregistrement` (`9ad45e2`) envoyées sur GitHub, dépôt infrastructure. Aucune fusion dans `main`.
- **18 décembre :** charte graphique commune intégrée à `main` du dépôt de pilotage (`811254a`, puis `93dd196` pour le lien dans DEMARRER-ICI).
- **18 décembre :** lot 2 (classes) réalisé hors ligne sur `classe/02-rattachement`, en attente de validation. Laboratoire et site réel inchangés.
- **18 décembre :** lot 2 validé après consultation des aperçus. Branche `classe/02-rattachement` (`e6e331f`) envoyée sur GitHub, sans fusion ; elle contient aussi les documents des lots précédents. Réserves inscrites : hébergement réel ; vrais téléphones et autres navigateurs ; contrôle REV-COMPTES sur véritable base MySQL, non rejoué ; création du code d'inscription depuis une interface sécurisée ; suppression ou clôture d'une classe.
- **18 décembre :** lot 3 (suivi pédagogique) réalisé hors ligne sur `classe/03-suivi` (`c7566be`, non envoyé), en attente de validation. Lecture seule des résultats du moteur ; aucune correspondance encore déclarée avec le référentiel central.
- **19 décembre :** lot 3 validé. Branche `classe/03-suivi` (`a88d12f`) envoyée sur GitHub, sans fusion ; elle contient les documents des lots 1 à 3. Correspondances avec le référentiel central toujours à déclarer.
- **19 décembre — décision d'architecture, exigence permanente :** séparation stricte du moteur de révision personnel et de l'espace classe, avec un compte et une connexion uniques. L'enseignant n'a accès, ni directement ni par déduction, à aucune donnée des révisions autonomes ; tableaux de bord et indicateurs sont calculés uniquement à partir des activités attribuées. Séparation garantie côté serveur. Remplace la décision du 17 décembre sur les résultats autonomes. Conséquences : lot 3 à corriger (il lit les révisions autonomes ; branche `classe/03-suivi` à ne pas installer en l'état), ébauche du lot 4 suspendue. Analyse et plan présentés (`classe/separation-espaces`, `1050e34`, dépôt infrastructure, local) ; `AGENTS.md` mis à jour.
- **19 décembre — décisions de mise en œuvre et lot 3 bis :** analyse validée ; branche d'analyse `classe/separation-espaces` envoyée sur GitHub. Lecteur de classe indépendant réutilisant composants, catalogue, barèmes et corrections ; scores autocorrigés des exercices = indicateurs formatifs ; retrait distinct de la suppression (accès coupé, résultats de classe conservés sans accès, jamais transmis à une autre classe, effacés après une durée à fixer) ; tables propres à l'espace classe ; jumeaux et niveaux conservés ; ressources personnelles, de classe ou communes. Identité : un seul identifiant et un seul mot de passe, code de classe pour le seul rattachement. Lot 3 bis réalisé (branche locale `classe/03bis-separation`) et présenté pour validation ; écart signalé à INDEX : 47 phrases marquées « espace enseignant » seulement figurent déjà dans le catalogue des mini-tests du moteur personnel.
- **19 décembre — lot 3 bis validé :** branche `classe/03bis-separation` envoyée sur GitHub, sans fusion. Conservation de 30 jours après retrait retenue provisoirement pour janvier. Catalogue et index non modifiés ; inventaire des écarts dans `inventaires/CLASSE-01-inventaire-ecarts-index.md` pour le chantier du référentiel central. Lot complémentaire obligatoire avant janvier : pseudonymes automatiques MBF-000, distinct du lot 4. Lien « Accueil » reporté dans le pont versionné sur une branche dédiée. Lot 4 révisé lancé.
- **19 décembre — lot 4 révisé réalisé :** travaux de classe (attribution à la classe, à un groupe ou à des élèves, différenciation bleu, vert et violet, proposition depuis le diagnostic, lecteur propre à l'espace classe pour les mini-tests et les exercices interactifs, suivi des travaux). Branche locale `classe/04-revise`, non envoyée ni fusionnée. Arrêt pour validation pédagogique, ergonomique et technique.

- **19 décembre — lot 4 : principe architectural validé, validation pédagogique et ergonomique suspendue à l'examen des aperçus.** Branches `classe/04-revise` (`c2a3a9e`) et `classe/03bis-lien-accueil` (`baf2f73`) envoyées sur GitHub, sans fusion ni installation. Décisions : pas de référentiel parallèle, de codes de compétences, de niveaux ni de correspondances entre jumeaux sans validation pédagogique (référentiel MBF V5.6-B en préparation ; dix lots préparatoires validés ; migration du classeur non commencée ; fiches de livraison normalisées pour les nouveaux exercices) ; une notion sans contenus réellement différenciés n'est pas présentée en trois niveaux, son attribution simple reste possible ; séries interactives = indicateurs de travail, pas des notes ; indépendance des deux espaces exigence absolue, y compris futures fonctionnalités, diagnostics, statistiques et exports ; mutations rejouées sur la version finale exacte. Lot 5 non engagé avant la validation définitive du lot 4.
- **19 décembre — lot 4 validé définitivement** (pédagogie et ergonomie), après examen des six parcours d'aperçu. Version `c2a3a9e` sur `classe/04-revise`, non fusionnée, non installée. Lot suivant : pseudonymes MBF-000, obligatoire avant janvier ; lot 5 non engagé.
- **19 décembre — lot MBF-000 (pseudonymes automatiques) réalisé, à valider.** Branche `classe/mbf-000-pseudonymes` de l'infrastructure, non fusionnée, non installée. Choix : numéro tiré au hasard, table propre au compte, aucune donnée nominative, comptes existants pourvus sans perte, numéro retiré à la suppression. Limites : une restauration de sauvegarde faite avant une suppression peut libérer le numéro supprimé ; une sauvegarde antérieure à l'installation n'est plus restaurable ; l'extension PHP sodium est à confirmer sur l'hébergement réel (lot 5).
- **19 décembre — lot MBF-000 validé**, version `5434777` sur `classe/mbf-000-pseudonymes`, non fusionnée, non installée. Lot 5 non engagé.
- **19 décembre — lot 5 validé techniquement**, sous réserve de la consultation des aperçus et de la recette utilisateur. Version `06d45e1` (`classe/05-recette`, infrastructure) = référence technique validée ; non fusionnée, non installée, inscriptions fermées. Réserves R-06 (hébergement réel) et R-07 (périmètre de l'accord du proviseur) inscrites.
- **19 décembre — chantier REF-COMP ouvert** (migration du référentiel général V5.5-B vers V5.6-B et raccordement à l'espace enseignant ; fiche `chantiers/REF-COMP.md`). Seul MIG.01 (audit en lecture seule, sauvegarde immuable, plan) est autorisé. Classeur de référence non modifié ; aucune intégration de ressources, aucun développement, aucune fusion, installation ni dépense.
- **20 décembre — REF-COMP : MIG.03 validé sous réserve, MIG.04 réalisé, à valider ; chantier PUB-01 inscrit** (séparation des publications du moteur personnel et de l'espace classe ; fiche `chantiers/PUB-01.md`). Constat : un seul fichier de publication des exercices, transmis à tout élève connecté, empêche toute ressource réservée à la classe. Aucune ressource réservée n'est exposée aujourd'hui, faute d'en avoir. Analyse seule ; aucun développement, aucune modification de `06d45e1`, aucune intégration, fusion ni installation.
- **20 décembre — réorientation : priorité à l'hébergement réel.** MIG.04 validé techniquement, REF-COMP mis en attente (MIG.05 et MIG.06 non engagés). Principe architectural de PUB-01 validé, développement non autorisé. Chantier HEB-01 ouvert (fiche `chantiers/HEB-01.md`) : audit en lecture seule réalisé ; aucune correction indispensable avant des tests à comptes fictifs ; installation, ouverture et fusion soumises à accord explicite. Règles permanentes ajoutées : production indépendante avec importation normalisée (anticipée, non développée) ; diversité et unicité des corpus avec contrôle des doublons.
- **20 décembre — HEB-02 réalisé** (préparation de l'installation, sur l'ordinateur seulement) : paquet de `06d45e1` identique à celui du lot 5 ; répétition complète de l'installation à l'adresse exacte, 88 contrôles sur 88 ; mode fermé vérifié côté serveur ; fiches d'installation, de sauvegarde et de retour arrière, protocole 33 élèves et guide de recette rédigés hors dépôt public. Constat H-02 (suppression native d'un compte élève incomplète) ajouté aux conditions avant les élèves réels. R-07 maintenue. Aucune installation, fusion ni ouverture.
- **20 décembre — HEB-02 validé ; HEB-03 autorisé** (copie complète du site réel en lecture seule et preuve de restauration locale ; aucune installation de MBF ; SSH activé temporairement avec l'accord de l'enseignante, désactivé ensuite ; aucune dépense ni changement de formule). Chronologie vérifiée : MBF-000 (`5434777`, `1dbaa88`) précède `06d45e1` en ligne directe ; tous les lots validés y sont inclus ; l'ébauche suspendue du lot 4 en est exclue. Réserve R-09 inscrite (suppression administrative complète, prérequis avant les élèves réels). Séance du 18 janvier : le scénario de HEB-02 est provisoire ; l'enseignante prépare MBF-DISS-01, atelier de dissertation différencié sur Fontenelle (activités interactives, écrit, corrections enseignantes, remédiation), qui n'est pas encore un chantier technique. A-02, R-06, R-07 et R-08 maintenues.
- **20 décembre — HEB-03 réalisé** (copie complète du site réel en lecture seule et preuve de restauration locale isolée ; SSH activé puis désactivé par l'enseignante ; aucune installation, aucune écriture sur le site). Copie vérifiée : base de 13 tables (comptes de lignes identiques avant, pendant et après), 776 fichiers et 250 fichiers du thème identiques aux empreintes du serveur. Restauration : lignes identiques octet pour octet, accents conservés, 127 pages publiques en statut 200 sans erreur PHP, textes identiques à 95 % ou plus (86 mot pour mot), médias complets, exercices MBF fonctionnels, thème Assembler actif ; isolement prouvé (aucune requête sortante, aucun courriel). Écarts expliqués par l'absence des composants de WordPress.com (partage, référencement, statistiques de Jetpack). Correction importante : la base doit être copiée en latin1, sans conversion. Résultats détaillés hors dépôt public. En attente de la validation finale de l'enseignante ; HEB-04 non engagé. Réserves A-02, R-06, R-07, R-08 et R-09 maintenues.
- **20 décembre — HEB-03 validé ; plan de HEB-04 préparé** (installation non autorisée). Suppressions autorisées et faites : première copie défectueuse et environnement temporaire de restauration ; sauvegarde valide conservée intacte. Plan de HEB-04 : copie complète juste avant, installation de 06d45e1 avec l'espace fermé, recette complète des deux espaces sur l'hébergement réel avec des comptes fictifs, retour arrière. Avant les essais privés avec un vrai compte d'élève : lot R-09, mise à jour du site, désactivation de « Laboratoire technique », suppression des comptes fictifs, décisions de l'enseignante sur A-02 et R-07. Réserves A-02, R-06, R-07, R-08 et R-09 maintenues.
- **20 décembre — plan HEB-04 validé dans son principe et son périmètre ; questions de l'enseignante traitées.** R-09 estimé à environ 2 jours : la suppression complète existe déjà pour l'élève, il manque la porte d'entrée administrative et la fermeture des chemins de retour du compte. Recommandation révisée : R-09 d'abord, puis une seule installation consolidée, précédée d'un pré-contrôle en lecture seule. Conditions de levée des réserves précisées pour chaque étape. SEC-01 ouvert (fichiers de laboratoire hérités dans les dossiers synchronisés, sans action). Installation non autorisée ; réserves A-02, R-06, R-07, R-08 et R-09 maintenues.
- **20 décembre — scénario B validé ; R-09 développé et recetté, en attente de validation.** Pré-contrôle en lecture seule du 21 décembre préparé. R-09 sur une branche dédiée, sans modifier la référence validée : suppression administrative complète dans les deux espaces, chemins de suppression de WordPress fermés pour les élèves, registre minimal écrit dans la transaction, conservé sans limite et emporté chiffré par les sauvegardes, rejeu après restauration complète. Recette sur la version finale exacte (quatre configurations) : R-09 80/80, lots antérieurs réussis sauf un contrôle du lot 1 dont l'écart est expliqué et voulu (lot 1 seul 89/89), mutations toutes détectées (42/42), contrôle statique 189/189. Rien d'installé ni de fusionné ; réserves maintenues, R-09 levée seulement après validation ; SEC-01 distinct.
- **20 décembre — R-09 validé techniquement sous réserves (pas l'accord 2) ; précisions remises ; branche mise à l'abri sans fusion.** Revenir à la version validée du lot 5 après une suppression R-09 est incompatible avec la protection des comptes supprimés : retour arrière de secours proposé (fermer, sauvegarder, désactiver). Bloquants proposés avant l'accord 2 : documentation, décision sur la conservation des sauvegardes, essai local du retour arrière de secours.
- **20 décembre — décision transversale : durée de l'expérimentation MBF.** Première phase du 4 au 18 janvier 2027 avec la classe de première ; inspection du 18 janvier et bilan de fin janvier = étapes intermédiaires, pas des clôtures ; poursuite possible jusqu'à la fin de l'année scolaire 2026-2027 si les résultats sont satisfaisants, dans le cadre institutionnel et RGPD applicable ; bilan global en fin d'année. Aucune suppression automatique des comptes, résultats ou parcours au 31 janvier ni à aucune date ; aucune date d'expiration technique ; continuité des parcours sur plusieurs mois ; rotation des sauvegardes indépendante du calendrier pédagogique ; durée du registre des suppressions liée aux copies susceptibles de réintroduire des comptes supprimés. S'applique à tous les chantiers (infrastructure, moteur, espace enseignant).
- **20 décembre — HEB-01 : travaux bloquants avant l'accord 2 réalisés.** Conservation des sauvegardes MBF validée provisoirement (cinq copies, 30 jours, deux supports, chiffrement, sauvegarde après chaque suppression, rotation régulière). Retour arrière de secours essayé en local : 33/33. Incompatibilité du retour à la version du lot 5 après une suppression démontrée. Procédure en version 4. Réserve bloquante avant les élèves réels : garantie de fermeture après une restauration complète par l'hébergeur (solutions présentées, non développées). Purge après cinq mois d'inactivité : ultérieure. Accord 2 non donné ; SEC-01 distinct.
- **21 décembre — HEB-01 : R-10 développé et recetté, en attente de validation.** Après une restauration complète par l'hébergeur (écart de temps de plus de trois heures), l'espace élèves se ferme et se verrouille automatiquement. Pour lever le verrou, il faut rejouer la dernière sauvegarde MBF, sans conflit nouveau de pseudonyme ; l'espace reste fermé jusqu'à la décision de l'enseignante. Résultats : R-10 51/51 sur quatre configurations, mutations 14/14, non-régression réussie (écart connu du lot 1 maintenu). À vérifier sur l'hébergement : tâches programmées horaires, mémoire PHP. Branche sans fusion ; accord 2 non donné ; aucune installation.
- **21 décembre — HEB-01 : R-10 validé par l'enseignante.** Sans fusion ni installation ; accord 2 non donné. Restent à vérifier sur l'hébergement : tâches programmées horaires, mémoire PHP.
- **21 décembre — HEB-01 : pré-contrôle de l'hébergement fait (lecture seule, SSH désactivé ensuite et vérifié).** Rien ne bloque l'installation : adresse conforme, production, sodium, transactions, mémoire PHP 512 Mo, tâches programmées lancées par l'hébergeur. Point nouveau : cache d'objets externe, à éprouver par un essai de fermeture pendant la recette à comptes fictifs. Accord 2 non donné.
- **21 décembre — HEB-01 : pré-contrôle validé par l'enseignante.** Accord 2 non donné.
- **21 décembre — HEB-01 : accord 2 donné ; installation interrompue avant l'activation, retrait fait, site inchangé.** La base de l'hébergement fonctionne en latin1, alors que MBF exige utf8mb4. Correctif proposé : tables MBF en latin1, comme WordPress (textes préservés octet pour octet, vérifié en local), et colonnes de texte élargies. Développement soumis à autorisation.
- **21 décembre — HEB-01 : correctif R-11 (encodage latin1) autorisé et développé, à valider.** Branche infra non fusionnée, sans installation. Non-régression identique à R-10 sur six configurations dont deux en latin1 ; mutations 71/71 ; répétition d'installation en latin1 90/90. Avant une nouvelle tentative de 4-A : validation de R-11, nouvelle copie complète du site, confirmation de l'enseignante.
- **21 décembre — HEB-01 : R-11 validé par l'enseignante et choisi pour l'installation ; reprise de 4-A autorisée (accord 2), nouvelle copie complète d'abord, espace fermé.** 4-B : accord séparé.
- **21 décembre — HEB-01 : 4-A réalisé, R-11 installé sur le site réel, espace élèves fermé.** Copie vérifiée avant ; pages publiques inchangées ; routes MBF fermées ; sauvegarde MBF faite ; SSH désactivé. 4-B (comptes fictifs) : accord séparé.
- **21 décembre — HEB-01 : 4-A validé ; accord 4-B donné** (comptes fictifs seulement, sans élève réel ni inscription publique ; refermer à l'issue).
- **21 décembre — HEB-01 : 4-B réalisé avec comptes fictifs, espaces refermés, validation attendue.** Aucun défaut de MBF constaté ; cache de l'hébergeur à vider avant toute vraie ouverture ; plusieurs points non vérifiés, R-06 levée en partie.
- **21 décembre — HEB-01 : 4-B validé**, points non vérifiés maintenus en réserve ; espaces fermés, nouvelle ouverture soumise à accord.
- **21 décembre — HEB-01 : accord pour une seconde séance** (comptes fictifs seulement, désactivation et réactivation de l'extension comprises ; refermer à l'issue).
- **21 décembre — HEB-01 : seconde séance réalisée, espaces refermés, validation attendue.** Défaut D-01 du moteur personnel (mini-test impossible à refaire après rechargement), bloquant avant tout élève réel ; correction R-12 proposée, non engagée.
- **21 décembre — HEB-01 : bilan de la seconde séance validé, R-12 autorisé puis développé, validation attendue.** Correction de D-01 testée en local ; aucune installation ni fusion.
- **21 décembre — HEB-01 : R-12 validé.** Installation sur le site réel soumise à un accord séparé.
- **22 décembre — HEB-01 : guide d'installation de R-12 et recette ciblée prêts, répétés en local.** Rien n'est installé ni ouvert ; accords attendus.
- **22 décembre — HEB-01 : installation de R-12 et recette ciblée autorisées** (comptes fictifs seulement, deux ouvertures refermées).
- **22 décembre — HEB-01 : R-12 installé, espace fermé.** Recette ciblée avec comptes fictifs à faire.
- **22 décembre — HEB-01 : recette ciblée de R-12 faite, espace refermé.** Un point sur la coupure de connexion et la partie du lendemain restent à vérifier.
- **22 décembre — PROF-UI-01 : lot A (cadre et navigation de la V55) développé hors ligne, présentation acceptée.** Ni installé, ni fusionné.
- **22 décembre — PROF-UI-01 : lot B (tableau de bord, suivi, prénoms gardés dans le navigateur) développé et testé hors ligne.** En attente de validation ; ni installé, ni fusionné. Lots C à G non autorisés.
- **23 décembre — ERGO-ENS : lots 1 et 2 (groupes, destinataires, attribution en quatre étapes, aperçu, duplication) développés et testés hors ligne.** Ils répondent hors ligne à E-01, E-02 et E-04 ; pour E-03, un envoi répété ne crée plus de second travail pendant dix minutes. Ni installés, ni fusionnés.
- **23 décembre — ERGO-ENS-02 et ERGO-ELEVE-01 : bordereau de recette reçu et archivé.** Groupes et sélection des élèves validés ergonomiquement ; quatre étapes validées dans leur principe. Confrontation à l'existant faite, plan proposé, aucun développement engagé. Fiche : [ERGO-ENS](chantiers/ERGO-ENS.md).
- **23 décembre — ERGO-ENS : lots 2 bis et Élève 1 autorisés, puis développés hors ligne.** Reprise d'une activité interrompue comprise. En attente de validation ; ni installés, ni fusionnés.
- **23 décembre — ERGO-ENS : lot 3, banque de ressources et parcours autorisés hors ligne.** Première version développée, essais en cours. Sept décisions pédagogiques attendues ; ni installation, ni fusion, ni publication.
- **23 décembre — ERGO-ENS : sept décisions validées, puis développées hors ligne (lot F).** L'avatar commun reste un chantier séparé. Règle de priorité validée le même jour : la première limite atteinte l'emporte, la marge ne dépasse jamais l'échéance. Ni installation, ni fusion, ni publication. Fiche : [ERGO-ENS](chantiers/ERGO-ENS.md).
- **23 décembre — HEB-01 : partie C de R-12 conforme, espace refermé.** La recette ciblée de R-12 est complète. Comptes réels toujours non ouverts.

## Anomalies et risques ouverts

| N° | Date | Chantier | Anomalie ou risque | Constat | Suite prévue |
|---|---|---|---|---|---|
| A-01 | 19 décembre 2026 | CLASSE-01 (sauvegarde du lot 1) | Consommation mémoire de la sauvegarde chiffrée | Sauvegarde produite en une seule requête : tout le contenu est chargé, compressé, chiffré puis relu en mémoire. Sur la base d'essai gonflée par les campagnes (2 536 comptes fictifs, 31 000 reçus, environ 14 Mo), la limite de 256 Mo a été dépassée une fois en PHP 8.2 (sauvegarde refusée, aucune donnée perdue), puis le second passage a réussi. Sans effet attendu pour 33 élèves sur deux semaines, mais la marge diminue avec les données. | Lot 5 : mesure sur l'hébergement réel (mémoire et durée) ; étude d'une sauvegarde par lots ou en flux. |
| A-02 | 20 décembre 2026 | PUB-01 (constat REF-COMP MIG.04) | Aperçus non homologués transmis à tous les élèves connectés | Les exercices au statut « aperçu » figurent dans le fichier de publication installé ; l'interface ne les affiche qu'au laboratoire, mais le fichier est transmis à tout élève connecté (masquage graphique). | Lot PUB-01 : retirer les aperçus de la publication installée sur le site. |
| A-03 | 23 décembre 2026 | ERGO-ELEVE-01 (espace classe) | Réponses perdues dans une activité interrompue | Un mini-test ou un exercice non terminé n'est pas enregistré. Il reste ouvert une heure au maximum ; ensuite, le résultat est refusé et l'élève doit recommencer. | Corrigé hors ligne le 23 décembre 2026 (reprise de l'activité). Reste ouvert jusqu'à l'installation autorisée. |

## Réserves à lever avant la mise en production

| N° | Date | Chantier | Réserve | Constat | Suite prévue |
|---|---|---|---|---|---|
| R-01 | 19 décembre 2026 | CLASSE-01, lot MBF-000 (réserve à la validation) | Non-réattribution des pseudonymes après restauration d'une sauvegarde | Une restauration faite avec une copie antérieure à une suppression, ou à des inscriptions plus récentes, peut rendre libres les numéros correspondants. | Lot 5 : restauration qui ne rend jamais un numéro déjà utilisé ; retrait des pseudonymes qui garde les numéros. À traiter avant la mise en production. |
| R-02 | 19 décembre 2026 | CLASSE-01, lot MBF-000 | Sauvegardes et restaurations pendant la migration vers MBF-000 | Une copie faite avant l'installation des pseudonymes n'est plus restaurable (tables différentes). | Lot 5 : restauration d'une copie antérieure sans perdre les pseudonymes, ou procédure qui l'évite. À traiter avant la mise en production. |
| R-03 | 19 décembre 2026 | CLASSE-01, lot MBF-000 | Extension PHP sodium sur l'hébergement réel | Nécessaire au code temporaire de récupération ; absente du PHP d'essai au départ. | Lot 5 : contrôle automatique avant l'ouverture, puis vérification sur l'hébergement réel lors de l'installation. |
| R-04 | 19 décembre 2026 | CLASSE-01, lot MBF-000 | Énumération des pseudonymes et connexions abusives | Les pseudonymes sont dans une plage connue ; le message d'erreur est le même, mais un compte inconnu pourrait répondre plus vite. | Lot 5 : temps de réponse égalisé, limites par compte et par source vérifiées, documentation. À traiter avant la mise en production. |
| R-05 | 19 décembre 2026 | CLASSE-01, lot MBF-000 | Correspondance entre pseudonymes et identités réelles | Tenue par l'enseignante hors du site ; aucune consigne écrite. | Lot 5 : consigne de conservation sécurisée, hors du site, et d'effacement en fin d'expérimentation. |
| R-06 | 19 décembre 2026 | CLASSE-01, lot 5 (réserves maintenues à la validation) | Hébergement réel et conditions d'ouverture | Recette faite hors ligne seulement. Restent à constater sur l'hébergement réel : extension sodium ; sauvegarde intégrale et restauration démontrées, mémoire de la sauvegarde (A-01) ; pages privées jamais gardées en cache ; adresse attribuée à chaque élève derrière le relais de l'hébergeur et limite par adresse avec l'adresse partagée du lycée ; connexions simultanées de la classe ; double authentification de l'enseignante ; SSH temporaire ; extension « Laboratoire technique » ; protections, coupure rapide et reprise ; recette utilisateur sur ordinateur et téléphone. | Contrôles de `CLASSE-01-procedure-site.md` et conditions de la section 12 du plan d'ouverture, lors de l'installation (accord 2) puis avant l'ouverture (accord 3). |
| R-07 | 19 décembre 2026 | CLASSE-01, lot 5 | Périmètre de l'accord du proviseur | Accord écrit obtenu pour l'expérimentation. Il faut vérifier qu'il couvre les modalités précises du traitement des données (pseudonymes, données conservées, durée, hébergement, accès de l'enseignante, effacement). | À vérifier par l'enseignante avec l'établissement avant l'ouverture. |
| R-08 | 20 décembre 2026 | CLASSE-01 et PUB-01 (constat REF-COMP MIG.04) | Réponses des mini-tests attribués en classe lisibles à l'avance | Les mini-tests de classe reprennent les questions du catalogue commun, qui contient les bonnes réponses et qui est transmis à tout élève connecté. Le score est recalculé par le serveur, mais le corrigé n'est pas protégé. Aucune fuite entre les deux espaces. | **Décision du 20 décembre :** ces mini-tests ne servent que dans une démarche formative, jamais comme évaluations fiables ou notées. Réserve maintenue. |
| R-09 | 20 décembre 2026 | HEB-01, lot HEB-02 (constat H-02), décision de l'enseignante | Suppression administrative complète des comptes élèves | La suppression d'un compte élève par le menu Utilisateurs de WordPress laisse son profil et son pseudonyme MBF, et une restauration MBF ultérieure fait revenir le compte. Seule la suppression par l'élève lui-même est complète. | **Prérequis obligatoire avant l'ouverture aux élèves réels.** Lot spécifique, soumis à autorisation et à recette complète : suppression administrative complète et sécurisée depuis MBF, distincte du retrait d'une classe ; procédure qui empêche la réintroduction des comptes supprimés lors d'une restauration. En attendant : ne jamais supprimer un compte élève par le menu Utilisateurs. |

**Traitement au lot 5 (branche `classe/05-recette`, validé techniquement le 19 décembre ; R-06 et R-07 restent ouvertes).**
- R-01 : la restauration garde tous les numéros déjà donnés ; ceux des comptes supprimés ou créés depuis la copie restent pris, sans compte. Le retrait des pseudonymes garde la table des numéros.
- R-02 : une copie faite avant l'installation des pseudonymes est acceptée ; les pseudonymes donnés depuis sont gardés et réaffichés.
- R-03 : l'ouverture de l'espace élèves est refusée tant que sodium ne fonctionne pas ; la commande `controle` l'indique. Reste à constater sur l'hébergement réel, lors de l'installation.
- R-04 : un pseudonyme inconnu coûte le même calcul qu'un mauvais mot de passe ; limites par compte (10) et par source (50) vérifiées.
- R-05 : consigne écrite dans `CLASSE-01-acces-janvier.md`, section 8.

Preuves : `infra/documentation/CLASSE-01-lot5-resultats.md`. A-01 (mémoire de la sauvegarde) reste à mesurer sur l'hébergement réel lors de l'installation.

## Améliorations ergonomiques à étudier

Inscrites à la demande de l'enseignante ; aucun développement sans son accord.

| N° | Date | Chantier | Amélioration | Constat dans la version validée | Suite prévue |
|---|---|---|---|---|---|
| E-01 | 19 décembre 2026 | CLASSE-01, lot 4 (attribution) | Prévisualisation des exercices avant attribution | Absente. Le formulaire montre le nom des notions et le nombre d'exercices interactifs de chacune, sans aperçu des questions ni des séries. Le contenu exact n'est visible qu'après attribution, dans le détail du travail (liste des activités). | À décider par l'enseignante. |
| E-02 | 19 décembre 2026 | CLASSE-01, lot 4 (attribution) | Récapitulatif avant confirmation | Absent. Le bouton « Attribuer » crée le travail aussitôt ; la confirmation n'arrive qu'après (« Travail attribué »). En différenciation, trois travaux sont créés en une fois sans récapitulatif. | À décider par l'enseignante. |
| E-03 | 19 décembre 2026 | CLASSE-01, lot 4 (attribution) | Prévention des doubles attributions accidentelles | Partielle. Après l'envoi, la page est rechargée par redirection : actualiser ne renvoie pas le formulaire. En revanche, un double clic ou un second envoi du même formulaire crée un second travail identique ; aucun avertissement si un travail identique vient d'être donné. | À décider par l'enseignante (bouton désactivé après envoi, jeton d'envoi à usage unique, avertissement). |
| E-04 | 19 décembre 2026 | CLASSE-01, lot 4 (attribution) | Annulation avant confirmation | Absente, faute d'étape de confirmation (voir E-02). Correction possible après coup : « Retirer ce travail » tant qu'aucun élève ne l'a commencé. | À décider par l'enseignante, avec E-02. |
