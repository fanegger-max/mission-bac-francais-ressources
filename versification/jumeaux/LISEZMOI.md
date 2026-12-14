# Versification : jumeaux séparés et état des validations

13 décembre 2026, lot VERS-INT.03 (Claude), qui reprend VERS-INT.02 (Codex) sans rejouer ses contrôles.

## Contenu du dossier

- `moteur/` : les 30 séries du moteur de révision (10 exercices × bleue, verte, violette).
- `enseignant/` : les 30 séries jumelles de l'espace enseignant, préparées à part. Elles ne sont ni déclarées ni servies par le moteur.
- `separer-jumeaux.mjs` : le script qui dérive les deux jumeaux de chaque prototype.
- `separation.json` : le relevé des sources, des fichiers produits et des vérifications.

Les prototypes d'origine, qui réunissent les deux supports, restent archivés sans modification dans `versification/archives/VERS-INT-01-20261213/`. Pour VERS-04, ce sont les séries corrigées par Codex (`versification/correctifs/VERS-04-clear-20261213/`).

## Ce que la séparation change, et ce qu'elle ne change pas

Dans chaque fichier, la séparation fait trois choses :

- elle ne garde que la banque de questions de son support, copiée caractère pour caractère ;
- elle retire la bascule « Moteur de révision / Espace enseignant » ;
- elle remplace les mentions techniques (identifiants internes, versions, « prototype », « aperçu », « à valider », « jumeaux ») par « Série bleue ★ », « Série verte ★★ » ou « Série violette ★★★ ».

Les questions, les gestes, les aides, les corrections et les barèmes ne changent pas. Deux mentions de travail lisibles par l'élève sont simplifiées : « Corpus littéraire — aperçu » devient « Corpus littéraire », et « Support schématique provisoire » devient « Support schématique ».

**Vérifications :**
- **Script :** chaque banque conservée est identique à l'originale (vérifié par évaluation), aucun texte de l'autre support ne reste dans le fichier, et ni la bascule ni aucune mention technique ne subsiste.
- **Parité dans le navigateur isolé** (`tests/ergo-02v-jumeaux-parite.cjs` du dépôt INFRA) : chaque jumeau rejoue la même suite de gestes que l'original ouvert sur le même support. Après chaque geste, le texte visible et les commandes disponibles doivent être identiques. Pour le moteur, la série est menée jusqu'au bilan : les points transmis doivent égaler le score affiché, et le maximum affiché le barème déclaré.

## Validations retrouvées

- **Validation pédagogique finale : aucune n'est documentée.** Les 60 statuts du manifeste d'origine sont `not_documented`. La porte P4, validation globale par l'enseignante, n'est pas franchie. Les suffixes « audit », « v5 » ou « v11 » ne valent pas validation.
- **Contrôles techniques déjà faits par Codex, non rejoués :**
  - intégrité de l'archive (33 fichiers, empreintes et tailles conformes) ;
  - relevé du corpus (60 séries) ;
  - correction de VERS-04 : 6 séries complètes à 8/8, sans erreur JavaScript.
- **Contrôles de ce lot :** la séparation et la parité décrites ci-dessus.

En conséquence, les dix exercices sont intégrés au moteur **en aperçu** : visibles au laboratoire seulement, sans enregistrement. Un exercice passe en `publie` quand l'enseignante a validé ses séries. Cette validation est notée dans la déclaration (`homologation: validee`, `homologation_preuve`).

## Validations manquantes

- **Validation pédagogique finale (P4)** des 30 séries du moteur, puis des 30 séries de l'espace enseignant.
- **Contrôle du corpus (P1)** : l'index central est partiel, et les rapprochements ne prouvent pas l'exhaustivité.

## Réserves restantes

Ces réserves viennent du relevé de Codex et des mentions des auteurs. Elles n'ont pas été réauditées.

1. **Passage réemployé visible dans le moteur :** Hugo, *Éviradnus*, figure dans VERS-07 verte (question 6) et dans VERS-09 verte (question 12).
2. **Deux autres passages réemployés, désormais dans l'espace enseignant seulement :**
   - Baudelaire, *L'Albatros* : VERS-03 verte, question 4, et VERS-07 verte, question 4 ;
   - Rimbaud, *Ma Bohème* : VERS-03 violette, question 2, et VERS-07 verte, question 5.
3. **Index central :** 14 rapprochements (1 exact, 13 inclusions), consignés dans le relevé de Codex.
4. **Séries marquées « à valider » par leurs auteurs :**
   - VERS-08B verte : « corpus littéraire complet — à valider » ;
   - VERS-08B violette : « structures et pièges — à valider » ;
   - VERS-09 bleue : « Aperçu à valider » ;
   - VERS-09 verte et violette : « corrections groupées (provisoire) ».
5. **Remarques d'audit sur VERS-09**, formulées sur des versions antérieures :
   - bleue : questions 3 et 8 à corriger, question 7 à recontrôler ;
   - verte : questions 3 et 8, questions 9-10, banque 2.

   Rien ne documente si les versions archivées (bleue v3, verte v11) les ont réglées.
6. **Étiquette erronée dans l'original de VERS-09 violette :** il affichait « Série verte ★★★ ». Les jumeaux affichent « Série violette ★★★ ».
7. **Décompte des questions :** VERS-07 bleue compte 6 questions par support et non 3, car une seconde banque en ajoute trois. Son bilan est sur 12. Le total réel est donc de **312 questions**, et non 306. La déclaration d'aperçu précédente annonçait un maximum de 6 ; aucun résultat n'avait été enregistré.

## Homologations (14 décembre 2026)

L'enseignante a validé les « séries sans réserve » (porte P4). Sont publiés, avec `homologation: validee` et leur preuve dans la déclaration :
- VERS-01 à VERS-06 et VERS-08A : toutes leurs séries, soit 21 séries.

Questions, interactions, aides, corrections, barèmes, sources et versions sont inchangés. Seuls le statut et l'homologation changent.

Restent en aperçu :
- **VERS-07.** Les séries bleue et violette sont validées. La verte porte la réserve *Éviradnus*. Le statut d'une déclaration couvre l'exercice entier : publier deux séries seulement demande une décision sur le contrat, soumise à l'enseignante.
- **VERS-08B et VERS-09.** Réserves 4 et 5 ci-dessus.
