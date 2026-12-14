# TEMPS-07 — Valeurs du futur et du futur antérieur : bilan du lot

14 décembre 2026. **État : conçu et testé automatiquement ; validation pédagogique (P4) non faite.** Rien n’est intégré ni déployé.

Lot enchaîné sans validation intermédiaire, selon la consigne de l’enseignante (« je validerai les exercices produits à la fin »).

## Contenu

| Série | Questions | Barème | Support moteur | Support enseignant |
|---|---|---|---|---|
| bleue ★ | 12 phrases construites | 48 | `jumeaux/moteur/TEMPS-07-bleue.html` | `jumeaux/enseignant/TEMPS-07-bleue.html` |
| verte ★★ | 12 citations référencées | 48 | `…/moteur/TEMPS-07-verte.html` | `…/enseignant/TEMPS-07-verte.html` |
| violette ★★★ | 12 extraits en cascade + interprétation | 102 | `…/moteur/TEMPS-07-violette.html` | `…/enseignant/TEMPS-07-violette.html` |

- Valeurs : celles du cours du site pour le futur.
  - action à venir ;
  - anticipation dans un récit au passé ;
  - ordre ou conseil ;
  - atténuation ;
  - hypothèse.
- Pour le futur antérieur, le cours ne nomme que « ordre ou conseil ». L’**antériorité** (action achevée avant une autre action future) vient du « système des temps » et de TEMPS-06. Elle est évaluée ici, et c’est à valider par l’enseignante.
- **Question « à quel temps ? »** (demande de l’enseignante du 14/12) :
  - elle est notée pour chaque verbe analysé ;
  - en bleue et en verte, les choix sont futur simple, futur antérieur et deux leurres : conditionnel présent et conditionnel passé ;
  - en violette, la liste complète des temps est proposée, et trois extraits enseignant contiennent un vrai conditionnel présent à identifier (« J’aimerais », « on dirait », « s’habillerait ») ;
  - l’aide de correction rappelle la différence entre -rai et -rais.
- Temps des verbes analysés : futur antérieur pour 3 questions en bleue et 2 en verte dans chaque support ; futur simple pour les autres.
- Hypothèse : en plus de « si + présent », trois tours sont acceptés comme condition implicite : « ou » au sens de « sinon », l’impératif suivi de « et », et le gérondif. Les corrections les expliquent.

## Répartition des valeurs (un verbe à double lecture compte pour chaque valeur)

| | à venir | anticipation | ordre | atténuation | hypothèse | antériorité |
|---|---|---|---|---|---|---|
| bleue (chaque support) | 2 | 2 | 2 | 2 | 2 | 2 |
| verte (chaque support) | 3 | 1 | 2 | 2 | 2 | 2 |
| violette moteur (tous les verbes à valeur) | 11 | 1 | 3 | 1 | 5 | 2 |
| violette enseignant (tous les verbes à valeur) | 11 | 0 | 3 | 1 | 6 | 1 |

L’anticipation est rare dans les textes vérifiables : seuls trois passages authentiques ont été retenus (Mérimée, Hugo, Marbot). Un quatrième, chez la comtesse de Ségur, partageait avec Hugo la suite « comme on le verra plus tard », et a été écarté pour éviter tout texte commun aux jumeaux.

## Citations (48, toutes vérifiées sur Wikisource)

- Sources : Perrault (Les Fées, Le Petit Poucet, Riquet à la Houppe, La Belle au bois dormant, Le Chat botté, Peau d’Âne, Cendrillon, La Barbe bleue) ; La Fontaine (Le Loup et le Chien, Les Deux Pigeons) ; Hugo (Les Misérables, « Ultima verba ») ; Rimbaud (« Sensation ») ; Dumas (Le Comte de Monte-Cristo, chapitres 1, 2, 3 et 5) ; Maupassant (Boule de suif, La Parure) ; Zola (L’Assommoir) ; Mérimée (Mateo Falcone) ; Daudet (La Dernière Classe, La Chèvre de M. Seguin) ; Nerval (Sylvie) ; Alain-Fournier ; Flaubert ; Bladé (La Besace) ; Marbot.
- Banque : `TEMPS-07-banque-citations-futur.json`, identifiants `temps-cand-fu-01` à `temps-cand-fu-48`.
- Écarts de graphie, conservés dans la banque :
  - « çà » est modernisé en « ça » ;
  - « A peine » devient « À peine ».
- Coupes « […] » signalées : F10, F35 (le début, déjà cité en TEMPS-06, est retiré) et F47.

## Tests (14/12/2026)

- `LOT=07 python3 outils/controler_temps03.py` : 72 questions, 0 erreur. Il vérifie aussi :
  - barème 48/48/102, identique entre jumeaux et égal au barème annoncé ;
  - 24 citations par support, aucune en commun ;
  - aucune mention technique côté moteur.
- `LOT=07 node outils/corpus_temps03.mjs` : aucune correspondance avec le corpus.
- Aucune suite de 6 mots n’est commune avec TEMPS-03 à TEMPS-06, ni entre les deux jumeaux.
- `python3 outils/banque_temps07.py` : 48/48 textes conformes aux pages Wikisource.
- `LOT=07 node outils/tester_temps03.cjs`, Chrome sans interface, 390×844, 12 parcours :
  - réponses justes : 48/48, 48/48 et 102/102 ;
  - avec erreurs : 40/48, 40/48 et 98/102 ;
  - les points transmis sont égaux au score affiché ;
  - 0 erreur JavaScript ;
  - l’aperçu affiche ses 6 cadres.
- Générateur : avec la question du temps notée, un extrait où tous les verbes sont au futur est désormais accepté (Rimbaud, « Sensation »). TEMPS-03 à TEMPS-06 ont été régénérés à l’identique.

## Réserves

- R1 : l’antériorité au futur antérieur n’est pas nommée dans le cours. Elle est à confirmer par l’enseignante.
- R2 : les hypothèses implicites (impératif + « et », « ou » au sens de « sinon », gérondif) peuvent dérouter. Une seule est acceptée en double lecture avec « à venir » : Gringoire (moteur), Gamba (enseignant).
- R3 : TEMPS-03 (verte, violette) à TEMPS-07 attendent la validation P4.
