# AVATAR-03 et AVATAR-04 — Récompenses et règles de déblocage (proposition)

- **Date :** 14 décembre 2026.
- **Contexte :** AVATAR-02 a été validé par l'enseignante, qui a demandé de lancer les lots suivants.
- **Branche dédiée :** `avatar/03-04-recompenses`, partie d'`avatar/02-createur-integrable`.
- **Statut :** validé par l'enseignante le 14 décembre 2026, sans modification. Les deux points à confirmer ci-dessous restent à vérifier au moment de l'intégration (AVATAR-07). Le moteur actif, les trophées existants et PERSIST ne sont pas modifiés.

## Fichiers

| Fichier | Rôle |
|---|---|
| `recompenses.js` | Données et règles : familles, sous-catégories, niveaux, valeurs, indicateurs, badges, garde-fous. Contient aussi `evaluate(indicateurs, dejaObtenus)`, qui est pur, sans lecture ni écriture de stockage. |
| `index.html` | Simulateur : profils d'élèves fictifs, réglage des indicateurs, trophées et garde-robe obtenus. Il réutilise les fichiers d'AVATAR-02. |

## AVATAR-03 — Familles, sous-catégories, niveaux

- **Neuf familles :**
  - Poésie ;
  - Grammaire ;
  - Lexique ;
  - Expression ;
  - Culture littéraire ;
  - Oral ;
  - Mémorisation ;
  - Persévérance ;
  - Maîtrise.
- **Sous-catégories :** chaque famille en a de une à quatre.
- **Niveaux indicatifs :** bronze, argent, or et platine. Ils ne servent à aucun classement.
- **Valeur reconnue :** chaque badge en indique une :
  - découverte ;
  - progression personnelle ;
  - correction des erreurs ;
  - maîtrise ;
  - mémorisation durable ;
  - retour et constance.
- **Trophées actuels du moteur :** les dix sont conservés tels quels (identifiant, intitulé, condition) et seulement rangés dans une famille.
- **Nouveaux badges proposés :** 26 s'y ajoutent, ce qui fait 36 badges au total.
- **Éléments d'avatar :** les 14 de la garde-robe d'AVATAR-02 sont chacun rattachés à un seul badge, de même famille et de même niveau.

## AVATAR-04 — Règles de déblocage

- **Indicateurs :** tous sont des comptes cumulés d'éléments distincts, calculables à partir des données déjà enregistrées (`finishedEver`, `assessments`, `testDays`, `history`, progression des exercices et du lexique), sans nouveau stockage.
- **Données pas encore disponibles :** l'oral et « Construire mes phrases » n'ont pas encore de données dans le moteur. Leurs badges restent verrouillés jusqu'au raccordement (ERGO-03.5 pour « Construire mes phrases »).
- **Garde-fous :**
  - Refaire le même mini-test le même jour, rejouer une série terminée ou répondre plusieurs fois à la même question ne fait pas avancer.
  - Seuls les exercices homologués comptent, jamais un aperçu.
  - Il n'y a aucune série de jours consécutifs, aucune obligation quotidienne, aucun compte à rebours.
  - Une pause n'enlève rien, et la reprise est valorisée par le badge « Bon retour ».
  - Un acquis n'est jamais retiré, même si un indicateur baisse.
  - Il n'y a aucun avantage pédagogique, aucun achat, aucun classement.
  - Les seuils sont modestes au bronze, pour qu'une première récompense arrive vite.

## Points à confirmer avant intégration

1. **Mémorisation :** la précision de la règle « réussie de nouveau 7 jours ou plus après » dépend des dates conservées dans `history`. Elle sera vérifiée dans le moteur avant d'être retenue.
2. **Trophées existants :** les conditions des dix trophées actuels ne changent pas. Le simulateur n'en donne qu'une approximation.

## Contrôle technique (nouveautés seulement)

- **Environnement :** Edge isolé et sans affichage (INFRA-TEST-NAV-01), fichiers locaux, toute requête extérieure bloquée.
- **Résultat :** 13/13.
- **Points vérifiés :**
  - neuf familles ;
  - dix trophées existants conservés ;
  - chaque élément d'avatar rattaché à une seule règle, de même famille et de même niveau ;
  - chaque règle appuyée sur un indicateur déclaré ;
  - un nouvel élève sans récompense ;
  - premières récompenses du profil débutant ;
  - un acquis jamais retiré ;
  - une pause valorisée ;
  - les données non disponibles non comptées ;
  - garde-robe ouverte avec les éléments obtenus, puis fermée par Échap ;
  - téléphone sans débordement ;
  - aucune erreur, aucune requête extérieure.
- **Non rejoué :** le contrôle d'AVATAR-02 (19/19), dont les fichiers sont inchangés.
