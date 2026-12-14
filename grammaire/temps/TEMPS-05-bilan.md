# TEMPS-05 — Passé simple et imparfait (premier plan, second plan) : bilan du lot

14 décembre 2026. **État : conçu et testé automatiquement ; validation pédagogique (P4) non faite.** Rien n’est intégré ni déployé.

Lot enchaîné sans validation intermédiaire, selon la consigne de l’enseignante : « je veux que tu avances en suivant les mêmes règles sur tous les temps, sans mon accord, je validerai les exercices produits à la fin ».

## Contenu

| Série | Questions | Barème | Support moteur | Support enseignant |
|---|---|---|---|---|
| bleue ★ | 12 phrases construites | 48 | `jumeaux/moteur/TEMPS-05-bleue.html` | `jumeaux/enseignant/TEMPS-05-bleue.html` |
| verte ★★ | 12 citations référencées | 48 | `…/moteur/TEMPS-05-verte.html` | `…/enseignant/TEMPS-05-verte.html` |
| violette ★★★ | 12 extraits en cascade + interprétation | 114 | `…/moteur/TEMPS-05-violette.html` | `…/enseignant/TEMPS-05-violette.html` |

- Le verbe analysé est tantôt au passé simple, tantôt à l’imparfait. L’élève choisit parmi cinq valeurs :
  - passé simple : premier plan (action délimitée qui fait avancer le récit), succession d’actions ;
  - imparfait : second plan (action en cours sur laquelle se détache un passé simple), description, habitude.
- Les explications d’erreur disent pourquoi une valeur de l’autre temps ne convient pas (« Ce verbe est au passé simple : il présente une action délimitée, pas un arrière-plan »).
- En violette, un même extrait fait analyser la valeur de verbes aux deux temps (par exemple un imparfait de second plan puis le passé simple qui l’interrompt). Les autres verbes de la cascade (plus-que-parfait, présent, passé composé…) reçoivent la question du temps.
- Modèle MOD-GRAM-007, passé en v5 sans changer de règle. Seule la cascade est élargie : elle peut faire analyser deux temps avec leur valeur.
- **Question « passé simple ou imparfait ? »** ajoutée à la demande de l’enseignante (14/12 : « il peut être intéressant de demander aux élèves de distinguer ces deux temps et donc de rajouter une question passé simple/ imparfait ») :
  - en bleue et verte, elle est posée pour le verbe analysé, avec deux choix (passé simple, imparfait), et notée 1 point : 4 points par question ;
  - en violette, elle est posée pour chaque verbe analysé ; pour un passé simple ou un imparfait, elle est notée 1 point en plus de la valeur et des indices ; les autres temps gardent la liste complète des temps ;
  - cette exception à la règle de TEMPS-03 vaut pour ce lot seul (réglage `QUESTION_TEMPS` de `conf_temps05.py`) ; TEMPS-03 et TEMPS-04 sont inchangés.
- Les autres remarques faites sur TEMPS-03 sont reprises :
  - 2 à 4 verbes en cascade ;
  - questions mélangées, même ordre pour les deux jumeaux, jamais deux valeurs principales identiques de suite ;
  - chapeaux qui situent l’extrait ;
  - aucun texte commun aux deux jumeaux.
- Fichiers moteur : aucune donnée enseignant, aucune mention technique (PROTO-09). Le contrat `mbf-exercice-interactif-v1` est appelé au bilan.
- Outils :
  - `outils/temps05_source.py` : les questions ;
  - `outils/temps05_cascade.py` : les verbes ajoutés en violette ;
  - `outils/conf_temps05.py` : valeurs, mémos, barème ;
  - `outils/banque_temps05.py` : la banque, avec une revérification automatique sur Wikisource ;
  - `outils/wikisource.py` : lecture des pages Wikisource et comparaison segment par segment.
- Changements du générateur et des contrôles :
  - Le générateur accepte plusieurs temps analysés avec valeur dans une même cascade.
  - Il refuse un verbe qui n’aurait ni valeur ni question de temps. Un cas a été corrigé ainsi dans la violette moteur (« La Ficelle ») : l’imparfait « trouvait » remplace le passif « fut pris ».
  - Le motif PROTO-09 du contrôleur ne compte plus que les mots entiers. « aperçut » et « traversions » étaient pris pour « aperçu » et « version ».
  - TEMPS-03 et TEMPS-04 se régénèrent à l’identique.

