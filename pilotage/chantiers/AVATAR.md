# AVATAR — Personnalisation et motivation pédagogique
Date : 14 décembre 2026.
Statut : AVATAR-01 ouvert le 14 décembre 2026 à 9 h 11, sur autorisation explicite de l'utilisatrice (démarrage différé). Conception et aperçu seulement, dans la branche dédiée `avatar/01-createur` ; aucune intégration. Les autres lots restent soumis à demande explicite.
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
