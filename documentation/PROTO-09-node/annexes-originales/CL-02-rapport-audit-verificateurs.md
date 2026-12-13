# CL-02 — Audit indépendant des vérificateurs PROTO-08 (Mission Bac Français)

**Dépôt** : `fanegger-max/mission-bac-francais-ressources` — **commit audité : `1774fad`** (« Record executed regression checks and scope »)
**Date** : 13 décembre 2026 · **Environnement** : Node v22.23.5, clone local en lecture seule, copies temporaires pour tout le reste.
**Aucun fichier GitHub n'a été modifié** (aucun accès en écriture utilisé ; `git status` du clone = vide à la fin). Aucune architecture modifiée, aucun système concurrent : les correctifs proposés gardent les mêmes fonctions, exports et formes de retour.

---

## 0. Légende : ce qui est TESTÉ / ce qui est HYPOTHÈSE

| Marque | Sens |
|---|---|
| **[TESTÉ]** | Exécuté dans mon environnement, résultat observé et consigné |
| **[LU]** | Constaté par lecture du code ou d'un fichier, non exécuté |
| **[HYPOTHÈSE]** | Raisonnement non vérifié par exécution |

Les numéros de ligne renvoient aux fichiers **d'origine** (commit `1774fad`).

---

## 1. Synthèse

1. **[TESTÉ]** Les 26 tests existants passent réellement (26/26, code de sortie 0).
2. **[TESTÉ]** Les vérificateurs sont **corrects sur les données actuelles** : 0 erreur de structure sur les 36 questions / 170 critères réels ; la normalisation du corpus est cohérente avec les 338 `cle_normalisee` de l'index ; un balayage complémentaire des données réelles (cohérence tokens/texte, bornes des indices, chevauchement de clauses…) ne trouve **aucune anomalie dans les données**. Les problèmes ci-dessous sont des **angles morts des vérificateurs**, pas des défauts actuels du contenu.
3. **[TESTÉ]** Les 26 tests sont **peu discriminants** : un test de mutation (74 pannes injectées une à une dans le code) n'en détecte que **24 (≈ 32 %)**. 50 pannes survivent, dont des contrôles entiers jamais exercés (`delimitations`, supports inversés, identifiant de question partagé, `model.id`, etc.).
4. **[TESTÉ]** Une batterie de **40 sondes complémentaires** révèle **29 anomalies ou limites** sur le code d'origine. Après mes correctifs : **33/40 conformes, 22 anomalies corrigées, 0 régression**, 26/26 tests d'origine toujours verts (avec une fixture à corriger, voir A02), 0 faux rejet sur les données réelles.
5. **Trois anomalies de gravité haute** permettent d'**accepter un exercice incorrect** : A01 (réponses acceptées non validées), A02 (jumeaux « identiques » acceptés, notamment par la fixture même des tests), A03 (textes exclus de l'index ignorés).

---

## 2. Anomalies confirmées

Gravité : **haute** = un exercice incorrect peut être accepté ; **moyenne** = contrôle manquant ou verdict non fiable (dont les plantages, qui *échouent fermé* mais sans diagnostic) ; **basse** = limite, confort, cohérence.

Préambule commun pour reproduire (à exécuter depuis `validation/`, Node ≥ 18, ESM) :

```js
import {readFileSync} from "node:fs";
import {inspect} from "./verifier-structure-gram04-v1.mjs";
import {inspectCorpus} from "./verifier-corpus-v1.mjs";
import {compareTwins} from "./verifier-jumeaux-gram04-v1.mjs";
import {inspectCompetences} from "./verifier-competences-gram04-v1.mjs";
const J=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const data=J("../variantes/moteur/gram-04-donnees-communes-v4.json"),
      model=J("../modeles-pedagogiques/grammaire/MOD-GRAM-001.json"),
      idx=J("../corpus/index.json");
const mk=f=>{const x=structuredClone(data);f(x);return x};
const q0=x=>x.series[0].questions[0], r0=x=>q0(x).analyses[0].rubric[0];
```

