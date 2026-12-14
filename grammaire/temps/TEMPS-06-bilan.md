# TEMPS-06 — Valeurs des temps composés : bilan du lot

14 décembre 2026. **État : conçu et testé automatiquement ; validation pédagogique (P4) non faite.** Rien n’est intégré ni déployé.

Lot enchaîné sans validation intermédiaire, selon la consigne de l’enseignante : « je veux que tu avances en suivant les mêmes règles sur tous les temps, sans mon accord, je validerai les exercices produits à la fin ».

## Contenu

| Série | Questions | Barème | Support moteur | Support enseignant |
|---|---|---|---|---|
| bleue ★ | 12 phrases construites | 48 | `jumeaux/moteur/TEMPS-06-bleue.html` | `jumeaux/enseignant/TEMPS-06-bleue.html` |
| verte ★★ | 12 citations référencées | 48 | `…/moteur/TEMPS-06-verte.html` | `…/enseignant/TEMPS-06-verte.html` |
| violette ★★★ | 12 extraits en cascade + interprétation | 102 | `…/moteur/TEMPS-06-violette.html` | `…/enseignant/TEMPS-06-violette.html` |

- Valeurs travaillées : les deux valeurs du cours du site pour les temps composés.
  - **Antériorité** : action achevée avant une autre action, ou avant un moment.
  - **État résultant** : situation laissée par l’action achevée.
  - Le passé composé « temps du discours » n’est pas évalué, parce qu’il est absent du cours (règle de MOD-GRAM-007).
- Temps des verbes analysés en bleue et verte : passé composé (4 et 3 questions), plus-que-parfait (5 et 6), passé antérieur (3 et 3). Le futur antérieur est laissé à TEMPS-07.
- **Question « quel temps composé ? »** (demande de l’enseignante du 14/12) : pour chaque verbe analysé, l’élève choisit entre passé composé, plus-que-parfait et passé antérieur ; la réponse est notée (1 point), en bleue, en verte et pour chaque verbe à valeur de la violette. Pour garder des barèmes jumeaux égaux, deux verbes du moteur (violette w04, w11) ne demandent plus que le temps, et un verbe de l’enseignant (violette w10, « resta ») est retiré de la cascade.
- La correction nomme le temps composé du verbe analysé. Les consignes affichent la forme entière (« avait écrite »), pas seulement l’auxiliaire.
- Les remarques faites sur TEMPS-03 sont reprises :
  - pas de question du temps quand un seul verbe est analysé ;
  - en violette, 2 à 4 verbes analysés, et une question du temps seulement si les temps se mêlent ;
  - chapeaux qui situent l’extrait ;
  - aucun texte commun aux deux jumeaux.
- La question « passé simple ou imparfait » ajoutée à TEMPS-05 n’est pas reprise : elle tenait à l’opposition de deux temps propre à ce lot.
- **Écart à signaler : l’ordre des questions.** Avec deux valeurs seulement, la règle « jamais deux valeurs principales identiques de suite » imposerait une alternance stricte. La réponse deviendrait alors prévisible, l’inverse de l’effet recherché par le mélange. J’ai donc admis au plus deux questions de suite avec la même valeur (réglage `SUITE_MAX = 2`). Les autres lots gardent la règle d’origine.
- Valeurs à double lecture (antériorité et état résultant acceptés ensemble) : 1 question par série en bleue et en verte, 3 verbes par support en violette. Les deux lectures sont justifiées par un indice décisif chacune.
- Fichiers moteur : aucune donnée enseignant, aucune mention technique (PROTO-09). Le contrat `mbf-exercice-interactif-v1` est appelé au bilan.
- Outils : `outils/temps06_source.py`, `outils/temps06_cascade.py`, `outils/conf_temps06.py`, `outils/banque_temps06.py`.

## Citations (banque `TEMPS-06-banque-citations-temps-composes.json`, 48 entrées)

- Auteurs : La Fontaine (Le Coche et la Mouche, fin), Perrault (Cendrillon, Le Petit Chaperon rouge, La Barbe bleue), Voltaire, Mérimée, Dumas, Musset, Nerval, Baudelaire, Daudet, Zola, Verlaine, Maupassant (Boule de suif, La Parure), Alain-Fournier.
- Chaque texte a été lu sur la page Wikisource indiquée (URL dans la banque). La comparaison automatique de chaque segment au texte de la page donne 48 textes sur 48 conformes.
- Coupes signalées par « […] » :
  - Zola, au lavoir : le début de la phrase est coupé ;
  - La Parure : deux phrases et un astérisme sont omis.
- Doublons :
  - Le vérificateur de corpus a comparé les 72 textes aux 508 entrées de l’index : aucune correspondance.
  - Aucune suite de 6 mots n’est commune avec TEMPS-03, TEMPS-04 ou TEMPS-05, ni entre les deux jumeaux.
  - Le début du Coche et la Mouche est déjà employé en TEMPS-03. Seule la fin de la fable est reprise ici.

## Répartition des valeurs (un verbe à double lecture compte pour chaque valeur)

| | antériorité | état résultant |
|---|---|---|
| bleue (chaque support) | 7 | 6 |
| verte (chaque support) | 7 | 6 |
| violette moteur (tous les verbes analysés avec valeur) | 12 | 10 |
| violette enseignant (tous les verbes analysés avec valeur) | 8 | 13 |

## Tests (14/12/2026)

- `LOT=06 python3 outils/controler_temps03.py` : 72 questions, 0 erreur. Il vérifie aussi :
  - chaque valeur acceptée a un indice obligatoire ;
  - parité des jumeaux ;
  - barème 48/48/102, égal au barème annoncé ;
  - 24 citations par support, aucune en commun ;
  - aucune mention technique côté moteur.
- `LOT=06 node outils/corpus_temps03.mjs` : 72 textes, aucune correspondance.
- `python3 outils/banque_temps06.py` : 48/48 textes conformes aux pages Wikisource.
- `LOT=06 node outils/tester_temps03.cjs`, Chrome sans interface, 390×844, 12 parcours :
  - réponses justes : 48/48, 48/48 et 102/102 ;
  - avec erreurs : 40/48, 40/48 et 98/102 ;
  - les points transmis sont égaux au score affiché ;
  - 0 erreur JavaScript ;
  - l’aperçu affiche ses 6 cadres.
- Le testeur sait maintenant fabriquer une erreur sur une question à double lecture, où aucune valeur n’est fausse : il choisit alors un indice incorrect.

## Réserves

- R1 : avec deux valeurs, une part de réussite au hasard existe en bleue. La justification par les indices compte pour un point sur trois.
- R2 : le plus-que-parfait se prête souvent aux deux lectures. Les doubles lectures acceptées sont signalées ; l’enseignante peut vouloir en restreindre.
- R3 : TEMPS-03 (verte, violette), TEMPS-04, TEMPS-05 et TEMPS-06 attendent la validation P4.