## Citations (banque `TEMPS-05-banque-citations-passe-simple.json`, 48 entrées)

- Auteurs : La Fontaine (Corbeau et Renard, Lion et Rat, Animaux malades de la peste, Colombe et Fourmi, Renard et Cigogne), Perrault (Cendrillon, La Barbe bleue, Le Petit Chaperon rouge), Voltaire, Mérimée, Dumas, Nerval, Verne, Daudet, Zola, Maupassant (La Ficelle, Boule de suif, La Parure), Bladé, Gourmont, Alain-Fournier, Marbot.
- Chaque texte a été lu sur la page Wikisource indiquée (URL dans la banque). La comparaison automatique de chaque segment au texte de la page donne 48 textes sur 48 conformes.
- Écarts documentés :
  - « très-fort » (Le Renard et la Cigogne) est modernisé en « très fort » ;
  - « Mme » (La Parure) est écrit avec exposant sur la page.
- Coupes signalées par « […] ».
- Doublons :
  - Le vérificateur de corpus (inchangé) a trouvé 3 correspondances au premier passage. Le début de La Cigale et la Fourmi et la suite du Renard et la Cigogne étaient déjà employés sur le site ou dans le corpus ; le début du Loup et l’Agneau est un texte exclu. Les trois ont été remplacés par Nerval (« Je descendis chez le concierge »), Perrault (Cendrillon, retour du premier bal) et Maupassant (La Parure, le coffret de Mme Forestier). Le deuxième passage n’a trouvé aucune correspondance.
  - Aucune suite de 6 mots n’est commune avec TEMPS-03.
  - Avec TEMPS-04, la seule suite commune est le nom « monsieur le baron de Thunder-ten-tronckh », dans deux passages différents de Candide.

## Répartition des valeurs (un verbe à double lecture compte pour chaque valeur)

| | premier plan | succession | second plan | description | habitude |
|---|---|---|---|---|---|
| bleue (les deux supports) | 3 | 2 | 3 | 2 | 2 |
| verte moteur | 3 | 3 | 2 | 2 | 2 |
| verte enseignant | 3 | 3 | 2 | 4 | 2 |
| violette moteur (tous les verbes analysés avec valeur) | 7 | 9 | 5 | 11 | 1 |
| violette enseignant (tous les verbes analysés avec valeur) | 8 | 9 | 5 | 11 | 1 |

Écart assumé : l’habitude, déjà travaillée en TEMPS-04, est peu présente en violette. Le lot porte sur l’opposition des plans du récit.

## Tests (14/12/2026)

- `LOT=05 python3 outils/controler_temps03.py` :
  - 72 questions, 0 erreur ;
  - chaque valeur acceptée est couverte par un indice obligatoire ;
  - parité des jumeaux ;
  - barème 48/48/114 dans les deux supports, égal au barème annoncé ;
  - 24 citations par support, aucune en commun.
- `LOT=05 node outils/corpus_temps03.mjs` : 72 textes contre 508 entrées, aucune correspondance après remplacement.
- `python3 outils/banque_temps05.py` : 48/48 textes conformes aux pages Wikisource.
- `LOT=05 node outils/tester_temps03.cjs`, Chrome sans interface, 390×844, 12 parcours :
  - réponses justes : 48/48, 48/48 et 114/114 ;
  - avec erreurs : 40/48, 40/48 et 110/114 ;
  - les points transmis sont égaux au score affiché ;
  - 0 erreur JavaScript ;
  - l’aperçu affiche ses 6 cadres sans erreur.

Le parcours « avec erreurs » de la violette se trompe sur le temps du premier verbe analysé, une question sur trois : 4 points perdus sur 114.

## Réserves

- R1 : les valeurs à double lecture (second plan / description notamment) sont acceptées quand le texte les justifie. L’enseignante peut vouloir en restreindre certaines.
- R2 : l’index central est partiel ; l’absence de doublon ne prouve pas l’exhaustivité.
- R3 : TEMPS-03 (verte, violette), TEMPS-04 et TEMPS-05 attendent la validation P4.
