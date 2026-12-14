# Chantier « Valeurs des temps » — Lot TEMPS-00 : bilan initial

13 décembre 2026. Étape 7 de la feuille de route uniquement : audit, modèles réutilisables, cartographie, plan par lots, besoins techniques. **Aucun exercice produit, aucune écriture dans GitHub, aucun fichier partagé modifié, aucun test applicatif.**

Identifiant de chantier `TEMPS` et identifiants proposés ci-dessous : **propositions à valider** (vérifiés libres, voir §6).

---

## 1. Références lues (P0)

| Référence | Version |
|---|---|
| `pilotage/DEMARRER-ICI.md` (v5), `PILOTAGE-07`, `index-chantiers-v1.json`, `chantiers/INDEX.json`, `ARCH.json` (extraits) | ressources `main` 0dd6b02 |
| `protocole-production-general.md` (P0–P5, PROTO-03/04/05/08) | idem |
| `protocole-production-jumelle-grammaire-v1.json` | idem |
| `validation/protocole-recette-modeles-v1.json` (section `production_generale`) | idem |
| `MOD-GRAM-001` à `006`, `catalogue-modeles-exercices-v1.json`, `ARCH-04R-11` (CP-GRAM-001 à 012), `ARCH-04R-15` | idem |
| `composants/experimental/` (question-validator, criteria-feedback, exercise-report, selection-*, memos-grammaire) | idem |
| `corpus/index.json` (338 entrées) | idem |
| Dépôt exercices : `verbe/index.html`, `preparation/verbe-application.json`, `banque-grammaire-bac.html` | mission-bac-exercices a6645f0 |
| Dépôt moteur : `data/catalogue.json` (module `le-verbe`), `preparation/verbe-differencie.json` | mission-bac-francais-revisions bb2f581 |
| Site : page « Le verbe : temps, modes et aspects » (`/le-verbe-seconde/`) | lecture du 13/12/2026 |

**Non accessibles :** dépôt espace enseignant (privé) → les exercices enseignants éventuels sur les temps n'ont **pas** pu être vérifiés. Fiches INFRA privées non consultées (non nécessaires à ce lot).

---

## 2. Audit des ressources existantes

### 2.1 Cours du site — `/le-verbe-seconde/`
Structure : I. modes, temps simples/composés, aspect accompli/inaccompli ; II. valeurs des temps de l'indicatif ; III. indicatif ou subjonctif ; IV. lien vers l'entraînement (100 questions) et la méthode de la question de grammaire.

Valeurs nommées par le cours (**terminologie à reprendre telle quelle dans les exercices**) :

| Temps | Valeurs du cours |
|---|---|
| Présent | énonciation, habitude, vérité générale, passé ou futur proche, narration |
| Passé simple | action délimitée au premier plan, succession d'actions |
| Imparfait | second plan, habitude, description, fait ultérieur dans un récit au passé |
| Temps composés | antériorité, état résultant |
| Futur | action à venir, anticipation dans un récit au passé, ordre ou conseil, atténuation, hypothèse |
| Futur antérieur | ordre ou conseil |
| Conditionnel présent | futur dans le passé, hypothèse, souhait, demande polie |
| Conditionnel passé | regret ou fait possible non réalisé, demande polie |

**Lacunes constatées dans le cours (à arbitrer, pas à corriger par ce chantier) :**
- « Temps du récit / temps du discours » existe seulement en vidéo, sans trace écrite.
- Futur antérieur : seule la valeur « ordre ou conseil » est nommée ; l'antériorité dans le futur n'apparaît qu'à travers le « système des temps ».
- Valeurs absentes mais fréquentes au lycée : imparfait hypothétique (après *si*), imparfait d'atténuation (« Je voulais vous demander… »), conditionnel d'information non confirmée, passé composé comme temps du discours, présent de narration distinct du présent historique (le cours a « narration »).
- Aucun passage sur les **effets littéraires** des choix temporels.

