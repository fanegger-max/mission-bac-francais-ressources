# AVATAR-01 — Créateur d'avatar : charte graphique et calques (conception)

Date : 14 décembre 2026. Branche dédiée : `avatar/01-createur`. Statut : **aperçu de conception, à valider par l'enseignante**. Rien n'est intégré au moteur.

## Contenu

- `AVATAR-01-createur.html` : prototype interactif autonome (un seul fichier, aucune ressource externe, aucun cookie, aucun stockage).
  - **Choix possibles :**
    - forme du visage (6) ;
    - teinte de peau (10) ;
    - sourcils (5) ;
    - expression (4) ;
    - détails de peau ;
    - pilosité du visage ;
    - coiffure (12) ;
    - couleur des cheveux (14, naturelles et fantaisie) ;
    - couvre-chef, dont un foulard ;
    - forme et couleur des yeux (4 et 7) ;
    - lunettes (5 modèles) ;
    - tenue (5 de base), couleur de tenue (10) ;
    - accessoires et décors.
  - **Trois propositions graphiques sur les mêmes calques :**
    - A, pastel doux, couleurs de la charte du moteur ;
    - B, trait encré ;
    - C, nuit néon.
  - **Récompenses à venir :**
    - visibles mais verrouillées, avec leur famille de trophées et un niveau indicatif ;
    - une case « Simuler les déblocages » permet seulement de les essayer.
    - Elles couvrent les neuf familles de la fiche AVATAR, par exemple la plume de poète (poésie), le badge « Accords parfaits » (grammaire), le micro-cravate (oral), la bibliothèque (culture littéraire) et la nuit étoilée (mémorisation).
    - Leurs conditions de déblocage ne sont **pas** définies : elles relèvent d'AVATAR-04.

## Principes de conception

- **Avatar facultatif** : aucune photo et aucune donnée physique réelle.
- **Sans catégorie de genre** : toutes les options sont proposées à tout le monde.
- **Base complète accessible dès le départ** : toutes les caractéristiques physiques et les tenues de base.
- **Récompenses purement décoratives** : aucun avantage pédagogique, aucun achat, aucune pénalité, aucune obligation.
- **Public de 15 à 18 ans** :
  - proportions de jeune adulte, sans mascotte enfantine ;
  - couleurs fantaisie pour les cheveux ;
  - libellés neutres.
- **Accessibilité** :
  - chaque avatar porte une description textuelle ;
  - le clavier sert à naviguer entre les onglets (flèches) ;
  - les nuanciers sont nommés ;
  - les cibles tactiles sont assez grandes ;
  - l'affichage sur téléphone ne déborde pas.

## Architecture (réutilisable, évolutive)

- **Catalogue déclaratif.**
  - Chaque catégorie déclare : identifiant, groupe, libellé, options et vignette.
  - Chaque option déclare : identifiant, libellé et, si besoin, `unlock: { famille, niveau, regle }`.
  - Ajouter une tenue, un accessoire ou un décor revient à ajouter une option et sa fonction de dessin.
- **Rendu SVG par calques, dans un ordre fixe :**
  1. décor ;
  2. arrière des cheveux ;
  3. tenue ;
  4. cou ;
  5. couvre-chef (arrière) ;
  6. oreilles ;
  7. visage ;
  8. détails ;
  9. yeux ;
  10. sourcils ;
  11. nez et bouche ;
  12. pilosité ;
  13. avant des cheveux ;
  14. couvre-chef ;
  15. lunettes ;
  16. accessoires.
  - Le même moteur de rendu produit l'aperçu, les vignettes et les trois styles.
  - Chaque calque est marqué `data-calque`.
- **Emplacements d'accessoires séparés :** tête, oreilles, tenue. Ils sont prévus pour accueillir plus tard des objets littéraires et des cadres.
- **Données de l'avatar :**
  - un petit objet `mbf-avatar/1`, avec un identifiant par catégorie, sans aucune donnée personnelle ;
  - la fonction `validateAvatar(données, déblocages)` ramène tout identifiant inconnu ou non débloqué à la valeur par défaut ;
  - c'est la lecture prévue depuis le compte.

## Limites et décisions à prendre

- **Rien n'est enregistré.** La persistance passera par le mécanisme existant du compte (PERSIST), sans nouveau stockage. C'est l'objet d'AVATAR-07, après vérification des contrats et de la suppression du compte.
- **Rien n'est modifié** : composants communs, trophées existants, stockage et moteur restent intacts.
- **Style retenu par l'enseignante (14 décembre 2026) :** A · Pastel doux. Les styles B et C restent dans le prototype seulement comme trace de la comparaison.
- **À valider par l'enseignante :**
  - le nombre et la nature des options ;
  - les intitulés des récompenses et leurs familles ;
  - les niveaux indicatifs.
- **Hors périmètre :** les ligues et les défis collectifs viendront plus tard (AVATAR-08).

## Contrôle technique

Contrôle effectué dans Edge isolé et sans affichage (INFRA-TEST-NAV-01), sur le fichier local, avec toute requête extérieure bloquée. Résultat : 11/11.

| Point vérifié | Résultat |
|---|---|
| Rendu de l'aperçu | Correct |
| Six onglets, tous garnis d'options | Correct |
| Choix appliqués aux données | Correct |
| Récompense verrouillée refusée, avec le nom de sa famille | Correct |
| Simulation des déblocages possible | Correct |
| Retour au verrouillage en quittant la simulation | Correct |
| 25 tirages aléatoires | Aucune erreur |
| Téléphone (375 px) | Aucun débordement |
| Erreurs de page | Aucune |
| Requêtes extérieures | Aucune |
