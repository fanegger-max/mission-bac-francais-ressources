# ARCH-04R.13 — Dossier de recette isolée pour Codex

Statut : instructions prêtes, exécution non lancée.

## Mission à transmettre
Consulter les six MOD-GRAM-001 à 006 v1 dans modeles-pedagogiques/grammaire/, ARCH-04R-11-bilan-transversal.md, ARCH-04R-12-matrice-tests.md et modeles-pedagogiques/protocole-production-jumelle-grammaire-v1.json du dépôt fanegger-max/mission-bac-francais-ressources. Consulter le pilotage général existant et le chantier INFRA avant toute intervention.

Identifier les versions réellement utilisées dans fanegger-max/mission-bac-francais-revisions et fanegger-max/mission-bac-francais-espace-prof. Relever branches, SHA, chemins, provenance et écarts avec les références V55/V6. Si source introuvable, signaler le blocage, ne pas reconstruire ni substituer silencieusement une version.

Créer des branches de recette distinctes si nécessaire, sans modifier main ni déployer. Ne pas utiliser de données élèves réelles. Utiliser des données fictives et un environnement isolé. Ne pas modifier les contrats, corpus, barèmes ni index. Ne pas lancer de refactorisation dans cette phase.

Exécuter T01–T12 de la matrice, sur les deux supports et trois séries lorsque disponibles. Priorité : reproduire ou écarter les risques advanced de 002/003. Tester réponses correctes, erronées, incomplètes, verrouillage, navigation, clavier, mobile, schémas et remontée des scores. Contrôler références littéraires et couverture index sans déclarer une absence de doublons certaine si couverture partielle.

## Rapport attendu
Pour chaque test : ID, modèle, support, série, SHA, scénario, attendu, observé, statut PASS/FAIL/BLOQUE/NON_APPLICABLE, preuve (log ou capture sans données personnelles), gravité et proposition de correction. Fournir chemins et liens de la PR brouillon si des fichiers de tests sont ajoutés. Séparer défaut reproduit et risque statique. Fournir tableau de parité et liste des sources manquantes. Actualiser le pilotage en distinguant recette et validation pédagogique. Ne pas fusionner sans accord.

## Critère de sortie
Tous les cas applicables exécutés ou blocages explicités; aucun changement actif; rapport vérifiable. Les corrections et la mutualisation logicielle constituent des lots ultérieurs, après arbitrage. Ce dossier ne prouve pas que les tests ont été exécutés.

Prochain lot proposé : ARCH-04R.14 — consolidation du pilotage et reprise de la production pédagogique à partir des modèles existants.



## C05 — Recette exécutée le 12 décembre 2026

