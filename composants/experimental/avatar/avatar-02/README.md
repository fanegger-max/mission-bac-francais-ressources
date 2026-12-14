# AVATAR-02 — Créateur d'avatar intégrable (aperçu avant intégration)

Date : 14 décembre 2026.
Branche dédiée : `avatar/02-createur-integrable`, partie d'AVATAR-01.
Statut : **aperçu interactif, à valider par l'enseignante**. Rien n'est intégré : le moteur actif, les trophées existants et PERSIST ne sont pas modifiés.

Décisions de l'enseignante (14 décembre 2026) :
- style A, pastel doux ;
- le nombre actuel d'options suffit pour une première version évolutive ;
- AVATAR-02 est autorisé.

## Fichiers

| Fichier | Rôle |
|---|---|
| `avatar-catalogue.js` | Catalogue déclaratif : catégories, options et récompenses. Contient aussi `validate()`, qui rend sûre la lecture d'un avatar. |
| `avatar-rendu.js` | Rendu SVG par calques : `render(avatar, { view, small, label })`, `describe()`, `placeholder()`. |
| `avatar-createur.js` | Composant de personnalisation : `createEditor(hôte, { value, unlocked, alias, onSave, onCancel, onRemove })`. |
| `avatar-createur.css` | Styles du composant, tous préfixés `.mbfa`, sans règle globale qui puisse toucher le moteur. |
| `index.html` | Aperçu d'intégration : bandeau du compte (32 px), tableau de bord (56 px), carte de profil (120 px), éditeur en fenêtre, simulation des récompenses obtenues. |

Le pseudonyme est fictif. Il n'y a ni cookie, ni stockage, ni ressource externe.

## Principes respectés

- **Personnalisation ouverte à tous :**
  - toutes les caractéristiques physiques sont disponibles dès le départ ;
  - aucune catégorie de genre n'est imposée ;
  - la personnalisation est libre et facultative ;
  - « Ne plus afficher d'avatar » conserve la garde-robe ;
  - sans avatar, une pastille affiche l'initiale du pseudonyme.
- **Modification à tout moment :**
  - depuis le bandeau du compte ou la carte de profil ;
  - « Annuler » demande confirmation dans la page si des changements n'ont pas été enregistrés ;
  - « Revenir à mon avatar » restaure l'avatar enregistré.
- **Interface par catégories, aperçu permanent :**
  - sept onglets : Visage, Cheveux, Yeux et lunettes, Tenue, Accessoires, Décor, Ma garde-robe ;
  - le portrait reste visible en permanence, fixe en haut de l'écran sur téléphone ;
  - il est accompagné de ses trois tailles réelles d'affichage.
- **Lisibilité en petit :**
  - un cadrage de tête est prévu pour les pastilles ;
  - en petit taille, les détails fins sont simplifiés et les traits (yeux, sourcils, bouche, lunettes) sont épaissis.
- **Garde-robe :**
  - elle montre, pour chaque emplacement (tenues, tête, oreilles, insignes et objets, décors), les éléments disponibles et ceux à débloquer, avec famille et niveau ;
  - elle affiche le nombre de récompenses obtenues ;
  - le texte destiné à l'élève précise qu'une récompense obtenue le reste toujours, même pendant une pause, que rien ne s'achète et qu'aucun élément ne donne d'avantage dans les révisions.
- **Récompenses provisoires :**
  - leurs intitulés, familles, niveaux et conditions sont provisoires et seront validés en AVATAR-03 et AVATAR-04 ;
  - le composant ne fait que recevoir la liste `unlocked` (« catégorie:option ») de l'hôte.
- **Architecture en calques :**
  - 19 calques dans un ordre fixe, marqués `data-calque` ;
  - enrichir le catalogue revient à ajouter une option et sa fonction de dessin.
- **Accessibilité :**
  - description textuelle de chaque avatar ;
  - onglets au clavier (flèches, Début, Fin) ;
  - fenêtre modale qui garde le focus et se ferme avec Échap ;
  - cibles d'au moins 44 px ;
  - texte d'au moins 13 px.

## Intégration prévue (non réalisée)

- **Données :**
  - l'avatar est un objet `mbf-avatar/1`, composé d'un identifiant par catégorie, sans donnée personnelle ;
  - `null` signifie « pas d'avatar ».
- **Enregistrement :**
  - l'hôte reçoit l'avatar par `onSave` ;
  - il l'enregistrera par le mécanisme existant du compte, sans nouveau stockage (AVATAR-07, après vérification des contrats et de la suppression du compte) ;
  - à la lecture, `validate()` ramène tout identifiant inconnu ou toute récompense non obtenue à la valeur par défaut.
- **Récompenses obtenues :** elles seront calculées à partir des trophées (AVATAR-04). Une récompense obtenue n'est jamais retirée.

## Contrôle technique (nouveautés d'AVATAR-02 seulement)

- **Environnement :** Edge isolé et sans affichage (INFRA-TEST-NAV-01), fichiers locaux, toute requête extérieure bloquée.
- **Résultat :** 19/19.
- **Points vérifiés :**
  - avatar affiché aux trois emplacements et aux trois tailles ;
  - éditeur avec aperçu permanent ;
  - sept onglets ;
  - « Enregistrer » inactif sans changement ;
  - aperçu mis à jour en direct ;
  - récompense verrouillée expliquée sans être appliquée ;
  - garde-robe : éléments disponibles et à débloquer ;
  - enregistrement répercuté partout ;
  - annulation avec confirmation ;
  - fermeture par Échap ;
  - retrait de l'avatar (pastille affichée, garde-robe conservée), puis recréation ;
  - onglets au clavier ;
  - 30 tirages aléatoires qui respectent les récompenses non obtenues ;
  - validation qui rejette les données inconnues ou non débloquées ;
  - rendu en petit pour les six formes de visage ;
  - téléphone : aperçu fixe, sans débordement ;
  - aucune erreur, aucune requête extérieure.
- **Non rejoué :** le contrôle d'AVATAR-01 (11/11), dont le prototype reste inchangé.
