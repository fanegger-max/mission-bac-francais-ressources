# Charte graphique commune Mission Bac Français

Version 1, 17 décembre 2026. Document de référence permanent, demandé par l'enseignante pour les futures productions MBF.

**Modèle visuel :** espace enseignant V55, branche `codex/prof-consolidation-02`, commit `f1073f2`.

**À qui elle s'applique :** Claude, Codex et ChatGPT, pour tout nouvel écran, outil ou page destiné aux élèves ou à l'enseignante. L'espace enseignant reste sous la responsabilité de Codex : cette charte en est issue et ne demande pas de le modifier.

**Ce qu'elle ne remplace pas :** les contrats pédagogiques, les modèles d'exercices et les principes permanents du moteur (dépôt infrastructure, `documentation/MOTEUR-principes-permanents.md`, section 6 pour les cinq espaces et l'avatar).

## 1. Où sont les valeurs

| Usage | Fichier | Dépôt |
|---|---|---|
| Moteur de révision | `css/harmonie-commune.css`, partie 1 | révisions |
| Pages annexes : œuvres, vocabulaire, lectures guidées | `css/harmonie-annexes.css` | révisions |
| Lexique | `css/lexique-harmonise.css` | révisions |
| Connexion, inscription, compte, récupération | `mbf-core/includes/class-account-page-style.php` | infrastructure |

La partie 1 de `harmonie-commune.css` fait foi pour les valeurs. Si l'une d'elles change, les autres feuilles et ce document changent dans le même lot.

Ces fichiers sont pour l'instant sur des branches de travail, sans fusion ni installation. L'état à jour est dans la fiche du chantier ERGO-04, `pilotage/chantiers/ERGO-04.md` de la branche `pilotage/ergo-04-harmonisation`.

## 2. Couleurs

| Rôle | Valeur |
|---|---|
| Fond de page | `#f5f6f2` |
| Cadres et cartes | `#ffffff` |
| Texte | `#2f4858` |
| Texte secondaire | `#4c626e` |
| Filet | `#dce5df` |
| Bouton principal, liens | `#405c76` ; au survol `#334c63` |
| Contour au clavier | `#526e80`, 3 px |
| En-tête neutre | `#E9EEF3` |
| Contour des champs | `#9fb1b8` |
| Avis, information | fond `#f4efe4`, texte `#5b5344` |
| Erreur, avertissement | fond `#F1DED1`, texte `#754b3b` |
| Réussite | fond `#dfebdd`, texte `#35563e` |
| Suppression définitive | bouton `#8a4f3a` ; au survol `#74412f` |

### Couleurs qui ont un sens pédagogique

| Type de travail | Fond | Texte |
|---|---|---|
| Cours | `#dce8f2` | `#405c76` |
| Entraînement | `#dfebdd` | `#35563e` |
| Mémorisation | `#e8e0f2` | `#65517e` |

Les cinq espaces (séances, missions, tableau de bord, fiches, trophées) gardent leurs couleurs propres, dans `css/charte-espaces.css`.

## 3. Formes et texte

| Élément | Règle |
|---|---|
| Arrondis | cadre 20 px, carte 16, bouton et champ 11, pastille pleine |
| Espacements | 6, 10, 16, 22 px |
| Ombre | une seule, très légère : `0 3px 12px #344b4908` |
| Largeur | 1180 px au plus ; 460 px pour une page de formulaire |
| Police | celle du système (`system-ui`), une seule famille |
| Tailles | 0,8 ; 0,88 ; 1 ; 1,06 ; 1,2 rem ; titre de 1,4 à 1,75 rem |
| Texte le plus petit | 12 px |
| Pictogrammes | trait ardoise sur aplat pastel, d'un même dessin |

## 4. Composants

- **Bouton principal :** bleu foncé, un seul par cadre. Les autres sont blancs avec un trait fin.
- **Cadre :** un aplat, sans trait dans un trait.
- **Choix retenu :** gris-bleu. Le vert et le rouge sont réservés à la correction.
- **Formulaire :** étiquette au-dessus du champ, aide juste dessous, champ et bouton de 48 px.
- **Message :** un bloc de couleur douce, avec un texte qui se comprend sans la couleur.
- **Action définitive :** avertissement visible, bouton de couleur distincte et confirmation.
- **En-tête :** gris-bleu neutre, avec la mention « MISSION BAC FRANÇAIS » et le titre.

## 5. À ne jamais modifier par la charte

- les séries bleue, verte et violette, et les étoiles de difficulté ;
- les couleurs des indicateurs de progression ;
- les barèmes, les aides, les corrections et les contenus ;
- l'avatar permanent, le guide de bienvenue et ses cinq cadres ;
- la mise en page d'impression de FICHE-02 ;
- les comptes, la sécurité, V7 et PERSIST.

## 6. Méthode

1. Réutiliser une feuille existante et ses variables. Ne pas écrire une couleur à la main dans un écran.
2. Remplacer une ancienne règle au lieu d'en ajouter une par-dessus.
3. Modifier l'apparence sans toucher aux textes, aux champs ni aux scripts. Un changement de comportement est un lot à part.
4. Présenter des aperçus avant et après, sur ordinateur et téléphone.
5. Attendre la validation de l'enseignante avant d'intégrer, puis un accord distinct avant d'installer ou de fusionner.

## 7. Contrôles avant présentation

- mêmes commandes avant et après ;
- contraste d'au moins 4,5 pour le texte courant et 3 pour les grands titres ;
- aucun défilement horizontal de 320 à 1920 px ;
- cibles tactiles d'au moins 44 px pour les nouvelles commandes ;
- contour visible au clavier, et aucun élément invisible atteignable ;
- impression inchangée.

## 8. Décisions

| Date | Décision de l'enseignante |
|---|---|
| 16 décembre 2026 | Direction graphique validée, d'après V55 |
| 16 et 17 décembre 2026 | Lots 2 à 4 du moteur et des pages annexes validés |
| 17 décembre 2026 | Harmonisation des pages de compte autorisée, à présenter en aperçu ; charte archivée comme référence permanente |

Le détail des lots du moteur est dans `documentation/ERGO-04-charte-commune.md` (dépôt des révisions, branche `ergo/04-harmonisation-graphique`).
