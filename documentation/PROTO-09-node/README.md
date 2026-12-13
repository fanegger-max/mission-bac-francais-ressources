# PROTO-09 — Recette officielle Node et reprise CL-02

13 décembre 2026. Lot technique terminé sur `codex/proto-09-node-recette`, sans fusion ni déploiement. Reprise du dernier lot confirmé PROTO-09.A.7, commit `5982dd3f0f9887f76109e69e90a726bb5066715d`. Ce dossier contient les preuves de cette mission ; il ne remplace aucun registre ou contrat partagé.

## Résultat

| Mesure réellement exécutée | Ancien code `1774fad` | V8 exact `5982dd3` | Candidat de cette branche |
|---|---:|---:|---:|
| Recette officielle existante | 26/26 | **69/69** | **69/69** |
| 40 sondes CL-02 originales, attentes inchangées | 11 conformes, 29 écarts | 29 conformes, 11 écarts | 29 conformes, 11 écarts |
| Contre-épreuves ajoutées dans ce lot | non applicable | 77/77 au premier passage | **104/104** après renforcement |
| Mutations historiques détectées par la seule recette officielle | 24/74 | 37/74 | 37/74 |
| Mutations détectées avec les contre-épreuves de ce lot | non applicable | 50/74 au premier passage | **74/74** |

Environnement réel : Node **24.22.3**, Windows x64 ; version du moteur V8 et empreintes exactes dans les bilans. Aucun paquet installé. Aucun navigateur, laboratoire, compte ou serveur utilisé. Les trois autres chantiers et ERGO/NAV ne sont pas commencés.

Les 69 contrôles existants n'ont été ni modifiés, ni supprimés, ni réinterprétés. Les 104 contre-épreuves incluent des témoins positifs et des limites explicitement attendues : leur réussite ne signifie pas que ces limites sont résolues. Les 74 mutants constituent un ensemble manuel limité, pas une preuve d'exhaustivité, de couverture de toutes les branches ou d'homologation pédagogique. Les totaux des différentes suites ne doivent pas être additionnés comme des cas indépendants.

## Annexes CL-02 : emplacement définitif

Les cinq originaux sont archivés **octet pour octet**, sans exécution du Python ni application de son diff :

1. [Rapport original](annexes-originales/CL-02-rapport-audit-verificateurs.md).
2. [Diff proposé original](annexes-originales/CL-02-correctifs.diff).
3. [40 sondes originales](annexes-originales/tests-complementaires-cl02.mjs).
4. [74 mutations originales Python](annexes-originales/CL-02-annexe-mutation.py).
5. [Résultats historiques originaux des mutations](annexes-originales/CL-02-annexe-mutation-resultats.json).

URL pérenne de travail après publication de la branche :
`https://github.com/fanegger-max/mission-bac-francais-ressources/tree/codex/proto-09-node-recette/documentation/PROTO-09-node/annexes-originales`.

Pour une future conversation : consulter ce README sur cette branche et le [manifeste de provenance](provenance.json), sans chercher à nouveau les pièces jointes. Le dossier n'est pas encore présent sur `main` : aucune fusion implicite. Les liens par commit de l'archivage permettent de figer ces preuves indépendamment de l'évolution future de la branche.

Archive fournie par l'utilisatrice : `files.zip`, 23 725 octets, SHA-256 `8b75c71f1802c8c7022a7d9d48e8edb24314e12a365f8e45e81d0fb7a755e02a`.

Contrôles effectués : répertoire ZIP de cinq entrées simples, tailles, absence de chiffrement, décompression, CRC-32 de chaque entrée, SHA-256 et identité avec chaque fichier extrait. Une règle Git locale `annexes-originales/.gitattributes` interdit la conversion des fins de ligne. Les cinq références de blobs d'origine dans le diff correspondent au commit annoncé `1774fad`. La nouvelle exécution reproduit le résultat historique **24/74 mutant par mutant**, conformément au JSON original. La date et l'attribution du rapport demeurent des déclarations du document fourni, sans signature cryptographique indépendante.

Les recommandations contenues dans le rapport ou le diff sont des propositions historiques, pas des instructions autorisant des changements de corpus, de modèle ou de contrat. Le résultat historique « 33/40 après mes correctifs » n'est **pas** attribué au code actuel : ce diff complet n'a pas été appliqué ni homologué dans cette mission.