### A01 — `accepted` non validé · HAUTE · [TESTÉ] (sondes S01, S02)
- **Fichier** : `verifier-structure-gram04-v1.mjs`, fin de la **L13** : `if(!nonempty(r.correction)||!arr(r.accepted)||!r.accepted.length)bad(...)`
- **Problème** : on vérifie seulement que `accepted` est un tableau non vide. Ni le type ni les bornes de ses éléments. Un critère dont la seule réponse acceptée est `[999]` (hors phrase), `[[]]`, `[null]` ou `[""]` est accepté : l'élève ne peut jamais avoir juste, ou la correction est vide de sens. Inversement, aucune garde contre des réponses « acceptées » absurdes.
- **Reproduction** : `inspect(mk(x=>r0(x).accepted=[[999]]),model).errors.length` → **0** (attendu > 0). Idem avec `[[]]`, `[null]`, `[""]`.
- **Correction** (dans le diff) : après le test existant, `else if(r.accepted.some(v=>!(nonempty(v)||arr(v)&&v.length&&v.every(i=>isIdx(i,q.tokens.length)))))bad(w,"réponse acceptée invalide")` avec `isIdx=(i,n)=>Number.isInteger(i)&&i>=0&&i<n`.
- **Sécurité du correctif** [TESTÉ] : sur les 170 critères réels, tous les indices acceptés sont `< n` (marge min. 4), entiers, triés ; 0 faux rejet.

