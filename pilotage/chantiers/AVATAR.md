# AVATAR — Personnalisation et motivation pédagogique
Date : 14 décembre 2026.
Statut : AVATAR-01 terminé (style A retenu) ; AVATAR-02 autorisé le 14 décembre 2026, en aperçu interactif dans la branche dédiée `avatar/02-createur-integrable` ; aucune intégration. Les lots suivants restent soumis à demande explicite.
Priorité actuelle : finalisation ergonomique et pédagogique du moteur.

## Objectifs
Avatar facultatif, esthétique moderne pour lycéens, composé de calques : formes du visage, teintes de peau, longueurs et coupes de cheveux, couleurs des cheveux et des yeux, lunettes. Toutes les caractéristiques physiques et des tenues de base accessibles dès le départ, sans catégories de genre imposées. Pas de photo ni de donnée physique réelle exigée.

## Trophées et collection
Enrichir les trophées existants par familles (poésie, grammaire, lexique, expression, culture littéraire, oral, mémorisation, persévérance, maîtrise), sous-catégories et niveaux indicatifs bronze/argent/or/platine. Valoriser découverte, progression personnelle, correction des erreurs, maîtrise et mémorisation durable. Débloquer progressivement tenues, accessoires, objets littéraires et décors. Éviter les récompenses répétables artificiellement. Conserver les acquis et réutiliser la persistance du compte.

## Ligues et coopération — piste exploratoire, non arbitrée
Participation volontaire entre utilisateurs du moteur. Étudier un classement périodique des accessoires débloqués plutôt que des notes, sans désavantager les nouveaux inscrits. Attention : même ce classement peut refléter indirectement le niveau scolaire ou le temps disponible. Préférer éventuellement des défis coopératifs avec objectif commun et récompense collective. Pseudonyme et avatar seulement, aucune note ni profil scolaire partagé, pas de messagerie initiale, possibilité de quitter et masquer son classement. Vérifier confidentialité, modération, équité, sécurité et conformité pour les mineurs avant expérimentation. Pas de classement public ouvert sur Internet.

## Garde-fous
Aucun achat, aucune pénalité d'inactivité, aucune obligation quotidienne, aucun avantage pédagogique réservé aux récompenses. Ne pas favoriser l'usage excessif. Avatar et ligues facultatifs. Pas de nouveau stockage concurrent ; vérifier les contrats et la suppression du compte avant développement.

## Lots indicatifs
- AVATAR-01 : charte graphique et calques.
- AVATAR-02 : créateur d'avatar.
- AVATAR-03 : familles et sous-catégories de trophées.
- AVATAR-04 : règles pédagogiques de déblocage.
- AVATAR-05 : garde-robe, accessoires et décors.
- AVATAR-06 : profil et tableau de bord.
- AVATAR-07 : persistance, sécurité et recette.
- AVATAR-08 : étude d'équité et de confidentialité des ligues et défis coopératifs, puis expérimentation seulement après accord.

Reprise uniquement sur demande explicite, après les priorités actuelles. Aucun changement technique, aucune installation ni mise en production. Les nombres d'options, noms de ligues et conditions de récompenses restent à définir et valider.

## Suivi des lots

### AVATAR-01 — charte graphique et calques (14 décembre 2026, aperçu de conception)

- **Résultat :** prototype interactif autonome du créateur d'avatar, dans la branche `avatar/01-createur` : `composants/experimental/avatar/AVATAR-01-createur.html`, avec sa note `README.md`.
- **Choix proposés :** visage, peau, sourcils, expression, coiffure, couleurs des cheveux et des yeux, lunettes, couvre-chef dont un foulard, tenues de base, accessoires, décors.
- **Trois propositions graphiques sur les mêmes calques :** A pastel doux (charte du moteur), B trait encré, C nuit néon.
- **Récompenses à venir :** visibles et verrouillées, avec leur famille de trophées et un niveau indicatif. Les neuf familles sont représentées. Les conditions ne sont pas définies (AVATAR-04).
- **Architecture :** catalogue déclaratif, rendu SVG par calques dans un ordre fixe, trois emplacements d'accessoires, données `mbf-avatar/1` validées par `validateAvatar`.
- **Décision de l'enseignante (14 décembre 2026) :** style graphique retenu, **A · Pastel doux** (charte du moteur). Les styles B et C sont écartés.
- **Validation pédagogique :** restent à valider le nombre d'options, ainsi que les intitulés et les familles des récompenses.
- **Tests techniques :** Edge isolé (INFRA-TEST-NAV-01), fichier local, requêtes extérieures bloquées : 11/11 réussis.
- **Intégration :** aucune. Composants communs, trophées existants, stockage et moteur non modifiés. Aucun enregistrement, aucune fusion, aucune mise en ligne.
- **Prochain lot (sur demande explicite) :** AVATAR-02, créateur d'avatar, dans le style A.

### AVATAR-02 — créateur d'avatar intégrable (14 décembre 2026, aperçu avant intégration)

- **Décisions de l'enseignante :** style A pastel doux confirmé ; le nombre actuel d'options suffit pour une première version évolutive ; AVATAR-02 autorisé.
- **Résultat :** composant réutilisable dans `composants/experimental/avatar/avatar-02/` (branche `avatar/02-createur-integrable`) :
  - catalogue déclaratif ;
  - rendu SVG par calques ;
  - éditeur `createEditor` ;
  - styles préfixés `.mbfa` ;
  - page d'aperçu montrant l'avatar dans le bandeau du compte (32 px), le tableau de bord (56 px) et la future carte de profil (120 px).
- **Interface :**
  - sept onglets (Visage, Cheveux, Yeux et lunettes, Tenue, Accessoires, Décor, Ma garde-robe), avec un aperçu permanent ;
  - avatar facultatif, modifiable à tout moment ;
  - « Ne plus afficher d'avatar » conserve la garde-robe.
- **Garde-robe anticipée :** éléments disponibles et à débloquer par emplacement, nombre de récompenses obtenues. Une récompense obtenue n'est jamais perdue ; aucun achat ; aucun avantage pédagogique.
- **Récompenses :** intitulés, familles, niveaux et conditions provisoires, à valider en AVATAR-03 et AVATAR-04.
- **Validation pédagogique :** aperçu interactif à valider par l'enseignante avant toute intégration.
- **Tests techniques :** Edge isolé (INFRA-TEST-NAV-01), fichiers locaux, requêtes extérieures bloquées : 19/19 sur les nouveautés. Le contrôle d'AVATAR-01 (11/11) n'est pas rejoué : son prototype est inchangé.
- **Intégration :** aucune. Le moteur actif, les trophées existants et PERSIST ne sont pas modifiés ; aucune fusion, aucune mise en ligne.
- **Prochains lots (sur demande explicite) :** AVATAR-03, familles et sous-catégories de trophées ; AVATAR-04, règles de déblocage ; intégration et persistance en AVATAR-07.
