# TEMPS-03 — Les valeurs du présent : bilan du lot

14 décembre 2026. **État : conçu, testé automatiquement, non validé** (porte P4 à franchir). Rien n'est intégré ni déployé.

## Contenu

| Série | Questions | Barème | Support moteur | Support enseignant |
|---|---|---|---|---|
| bleue ★ | 12 phrases construites | 36 | `jumeaux/moteur/TEMPS-03-bleue.html` | `jumeaux/enseignant/TEMPS-03-bleue.html` |
| verte ★★ | 12 citations référencées | 36 | `…/moteur/TEMPS-03-verte.html` | `…/enseignant/TEMPS-03-verte.html` |
| violette ★★★ | 12 extraits + interprétation | 48 | `…/moteur/TEMPS-03-violette.html` | `…/enseignant/TEMPS-03-violette.html` |

- Modèle MOD-GRAM-007 validé : verbes → temps → valeur → indices (→ interprétation en violette). Barème 3/3/4 par question, aides sans pénalité.
- Les cinq valeurs du cours sont toujours proposées. Plusieurs lectures sont acceptées quand le texte les justifie (13 questions).
- Les fichiers moteur ne contiennent ni donnée enseignant, ni bascule, ni mention technique (PROTO-09).
- `TEMPS-03-donnees.json` : relevé complet (identifiants, renvois à la banque TEMPS-02). `TEMPS-03-apercu.html` : les 6 séries réunies pour la relecture (jamais servi).
- Outils : `outils/temps03_source.py` (questions), `generer_series.py`, `controler_temps03.py`, `corpus_temps03.mjs`, `tester_temps03.cjs`.
- Banque TEMPS-02 : ajout de l'entrée 52 (sous-extrait de 35, Lettres persanes).

## Répartition des valeurs (une question à double lecture compte pour chaque valeur)

| | énonciation | habitude | vérité | proche | narration |
|---|---|---|---|---|---|
| bleue (les deux supports) | 3 | 2 | 2 | 3 | 2 |
| verte moteur | 4 | 3 | 4 | 1 | 1 |
| verte enseignant | 4 | 3 | 7 | 1 | 1 |
| violette moteur | 2 | 3 | 4 | 1 | 3 |
| violette enseignant | 4 | 3 | 3 | 1 | 4 |

Écarts assumés : les jumeaux portent sur les mêmes compétences, mais les doubles lectures ne tombent pas toujours sur les mêmes valeurs (corpus authentique). Le passé et le futur proches sont surtout travaillés en bleue, faute de citations nettes.

## Réserves

- **R1 (décision demandée)** : 11 passages de l'espace enseignant recoupent un passage du moteur, par paire sous-extrait / extrait long (Bérénice, Tartuffe, Le Coche et la Mouche, Lettres persanes, Pascal, Descartes, Boileau, Après la bataille, Le Corbeau et le Renard, Le Horla, Le Chêne et le Roseau). Le verbe analysé change dans 8 cas sur 11, mais le texte est partiellement commun. C'est contraire à « phrases et citations différentes ».
- **R2** : « Vois-tu, je sais que tu m'attends » (Hugo) est déjà employé dans GRAM-04 (autre compétence) ; il est en verte de l'espace enseignant seulement.
- **R3** : l'index central est partiel ; l'absence de doublon ne prouve pas l'exhaustivité.
- Graphie modernisée affichée (décision du 14/12) ; graphie d'origine dans la banque.
