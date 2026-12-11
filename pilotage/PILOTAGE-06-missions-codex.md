# PILOTAGE-06 — Organisation des missions Codex
11 décembre 2026. File de référence : PILOTAGE-01, à actualiser après chaque résultat. Ce document précise le processus et ne crée pas une deuxième file indépendante.

## Processus
Avant lancement : vérifier quota auprès de l'utilisatrice, absence de mission concurrente, état du dépôt et fiche propriétaire. Attribuer un identifiant stable. Une mission en cours à la fois par défaut pour éviter conflits et consommation inutile ; exception sur accord pour travaux indépendants. Inscrire statut prêt/en cours/bloqué/rapport reçu/validé. Un rapport reçu ne signifie pas validation. Si reprise, réutiliser preuves et SHA, ne rejouer que les contrôles nécessaires ou rendus obsolètes.
Mission : objectif, dépôt/branche/SHA, fichiers, actions autorisées, exclusions, tests attendus, critères d'arrêt, livrables. Arrêt si source divergente, permission manquante, fuite, écriture inattendue ou quota insuffisant. Ne pas contourner les points d'accord en regroupant des étapes.
Retour : résultat par test, attendu/observé, preuve expurgée, fichiers/commit, écarts, limites, prochain lot. Actualiser fiche métier puis registre ; aucun secret ou détail privé dans le dépôt public.

## Découpage de la file existante
- C01 / INFRA-04.A étape 2 : tests PHP 8.2 sans installation. Prêt sous réserve de quota confirmé et contrôle des sources.
- C02 / INFRA-04.A étape 3 : copie inactive et refus par défaut ; accord distinct.
- C03 / INFRA-04.A étape 4 : consentement et activation ; accord distinct.
- C04 / INFRA-04.A étapes 5–7 : diagnostics, autorisations, révocation, transport et bilan ; sous-lots et accords selon plan privé.
- C05 / ARCH-04R.13 : recette isolée T01–T12, pas de refactorisation. Peut être indépendante de C01–C04 pour tests autonomes.
- C06 / ARCH : corrections puis mutualisation seulement après rapport et arbitrage.
- Correctif import fiches : mission à qualifier après vérification de la PR et des essais déjà réalisés ; pas de doublon.
Aucune mission lancée dans ce lot. Quota actuel non vérifié.

## Première mission à transmettre après confirmation du quota
Consulter DEMARRER-ICI.md, PILOTAGE-01 et le plan laboratoire INFRA sur la branche infra-04a-socle. Exécuter uniquement INFRA-04.A étape 2 : vérifier le SHA et les empreintes des fichiers, rejouer les six contrôles de syntaxe PHP, 13 scénarios, quatre accès directs et contrôles Node dans une copie de travail avec PHP Local 8.2.29. La restauration manuelle du laboratoire est rapportée par l'utilisatrice ; ne pas prétendre avoir vérifié l'intégrité exhaustive. Consigner ce constat dans le pilotage privé. Rapporter versions, commandes, codes de sortie, résultats et blocages. Ne pas installer ni activer MBF Core, ne pas modifier WordPress, ne pas créer de comptes, tables, migrations ou changer les versions. Aucun secret, aucune fusion, aucun déploiement. Arrêter après rapport et attendre accord pour étape 3.

Prochain lot PILOTAGE-07 : programme pédagogique.
