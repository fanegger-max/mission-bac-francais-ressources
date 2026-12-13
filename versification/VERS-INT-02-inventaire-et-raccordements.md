# VERS-INT.02 — Sources conservées et raccordements identifiés

13 décembre 2026. Reprise de VERS-INT.01, branche `integration/versification-20261213-preparation`, base `3c579cf`. Autorisation technique d'intégration reçue, précisée par la réservation ERGO/NAV à Claude ; aucune homologation pédagogique déduite de cette autorisation. L'intégration d'exécution reste bloquée pour les raisons ci-dessous. Aucun moteur concurrent ni simplification introduit.

## Archive et inventaire vérifiés

ZIP reçu : `VERS-INT-01-prototypes-versification.zip`, SHA-256 `52cd19e25aa1bf93c79cfeeafee7d0325533b0213acff59f1b27d1724def9065`.

Les **33 fichiers** sont conservés sans modification dans [l'archive](archives/VERS-INT-01-20261213) : 30 HTML, l'atelier original, le manifeste et le bilan de préparation. CRC-32 des entrées ZIP, identité des fichiers extraits et **30/30 empreintes/taille du manifeste** vérifiés. Les originaux ne sont ni corrigés ni reconstruits. Les analyses syntaxiques déjà annoncées sur ces octets et les comparaisons historiques avec l'atelier ne sont pas rejouées.

Le [relevé de conservation et corpus](archives/VERS-INT-01-20261213/controle-conservation-et-corpus.json) documente **60 séries, 306 questions au total**, les empreintes, supports et positions. Les questions restent dans leurs HTML de référence, avec leurs consignes, alternatives, aides, corrections et barèmes ; aucune transformation en QCM ou mini-test de cinq questions.

| Module demandé | Bleue : questions moteur / enseignant | Verte | Violette | Interaction originale à conserver / composant manquant |
|---|---:|---:|---:|---|
| VERS-01 décompte | 6 / 6 | 6 / 6 | 6 / 6 | Choix des e caducs, découpage manipulable, syllabes numérotées, variantes de segmentation ; rendu spécifique absent du contrat de mini-test |
| VERS-02 diérèse/synérèse | 4 / 4 | 4 / 4 | 4 / 4 | Lectures alternatives puis scansion multicritère selon niveau ; ne pas généraliser la seule interaction de la série bleue |
| VERS-03 disposition | 4 / 4 | 4 / 4 | 4 / 4 | Peinture des fins de vers, schémas A/B/C et identification ; conserver les deux schémas en violette |
| VERS-04 richesse | 4 / 4 | 4 / 4 | 4 / 4 | Sélections de phonèmes dans les deux mots et classement ; score /8 |
| VERS-05 genre | 4 / 4 | 4 / 4 | 4 / 4 | Sélections des terminaisons et classement ; score /8 |
| VERS-06 césure | 4 / 4 | 4 / 4 | 4 / 4 | Scansion, frontière de césure et variantes recevables ; score /8 |
| VERS-07 débordements | 3 / 3 | 6 / 6 | 6 / 6 | Sélection de groupes syntaxiques étendus, qualification et correction visuelle ; /6 ou /12 |
| VERS-08A strophes | 4 / 4 | 4 / 4 | 4 / 4 | Identification ou placement des séparations selon niveau ; /4 |
| VERS-08B formes | 4 / 4 | 4 / 4 | 4 / 4 | Reconnaissance, justification/schéma et strophes ; /4 puis /8 |
| VERS-09 bilan | 12 / 12 | 12 / 12 | 12 / 12 | Banque intégrale de douze questions, aides et corrections propres au prototype ; ne pas échantillonner cinq questions |

**Attention aux identifiants du manifeste original :** il numérote les strophes `VERS-08`, les formes `VERS-09` et le bilan `VERS-10`. Le tableau emploie les identifiants explicitement demandés, `VERS-08A`, `VERS-08B`, `VERS-09`. Le relevé conserve les deux correspondances (`module`, `sourceManifestId`) ; aucun ID d'exercice existant n'est réutilisé. Il reste à faire approuver les IDs définitifs de ressources et de compétences avant raccordement, sans créer de contrat concurrent.

## Pédagogie et corpus : réserves confirmées

Les **60 statuts d'approbation finale du manifeste sont `not_documented`**. Les suffixes « audit », « v5 » ou « v11 » des fichiers ne constituent pas une validation. Le bilan joint maintient P0 partiel, P1/P3a/P4 bloqués. Les accords ponctuels historiques restent conservés ; aucune nouvelle validation finale inventée.

Le relevé statique des supports retrouve **six vers répétés en trois passages** :

| Passage | Occurrences exactes normalisées |
|---|---|
| Baudelaire, L'Albatros : « Qui suivent, indolents compagnons de voyage » / « Le navire glissant sur les gouffres amers » | VERS-03 verte enseignant Q4 et VERS-07 verte enseignant Q4 |
| Rimbaud, Ma Bohème : « Petit-Poucet rêveur, j'égrenais dans ma course » / « Des rimes. Mon auberge était à la Grande-Ourse » | VERS-03 violette enseignant Q2 et VERS-07 verte enseignant Q5 |
| Hugo, Éviradnus : « À l'histoire qu'il va continuer. La loi » / « Veut qu'il soit seul pendant la nuit qui le fait roi » | VERS-07 verte moteur Q6 et VERS-09 verte moteur Q12 |

Éviradnus est donc bien un réemploi résiduel. Aucune substitution littéraire non vérifiée n'a été effectuée : choisir le passage à conserver et son remplacement relève de la validation pédagogique, pas d'un portage technique silencieux.

**14 rapprochements avec l'index central** (1 exact, 13 inclusions) sont consignés avec IDs/positions dans le relevé. Ils ne sont pas automatiquement des erreurs : l'index peut autoriser des usages dans des compétences différentes, mais la règle particulière de VERS impose une revue plus stricte. L'index courant consulté reste le blob `b05d621`, 338 entrées, couverture partielle.

Méthode : extraction statique des banques littérales, reconstruction des vers affichés en VERS-03 à partir des segments et finales, comparaison NFKC/minuscules/ponctuation. Le relevé concerne les fragments d'au moins quatre mots. Il ne couvre ni les vers plus courts, ni toutes les variantes proches, ni la collation des éditions et métriques. Les rapprochements ne prouvent pas l'exhaustivité du corpus. **Aucune modification de `corpus/index.json` ni archivage pédagogique définitif P5a** tant que les portes de corpus et de validation restent ouvertes ; seule la source de travail non homologuée est archivée ici.

## Versions réellement disponibles et réservations

| Périmètre | État observé avant modification |
|---|---|
| Ressources, branche VERS | `3c579cfd01c126b068555006c1ca75ef47736781` : protocole et fiche, aucun HTML archivé jusqu'à ce lot |
| Révisions, branche VERS | `bb2f581a0c5bbd4833386023c20ee52ea02aa65f`, identique à main ; antérieure à l'assemblage PERSIST du laboratoire |
| Espace-prof, branche VERS | `71386794ab47ec8c1632a66a51e03fc2a927b3a5`, identique à main ; develop distinct à `5bc7295`, V55 locale non assimilée à main |
| REV-COMPTES.08 | GitHub `fed741a6354fba7083ed2292c8802db263def52c` ; ne pas réinstaller les étapes anciennes |
| PERSIST P1–P4 | branche `persist/01-etat-compte`, tête `9396b7d` ; validation personnelle documentée |
| PERSIST P5 | branche `persist/01-p5-pages-annexes`, tête observée `652da8e05c09f1272c4174b4f9635d66ca997b09` ; P5d installé selon suivi. L'utilisatrice confirme ensuite personnellement REV-COMPTES/PERSIST ; cette confirmation complète le suivi qui annonçait encore sa recette personnelle |

Contrôle **lecture seule** du laboratoire : les blobs bruts de `includes/class-revision-state-account.php` (`192f645`), `includes/class-revision-local-page.php` (`21db5f2`) et `revision-engine/js/account-bridge.js` (`db1c317`) correspondent exactement à la tête P5 observée. Le moteur assemblé installé porte le blob `c525128fa630286c15ae6dce833ea7b4c2638669`. Cela ne vaut pas contrôle de toute l'installation ni nouveau test de base. Aucune requête au laboratoire, aucune ouverture de session, aucun accès aux données ou configuration sensible.

Les copies locales anciennes moteur/develop étaient respectivement à `b5d34e9` et `4cfe19b`. Neuf fichiers enseignant non suivis sont présents dans la copie moteur et restent intacts ; la copie develop était propre. Le dossier local `rev-comptes-07` n'a pas d'historique Git autonome identifiable depuis sa racine : ses modifications non commitées ne sont pas certifiées par un `git status`. Aucun de ces dossiers n'est utilisé comme base d'intégration.

**Réservés, non modifiés :** tous les fichiers INFRA/REV-COMPTES/PERSIST ; classes d'état et de page, pont `account-bridge.js`, assemblage `build-revision-account-engine.mjs`, configuration des versions de mini-tests, route/allowlist des pages et domaines ; ERGO/NAV, `js/parcours-workspace.js`, `js/application*.js`, navigation et progression communes. Les fichiers FICHE-02 ne sont pas touchés.

## Raccordements compatibles et blocages précis

**Réemploi possible sans changement pédagogique :** textes et données exacts des prototypes, fonctions de correction et variantes qu'ils contiennent, rendu spécifique de chaque niveau ; couleurs/styles d'origine. Leurs gestes ne sont pas représentables par le seul composant de choix unique. Les primitives grammaticales de sélection ne sont pas présumées interchangeables avec syllabes, phonèmes ou groupes syntaxiques. Aucun remplacement de moteur original par une nouvelle implémentation simplifiée.

**Moteur :** `application.js` vérifie explicitement `state.items.length === 5`, quatre options par question et le contenu du catalogue ; la page actuelle délègue sa navigation à `mountRevisionWorkspace`. Le pont de compte observé termine un mini-test via son adaptateur dédié, pas une série interactive arbitraire. Le catalogue préparatoire conserve **83 modules**, dont `la-versification` (30 questions) et `le-sonnet` (16). Ils sont inchangés. Ajouter les nouveaux items à `questions` conduirait soit à les tronquer, soit à les rendre incompatibles : non effectué.

**Espace enseignant :** la branche préparatoire est un prototype d'activités/travaux avec des rendus et notes propres. Elle n'est pas le serveur sécurisé d'assignation du laboratoire. Ses fonctions de suivi et de génération ne fournissent pas, dans cette base, un contrat d'accueil des trente rendus HTML et de remontée de leurs résultats complets. Le catalogue conserve **52 modules**, dont les mêmes deux modules de 30 et 16 questions ; aucune suppression ni substitution.

**Persistance :** les domaines et clés PERSIST sont fermés, avec révisions et contrôle de taille. Aucun domaine ou clé VERS libre n'est autorisé. Il serait incorrect d'ajouter un `localStorage` de résultats, d'utiliser une clé d'un autre exercice ou d'envoyer un score de série au contrat de mini-test. Le HTML original possède un état en mémoire, mais pas un contrat établi d'abandon/reprise sous compte ou d'assignation scolaire.

**Besoin technique à coordonner avec Claude avant intervention commune :** un point d'accueil existant approuvé pour des séries intégrales, permettant montage/démontage du rendu d'origine, identité stable de chaque support/série/question, suivi des réponses et alternatives, score/maximal natifs, abandon/reprise et transmission au mécanisme de compte autorisé. Côté enseignant : version d'activité immuable, attribution, mode élève et restitution au suivi. Ce besoin n'est ni développé ici ni transformé en nouvelle API. Après accord, l'ajout devra rester pédagogique et additif, avec revue des seuls points de convergence ERGO/NAV/PERSIST concernés.

Les 60 raccordements d'exécution sont donc **bloqués par ce point commun** ; les ressources sont conservées et leur inventaire terminé. Aucun des 60 n'est présenté comme intégré, connecté ou opérationnel. L'atelier d'origine reste une pièce de validation, **pas** une nouvelle application ni un aperçu d'intégration. Aucun lien laboratoire enrichi ne peut être fourni honnêtement à ce stade.

## Recette à effectuer après levée des blocages

Comparaison prototype/application sur chaque geste, aide, correction, variante et barème ; séries complètes, ancien catalogue conservé à l'identique ; navigation/reprise ; scores nul/partiel/maximal ; répétition sans double comptage ; reconnexion et deux comptes fictifs isolés ; non-régression des parcours/trophées/mémorisation. Regrouper les cas transversaux et ne reprendre que les éléments affectés ; utiliser exclusivement le lanceur sécurisé INFRA-TEST-NAV-01. Aucun de ces tests n'est annoncé exécuté dans ce lot.

**État final :** sources archivées, inventaire et corpus partiellement contrôlés, besoins compatibles identifiés ; index final, intégration et recettes suspendus. P0/P1/P2/P3a/P4 ouverts, P5a conservation des sources seulement, P3b/P5b non exécutés. Aucun contrat, stockage, catalogue, outil actif ou fichier de Claude modifié ; aucune fusion, installation, mise en production ni test rejoué sur éléments inchangés.
