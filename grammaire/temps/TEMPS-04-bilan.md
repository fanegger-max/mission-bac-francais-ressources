# TEMPS-04 — Les valeurs de l’imparfait : bilan du lot

14 décembre 2026. **État : conçu et testé automatiquement ; validation pédagogique (P4) non faite.** Rien n’est intégré ni déployé.

## Contenu

| Série | Questions | Barème | Support moteur | Support enseignant |
|---|---|---|---|---|
| bleue ★ | 12 phrases construites | 36 | `jumeaux/moteur/TEMPS-04-bleue.html` | `jumeaux/enseignant/TEMPS-04-bleue.html` |
| verte ★★ | 12 citations référencées | 36 | `…/moteur/TEMPS-04-verte.html` | `…/enseignant/TEMPS-04-verte.html` |
| violette ★★★ | 12 extraits en cascade + interprétation | 79 | `…/moteur/TEMPS-04-violette.html` | `…/enseignant/TEMPS-04-violette.html` |

- Valeurs travaillées : les quatre valeurs du cours du site : second plan, habitude, description, fait ultérieur dans un récit au passé. L’imparfait d’hypothèse et l’imparfait d’atténuation ne sont pas travaillés ; c’est la question posée à l’enseignante sur la carte de décision.
- Modèle MOD-GRAM-007 (v4) : il est réemployé sans changer de règle. Dans les règles de la cascade, « présent » devient « temps étudié ».
- Les remarques faites sur TEMPS-03 sont reprises :
  - La question du temps n’est jamais posée quand un seul verbe est analysé.
  - En violette, la question du temps est posée seulement si l’extrait mêle l’imparfait et d’autres temps. Pour un imparfait, elle est alors corrigée mais non notée.
  - En violette, 2 à 4 verbes sont analysés en cascade : des imparfaits et des verbes à d’autres temps (passé simple, présent, passé composé, plus-que-parfait).
  - Les questions sont mélangées, dans le même ordre pour les deux jumeaux, sans deux valeurs principales identiques de suite.
  - Les chapeaux situent chaque extrait : qui parle, ce qui s’est passé avant.
  - Aucun texte n’est commun aux deux jumeaux.
- Fichiers moteur : aucune donnée enseignant, aucune bascule, aucune mention technique (PROTO-09). Le contrat `mbf-exercice-interactif-v1` est appelé au bilan.
- Outils :
  - `outils/temps04_source.py` : les questions ;
  - `outils/temps04_cascade.py` : les verbes ajoutés en violette ;
  - `outils/conf_temps04.py` : valeurs, mémos, barème ;
  - `outils/banque_temps04.py` : la banque.
- Le générateur et les trois outils de contrôle prennent maintenant le lot en paramètre : `LOT=04 python3 outils/generer_series.py`, et de même pour les contrôles. TEMPS-03 se régénère à l’identique, sauf le bandeau de l’aperçu, et ses 12 parcours de test passent toujours.

## Citations (banque `TEMPS-04-banque-citations-imparfait.json`, 48 entrées)

- Auteurs : La Fontaine (Savetier, Rat de ville, Loup et Chien, Héron, Lièvre et Grenouilles, Laitière), La Fayette, Voltaire, Chateaubriand, Hugo, Lamartine, Nerval, Baudelaire, Flaubert, Maupassant, Zola, Rimbaud, Proust, Leblanc, Marbot, Gourmont, Bladé.
- Chaque texte a été relu sur la page Wikisource indiquée (URL dans la banque). Le 14/12, une comparaison automatique de chaque segment au texte de la page a donné 48 textes sur 48 conformes. Il y a un seul écart, celui de la lettrine de Madame Bovary.
- Écarts assumés et documentés dans la banque :
  - graphie modernisée pour Lamartine (« entendoit », « frappoient », « Tout-à-coup ») et La Fayette (« par-tout ») ;
  - « Mme Aubain » chez Flaubert, où la page porte « M Aubain » parce que l’exposant est perdu ;
  - une coquille de l’édition numérisée de Gourmont (« n’adonné »).
- Coupes signalées par « […] ».
- Doublons :
  - Le vérificateur de corpus (`validation/verifier-corpus-v1.mjs`, inchangé) a comparé les 72 textes à 508 entrées : aucune correspondance.
  - Aucune suite de 6 mots n’est commune avec TEMPS-03.
  - Une même œuvre fournit parfois deux passages différents, par exemple Le Loup et le Chien : les vers 1-2 côté moteur, les vers 3-9 côté enseignant.

## Répartition des valeurs (une question à double lecture compte pour chaque valeur)

| | second plan | habitude | description | fait ultérieur |
|---|---|---|---|---|
| bleue (les deux supports) | 3 | 3 | 3 | 3 |
| verte moteur | 2 | 3 | 6 | 2 |
| verte enseignant | 2 | 3 | 7 | 2 |
| violette moteur (tous les imparfaits analysés) | 6 | 6 | 17 | 2 |
| violette enseignant (tous les imparfaits analysés) | 4 | 10 | 15 | 2 |

Écart assumé : la description domine dans les textes authentiques. Le second plan et le fait ultérieur sont surtout travaillés en bleue. En violette, le fait ultérieur est le verbe principal de 2 extraits par support.

## Tests (14/12/2026)

- `LOT=04 python3 outils/controler_temps03.py` :
  - 72 questions, 0 erreur ;
  - chaque valeur acceptée est couverte par un indice obligatoire ;
  - parité des jumeaux ;
  - barème 36/36/79 dans les deux supports ;
  - 24 citations par support, aucune en commun.
- `LOT=04 node outils/corpus_temps03.mjs` : 72 textes, aucune correspondance.
- `LOT=04 node outils/tester_temps03.cjs`, Chrome sans interface, 390×844, 12 parcours :
  - réponses justes : 36/36, 36/36 et 79/79 ;
  - avec erreurs : 28/36, 28/36, 79/79 (moteur) et 78/79 (enseignant) ;
  - les points transmis sont égaux au score affiché ;
  - 0 erreur JavaScript ;
  - l’aperçu affiche ses 6 cadres sans erreur.

## Réserves

- R1 : les valeurs à double lecture (second plan / description, habitude / description) sont acceptées quand le texte les justifie. L’enseignante peut vouloir en restreindre certaines.
- R2 : l’index central est partiel ; l’absence de doublon ne prouve pas l’exhaustivité.
- R3 : TEMPS-03 verte et violette attendent toujours la validation P4.