## Sources exactes préservées

| Fichier sous `validation/` | Blob V8 confirmé à `5982dd3` | Intervention |
|---|---|---|
| `verifier-structure-gram04-v1.mjs` | `c8e8dff4109776565f6b50b63da31d18784f73a4` | inchangé |
| `verifier-corpus-v1.mjs` | `2304d7e24ad8e81e0cbbb3b58ef66d8ce32d3409` | inchangé |
| `verifier-jumeaux-gram04-v1.mjs` | `d91b5a171e0f7932742b3931ffc7ed25d9cb8fe7` | correctif minimal ci-dessous |
| `verifier-competences-gram04-v1.mjs` | `2f2ddcb55447bc922e73ae591a3116d31e659cce` | inchangé |
| `tests-verificateurs-proto08-v1.mjs` | `db8b87e5bf98a99ff4f30d170186c02bbbd38fcb` | **69 contrôles inchangés** |

Données V4 `d98daff`, modèle `b3b2338`, index `b05d621` figés dans la copie indépendante. Les empreintes complètes sont dans les manifestes des résultats. La version actuelle v5 de DEMARRER-ICI a été consultée en lecture seule ; la base demandée `5982dd3` contient encore sa version historique v4. La décision A.7 et les restrictions explicites de l'utilisatrice prévalent sur les anciennes mentions de gel.

## Correctif du vérificateur : corpus non comparable

La sonde originale D01 modifie seulement `texte`, donc elle est désormais rejetée plus tôt grâce au contrôle de cohérence texte/tokens. Elle ne couvrait pas le cas où **les deux sont cohérents mais uniquement composés de ponctuation**.

Reproduction nouvelle : conserver 36 questions artificielles et leur structure, remplacer tous les tokens d'un support par `.` et reconstruire `texte` depuis ces tokens. Le vérificateur de structure ne trouve pas d'erreur, mais `inspectCorpus` refuse le texte normalisé vide. Avant correction, `compareTwins` laisse échapper cette exception, côté candidat comme côté index. [Preuve avant correction : 103/104](reproduction-defaut-d01.json).

Le seul correctif applicatif entoure les deux appels de comparaison de corpus d'un `try/catch`. Leur refus devient `status: "echec"` et une entrée textuelle `Corpus non comparable : …` dans `errors`, en conservant la forme d'échec précoce déjà existante. Aucun format ou contrat commun changé, aucun contenu reconstruit, aucun verdict favorable ajouté. Le test D01 adapté passe ensuite ; les 69 contrôles d'origine et toutes les mutations restent exécutés.

## Réserves levées

- Lancement officiel sous Node des sources exactes, et non simple réinterprétation V8 en mémoire.
- Archivage et provenance des cinq annexes ; références historiques retrouvables depuis une autre conversation.
- Reprise effective des **40 sondes originales** sur ancien code et code actuel, sans changer leurs attentes.
- Reprise des **74 mutations** : ancrages uniques, syntaxe vérifiée, une seule panne à la fois, restitution de chaque fichier entre essais, aucune mutation ignorée.
- Quatre adaptations au code actuel : **M42** utilise le compteur incluant les exclusions ; **M53–M55** retirent respectivement nature/critère/poids du profil actuel en conservant les compétences. Les 70 autres extraits sont identiques aux originaux.
- Couverture des survivants : formats, bornes, identifiants, supports unilatéraux, métadonnées de corpus, profils, compteurs et absence de registre. Les suites témoins doivent être vertes **avant** de mesurer une mutation ; aucun score ne peut provenir d'une suite déjà rouge.
- Défaut de diagnostic du corpus ponctué corrigé sur cette branche uniquement.

## Onze réserves des sondes originales encore présentes