### A02 — `tokens` jamais reliés à `texte` ; comparaison des jumeaux sur `texte` seul · HAUTE · [TESTÉ] + [LU] (S03, S04, D02, D03)
- **Fichiers** : `verifier-structure-gram04-v1.mjs` **L11** ; `verifier-jumeaux-gram04-v1.mjs` **L12–L14** ; `tests-verificateurs-proto08-v1.mjs` **L19**.
- **Problème** :
  1. La structure exige `texte` non vide et `tokens` non vide, mais **jamais leur cohérence** (ni que les tokens soient des chaînes non vides).
  2. Le comparateur de corpus (`rows()` → `inspectCorpus`) ne regarde **que `texte`**.
  3. **[LU]** L'interface affiche les **tokens** : `gram-04-trois-series-v3.html` contient `tokens.slice(...).join(" ")` et rend `p.tokens.join(" ")`. *Je n'ai pas ouvert l'interface dans un navigateur, et n'ai inspecté que cette version HTML.*
  4. Conséquence **[TESTÉ]** : deux « jumeaux » ayant **mêmes tokens, mêmes clauses, mêmes analyses** (donc la même phrase pour l'élève) mais un champ `texte` réécrit obtiennent `status:"a_examiner"`, `errors:0`, `review:0`.
  5. **C'est exactement la fixture du test existant « structure équivalente fictive »** (L19 : seuls `id` et `texte` sont modifiés). Ce test, vert, valide donc comme « jumeau équivalent » une copie conforme de l'exercice.
- **Reproduction** :
  ```js
  const L={id:"A",twinId:"B",support:"moteur_autonome",data:structuredClone(data)},
        R={id:"B",twinId:"A",support:"espace_enseignant",data:structuredClone(data)};
  for(const s of R.data.series)for(const q of s.questions){q.id="t-"+q.id;q.texte="fixture "+q.id} // tokens inchangés
  compareTwins(L,R,model) // → {status:"a_examiner", errors:[], review:[]}   (attendu : echec)
  ```
  `inspect(mk(x=>q0(x).texte="Tout autre texte."),model).errors.length` → **0** ; `tokens[0]=42` ou `""` → **0**.
- **Correction** : (a) dans `inspect`, rejeter les tokens non-chaînes/vides (`"tokens invalides"`) et exiger `flat(tokens.join(""))===flat(texte)` (`"tokens différents du texte"`, `flat` = NFKC + suppression des espaces + unification des apostrophes) ; (b) **adapter la fixture des tests L19 et L22** pour que `tokens` et `texte` restent cohérents (voir diff : `q.tokens=q.tokens.map(...)`; `q.texte=q.tokens.join(" ")`). Sans (b), l'ancienne fixture est — à raison — rejetée.
- **Sécurité** [TESTÉ] : sur les 36 questions réelles, `tokens` ≈ `texte` partout (0 écart) ; 0 faux rejet.

### A03 — `index.exclusions` ignoré · HAUTE · [TESTÉ] (C05)
- **Fichier** : `verifier-corpus-v1.mjs` **L5 et L7** (seul `index.entrees` est lu).
- **Problème** : l'index réel contient une liste `exclusions` (1 entrée : « Un loup survint à jeun… », motif *« réutilisation signalée par enseignante »*). Un candidat identique à ce texte obtient **0 correspondance** : c'est précisément le cas pour lequel l'exclusion a été créée.
- **Reproduction** : `inspectCorpus([{id:"c",texte:idx.exclusions[0].texte}],idx).matches.length` → **0** (attendu ≥ 1). Vérifié : ce texte n'est pas non plus dans `entrees`.
- **Correction** : charger `index.exclusions`, les normaliser avec la même fonction et les comparer avec `scope:"exclusion"` (même forme de résultat ; `otherUsages` = motif). Voir diff ; `comparisons` est ajusté.
- **Après correctif** [TESTÉ] : 1 correspondance `exclusion/exact`.

### A04 — `marker` / `target` non contrôlés · MOYENNE · [TESTÉ] (S11)
- **Fichier** : `verifier-structure-gram04-v1.mjs` L13 (champs d'analyse jamais lus).
- **Problème** : l'interface utilise ces champs (`tokens.slice(...marker)`). `marker:[99,100]` ou `target:[-5,3]` sont acceptés ; rendu probablement cassé [HYPOTHÈSE sur le symptôme exact].
- **Reproduction** : `Q.analyses[0].marker=[99,100]` → **0 erreur**.
- **Correction** : `isSpan=(v,n)=>arr(v)&&v.length===2&&Number.isInteger(v[0])&&Number.isInteger(v[1])&&v[0]>=0&&v[0]<v[1]&&v[1]<=n` ; erreur `"repère hors des tokens"`. Convention réelle [TESTÉ] : 0 début<0, 0 début≥fin, fin max = n−1.

### A05 — Délimitations qui se croisent / identiques · MOYENNE (croisées), BASSE (identiques) · [TESTÉ] (S05, S06)
- **Fichier** : `verifier-structure-gram04-v1.mjs` L12 (chaque clause est validée isolément).
- **Reproduction** : dans la série violette, une question à 2 clauses, forcer `[1,4]` et `[3,6]` (chevauchement partiel) → **0 erreur** ; deux clauses `[2,5]`/`[2,5]` → **0 erreur**. L'emboîtement reste légitime et doit rester accepté.
- **Correction** : double boucle sur les clauses ; erreurs `"délimitations qui se croisent"` / `"délimitations identiques"` (emboîtement accepté). 0 faux rejet sur les données réelles.

### A06 — Aides absentes et identifiant de critère inconnu non contrôlés · MOYENNE / BASSE · [TESTÉ] (S10, S12)
- **Fichier** : `verifier-structure-gram04-v1.mjs` L13.
- **Problème** : supprimer `analyses[i].aides` est accepté ; un critère nommé `"subordonant"` (faute de frappe) est accepté. Le protocole jumeau impose pourtant des principes d'aide communs.
- **Correction (optionnelle, plus stricte)** : `if(!nonempty(a.aides?.indices?.[r.id]))bad(w,"aide absente")` — détecte aussi indirectement l'identifiant inconnu. [TESTÉ] vérifié sur **170/170 critères réels**. À arbitrer : cela fige l'exigence « une aide par critère » pour GRAM-04 V4.
- **Non patché (décision)** : liste fermée des identifiants de critère. `MOD-GRAM-001.operations` est rédigé en prose (« cible si prévue par le barème »), donc non exploitable tel quel.

### A07 — Normalisation : caractères de format (U+00AD, U+200B…) · MOYENNE · [TESTÉ] (C01, C02)
- **Fichier** : `verifier-corpus-v1.mjs` **L3** : `replace(/[^\p{L}\p{N}]+/gu," ")`.
- **Problème** : le trait d'union conditionnel et l'espace de largeur nulle (catégorie `Cf`, typiques d'un copier-coller depuis PDF/web) sont transformés en **espace**, ce qui **coupe le mot**. Double effet : doublon manqué (`"merveille"` vs `"mer\u00ADveille"` → 0 correspondance) et **fausse inclusion** (`"mer\u200Bveille"` contient « mer » → `inclusion`).
- **Correction** : supprimer `\p{Cf}` avant le remplacement : `s.normalize("NFKC").replace(/\p{Cf}/gu,"").toLowerCase()…`
- **Sécurité** [TESTÉ] : les 338 clés de l'index réel restent identiques à leur `cle_normalisee` (0 écart).

### A08 — Quasi-doublons non détectés · MOYENNE (limite de conception) · [TESTÉ] (C04, D03)
- **Fichiers** : `verifier-corpus-v1.mjs` L6 ; `verifier-jumeaux-gram04-v1.mjs` L13–14.
- **Problème** : seuls « exact » et « inclusion » existent. Un jumeau qui ne diffère de l'autre que d'**un mot par phrase** ne produit **aucun signal** (`status:"a_examiner"`, `errors:0`, `review:0`), alors que la règle jumelle exige des corpus *distincts*.
- **Correction (OPTIONNELLE)** : type `"proche"` = Jaccard sur ensembles de mots ≥ 0,75, avec ≥ 6 mots de chaque côté ; classé `review` côté jumeaux (jamais `errors`).
- **Mesures** [TESTÉ] : bruit sur l'index réel comparé à lui-même (338 entrées, 56 953 paires) : **5** « proche » + 30 inclusions ; **0** correspondance supplémentaire sur les 36 questions réelles. Coût : 1000 × 5000 comparaisons passent de 0,6 s à 1,7 s. Le seuil est un compromis à valider pédagogiquement.

### A09 — Les jumeaux ne comparent pas les compétences · MOYENNE (latente) · [TESTÉ] (D04)
- **Fichier** : `verifier-jumeaux-gram04-v1.mjs` **L10** (clé de profil `[kind,id,weight]`).
- **Problème** : la règle jumelle (DEMARRER-ICI §3) impose des compétences **partagées**. `compareTwins` n'appelle pas `inspectCompetences` et ne compare pas `competenceIds`. Latent : le champ est absent aujourd'hui (170 absences).
- **Reproduction** : `competenceIds=["…delimiter"]` à gauche, `["…identifier_nature"]` à droite → `a_examiner`, 0 signal.
- **Correction** : ajouter `[...(r.competenceIds||[])].sort()` à la clé de profil (signalé dans `review`, message mis à jour).

### A10 — Vérificateur de compétences : succès à vide et registre mal typé · MOYENNE · [TESTÉ] (K01, K02)
- **Fichier** : `verifier-competences-gram04-v1.mjs` **L4 et L6**.
- **Reproduction** : `inspectCompetences({modele_id:"phrase-complexe-04",version:4,series:[]},["x"]).status` → **`"a_examiner"`** (aucune série, rien n'a été contrôlé). `inspectCompetences(x,"test")` : la chaîne devient l'ensemble `{t,e,s}`, et la compétence `"t"` est « connue ».
- **Correction** : issue `"vide"` si `series` est vide ou si une série n'a aucun critère ; refuser (exception) un `knownIds` qui n'est ni tableau ni `Set`.

### A11 — Plantages au lieu de verdicts · MOYENNE (échec fermé, mais non diagnostiqué) · [TESTÉ] (S09, K03, D01)
- `inspect` : une valeur `null` dans `series`, `questions`, `clauses`, `analyses` ou `rubric` lève `TypeError` (5 cas confirmés) au lieu d'une erreur structurée.
- `inspectCompetences` : `analyses`, `rubric` ou `questions` absents → `TypeError` (3 cas confirmés).
- `compareTwins` : un `texte` de `"..."` passe la structure (non vide) mais `inspectCorpus` lève (« entrée invalide ») → **exception** au lieu de `status:"echec"` (D01).
- **Correction** : gardes `obj()`/`Array.isArray` (voir diff) ; `try/catch` autour de `inspectCorpus` dans `compareTwins` renvoyant `{status:"echec",errors:[…,"Corpus non comparable : …"]}`.

### A12 — Limites et incohérences mineures · BASSE · [TESTÉ] (S08, C03, C06, C07, C10, D08, K04, K05 + observation sur le retour de `compareTwins`)
- **S08** (structure L16) : seul le **total** de points est comparé au modèle ; passer deux poids `1,1` à `1.5,0.5` est invisible pour `inspect` (signalé seulement en `review` côté jumeaux).
- **C03/C06** : `œ`≠`oe` et homoglyphes (« а » cyrillique) ne sont pas repliés. Replier `œ→oe` changerait la règle documentée « accents conservés » de l'index : **décision à prendre, non patché**.
- **C07** : une entrée très courte (« la ») est « incluse » dans 112/338 entrées de l'index. Aucun seuil de longueur minimale pour l'inclusion. Sans effet sur les données réelles (36 questions → 1 inclusion).
- **C10** : une inclusion ne dit pas **qui contient qui** ni le taux de recouvrement.
- **D08** : `errors` de `compareTwins` mélange chaînes et objets.
- **Observation (retour `compareTwins`)** : en cas d'échec précoce (structure invalide), le retour **n'a pas** `review`/`summary`/`manual`, contrairement au retour normal (un consommateur lisant `r.review.length` plante). Corrigé dans le diff.
- **K04** : `counts[r.id]` sur objet ordinaire : un identifiant `"constructor"` corrompt le compteur (corrigé : `Object.create(null)`).
- **K05** : `inspectCompetences` **lève** sur format inconnu alors que `inspect` et `compareTwins` **renvoient** des erreurs : API hétérogène (non patché, à décider).

### Hypothèse testée et NON confirmée
- **Faux rejet par arithmétique flottante** (`points!==e.score_analyse`, structure L16) : **0 rejet à tort sur 2 298 combinaisons** de poids décimaux de somme exacte. Les erreurs d'arrondi sont absorbées par l'accumulation des entiers. **Je ne retiens pas cette anomalie** ; une tolérance `1e-9` resterait une précaution peu coûteuse mais non nécessaire à ce jour.

---

## 3. Pertinence et couverture des 26 tests

**Répartition** : structure 10, corpus 6, jumeaux 5, compétences 5.

**Points solides** : chaque test de structure mute la donnée réelle et vérifie la *raison* de l'erreur ; la normalisation (casse, ponctuation, accents conservés, frontière de mot) est bien testée ; le contrôle « original valide » sert de témoin.

**Faiblesses [TESTÉ par mutation : 24/74 mutants détectés]** — contrôles du code jamais exercés par un test :
- **Structure** : `model.id`, `data.modele_id`, `data.version` ; série répétée / inconnue ; **mode de délimitation** (`s.delimitation`) ; **nombre de délimitations** (violette = 21) ; `start<0`, `end<=start`, bornes non entières, id de clause vide/répété ; analyse sur clause inexistante ou en double ; barème vide ; id de critère vide/répété ; poids `NaN`/non numérique (partiellement masqué : une autre erreur se déclenche) ; `tokens`/`clauses` absents ; `texte` vide.
- **Corpus** : NFKC ; chiffres ; id répété ; texte vide après normalisation ; **inclusion dans le sens candidat⊂autre** ; champs `usages`, `coverage`, `comparisons`.
- **Jumeaux** : **supports inversés**, ids identiques, `twinId` gauche ; **propagation des erreurs de structure** ; **review de distribution** (le test vérifie `summary`, pas `review`) ; poids/critère dans le profil ; **id de question partagé** (L15) ; inclusion ⇒ review.
- **Compétences** : `modele_id`/`version` ; le test « 170 absences » compte les issues **sans vérifier leur type** (une panne qui transforme « absent » en « invalide » passe) ; clé vide `"  "` ; statut sans registre.
- **Fixture L19** : incohérente (voir A02) ; elle masque le trou le plus grave.
- **Couplage aux données réelles** : le test attend exactement `170` ; toute évolution légitime du fichier de données le casse. Les assertions portent sur la raison seule (pas sur `where`, ni sur l'absence d'erreurs parasites).
- **Aucun test** de robustesse (`null`), de `Cf`, d'exclusions, de série vide, de compétences entre jumeaux.

*Limite de la mesure* : mes 74 mutants sont écrits à la main ; certains survivants sont partiellement masqués, donc 32 % est un **ordre de grandeur**.

## 4. Tests complémentaires fournis

`tests-complementaires-cl02.mjs` (à placer dans `validation/` ; **40 sondes**, identifiants S/C/D/K) : chaque sonde énonce le comportement attendu d'un bon vérificateur ; `ok=false` = anomalie confirmée. Contient 10 sondes « CONTRÔLE »/« NOTE » qui valident ce qui fonctionne (dont les contrôles jamais testés S13, S14, D06, D07). Option `--json`. Ne modifie aucun fichier.

| | Code d'origine | Code corrigé |
|---|---|---|
| Sondes conformes | **11 / 40** | **33 / 40** |
| Anomalies corrigées | — | 22 (S01–S06, S09–S12, C01, C02, C04, C05, D01–D04, K01–K04) |
| Restantes (décisions ou basse gravité) | 29 | 7 : S08, C03, C06, C07, C10, D08, K05 |
| Régressions | — | **0** |

Après adoption des correctifs, **inverser l'attente** des sondes corrigées pour en faire des tests de non-régression permanents.

## 5. Correctifs : `CL-02-correctifs.diff`

Diff `git` complet contre `1774fad` (5 fichiers : +35 / −20). Validé sur copie temporaire :
- **[TESTÉ]** 26/26 tests d'origine verts **avec la fixture adaptée (A02-b)** ;
- **[TESTÉ]** 40 sondes : 33 conformes, 0 régression ;
- **[TESTÉ]** données réelles : 0 erreur de structure, clés d'index identiques, 1 correspondance de corpus (identique à l'état d'origine).

Deux bugs de **mon propre** correctif ont été trouvés puis corrigés pendant la validation (lignes d'`exclusions` sans ensemble de mots → `TypeError` ; recalcul coûteux des ensembles de mots : 11 s → 1,7 s). Cela confirme l'intérêt d'avoir des sondes exécutables.

**À arbitrer avant fusion** : A02-b (fixture), A06 (aide obligatoire par critère), A08 (quasi-doublons, seuil 0,75) — ce sont les trois correctifs qui durcissent ou étendent le comportement.

## 6. Conformité avec `DEMARRER-ICI.md` (règles qui concernent les vérificateurs)

- **« Aucun succès présumé »** : les verdicts possibles sont `a_examiner`, `bloque`, `echec`, jamais « valide ». **Conforme.**
- **Règle jumelle** (compétences, objectifs, difficulté, aides partagés ; corpus distincts ; ids distincts + lien) : ids/lien/corpus exact **contrôlés** ; compétences **non comparées** (A09) ; corpus distinct **partiel** (A02, A08) ; reste en `manual` (difficulté, aides, authenticité) — **annoncé honnêtement** dans le retour.
- **« Signaler la couverture partielle de l'index »** : `coverage` est renvoyé, mais `matches:[]` n'est accompagné d'aucun avertissement. L'index est déclaré `initialisation_partielle` : **« 0 correspondance » ≠ « texte original »**. Recommandation : afficher `coverage.statut` dans toute synthèse.
- **« Vérifier les citations et références »** : `source` et `corpus_id` ne sont contrôlés par aucun vérificateur (valeurs `null` dans les données actuelles ; le modèle note « Sources à consolider »). Hors périmètre de PROTO-08, à planifier.

## 7. Limites de cet audit

- **[TESTÉ]** uniquement ce qui est listé ci-dessus. **Non fait** : exécution de l'interface dans un navigateur ; test sur une **vraie paire de jumeaux** (je n'ai trouvé dans le dépôt aucune donnée jumelle côté espace enseignant — recherche de `twinId`/`moteur_autonome` : seuls des protocoles/plans — donc `compareTwins` n'a été testé que sur des fixtures) ; revue pédagogique du contenu.
- La vérification que l'interface lit `tokens` repose sur une seule version HTML (**[LU]**).
- Les gravités sont mon appréciation ; les décisions de conception (A06, A08, A12) reviennent à la maîtrise d'ouvrage.

## 8. Fichiers joints

| Fichier | Rôle |
|---|---|
| `CL-02-rapport-audit-verificateurs.md` | ce rapport |
| `CL-02-correctifs.diff` | correctifs proposés (non appliqués au dépôt) |
| `tests-complementaires-cl02.mjs` | 40 sondes exécutables |
| `CL-02-annexe-mutation.py` / `…-resultats.json` | test de mutation (chemins locaux à adapter) et résultat par mutant |
