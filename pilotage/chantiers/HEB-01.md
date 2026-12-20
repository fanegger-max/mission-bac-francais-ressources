# HEB-01 — Hébergement réel : audit et installation de test

Date : 20 décembre 2026.
Statut : **audit réalisé en lecture seule ; plan d'installation préparé, en attente de décision.** Aucune installation, aucune modification du site, de l'abonnement ou des réglages ; aucune dépense.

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
- **Avant les élèves réels :** aperçus retirés de la publication installée (A-02) ; 47 phrases « espace enseignant seulement » arbitrées et traitées ; extension « Laboratoire technique » désactivée ; R-07 levée ; R-08 annoncée (mini-tests formatifs) ; comptes fictifs supprimés ; essai à plusieurs appareils réussi ; mémoire de sauvegarde mesurée (A-01).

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

## Journal
- **20 décembre — lot d'audit autorisé et réalisé** en lecture seule. Arrêt pour décision ; aucune installation.
