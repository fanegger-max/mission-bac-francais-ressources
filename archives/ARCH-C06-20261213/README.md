# ARCH/C06 — Archivage conservatoire des trois HTML retrouvés

13 décembre 2026. Branche dédiée `codex/arch-c06-archivage`, issue de `main` à `0dd6b02120208671a6e9cd87d56bf6171ec5df5a`. Périmètre autorisé : préserver les trois HTML et les preuves existantes, sans reconstruction, intégration, fusion ou mise en ligne. Aucun nouveau contrôle fonctionnel, aucun navigateur, aucune exécution des scripts historiques.

## Livrables originaux conservés

| HTML archivé sans modification | Corrections historiques vérifiées | Preuves antérieures conservées |
|---|---|---|
| [enseignant-V55-advanced-corrige.html](html/enseignant-V55-advanced-corrige.html) | Deux déclarations locales `advanced`, dans `renderNativeTypes` et `renderNativeForms`, selon la série violette ; aucune nouvelle règle de points | [24 cas PASS](preuves-originales/advanced-results.json) : 12 cas affectés et 12 non-régressions directement liées ; [description originale](preuves-originales/advanced-change.json) |
| [moteur-GRAM04-V6-etoiles-C06-2.html](html/moteur-GRAM04-V6-etoiles-C06-2.html) | Une modification des libellés de navigation : une, deux et trois étoiles ; focus et logique V6 conservés | [36 cas PASS communs aux deux copies C06.2](preuves-originales/c062-results.json), dont quatre anciens échecs et 32 non-régressions ; [description originale](preuves-originales/c062-changes.json) |
| [ergo-gram04-focus-C06-2.html](html/ergo-gram04-focus-C06-2.html) | Quatre modifications : rendu avec restauration du focus en microtâche, clés stables des tokens, des choix et des boutons ; transfert au titre en cas de changement de phase | Même série historique de 36 cas, non additionnée une seconde fois ; [capture ergo](preuves-originales/c062-ergo-mobile.png) et [capture V6](preuves-originales/c062-V6-mobile.png) |

L'autorisation actuelle porte sur leur archivage, et non leur intégration. Le correctif `advanced` est une réussite technique ciblée historiquement documentée ; ne pas en déduire une homologation pédagogique de V55. Les deux aperçus C06.2 ont ensuite été validés par l'utilisatrice sur des situations ciblées selon ARCH, avec la réserve des copies ultérieures ci-dessous.

## Empreintes et provenance

| Fichier | SHA-256 intégral des octets originaux | Taille |
|---|---|---:|
| V55 corrigé | `4897a41d324459efa2b98b217c8e9de9c8e5b4a1b31f27975f14bc11e0ec04fb` | 3 146 547 octets |
| V6 étoiles | `dccf674bfe624ab8fd342742d6842c7a7173ccee7198116176017a283fc7d32d` | 82 290 octets |
| Ergo focus | `aaf1787520bbf5f5fc7e08c7b1b3833d402adea6716eaeb26b6c19727079f6c0` | 80 956 octets |

Origine locale : `exports/C05/sources`, fichiers laissés intacts. Le [manifeste](manifest.json) conserve leurs SHA-256, tailles, blobs Git, prédécesseurs, remplacements exacts et empreintes des treize preuves copiées. Les attributs Git `-text` empêchent toute conversion des fins de ligne des HTML et des preuves originales.

Pour chaque HTML, l'inversion en mémoire des seuls remplacements historiques restitue **à l'octet près** le prédécesseur présent dans `exports/C05/sources`. Aucun HTML n'a été généré depuis les remplacements : les fichiers archivés sont des copies directes des octets retrouvés. Aucun prédécesseur n'a été écrasé ou modifié.

- **V55** : prédécesseur `enseignant-V55.html`, SHA-256 `db22a07dd33be9b2095ff416fd6c3d2b78c6745a68318e8d54dce72c1377a94a`, blob local `5a63a832e61f2e756a569792ed1ef9697f2160c2`. Selon la provenance C05 : pièce `CONV-03B2C-V55-lecteur-eleve.html`. L'identité intégrale avec une ancienne pièce portant le suffixe « (3) » n'était pas établie ; aucune nouvelle attribution inventée.
- **V6** : prédécesseur `moteur-GRAM04-V6.html`, SHA-256 `96cc826183c2d1a6ba2b4c23ac70814b1722308a056c33c5c2f38cd6d614fa7c`, blob `baea2669513b6395c46934a9c46bb4fdd8f8815d`. Le dossier C05 documente son identité avec l'archive moteur de l'espace-prof, branche `archive/gram-04-2026-12-09` à `992dda9` ; ce n'est pas un original enseignant 001.
- **Ergo** : prédécesseur `ergo-gram04-preview-v3.html`, SHA-256 `ab37c3e5c927e16cc6303a22fafbe23ee5239990ff85f893e050845e0377e3c3`, blob local `21f8b68285e69956f729729e375b085115790e3e`. Amont : dépôt Révisions, commit `7d58232`, chemin `js/experimental/socle/gram04-preview-v3.html`, blob `3f45449f07da6116341f560ce5c487daa42cc874`. Le texte amont conservé dans les preuves locales donne exactement ce blob Git ; la copie C05 ne diffère que par les fins de ligne et la fin de fichier. Il ne faut pas confondre son empreinte avec celle du blob amont.

