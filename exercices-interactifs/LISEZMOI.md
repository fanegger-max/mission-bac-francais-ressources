# Exercices interactifs : procédure d'ajout (ERGO-02B)

Ce dossier rattache des exercices interactifs complets (séries HTML validées) aux notions du moteur de révision, à l'étape **« Je m'entraîne »**. L'ajout d'une ressource ne demande aucun travail d'architecture : on écrit **une déclaration JSON**, sans toucher au HTML de la série ni au code du moteur.

## Principes

- Le HTML validé de chaque série est repris **tel quel**. On le désigne par son commit, son chemin et son empreinte Git (`blob`). L'assemblage vérifie cette empreinte, puis affiche la série dans un cadre isolé (`sandbox="allow-scripts"`).
- Un exercice peut compter **autant de séries que nécessaire**, de 1 à 12. Les séries `bleue`, `verte` et `violette` reçoivent leur couleur et leurs étoiles. Une série sans `niveau` peut porter un `titre` (« Série unique », « Corpus »…).
- Un exercice peut être **rattaché à plusieurs notions** sans dupliquer sa source : le fichier HTML n'est stocké qu'une fois.
- Les exercices existants d'une notion ne sont **jamais remplacés**. Les exercices interactifs s'ajoutent à la suite.
- Le barème propre à chaque série (`maximum`) est conservé. Le format du mini-test n'est pas imposé.
- Le moteur ne reçoit **que des exercices de révision autonome** (`"support": "moteur_autonome"`). Voir la règle permanente ci-dessous.

## Règle permanente : des jumeaux séparés

Toute production pédagogique qui existe pour les deux supports est livrée en **deux fichiers distincts** :

- le jumeau **moteur de révision**, seul autorisé dans le moteur ;
- le jumeau **espace enseignant**, réservé à cet espace, qui n'est jamais servi par le moteur.

Il ne suffit pas de masquer un bouton : le fichier du moteur ne contient **aucune donnée** de l'espace enseignant, aucune bascule vers lui, aucune mention des « jumeaux » et aucune mention technique (identifiant interne, version, « prototype », « aperçu », « à valider »). Les deux jumeaux gardent les mêmes interactions, aides, corrections et barèmes ; seuls leurs corpus diffèrent.

Un prototype de conception qui réunit les deux supports reste **archivé tel quel** pour la conception, mais il n'est jamais déclaré dans le moteur. On en dérive les deux jumeaux : pour la versification, `versification/jumeaux/separer-jumeaux.mjs` produit `versification/jumeaux/moteur/` et `versification/jumeaux/enseignant/` et consigne ses vérifications dans `separation.json`.

L'assemblage du moteur applique cette règle et refuse :

- une déclaration sans `"support": "moteur_autonome"` ;
- une série dont le HTML mentionne l'espace enseignant, le moteur de révision comme choix de support, ou des jumeaux.

## Ajouter un exercice

1. Archiver le **jumeau moteur de révision** de chaque série dans le dépôt de ressources (comme `versification/jumeaux/moteur/…`), puis noter le commit. Le jumeau espace enseignant est archivé à côté, mais n'est pas déclaré.
2. Créer `exercices-interactifs/<discipline-ou-domaine>/<ID>.json`. Le nom du fichier doit être l'`id`.
3. Remplir la déclaration :

```json
{
  "schema": "mbf-exercice-interactif-v1",
  "id": "VERS-08B",
  "version": 1,
  "titre": "Formes poétiques",
  "discipline": "francais",
  "statut": "apercu",
  "homologation": "non_documentee",
  "support": "moteur_autonome",
  "rattachements": [
    { "notion_id": "la-versification", "etape": "entrainement" },
    { "notion_id": "le-sonnet", "etape": "entrainement" }
  ],
  "competences": [],
  "adaptateur": "MBFExercice.surveiller(()=>mode===0&&n===4,()=>({points:score}))",
  "series": [
    { "id": "bleue", "niveau": "bleue", "maximum": 4, "rendu": "html-integral",
      "source": { "commit": "<commit 40 caractères>", "chemin": "<chemin du HTML>", "blob": "<git rev-parse commit:chemin>" } }
  ]
}
```

4. Obtenir l'empreinte d'un fichier avec `git rev-parse <commit>:<chemin>`.
5. Vérifier que chaque `notion_id` existe dans `data/catalogue.json` du moteur. Pour l'instant, l'étape est toujours `entrainement`.

## Émission du résultat (adaptateur)

Le moteur doit savoir qu'une série est terminée et connaître ses points. Deux possibilités :

- **Sans modifier le HTML** : l'`adaptateur` est une ligne de JavaScript (2 000 caractères au plus) exécutée après le HTML de la série. `MBFExercice.surveiller(condition, résultat)` observe la page après chaque clic ou saisie. La première fois que `condition()` devient vraie, il transmet `résultat()`, c'est-à-dire `{points: …}`. La condition s'appuie sur les variables de la série (écran de bilan, mode « moteur de révision »).
- **Dans les futures productions** : appeler directement `window.MBFExercice?.terminer({points: score})` à l'affichage du bilan. L'adaptateur devient alors inutile (`null`).

Le moteur n'accepte un résultat que dans les cas suivants :
- il vient du canal privé ouvert avec la série (un message forgé est ignoré) ;
- il porte l'identité, la version et la série attendues ;
- ses points sont un entier compris entre 0 et le `maximum` déclaré.

## Statuts

| statut | où il apparaît | résultats |
|---|---|---|
| `apercu` | laboratoire uniquement (hôtes locaux `.local` / `.test` / localhost) | non enregistrés, avec la mention « Aperçu du laboratoire » |
| `publie` | partout ; exige `"homologation": "validee"` et `homologation_preuve` (date, auteur et document de la validation) | progression enregistrée dans le compte (PERSIST, domaine `exercises`) et score de série dans V7 (reçu, agrégat par série) |
| `retire` | nulle part | l'historique déjà enregistré est conservé |

## Mettre à jour ou retirer

- **Correction du contenu ou du barème** : augmenter `version` et pointer les nouvelles sources. Les résultats de l'ancienne version restent dans l'historique de l'élève, et les nouveaux sont comptés à part. Après publication de la nouvelle version, le serveur refuse les résultats de l'ancienne.
- **Retrait** : passer `statut` à `retire`, sans supprimer le fichier, pour garder la trace et l'historique.

## Mise en service

Le moteur lit les déclarations à un commit épinglé (`documentation/ERGO-02-exercices-source.json` du dépôt INFRA). L'assemblage refuse toute déclaration invalide, ainsi que toute source dont l'empreinte ne correspond pas. Une série dont la validation pédagogique n'est pas documentée reste en `apercu` : visible au laboratoire seulement, sans enregistrement. Elle ne passe en `publie` qu'avec la preuve de sa validation.

## Exemple de mise à jour : VERS-04 version 2

Les trois séries `versification-04B-*` archivées (VERS-INT.01) appelaient `clear()` dans un `onclick`. Ce nom y désigne `document.clear()`, si bien que la série ne dépassait pas la question 1. Codex les a corrigées (commit `5076062`, dossier `versification/correctifs/VERS-04-clear-20261213/`), en renommant seulement la fonction en `resetRhymeQuestion()`. La déclaration passe en `version` 2 et pointe vers les fichiers corrigés. Les originaux restent cités dans `historique` comme références : ils ne sont ni modifiés ni servis.

La **version 3** remplace ces séries corrigées par leurs jumeaux moteur (`versification/jumeaux/moteur/VERS-04-*.html`), sans l'espace enseignant. Les versions 1 et 2 restent dans `historique`.