Mission autorisée après ARCH-04R.22, limitée aux copies isolées. Les instructions et critères historiques ci-dessus sont conservés. Résultat : **280 cas ciblés, 255 réussis, 17 échoués, 8 bloqués** ; détails attendus/observés et preuves dans la [matrice R.12](ARCH-04R-12-matrice-tests.md#c05--résultats-de-recette-isolée-du-12-décembre-2026). **C05 ne valide ni une intégration complète des six modèles dans les deux outils, ni leur homologation pédagogique.**

### Provenance et niveau de validation

Relevé Git du 12 décembre 2026 ; ces références ne prouvent pas le déploiement d'une branche. Aucun site actif n'a été ouvert ou modifié pour cette recette.

| Source | Référence exacte | État retenu |
|---|---|---|
| Révisions main | `bb2f581a0c5bbd4833386023c20ee52ea02aa65f` | Référence Git principale ; ne constitue pas à elle seule la dernière version pédagogique |
| Révisions ergo/01c-couleurs-accueil | `7d58232dd591fbe92b0ae628e32738c15a3109bd` | Développement distinct ; GRAM04 preview v3 testé, étoiles et règles de disponibilité conservées |
| Espace-prof main | `71386794ab47ec8c1632a66a51e03fc2a927b3a5` | Prototype principal ancien ; déploiement actif non attesté par cette recette |
| Espace-prof develop | `5bc7295321d4d11582218ebdbca931e1bf3e11eb` | Développement ; js/prof-parcours.js blob `deffdb5bead7882076a86518303e1ed663eee2f9` ne contient pas les renderNative* V55 |
| Espace-prof integration/sync-v55 | `f851034fb1f97fc20412f5689350486480fe079b` | SYNC-V55.md indique import/comparaison non effectués ; aucune assimilation de la V55 locale à develop |
| Espace-prof archive/gram-04-2026-12-09 | `992dda9a3f560456414417ce2694b7912005ce57` | Archive V6 moteur, pas original enseignant de 001 |
| Ressources, sources de recette | `8aa3c07895e69a35aaee6406a81a635ff0812187` | Contrats v1 et variantes candidates ; aucun corpus ou barème modifié |

Le poste comporte aussi des copies de travail main Révisions (`b5d34e9aba70bc434b3d14b94896822b44aa3647`) et develop Espace-prof (`4cfe19b7d99458b7c9dff130abf2866fe9e03636`), divergentes des têtes distantes. Elles n'ont été ni mises à jour ni écrasées. Les tests utilisent uniquement exports/C05/sources et un profil Chrome dédié ; aucun profil utilisateur, aucune donnée réelle.

| Repère | Modèle / fichier testé | Blob amont ou local |
|---|---|---|
| S1 | V55 locale : CONV-03B2C-V55-lecteur-eleve.html ; modèles 002–006 | blob local `5a63a832e61f2e756a569792ed1ef9697f2160c2` ; SHA256 `DB22A07DD33BE9B2095FF416FD6C3D2B78C6745A68318E8D54DCE72C1377A94A` ; suffixe différent de « (3) » dans les anciennes fiches, identité intégrale de cette ancienne pièce non prouvée |
| S2 | GRAM-04-trois-series-V6.html local / archive moteur | `baea2669513b6395c46934a9c46bb4fdd8f8815d`, copie locale **exactement identique** au blob d'archive |
| S3 | Révisions ergo : js/experimental/socle/gram04-preview-v3.html | `3f45449f07da6116341f560ce5c487daa42cc874` |
| S4 | Ressources : variantes/moteur/gram-002-trois-series-v6.html | `990e3a1e875fed68e7eb08c52bdbcd255e3c2e73` |
| S5 | Ressources : variantes/moteur/gram-003-trois-series-v5.html | `378ff08f9d83c0ba9c3cd5fb3f1730182892d324` |
| S6 | Ressources : variantes/moteur/gram-004-trois-series-v4.html | `15a5382f2fd0f0d4405f3f64707ee0b6638fd580` |
| S7 | Ressources : variantes/moteur/gram-005-prototype-v4.html | `7f24578d6b50b8ed121c1296d01a48efc8cb024b` ; bleue/violette seulement |

Pour S3–S7 et l'index, la matérialisation locale a normalisé les fins de ligne et ajouté une fin de fichier. Ce ne sont pas des copies binaires identiques au blob amont. L'égalité du texte hors fins de ligne et de **tous les scripts** a été contrôlée ; les blobs du texte amont récupéré correspondent aux SHA Git annoncés. Les empreintes des copies réellement exécutées sont consignées ci-dessous. Aucun changement fonctionnel ni reconstitution de version.

| Fichier de copie | Blob réellement exécuté |
|---|---|
| gram-002-trois-series-v6.html | `1ea0e452125a9f470975936e379c2e94b0f1e725` |
| gram-003-trois-series-v5.html | `953ebc0d8dad3a15782ce3964b1522301325b68f` |
| gram-004-trois-series-v4.html | `9f9dcaaa2541988d8ba380e5a0bc3cb385028b08` |
| gram-005-prototype-v4.html | `182d94b6975c929cfa7234f9b43ec6f0b4701259` |
| ergo-gram04-preview-v3.html | `21f8b68285e69956f729729e375b085115790e3e` |
| index.json | `b6433054dc9daee65abf499f9b0ee53a8cade486` |

### Versions les plus récentes localisées et acquis conservés

Une validation technique partielle ne vaut pas homologation pédagogique. Les pièces consultées ne permettent pas d'attester une version globalement homologuée et intégrée sur les deux supports pour un des six modèles ; les validations partielles antérieures ne sont pas annulées.

| Modèle | Référence avec acquis documentés | Version examinée et conclusion C05 |
|---|---|---|
| 001 | MOD-GRAM-001 v1 : V6, 36 réponses attendues, 170/170 historiques ; barèmes provisoires | S2 conservée sans répétition des 36 réponses ; cas négatifs/clavier nouveaux. S3 distincte : 170/170 au moteur de correction, étoiles présentes mais focus perdu ; ne pas remplacer S2 par S3 ni inversement |
| 002 | recette-v6-v1 : moteur v6, scores logiques 12/12/24, statut partiel | S4 réussit maintenant la recette DOM des trois séries ; S1 échoue à la validation advanced. Sources et diversité violette restent à valider |
| 003 | recette-v2 : logique partielle ; équivalence-v55-v2 : réserves sur les distributions et les citations | S5 est la variante plus récente localisée, réussit les trois séries au navigateur et la justification par forme ; S1 reste bloquée par advanced. S5 n'est pas déclarée validée pédagogiquement du fait de son numéro |
| 004 | recette-v4 : scores 12/12/24 et 12 sources moteur attestées dans l'archive, validation pédagogique requise | S6 et S1 réussissent leurs trois séries ; tokens composés et participe séparé contrôlés. Références de l'archive conservées, non réauditées ; parité pédagogique/intégration non homologuées |
| 005 | recette-v3 : 24 questions, 96 contrôles logiques, 36/36 ; verte non validée | S7 v4 plus récente testée sur ses 24 questions ; S1 sur 36 questions. La verte manquante n'est pas reconstruite ; références vertes S1 absentes |
| 006 | MOD-GRAM-006 v1 : extraction statique V55, aucune recette navigateur antérieure attestée | S1 réussit désormais les 36 réponses, cas négatifs et délimitations particulières ; variante moteur distincte non retrouvée |

### Résultats concrets et limites

Les risques advanced de 002/003 sont devenus des défauts reproduits dans S1, au premier calcul de points des trois séries ; aucune correction appliquée. Les variantes S4/S5 fonctionnent sur leurs trois séries. Les modèles 004/005/006 de S1 obtiennent 12/12, 12/12, 24/24 en parcourant les questions avec les interactions DOM. Les S4/S5/S6 obtiennent les mêmes maxima sur 36 questions chacune ; S7 obtient 12/12 et 24/24 sur 24 questions. S3 obtient 45/45, 45/45, 80/80 au moteur de correction ; ce contrôle de fonctions n'est pas présenté comme 36 parcours manuels de l'interface.

Réponses fausses/incomplètes, verrouillage, validation répétée et nouvelles tentatives ont été contrôlés selon les lignes de la matrice. L'historique testé est celui du prototype ou du record fictif ; aucune preuve de remontée persistante dans les applications intégrées. Les tests de clic répété portent sur le bouton désactivé/retiré, pas sur l'invocation malveillante de callbacks détachés ou la concurrence.

Cas spécifiques : choix « aucune » exclusif dans les deux sens ; deux formes identifiées mais indice ne couvrant qu'une forme refusé ; auxiliaire et participe séparés testés (violette Q10 V55 : « m’as si vivement recommandé », omission de recommandé refusée) ; marqueurs composés atomiques, élément sans mode refusé ; bornes inversées normalisées, doublons ignorés, plages croisées acceptées à la saisie mais comptées incorrectes ; zéro plage bloqué dans 006 et accepté sous confirmation dans V6 001 ; borne en attente bloque la validation. Schémas et mémos restent présents dans les corrections testées, sans débordement constaté dans ces cas à 390×844.

Écarts à préserver : S2 conserve le focus clavier mais a perdu les étoiles ; S3 conserve les étoiles mais perd le focus après sélection. Les corpus jumeaux comparés sont distincts exactement dans les 11 paires disponibles, mais les distributions de formes et de références diffèrent : ce constat ne suffit pas à valider l'équivalence. Le corpus vert 005 moteur manque, et le vert 005 enseignant n'a aucune référence. L'original enseignant 001 et le moteur 006 restent manquants ; aucune version n'a été reconstruite.

### Composants candidats à C06 — aucune mutualisation effectuée

| Famille existante | Acquis utilisables | Différences à conserver / préalables |
|---|---|---|
| Choix unique/multiples, contrôle de validation | S4/S5 verrouillent et corrigent ; exclusivité « aucune » testée | 002 : ensemble exact des indices ; 003 : un discriminant par forme, compléments facultatifs ; ne pas les confondre |
| Sélection de mots, bornes et tokenisation | 004 temps composés, 005 ponctuation/marqueurs atomiques, 006 plages inclusives, 001 étapes multicritères | Pas de tokenizer universel imposé ; 005 marqueurs composés atomiques, 006 mots/ponctuation rattachée ; conversions bornes inclusives/exclusives à expliciter |
| Correction, indices et barèmes | Fonctions criteria/justification, evaluateTypes/evaluateForms/evaluatePropositions/evaluateLiaisons ; 004–006 scores globaux | 001 garde 45/45/80 ; autres 12/12/24. Aucun crédit partiel ajouté arbitrairement. 006 exactitude des indices différente de 004/005 |
| Schémas, relations et aides | buildDiagram/renderDiagram/renderRelations V6 ; schémas natifs 004–006 ; mémos testés | Conserver enchâssement, verbes et informations contextualisées ; aucune réduction pédagogique pour harmoniser |
| Navigation, progression, bilan/historique | Recommencer/compteurs testés ; fonctions de session et rapports disponibles | Focus V6 et étoiles ergo à rapprocher après arbitrage ; persistance et raccordement aux deux outils non homologués |
| Garde de disponibilité et adaptateurs ergo | availability/training-release refusent les références non approuvées selon leur code lu | Inspection de code seulement dans C05, pas une nouvelle suite d'intégration ni une autorisation de publier |

Les composants expérimentaux recensés dans R.11 sont des candidats ; leur présence ou les réussites des prototypes ne prouvent pas leur interchangeabilité. Les identifiants CP restent proposés et les contrats sont inchangés.

### Preuves, reprise et incidents du harnais

Exécution locale : Node `v24.22.3`, Chrome headless déjà installé, profils dédiés, viewport 390×844. Serveur lié seulement à 127.0.0.1 ; toutes les requêtes vers l'extérieur interceptées et bloquées ; aucun accès à MBF Laboratoire, INFRA, un site public ou un compte réel. Processus de test et serveurs fermés après chaque groupe. Aucun fichier applicatif d'origine modifié.

Preuves publiques : matrice atomique R.12 avec ID stable, résultat et référence de source ; tableaux des SHA ci-dessus. Preuves locales de reprise : `exports/C05/*-results.json`, `summary.json`, `source-equivalence.json`, `all-results.json`, scripts .cjs et copies sources. Aucun de ces fichiers locaux n'est ajouté au dépôt : autorisation d'archivage limitée aux quatre documents existants. La capture locale `ergo-mobile-focus.png` complète le log ; pas de copie V55 complète ni de profil navigateur publié.

Incidents de harnais distingués des défauts : premier essai clavier V6 focalisait avant la microtâche de focus du titre ; reprise de ce seul cas après stabilisation réussie. Un sélecteur data-token propre à V6 n'existait pas dans S3 ; corrigé dans le harnais, sans toucher S3. Un pointeur de débogage périmé a nécessité un profil neuf. La disponibilité des fonctions V55 est désormais attendue explicitement dans le groupe clavier supplémentaire. Ces essais non concluants sont conservés localement et ne sont pas comptés comme défauts applicatifs supplémentaires ; les groupes concluants restent dans leurs journaux, sans relance générale.

Pour reprendre : comparer la provenance, les empreintes des sources et le runtime aux références, lire les ID C05 de la matrice et les checkpoints ; ne réexécuter que les cas bloqués/affectés par un changement. Les lignes T11 restent bloquées tant que les références intégrées et les validations pédagogiques nécessaires ne sont pas disponibles.

Aucune fusion, aucun déploiement ni GitHub Actions. Aucun compte créé ; données et records fictifs. Aucun contrat, corpus, barème ou outil actif modifié. Publication limitée à ARCH.json, registre transversal, R.12 et R.13. **Arrêt après C05 ; attendre validation avant toute correction ou mutualisation C06.**


## Correctif minimal advanced — 12 décembre 2026

Suite à l'autorisation ciblée de l'utilisatrice, seules les deux déclarations manquantes ont été ajoutées dans une **nouvelle copie isolée** de S1, sans écraser la V55 originale ni toucher aux outils actifs : `exports/C05/sources/enseignant-V55-advanced-corrige.html`.

- `renderNativeTypes` : déclaration locale `advanced = series === 'violette'`, dans la déclaration const qui précède qs.
- `renderNativeForms` : déclaration locale `advanced = color === 'violette'`, après le calcul de color et avant max.

Les conditions et barèmes existants ne sont pas changés : un point d'identification, plus un point de justification uniquement en violette. Les clauses des autres modèles et les corpus sont préservés. SHA256 original : `db22a07dd33be9b2095ff416fd6c3d2b78c6745a68318e8d54dce72c1377a94a` ; SHA256 corrigé : `4897a41d324459efa2b98b217c8e9de9c8e5b4a1b31f27975f14bc11e0ec04fb`. Contrôle inverse : retirer exactement ces deux déclarations restitue le fichier original à l'octet près.

Harnais C05 réutilisé, limité aux 12 cas advanced initialement échoués : 002/003 × bleue/verte/violette × Q1 correcte/incorrecte. **12 réussites**, score conforme et contrôles verrouillés. **12 contrôles de non-régression T02** directement liés : répétition de validation sans double comptage, tous réussis. Chrome isolé, zéro erreur JavaScript. Aucune relance des 280 cas, aucune nouvelle exploration générale ; résultats progressifs locaux dans `advanced-change.json` et `advanced-results.json`, preuves publiées dans la [matrice R.12](ARCH-04R-12-matrice-tests.md#correctif-minimal-advanced--12-décembre-2026).

Le livrable fonctionnel est la copie HTML locale corrigée ; son code complet n'est pas publié, la source V55 autonome n'étant pas une source intégrée attestée dans develop et l'autorisation documentaire restant limitée aux quatre fichiers existants. Cette correction n'est donc **pas une correction déployée ou intégrée dans les outils actifs**. Les autres échecs et blocages C05 sont conservés sans répétition ni correction, notamment étoiles/focus/références et parité intégrée. Pas de mutualisation C06, fusion, déploiement, Actions, changement d'INFRA ou de MBF Laboratoire. Arrêt après cette correction ciblée, validation attendue avant intégration ou suite.


## C06.2 — Deux aperçus MOD-GRAM-001 avec étoiles et focus — 12 décembre 2026

Reprise ciblée de C05 et du correctif advanced C06.1 consigné au commit `010dbf0ebe4aeaded24fcdd980679ab8673dc23b`. DEMARRER-ICI relu ; aucune recherche de nouvelle version. **Deux copies séparées corrigées, 36/36 vérifications ciblées réussies**, dont les quatre échecs T03 concernés ; zéro erreur JavaScript applicative observée. [Matrice et preuves](ARCH-04R-12-matrice-tests.md#c062--étoiles-et-focus-copies-isolées--12-décembre-2026). Les 280 cas et les séries complètes n'ont pas été relancés.

### Livrables locaux

- V6 : `exports/C05/sources/moteur-GRAM04-V6-etoiles-C06-2.html`. Seuls les libellés de la navigation gagnent une, deux ou trois étoiles ; couleurs, handlers, focus et pédagogie V6 restent inchangés.
- Ergo : `exports/C05/sources/ergo-gram04-focus-C06-2.html`. Clés de focus stables ajoutées aux tokens, choix et boutons ; restauration dans une microtâche après rendu, ou transfert au titre en cas de changement de phase. Le mécanisme V6 déjà éprouvé est réutilisé localement, sans remplacer le moteur ergo, sa navigation, sa pause/reprise, ses étoiles ou ses corrections.

Les originaux `moteur-GRAM04-V6.html` (blob `baea2669513b6395c46934a9c46bb4fdd8f8815d`) et `ergo-gram04-preview-v3.html` (copie C05 blob `21f8b68285e69956f729729e375b085115790e3e`, texte amont `3f45449f07da6116341f560ce5c487daa42cc874`) sont conservés sans écrasement. Aucun HTML complet ni profil navigateur n'est publié dans GitHub.

### Empreintes SHA256

| Version | Original conservé | Copie corrigée |
|---|---|---|
| V6 | `96cc826183c2d1a6ba2b4c23ac70814b1722308a056c33c5c2f38cd6d614fa7c` | `dccf674bfe624ab8fd342742d6842c7a7173ccee7198116176017a283fc7d32d` |
| ergo | `ab37c3e5c927e16cc6303a22fafbe23ee5239990ff85f893e050845e0377e3c3` | `aaf1787520bbf5f5fc7e08c7b1b3833d402adea6716eaeb26b6c19727079f6c0` |

Contrôle de périmètre : l'inversion exacte des remplacements autorisés reconstitue les octets originaux pour les deux copies. Les empreintes originales et corrigées sont à nouveau vérifiées après les tests. Les données des trois séries, les fonctions de correction et les barèmes 45/45/80 sont inchangés ; aucune harmonisation des corpus ou autres composants. Les aides pédagogiques et les différences antérieures entre V6 et ergo restent conservées.

### Validation ciblée et reprise

Harnais Chrome/serveur 127.0.0.1 de C05 réutilisé, profil isolé, réseau extérieur bloqué. Pour les deux copies et les trois séries : étoiles 1/2/3 et couleurs, lisibilité mobile 390×844 ; sélection et second appui Espace avec maintien du focus ; validation Espace et focus au nouveau titre ; choix grammatical au clavier ; titre, correction de Q1 et aides. Quatre cas historiques repris et 32 non-régressions directement affectées, sans nouvelle suite générale. Les 4/4 observés sur Q1 ne sont pas présentés comme une nouvelle mesure du total 170/170.

Incidents de harnais et reprises limitées décrits dans R.12 ; aucun défaut applicatif supplémentaire confirmé par ces incidents. Preuves progressives locales : `c062-changes.json`, `c062-results.json`, essais initiaux conservés, captures `c062-V6-mobile.png` et `c062-ergo-mobile.png`, scripts ciblés réutilisant `probe.cjs`. Avant reprise, comparer ces empreintes ; ne pas rejouer les contrôles concluants si sources/environnement inchangés. Pour annuler, cesser d'utiliser les nouvelles copies : aucun original ni état actif à restaurer.

Les autres échecs/blocages C05 ne sont pas corrigés ou retestés ici. La présence d'un aperçu fonctionnel ne vaut pas intégration aux outils actifs ni homologation pédagogique globale. Publication limitée aux quatre documents ARCH existants ; aucune modification d'un outil actif, contrat ou corpus, aucune fusion, aucun déploiement, GitHub Actions ou intervention INFRA. **Arrêt après C06.2 ; attendre validation avant la suite et toute mutualisation générale.**