Références documentaires historiques : [correctif advanced, commit 010dbf0](https://github.com/fanegger-max/mission-bac-francais-ressources/blob/010dbf0ebe4aeaded24fcdd980679ab8673dc23b/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md), [C06.2, commit e3b7b8d](https://github.com/fanegger-max/mission-bac-francais-ressources/blob/e3b7b8d6a5eb48eb165bff5117a1736c0640a266/modeles-pedagogiques/grammaire/ARCH-04R-13-dossier-recette-codex.md), [fiche ARCH figée à la base de cette archive](https://github.com/fanegger-max/mission-bac-francais-ressources/blob/0dd6b02120208671a6e9cd87d56bf6171ec5df5a/pilotage/chantiers/ARCH.json).

## Différences entre les supports à préserver

| Comparaison | Différences documentées, sans harmonisation |
|---|---|
| V55 enseignant / moteurs | V55 est un prototype local couvrant notamment les modèles 002–006 ; le correctif archivé concerne 002/003. Les deux autres HTML archivés sont des moteurs **001 / GRAM-04**, et ne sont donc pas leurs jumeaux directs. Les maxima 12/12/24 des modèles natifs ne doivent pas être confondus avec 45/45/80 de GRAM-04. |
| V6 moteur / ergo moteur | V6 conservait le focus mais avait perdu les étoiles ; ergo conservait les étoiles mais perdait le focus lors du rerendu. Les corrections sont distinctes et préservent les moteurs, la navigation et les interactions propres à chaque version. Les captures montrent aussi des structures de correction différentes (`feedback-card` V6, `section h3` / `p.correct` ergo), qui avaient exigé une correction de sélecteur du harnais. |
| V55 / dépôt Espace-prof | V55 n'est pas assimilée à `develop` : le dossier C05 indique que le blob `js/prof-parcours.js` alors relevé ne contenait pas ses fonctions `renderNative*`. Aucun transfert de code ni remplacement de l'application enseignante réalisé ici. |
| Jumeaux pédagogiques 002–005 | Les [preuves de parité historiques](preuves-originales/parite-results.json) montrent onze paires disponibles sans phrase exactement identique, mais des distributions et références différentes. La verte moteur 005 manquait, comme l'original enseignant 001 et le moteur 006. Ces constats historiques ne prouvent pas l'équivalence pédagogique complète ; aucune ressource manquante reconstruite. |

## Preuves conservées et portée réelle

Les treize fichiers dans [preuves-originales](preuves-originales) sont des copies binaires inchangées : descriptions `advanced-change` / `c062-changes`, résultats ciblés, essais initiaux, état avant rectification du sélecteur, [bilan initial](preuves-originales/summary.json), [280 observations C05](preuves-originales/all-results.json), provenance amont, équivalence des copies, parité, deux captures.

Le bilan initial demeure **255 PASS, 17 FAIL, 8 BLOQUE**, et n'est pas réécrit en « 280 réussites ». Les 12 défauts `advanced` et les quatre écarts étoiles/focus ont été traités dans leurs lots ciblés, sans effacer l'historique initial. Les essais non concluants du harnais sont conservés sans les ajouter aux échecs applicatifs ni aux réussites finales. Les résultats 24/24 et 36/36 sont **historiques**, pas de nouveaux tests.

Les scripts de lancement et profils navigateur historiques ne sont pas publiés avec cette archive. Aucun profil navigateur ni fichier de compte n'a été lu ou copié. Pour une recette future explicitement autorisée, employer le lanceur sécurisé INFRA-TEST-NAV-01 ; ne pas réutiliser automatiquement les anciens scripts C05.

## Réserve importante : deux copies ultérieures non retrouvées

La fiche ARCH distingue une rectification autonome **postérieure** aux deux copies C06.2 ci-dessus :

- `moteur-GRAM04-V6-delimitation-corrigee.html` : SHA-256 attendu `0b444696d5a5b5d0366ea0b1745fef19f4555fe49ce3946270c812fc6d34f019`.
- `ergo-gram04-delimitation-corrigee.html` : SHA-256 attendu `496b9f1cb0a7686c55f05e693796361798b843d8c5eb58ef6f672d0240f662e3`.

Ces versions sont associées à la règle : délimitation exacte avant analyse, crochets conservés pendant la rectification, premier résultat conservé dans un bilan distinct. **Elles ne sont pas les deux HTML étoiles/focus archivés ici.** Recherche de fichiers effectuée dans `Downloads` et dans le dossier local `site fanny`, sans résultat pour leurs noms. Les pièces de conversations non présentes sur disque n'ont pas été récupérées dans cette mission. Aucun fichier substitué ou reconstruit.

La préservation des **trois fichiers demandés** est achevée ; l'archivage exhaustif de toutes les étapes ultérieures de C06 reste donc réservé jusqu'à récupération de ces deux originaux et vérification de leurs empreintes. Ne pas présenter les copies étoiles/focus comme porteuses de cette rectification ultérieure.

## Vérification de l'archive et arrêt du lot

Depuis la racine du dépôt : `node archives/ARCH-C06-20261213/verifier-archive.mjs`.

Cette commande vérifie seulement les empreintes des trois HTML et des treize preuves, ainsi que l'absence de changement des fichiers partagés par rapport à la base. Elle n'exécute ni HTML, ni script de navigateur, ni exercice. Le mode d'import `--source=<dossier-exports/C05>` refuse de remplacer un fichier archivé différent et sert uniquement à recopier les originaux après vérifications statiques.

Corpus pédagogiques, index central, contrats communs et pilotage partagé : inchangés. Aucun accès au laboratoire WordPress, à la branche de Claude ou aux comptes. Aucun changement dans PROTO, aucune intégration, fusion, publication applicative ou GitHub Actions déclenchée par ce lot. Seule la branche d'archive est publiée. Retour arrière : cesser d'utiliser l'archive ou abandonner cette branche ; aucun état applicatif à restaurer.

**Arrêt après archivage ARCH/C06. Le chantier 14D.6 n'est pas commencé.**