➡ Décision à prendre : les exercices ne peuvent évaluer une valeur non enseignée (règle PROTO-03). Soit on reste strictement dans la terminologie du cours, soit on prévoit un complément de cours (hors chantier, ressource WP).

### 2.2 Entraînement du site — 100 questions (`mission-bac-exercices/verbe/index.html`)
12 parties : modes (10), temps de l'indicatif (10), temps simples/composés (8), aspect (6), système des temps (6), valeurs du présent (10), imparfait (8), imparfait/passé simple (8), futur/futur antérieur (8), conditionnel (8), indicatif/subjonctif (10), bilan (8).
- Modèle : **QCM à réponse unique** + explication courte. Ni sélection du verbe, ni indices, ni aides progressives.
- Corpus : **phrases construites uniquement**, aucune citation.
- Couvre bien la reconnaissance ; ne couvre pas le raisonnement demandé (indices, valeurs concurrentes, effets).

### 2.3 Moteur autonome — module `le-verbe`
- 10 questions de mini-test + entraînement différencié 20 guidé / 20 intermédiaire / 20 autonome (`verbe-differencie.json`).
- Guidé : QCM avec aide ; intermédiaire et autonome : réponses rédigées avec correction modèle.
- Corpus construit, aucune citation.
- **Anomalie relevée (à signaler au chantier moteur, non corrigée ici)** : `VEA11` demande d'« analyser la forme impersonnelle » alors que la phrase (« Ayant terminé son repas, elle se leva et sortit. ») n'en contient pas.