| Sondes | Constat actuel | Classification / suite |
|---|---|---|
| S08 | Deux poids compensés restent acceptés par B. | Limite du modèle agrégé : les poids par critère ne sont pas normés dans ce modèle. D signale la distribution différente entre jumeaux. Aucun nouveau barème imposé. |
| S10 | Aides absentes non rejetées statiquement. | Revue pédagogique selon le modèle ; ne pas imposer arbitrairement une aide par critère. |
| S12 | ID de critère inconnu accepté par B. | Liste normative absente du modèle. Les doublons/IDs vides restent rejetés ; pas de nouveau référentiel créé. |
| C03 | `œ` / `oe` non rapprochés. | Variante textuelle à examiner ; normalisation centrale inchangée. |
| C04, D03 | Quasi-doublons non signalés. | Limite des comparaisons exact/inclusion ; proximité à contrôler manuellement, sans seuil pédagogique inventé. |
| C06 | Homoglyphes non neutralisés. | Revue manuelle ; pas de confusion automatique d'alphabets. |
| C07 | Un candidat très court produit beaucoup d'inclusions. | Bruit de signal, pas verdict automatique d'interdiction. Nouvelle mesure : 113 rapprochements ; le texte du rapport original mentionne 112, sans reprise aveugle de ce nombre. |
| C10 | Sens et ratio d'inclusion non exposés. | Limite d'information de l'interface existante ; extension à arbitrer séparément. |
| D08 | `errors` mélange chaînes et objets. | Hétérogénéité confirmée également avec une fixture texte/tokens cohérente. Normalisation du retour différée pour préserver les consommateurs. |
| K05 | Format inconnu refusé par exception. | Échec fermé, interface hétérogène documentée ; aucun changement de contrat dans cette mission. |

Les sondes S15 (note, `ok:true` inconditionnel) et K05 (`ok:false` inconditionnel) empêchent notamment d'interpréter le ratio global des 40 sondes comme une note de qualité. Les intitulés historiques peuvent encore affirmer un défaut déjà corrigé : le champ `observed` et le résultat courant font foi. Les sondes originales ne fixent pas `process.exitCode` en présence d'écarts ; leurs tableaux JSON ont été examinés explicitement.

## Réserves des ressources, séparées des défauts de code

L'[audit des ressources figées](resultats-candidat/ressources.json) constate :

- **36 questions, 170 critères/points (45/45/80)**, zéro erreur structurelle dans le format pris en charge ; ce n'est pas une validation des corrections linguistiques.
- **170 associations explicites de compétences absentes** : `bloque`, mapping externe non inspecté. Ce n'est pas une panne du vérificateur.
- Index de **338 entrées + 1 exclusion**, clés normalisées cohérentes. **1 inclusion** entre `gram-04-violette-03` et `corpus-wp-cours-1192-001`, à arbitrer selon les usages, pas à supprimer automatiquement.
- **21 champs `source` nuls et 36 `corpus_id` nuls** dans cet instantané. Aucune conclusion sur les attestations éventuellement conservées dans les sources amont ; collation non réalisée ici.
- Vraie paire moteur/enseignant non homologuée dans cette recette ; fixtures de comparaison artificielles uniquement.
- Difficulté, exactitude des citations, diversité, aides, corrections, ergonomie et accessibilité demeurent des contrôles humains/applicatifs. La politique de progression et les portes P3a/P3b/P5b ne sont pas homologuées.

Toutes ces mesures portent sur l'instantané demandé, pas sur les nouvelles productions simultanées. Corpus, exercices, index, modèles, contrats, pilotages et recette officielle restent inchangés. Aucun accès au chantier de Claude, aucune interaction WordPress ni modification de comptes.

## Preuves et reproduction

- [Premier passage sur V8 exact](resultats/bilan.json) ; [69 contrôles](resultats/current-officielle.json) ; [40 sondes](resultats/current-40-sondes.json) ; [74 mutations initiales](resultats/current-74-mutations.json).
- [Passage final candidat](resultats-candidat/bilan.json) ; [69 contrôles](resultats-candidat/current-officielle.json) ; [104 contre-épreuves](resultats-candidat/current-contre-epreuves.json) ; [74 mutations finales](resultats-candidat/current-74-mutations.json).
- [Reproduction historique des 40 sondes](resultats-candidat/historical-40-sondes.json) et [74 mutations historiques](resultats-candidat/historical-74-mutations.json), séparées du JSON original.
- [Instructions et lanceurs](../../validation/proto-node/README.md). Aucun environnement navigateur nécessaire.

Le lot est **testé et archivé sur branche**, pas intégré à `main`, pas déployé, et ne vaut pas validation pédagogique des exercices. Le pilotage partagé n'a pas été actualisé, conformément à l'interdiction d'écriture concurrente. La fusion éventuelle et tout lot suivant nécessitent une nouvelle décision de l'utilisatrice. Retour arrière : abandonner la branche non fusionnée ; aucun état applicatif ou base à restaurer.
