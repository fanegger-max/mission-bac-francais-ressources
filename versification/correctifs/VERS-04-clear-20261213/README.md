# VERS-04 — Correctif minimal du conflit clear

13 décembre 2026. Branche `codex/vers04-clear-correctif`, issue de VERS-INT.02 `1ad2acc`. Aucun raccordement ERGO-02B, moteur ou espace enseignant.

## Diagnostic confirmé

Dans les trois originaux, le gestionnaire HTML `onclick="i++;clear()"` résout `document.clear`, une fonction native du navigateur, avant la fonction globale définie dans le prototype. L'index passe à 1 mais le rendu reste sur « Question 1/4 », verrouillé. Cette reproduction a été effectuée une fois sur chacun des trois originaux dans Edge isolé, sans modifier leurs octets.

## Versions corrigées de référence

| Série | Original conservé | Copie corrigée à utiliser pour une future intégration autorisée |
|---|---|---|
| Bleue | [04B bleue originale](../../archives/VERS-INT-01-20261213/prototypes/versification-04B-bleue.html) | [04B bleue corrigée](versification-04B-bleue-clear-corrige.html) |
| Verte | [04B verte originale](../../archives/VERS-INT-01-20261213/prototypes/versification-04B-verte-audit-v3.html) | [04B verte corrigée](versification-04B-verte-audit-v3-clear-corrige.html) |
| Violette | [04B violette originale](../../archives/VERS-INT-01-20261213/prototypes/versification-04B-violette.html) | [04B violette corrigée](versification-04B-violette-clear-corrige.html) |

Seuls trois identifiants sont remplacés dans chaque fichier : définition `clear()` et ses deux appels, dans `reset(t)` et le bouton de transition. Nouveau nom : `resetRhymeQuestion()`. L'inversion de ces seuls remplacements restitue chaque original à l'octet près. Aucune question, donnée, consigne, aide, réponse alternative, interaction prévue, correction visuelle, style ou règle de notation modifiée. Les originaux et le manifeste historique VERS-INT.01 restent intacts ; la présente référence est un addendum, pas une réécriture de l'archive.

Empreintes SHA-256 originales/corrigées et chemins exacts dans [resultats.json](resultats.json), champ `copies`.

## Vérification ciblée réellement exécutée

- Trois reproductions du défaut sur les trois originaux.
- **Six séries complètes**, bleue/verte/violette × moteur/enseignant, **24 questions**, toutes les transitions jusqu'au bilan **8/8**.
- Six transitions après une réponse partiellement juste (**1/2**, puis Q2 débloquée) ; remise à zéro via le changement de support ; bouton « Recommencer » après chaque bilan, avec index, score et sélections remis à zéro.
- Sélections et qualifications effectuées par clics sur les contrôles d'origine ; états de verrouillage et feedbacks vérifiés. Aucune erreur JavaScript applicative.
- Renommage seul et conservation des empreintes des trois sources et copies vérifiés. Aucun autre test pédagogique ou fonctionnel relancé.

Microsoft Edge headless lancé **uniquement** par `launchIsolatedEdge` du module INFRA-TEST-NAV-01 existant, non modifié. Serveur sur `127.0.0.1`, six routes fermées pour les trois originaux et copies, trafic extérieur bloqué. Profil temporaire hors dossiers synchronisés : aucun compte lié, aucune synchronisation, zéro identifiant, mots de passe et connexion désactivés ; suppression vérifiée après fermeture. Aucun accès au laboratoire, aucune base, aucun compte de test nécessaire.

Le [script de recette](recette.cjs) réutilise le module sécurisé indiqué en argument ; il ne possède aucun lanceur de navigateur concurrent. Commande depuis un environnement Node/Playwright existant : `node recette.cjs <racine-du-depot> <chemin-vers-tests/lib/edge-test-profile.cjs>`. La version archivée rend la création des copies idempotente si les octets sont déjà identiques ; le passage exécuté a créé les trois copies à neuf. Les règles et scénarios du test sont inchangés.

## Portée et arrêt

Défaut ciblé corrigé et testé ; les réserves pédagogiques, de corpus et de raccordement de VERS-INT.02 restent inchangées. Ce micro-lot ne vaut pas homologation générale des exercices et ne teste pas la persistance des résultats.

Fichiers concernés : trois nouvelles copies HTML, ce README, les preuves et le script de recette, attributs Git locaux et seule fiche propriétaire `pilotage/chantiers/VERSIFICATION.json`. Aucun fichier fonctionnel commun, catalogue, index central ou original archivé modifié. Aucune intégration applicative, fusion, installation ou mise en production. **Arrêt après ce micro-lot ; ERGO-02B reste à Claude.**
