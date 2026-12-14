# TEMPS-03 — Les valeurs du présent : bilan du lot

14 décembre 2026. **État : bleue validée par l'enseignante (moteur et enseignant, 14/12) ; verte et violette conçues et testées, non validées.** Les questions sont présentées dans un ordre mélangé, identique pour les deux jumeaux, sans deux valeurs principales identiques de suite. Rien n'est intégré ni déployé.

## Contenu

| Série | Questions | Barème | Support moteur | Support enseignant |
|---|---|---|---|---|
| bleue ★ | 12 phrases construites | 36 | `jumeaux/moteur/TEMPS-03-bleue.html` | `jumeaux/enseignant/TEMPS-03-bleue.html` |
| verte ★★ | 12 citations référencées | 36 | `…/moteur/TEMPS-03-verte.html` | `…/enseignant/TEMPS-03-verte.html` |
| violette ★★★ | 12 extraits en cascade + interprétation | 72 | `…/moteur/TEMPS-03-violette.html` | `…/enseignant/TEMPS-03-violette.html` |

- Modèle MOD-GRAM-007 (v3) : verbes → valeur → indices ; en violette, cascade de 2 ou 3 verbes puis interprétation. La question du temps n'est posée que dans les extraits violets qui mêlent le présent et un autre temps (décision du 14/12). Bleue et verte : 3 points par question ; aides sans pénalité.
- Les cinq valeurs du cours sont toujours proposées. Plusieurs lectures sont acceptées quand le texte les justifie.
- Les fichiers moteur ne contiennent ni donnée enseignant, ni bascule, ni mention technique (PROTO-09).
- `TEMPS-03-donnees.json` : relevé complet (identifiants, renvois à la banque TEMPS-02). `TEMPS-03-apercu.html` : les 6 séries réunies pour la relecture (jamais servi).
- Outils : `outils/temps03_source.py` (questions), `generer_series.py`, `controler_temps03.py`, `corpus_temps03.mjs`, `tester_temps03.cjs`.
- Banque TEMPS-02 : ajout des entrées 52 à 62 (52 n'est plus employée après TEMPS-03b).

## Violette en cascade (TEMPS-03c, décision du 14/12)

Après le repérage des verbes, l'élève analyse 2 ou 3 verbes l'un après l'autre. Un verbe à un autre temps que le présent : son temps (1 point). Un présent : sa valeur et ses indices (2 points) ; si l'extrait mêle plusieurs temps, son temps est aussi demandé et corrigé, sans être noté. L'interprétation finale porte sur le contraste. Les verbes ajoutés sont décrits dans `outils/temps03c_cascade.py` (8 présents et 8 verbes à d'autres temps dans le moteur, 9 présents et 6 verbes à d'autres temps dans l'espace enseignant). Barème : 72 points dans chaque support. La liste des temps comprend désormais l'impératif présent.

## Répartition des valeurs (une question à double lecture compte pour chaque valeur)

| | énonciation | habitude | vérité | proche | narration |
|---|---|---|---|---|---|
| bleue (les deux supports) | 3 | 2 | 2 | 3 | 2 |
| verte moteur | 4 | 3 | 4 | 1 | 1 |
| verte enseignant | 4 | 3 | 6 | 0 | 1 |
| violette moteur (tous les présents analysés) | 3 | 5 | 7 | 2 | 6 |
| violette enseignant (tous les présents analysés) | 6 | 5 | 4 | 1 | 8 |

Écarts assumés : les jumeaux portent sur les mêmes compétences, mais les doubles lectures ne tombent pas toujours sur les mêmes valeurs (corpus authentique). Le passé et le futur proches sont surtout travaillés en bleue, faute de citations nettes.

## Réserves

- **R1 (levée par TEMPS-03b, décision du 14/12)** : les 11 passages de l'espace enseignant qui recoupaient un passage du moteur ont été remplacés par des citations nouvelles, vérifiées mot pour mot sur Wikisource : Corneille (Le Cid I, 6), Molière (L'Avare IV, 7), La Fontaine (Le Rat de ville et le Rat des champs ; La Grenouille qui se veut faire aussi grosse que le Bœuf ; La Mort et le Bûcheron), Verlaine (Mon rêve familier), La Rochefoucauld (Maximes, CIX), Racine (Phèdre I, 1 et V, 6), La Bruyère (De l'homme), Boileau (L'Art poétique, chant I). Le moteur n'a pas changé. Effet sur la répartition : la verte enseignant perd sa question de futur proche (Tartuffe, double lecture) et une double lecture habitude / vérité ; la violette enseignant garde ses valeurs, sauf la question 6, qui n'accepte plus que la vérité générale.
- **R2** : « Vois-tu, je sais que tu m'attends » (Hugo) est déjà employé dans GRAM-04 (autre compétence) ; il est en verte de l'espace enseignant seulement.
- **R3** : l'index central est partiel ; l'absence de doublon ne prouve pas l'exhaustivité.
- Graphie modernisée affichée (décision du 14/12) ; graphie d'origine dans la banque.
