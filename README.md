# Entrainements-Selma

Appli d'entraînement en uro-néphro (3e année de médecine) : 56 DP, 11 KFP et 220 QI corrigés, classés par chapitre. Chaque question des DP et des KFP a son explication dans la correction.

**Adresse :** https://ilysti06-a11y.github.io/Entrainements-Selma/

## La mettre sur l'écran d'accueil

- iPhone : ouvrir l'adresse dans Safari, toucher Partager (parfois rangé dans le menu ⋯), puis « Sur l'écran d'accueil », puis Ajouter.
- iPad : ouvrir l'adresse dans Safari, toucher Partager, « En voir plus », « Sur l'écran d'accueil », puis Ajouter.

Après une première ouverture avec du réseau, l'appli marche sans connexion.
Les réponses restent sur l'appareil (localStorage) : elles ne passent ni de Safari à l'appli, ni d'un appareil à l'autre.

## L'examen de janvier 2026

Le sujet de janvier 2026 (uro-néphro, IRC, passeport sémio) n'est pas dans ce dépôt, qui est public.
Il s'ajoute sur chaque appareil : en haut de l'appli, toucher « Importer le fichier » et choisir `examen-janvier-2026-selma.json` dans Fichiers.
Il est alors gardé sur l'appareil, en tête de la page, et marche sans connexion. Le même fichier sert aussi dans l'appli de Selma.

## Les fichiers

- `index.html` : l'appli
- `data/` : les questions et les corrections, un fichier par partie (urologie, néphrologie, néphropathies)
- `sw.js` : fonctionnement sans connexion et mises à jour. L'appli vérifie à chaque ouverture s'il existe une version plus récente. Seul un fichier ajouté doit être inscrit dans la liste en haut de ce fichier.
- `manifest.json`, `icons/` : nom et icône de l'appli
- `fonts/` : polices Source Sans 3, Yeseva One et Caveat, sous licence libre (voir `LICENCES.txt`)

Les corrigés et les explications n'ont pas été relus par un enseignant : en cas de désaccord, le collège fait foi.