### 2.4 Banque de grammaire du bac
Des questions sur les circonstancielles et les systèmes hypothétiques analysent déjà des temps (imparfait d'hypothèse, passé simple « fait réalisé »…). Recouvrement à contrôler pour le conditionnel.

### 2.5 Dépôt ressources et index central
- **Aucun modèle, aucune fiche de chantier, aucun identifiant de compétence** sur les temps.
- `corpus/index.json` : **0 entrée** liée aux temps ; les ~170 phrases du site et du moteur sur le verbe **ne sont pas indexées**. Le contrôle des doublons devra donc se faire en plus contre ces deux fichiers (liste locale), en signalant cette limite.

### 2.6 Bilan de l'audit
| Besoin du chantier | Existant | Manque |
|---|---|---|
| Identifier le verbe conjugué | MOD-GRAM-004 (clic sur les verbes, participe séparé) | — |
| Reconnaître le temps | QCM site + moteur | Version raisonnée (indices morphologiques) |
| Valeur en contexte | QCM site + moteur | Indices discriminants, valeurs concurrentes, aides graduées |
| Distinguer plusieurs valeurs | Rien | Tout |
| Articulation des temps dans le récit | Un peu (imparfait/passé simple) | Extraits, plans, ruptures, récit/discours |
| Effets littéraires | Rien | Tout |
| Citations authentiques | Aucune | Toutes (verte et violette) |
| Jumeaux enseignant | Non vérifiable | Tout, a priori |

**Conclusion : rien n'est à recréer ; tout le travail porte sur un niveau absent (raisonnement + corpus littéraire).** Les ressources existantes restent la première étape (reconnaissance) et servent de liste de contrôle des doublons.

---

## 3. Modèles et composants réutilisables

| Élément existant | Statut | Réemploi proposé |
|---|---|---|
| MOD-GRAM-004 — sélection des verbes conjugués (tokens, participe séparé de l'auxiliaire) | extrait V55 à valider | Étape 1 : cliquer le verbe conjugué |
| MOD-GRAM-002 — choix unique + indices | extrait à valider | Étape 2 : temps (mode + temps) |
| MOD-GRAM-003 — choix multiple + indices en 4 catégories (discriminant / complémentaire facultatif / exact mais non pertinent / incorrect) | extrait à valider | Étapes 3–4 : valeur(s) et indices. C'est le modèle le plus proche du besoin |
| `question-validator.mjs` : critères avec listes `accepted` (plusieurs réponses acceptées) | expérimental | Accepter plusieurs interprétations légitimes sans réponse unique imposée |
| `criteria-feedback.mjs`, `exercise-report.mjs` (bilan par critère, `byCompetence`) | expérimental | Correction par critère, bilan |
| Règle MOD-GRAM-001 des étapes dépendantes (rectification sans révéler, premier résultat conservé) | validée sur 001 seulement | **À valider explicitement** si on l'applique (verbe juste avant d'analyser la valeur) |
| CP-GRAM-006/007/008 (aide à la demande, correction contextualisée, « À retenir ») | candidats | Aides graduées, correction, mémo |

**Aucun MOD-GRAM ne couvre l'enchaînement verbe → temps → valeur → indices → interprétation.** Je propose donc un **modèle candidat unique** qui **assemble ces composants sans en créer de nouveau** : `MOD-GRAM-007 — Valeurs des temps en contexte` (identifiant libre ; à ne pas confondre avec le composant CP-GRAM-007). Barèmes propres, sans uniformiser ceux des autres modèles.

### Esquisse du modèle (à valider avant toute production)
Consignes communes aux trois séries :
1. Clique sur le verbe conjugué indiqué (ou sur tous les verbes conjugués en violette).
2. Indique son temps.
3. Choisis sa valeur dans ce contexte (une ou plusieurs si le contexte le permet).
4. Sélectionne les indices qui justifient ta réponse.
5. (Violette, certaines questions) Choisis l'effet produit / l'interprétation la plus juste — plusieurs réponses défendables acceptées avec explication.

| Série | Corpus | Ce qui change |
|---|---|---|
| Bleue ★ | phrases construites, indices explicites (adverbes, compléments de temps, situation) | un verbe ciblé, valeur nette |
| Verte ★★ | citations authentiques référencées (auteur, œuvre, localisation) | un verbe ciblé, indices moins explicites |
| Violette ★★★ | extraits plus longs, plusieurs verbes, valeurs concurrentes | plusieurs verbes, justification obligatoire, effet littéraire |

Barème indicatif (à valider) : 1 point verbe + temps, 1 point valeur, 1 point justification (au moins un indice discriminant, aucun indice incorrect), +1 point interprétation en violette. Aides : niveau 1 = question de méthode (« Observe le complément de temps »), niveau 2 = mise en évidence de la zone sans réponse ; l'aide utilisée est consignée (PROTO-04.B).

---

## 4. Cartographie des compétences (proposition)

Espace de noms proposé, conforme à la convention existante `grammaire.<notion>.<opération>` : **`grammaire.temps.*`** (aucun identifiant de ce préfixe n'existe). Axes : **M** morphologie, **T** valeur temporelle, **A** aspect, **Mo** valeur modale, **E** effet littéraire.

| # | Identifiant proposé | Contenu | Axes | Niveau |
|---|---|---|---|---|
| C0 | `grammaire.temps.reperer_verbe` | repérer le verbe conjugué, formes composées (auxiliaire + participe) | M | 5e → 2de |
| C1 | `grammaire.temps.identifier_temps` | mode et temps par les marques morphologiques | M | 5e → 2de |
| C2 | `grammaire.temps.aspect` | accompli / inaccompli ; action délimitée / non délimitée | A | 4e → 2de |
| C3 | `grammaire.temps.valeur_present` | énonciation, habitude, vérité générale, passé/futur proche, narration | T | 5e → 2de |
| C4 | `grammaire.temps.valeur_imparfait` | second plan, habitude, description, fait ultérieur (+ hypothèse, atténuation si cours complété) | T A Mo | 5e → 1re |
| C5 | `grammaire.temps.valeur_passe_simple` | premier plan, action délimitée, succession | T A | 5e → 2de |
| C6 | `grammaire.temps.valeur_temps_composes` | antériorité, état résultant, (passé composé temps du discours) | T A | 4e → 2de |
| C7 | `grammaire.temps.valeur_futur` | futur simple et antérieur : à venir, anticipation, ordre, atténuation, hypothèse | T Mo | 4e → 2de |
| C8 | `grammaire.temps.valeur_conditionnel` | **temporel** (futur dans le passé) / **modal** (hypothèse, irréel, souhait, politesse, regret) | T Mo | 4e → 1re |
| C9 | `grammaire.temps.justifier_indices` | sélectionner les indices discriminants, écarter les leurres | transversal | toutes |
| C10 | `grammaire.temps.articulation_recit` | premier/second plan, récit/discours, ruptures, présent de narration | T A E | 3e → 1re |
| C11 | `grammaire.temps.effets_litteraires` | interpréter l'effet d'un choix temporel (dramatisation, suspension, généralisation…) | E | 2de → bac |

Progression proposée : C0–C1 servent de **prérequis intégrés** à chaque exercice (étapes 1–2) plutôt que d'exercice séparé, puisque la reconnaissance est déjà couverte par le site et le moteur. C9 est évaluée dans tous les exercices. C10–C11 arrivent en fin de parcours.

Ancrage programme : la classe de Seconde étudie le verbe sous l'angle de ses valeurs temporelles, aspectuelles et modales (programme de 2019, cf. [annexe annotée SNES](https://www.snes.edu/IMG/pdf/francais_annexe-1_2e_bo-annote.pdf)) ; en Première, ces compétences servent surtout à l'explication de texte et aux systèmes hypothétiques de la question de grammaire. *La liste exacte des notions de grammaire du bac en vigueur reste à revérifier avant le lot 8.*

---

## 5. Plan de production numéroté par lots

Chaque lot exercice applique P0–P5 et produit **2 jumeaux × 3 séries × 12 questions** (72 questions), corpus distincts, aperçu testable des 6 séries. États tenus séparément : conçu / testable / validé / archivé / intégré.

| Lot | Contenu | Compétences | Livrable | Validation attendue |
|---|---|---|---|---|
| **TEMPS-00** | Ce bilan | — | ce document | identifiants + plan |
| **TEMPS-01** | Fiche `pilotage/chantiers/TEMPS.json` (modèle commun), fiche de raccordement P3a, modèle candidat `MOD-GRAM-007` en JSON, **aperçu prototype avec 3 questions fictives** pour tester l'interaction | — | branche dédiée | interactions, barème, aides |
| **TEMPS-02** | Liste locale de contrôle des doublons (phrases du site + moteur), banque de citations candidates **vérifiées à la source** pour les lots 3–5 | — | fichier de corpus candidat | sources |
| **TEMPS-03** | Exercice 1 — Valeurs du présent | C0 C1 C3 C9 | 6 séries + aperçu | contenu |
| **TEMPS-04** | Exercice 2 — Valeurs de l'imparfait | C4 C2 C9 | idem | idem |
| **TEMPS-05** | Exercice 3 — Passé simple et imparfait : premier et second plan | C5 C4 C2 C9 | idem | idem |
| **TEMPS-06** | Exercice 4 — Valeurs des temps composés | C6 C2 C9 | idem | idem |
| **TEMPS-07** | Exercice 5 — Futur et futur antérieur | C7 C9 | idem | idem |
| **TEMPS-08** | Exercice 6 — Conditionnel : valeurs temporelles et modales (et systèmes hypothétiques) | C8 C4 C9 | idem | idem |
| **TEMPS-09** | Exercice 7 — Articulation des temps dans le récit | C10 + révision | idem (violette sur extraits longs) | idem |
| **TEMPS-10** | Exercice 8 — Effets littéraires des choix temporels (préparation bac) | C11 C10 | idem | idem |
| **TEMPS-11** | Archivage final, actualisation des index (après coordination INDEX), bilan des portes | — | fiche + index | intégration éventuelle |

Chaque lot exercice se découpe si besoin en sous-lots (.A bleue, .B verte, .C violette, .D aperçu et recette) pour que vous puissiez tester série par série. Volume total : 8 exercices × 72 = **576 questions**, dont environ **380 citations authentiques** (verte + violette, deux supports) : c'est le principal poste de travail.

---

## 6. Identifiants vérifiés

| Proposé | Vérification |
|---|---|
| Chantier `TEMPS` | absent de `index-chantiers-v1.json` (ARCH, INDEX, GLOSSAIRE, ENSEIGNANT, MOTEUR, WP, SYNC, THEATRE, ROM) |
| Lots `TEMPS-xx` | aucun préfixe concurrent |
| `MOD-GRAM-007` | absent ; seuls MOD-GRAM-001 à 006 existent (CP-GRAM-007 est un composant, sans conflit) |
| `grammaire.temps.*` | aucune occurrence dans l'index ni les fichiers JSON du dépôt |

Alternative possible : numérotation `GRAM-06` (après GRAM-04 phrase complexe et GRAM-05 expansions). Je la déconseille : ARCH-04R.15 signale déjà la confusion GRAM-05 / MOD-GRAM-005, et GRAM-06 se confondrait avec MOD-GRAM-006.

---

## 7. Besoins techniques et blocages

1. **Écriture GitHub** : le dépôt n'est pas encore rattaché à ce fil. Il faut l'ajouter au projet puis votre accord pour pousser la branche `chantier/temps` (aucune fusion, aucune PR sans accord).
2. **Espace enseignant (dépôt privé)** : impossible de vérifier ses exercices existants ni son format. Les jumeaux enseignants seront produits au même format que le moteur, archivés et prévisualisés, sans intégration. Dites-moi s'il existe déjà des exercices sur les temps côté enseignant.
3. **Modèle** : aucun MOD-GRAM ne couvre le besoin → validation de `MOD-GRAM-007` (TEMPS-01) avant production. Aucun nouveau composant : assemblage des composants expérimentaux existants dans un aperçu HTML isolé (comme `variantes/moteur/gram-00x-trois-series-vN.html`), sans toucher au moteur actif ni aux composants réservés à REV-COMPTES.07.
4. **Réponses multiples légitimes** : supportées par les listes `accepted` du validateur expérimental ; à confirmer dans l'aperçu TEMPS-01.
5. **Index central** (fichier partagé) : aucune entrée sur les temps ; l'import des phrases existantes et l'ajout des nouvelles demandent une coordination avec le chantier INDEX. En attendant, contrôle sur une liste locale, limite signalée.
6. **Registre de compétences** absent : P3a bloqué, comme pour GRAM-04. Les identifiants `grammaire.temps.*` restent des propositions.
7. **Raccordement à la progression** (P3b/P5b) bloqué par REV-COMPTES.07 : seuls conception, aperçu, validation et archivage sont possibles pour l'instant.
8. **Vérification des citations** : le site n'est pas accessible directement depuis mon environnement (lecture faite par un autre moyen) ; l'accès aux sources (Wikisource, Gallica) est à confirmer au lot TEMPS-02. Toute citation non vérifiable sera écartée.
9. **Signalements hors chantier** : anomalie `VEA11` (moteur) ; lacunes du cours (§2.1).

---

## 8. Bilan de conformité du lot TEMPS-00

| Porte | Statut | Motif |
|---|---|---|
| P0 | réussi, avec limites | références lues ; espace enseignant inaccessible |
| P1 | non applicable | aucun corpus produit ; couverture de l'index contrôlée (0 entrée temps) |
| P2 | non applicable | aucun exercice |
| P3a | bloqué (connu) | pas de registre de compétences ; identifiants proposés |
| P4/P5 | non applicable | aucun aperçu, aucune archive |
| Contrôles statiques PROTO-08 | non applicables | format GRAM-04 V4 uniquement |

Prochain lot proposé : **TEMPS-01**, après validation des identifiants et du plan.
