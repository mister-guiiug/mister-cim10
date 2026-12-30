# Mister CIM-10 — contexte produit

## Objectif

Application web **PWA** pour faciliter la **cotation CIM-10** à partir de comptes-rendus médicaux libres : saisie ou dictée, suggestions de codes, validation utilisateur, export des diagnostics retenus (application **Mister CIM-10**).

## Cahier des charges initial

- Site web **PWA**, hébergé sur **GitHub** via **GitHub Pages**.
- **Formulaire** de saisie ; sur téléphone, possibilité de **dicter** le texte (reconnaissance vocale navigateur).
- **Analyser** le texte pour en extraire des **diagnostics** plausibles.
- **Identifier et structurer** des codes CIM-10 pour aider à une cotation alignée avec les bonnes pratiques (le guide méthodologique officiel reste la référence humaine).
- L'utilisateur **valide**, **modifie** ou **rejette** chaque suggestion **en un clic**.
- **Exporter** les données validées (fichiers téléchargeables).

## État d'implémentation

| Besoin                                                 | Statut                                                                                                                                                                                 |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PWA (manifest, service worker)                         | Livré (`vite-plugin-pwa` Workbox `generateSW`)                                                                                                                                         |
| Formulaire + analyse locale                            | Livré (composants React + [`src/lib/analyzer.ts`](../src/lib/analyzer.ts))                                                                                                             |
| Suggestions CIM-10 + actions Valider / Rejeter         | Livré ([`SuggestionsPanel.tsx`](../src/features/workspace/SuggestionsPanel.tsx))                                                                                                       |
| Indicateur de pertinence (Élevée / Moyenne / Faible)   | Livré                                                                                                                                                                                  |
| Sauvegarde automatique de session (localStorage)       | Livré (Zustand `workspaceStore`)                                                                                                                                                       |
| Nouvelle session (réinitialisation complète)           | Livré ([`CrPanel.tsx`](../src/features/workspace/CrPanel.tsx))                                                                                                                         |
| Export TXT / CSV / JSON                                | Livré ([`ExportBar.tsx`](../src/features/workspace/ExportBar.tsx))                                                                                                                     |
| Export e-mail / Web Share                              | Livré                                                                                                                                                                                  |
| Impression / PDF                                       | Livré (`window.print()`)                                                                                                                                                               |
| Annotations par code validé                            | Livré (champ Note dans `ValidatedPanel`)                                                                                                                                               |
| Sauvegarde/restauration globale .json                  | Livré ([`SettingsPage.tsx`](../src/pages/SettingsPage.tsx))                                                                                                                            |
| Partage du paramétrage par lien                        | Livré (bouton Partager dans Paramètres)                                                                                                                                                |
| Page Aide complète                                     | Livré ([`HelpPage.tsx`](../src/pages/HelpPage.tsx))                                                                                                                                    |
| Déploiement GitHub Pages                               | Livré via **GitHub Actions** (`.github/workflows/pages.yml`)                                                                                                                           |
| Recherche manuelle d'un code (libellé, synonyme, code) | Livré ([`CodeSearch.tsx`](../src/features/workspace/CodeSearch.tsx))                                                                                                                   |
| Sessions nommées (cinq dossiers)                       | Livré ([`SessionsPanel.tsx`](../src/features/workspace/SessionsPanel.tsx))                                                                                                             |
| Appel réel API OMS CIM-11 (autocodage)                 | Livré ([`src/lib/oms.ts`](../src/lib/oms.ts), appelé par `HomePage.handleAnalyze`)                                                                                                     |
| Sélection du terme repéré dans le compte-rendu         | Livré (`CrPanel`, `setSelectionRange` sur `highlightedMatchedTerm`)                                                                                                                    |
| Persistance versionnée + migration                     | Livré ([`src/lib/app-store.ts`](../src/lib/app-store.ts), `createVersionedStore` du socle)                                                                                             |
| Dictée (Web Speech API)                                | Livré ([`useSpeechRecognition`](../src/hooks/useSpeechRecognition.ts) sur `CrPanel`) — sur l'appareil quand le navigateur le sait, sinon après accord explicite (voir Confidentialité) |
| Contrôle du format d'un code saisi                     | Livré ([`src/lib/code-format.ts`](../src/lib/code-format.ts), dans `CodeEntryForm`) — forme refusée, code inconnu signalé avec ses voisins                                             |
| Modifier un code retenu                                | Livré (`ValidatedPanel`, même contrôle de format, à sa place, Échap annule)                                                                                                            |
| Favoris ⭐                                             | Livré ([`src/lib/favoris.ts`](../src/lib/favoris.ts), champ `favorites` de l'instantané, cent au plus)                                                                                 |
| Annuler/Rétablir (Ctrl+Z)                              | Livré ([`src/lib/historique.ts`](../src/lib/historique.ts) dans `workspaceStore`, cinquante gestes, non persisté)                                                                      |
| Réordonnancement des diagnostics validés (↑ / ↓)       | Livré (boutons Monter / Descendre ; l'ordre est celui des exports et de l'impression)                                                                                                  |
| Raccourci clavier Ctrl+Entrée                          | Livré (`CrPanel`, `aria-keyshortcuts` sur « Analyser »)                                                                                                                                |

## Architecture technique (résumé)

- **Stack** : React 19 + react-router-dom 7 (HashRouter) + Tailwind 4 + Zustand 5, build **Vite 8** (Rolldown), sans backend.
- **TypeScript** : strict, cible ES2025, configs partagées via [`@mister-guiiug/dev-pwa-config`](https://github.com/mister-guiiug/dev-pwa-config).
- **Données** : la **CIM-10 FR 2027 à usage PMSI** de l'ATIH, fichier livré intact ([`public/referentiel/`](../public/referentiel/LISEZMOI.txt)), chargé à la demande et gardé par l'API Cache ([`src/lib/referentiel.ts`](../src/lib/referentiel.ts)). Le dictionnaire des termes courants ([`src/icd10-data.ts`](../src/icd10-data.ts)) y ajoute les synonymes et répond seul en attendant.
- **Analyse** : correspondance textuelle normalisée (libellés et synonymes) en local avec correspondance **floue par trigrammes Jaccard** (tolère fautes de frappe/STT) — voir [`src/lib/analyzer.ts`](../src/lib/analyzer.ts).
- **State** : deux stores Zustand : `settingsStore` (seuil de confiance, identifiants OMS, disclaimer) et `workspaceStore` (texte CR, suggestions, validés, dossiers enregistrés, favoris, filtre, rejets, et l'historique annuler / rétablir des validés — en mémoire seulement). Tous deux lisent et écrivent l'**instantané versionné** de [`src/lib/app-store.ts`](../src/lib/app-store.ts) (`{ v, data }` sous `cim10_data`), et non plus des clés `localStorage` séparées.
- **Confidentialité** : l'analyse interroge les deux référentiels, sans réglage à choisir. Hors connexion ou sans passerelle au build, **aucun envoi** du compte-rendu — le dictionnaire embarqué répond seul et l'IHM l'annonce (`analyzeNotice`, `role="status"`). Passerelle joignable, des **segments de texte** transitent vers elle puis vers les serveurs WHO. Le sélecteur à trois modes (`local` / `api` / `both`) a été RETIRÉ le 21/09/2026 : son défaut `local` faisait que l'OMS, pourtant livrée, ne servait à personne.
- **Build** : sortie dans `dist/` ; en production, `base` Vite = `/mister-cim10/` (site projet `https://<utilisateur>.github.io/mister-cim10/`).

## Migration React (mai 2026)

L'application a été entièrement réécrite en React. Les anciens fichiers (`workspace.ts`, `pages.ts`, `*-html.ts`, `header-chrome.ts`, `nav-drawer.ts`, `dialog-ui.ts`, `enhancements-integration.ts`, `ui-helpers.js`, `router.ts`) ont été supprimés ; la logique pure (analyzer, theme, storage) a été déplacée dans `src/lib/`. Voir le bloc « Migration vanilla TS → React » du [README](../README.md).

## Limites et usage responsable

- L'outil est une **aide à la décision**, pas un substitut à l'expertise clinique ni au **guide méthodologique** et aux référentiels officiels (ATIH, CIM-10, versions nationales).
- Le fichier de l'ATIH donne les codes, les libellés et les restrictions d'usage, **pas** les notes d'inclusion et d'exclusion : la vérification dans le volume officiel reste nécessaire.
- **Version annuelle** : l'ATIH publie la suivante en fin d'année. Remplacer le fichier, son empreinte dans `LISEZMOI.txt` et dans le test, puis `VERSION_REFERENTIEL`, `FICHIER_REFERENTIEL`, `SOURCE_REFERENTIEL` et `LIGNES_REFERENTIEL`.
- La **confiance** affichée est **indicative** (score interne), pas une probabilité clinique.

## Confidentialité

Traitement **100 % local** dans le navigateur pour l'analyse et l'export ; aucune persistance serveur dans cette version.

La **dictée** fait exception quand le navigateur ne sait pas reconnaître la
parole sur l'appareil : l'audio part alors au service de son éditeur (Google,
Microsoft, Apple…). Elle ne démarre dans ce cas qu'après un accord explicite,
mémorisé sur ce navigateur seulement, retiré de toute sauvegarde et révocable
dans les Paramètres. Quand la reconnaissance sur l'appareil est disponible
(`processLocally`, Chrome récent), rien n'est demandé : rien ne sort.

## API et référentiels publics (suggestions)

- **OMS — ICD API** : l'OMS propose une **API REST** documentée pour parcourir les classifications, y compris **ICD-10** et surtout **ICD-11** (hébergement cloud, authentification selon les usages). Point d'entrée documentation : [https://icd.who.int/icdapi](https://icd.who.int/icdapi) et [documentation API v2](https://icd.who.int/docs/icd-api/APIDoc-Version2/). Utile pour **recherche / arborescence / libellés officiels**, pas pour un moteur de cotation française « clé en main ».
- **FHIR** : des serveurs de **terminologie** (ex. Ontoserver, Snowstorm) exposent souvent des **CodeSystem** / **ValueSet** ; l'intégration ICD dépend de l'instance (souvent ICD-10-CM US ou SNOMED mappé). À évaluer selon votre stack et votre juridiction.
- **France (CIM-10 FR / PMSI)** : les libellés et règles métiers relèvent surtout de l'**ATIH** et des guides de cotation ; il n'existe en général **pas** d'API publique unique équivalente à « toute la CIM-10 française en JSON gratuite ». Les jeux de données ouverts passent plutôt par des **téléchargements** ou portails sectoriels (à vérifier sur [data.gouv.fr](https://www.data.gouv.fr) et le site ATIH).
- **Tiers** : des services type **icd10api.com** proposent des recherches par code ou libellé (quotas, conditions d'usage, souvent orientés **ICD-10-CM**). Vérifier la conformité légale et la version de la nomenclature avant usage clinique ou facturation.

Pour intégrer une API dans cette PWA, il faudrait un **proxy** ou des appels avec **clé** côté serveur (les clés ne doivent pas être exposées dans le dépôt public).

## Évolutions possibles

- **Analyse LLM** — brancher un service d'analyse (LLM ou API) avec consentement, clés et hébergement adaptés.
- **Serveur FHIR** — interroger un serveur de terminologie (Ontoserver, Snowstorm) pour la recherche de codes.

Pour l'installation locale et la publication sur GitHub Pages, voir le [README à la racine du dépôt](../README.md).
