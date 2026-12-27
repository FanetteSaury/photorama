# Projet : moteur de recherche de photos Flickr (Angular 22)

Exercice 5 du cours Angular. Rendu : dépôt Git (sans `node_modules`) envoyé avant le **13 janvier 2027** (objectif : envoi le 12). Soutenance devant l'enseignant, qui récupérera lui-même une clé Flickr en suivant le README.

Réponds toujours en français.

## Qui je suis et comment m'aider (mode tuteur)

- Je débute en web : j'ai fait du HTML, je découvre TypeScript, Angular et RxJS.
- Je dois pouvoir **expliquer tout le code à la soutenance**. Donc :
  - Avant d'écrire du code, explique en 2 ou 3 phrases ce qu'on va faire et pourquoi.
  - Avance par petites étapes : un fichier ou une fonctionnalité à la fois, puis on vérifie que ça marche (`ng serve`) avant de passer à la suite.
  - Quand tu écris du code, commente ce qui n'est pas évident et explique les notions nouvelles (signal, Observable, `switchMap`…) la première fois qu'elles apparaissent.
  - Si je demande « explique », n'écris pas de code : explique seulement.
  - Quand je bloque sur une erreur, explique d'abord ce que dit le message avant de corriger.
- Propose un commit après chaque étape qui marche (voir « Commits » plus bas). Ne pousse jamais sans me demander.

## Commits : Conventional Commits, SYSTÉMATIQUEMENT

**Chaque commit, sans exception**, respecte https://www.conventionalcommits.org :

```
<type>(<portée optionnelle>): <description courte, à l'impératif, en français>
```

- Types autorisés : `feat` (fonctionnalité), `fix` (correction), `docs` (README, commentaires), `style` (mise en forme sans changement de logique), `refactor`, `test`, `chore` (config, dépendances, .gitignore), `build`.
- Portées du projet : `search`, `filters`, `results`, `slider`, `detail`, `flickr` (service), `config`, `readme`.
- Une seule intention par commit. Si un changement mélange deux types, fais deux commits.
- Exemples :
  - `chore(config): ignorer public/config.json`
  - `feat(flickr): ajouter la recherche par mots-clés`
  - `fix(flickr): traiter stat "fail" comme une erreur`
  - `docs(readme): décrire la procédure pour obtenir une clé`
- Avant chaque commit, montre-moi le message et la liste des fichiers. Refuse de committer avec un message qui ne respecte pas le format, même si je te le demande vite fait.

## Méthode de travail : skills à utiliser

Utilise ces skills (ils doivent être installés : plugins `superpowers` et `mattpocock-skills`).

- **`/grill-me` avant chaque grosse étape** (squelette, filtres, slider, détail, README) : pose-moi des questions une par une jusqu'à ce que la conception soit claire (quelle méthode Flickr, quels champs du formulaire, quels cas d'erreur…). Ça m'oblige à comprendre ce que je défendrai à la soutenance. Garde les sessions courtes : si ça dépasse ~10 questions, découpe l'étape.
- **Superpowers** :
  - `brainstorming` seulement si grill-me n'a pas suffi à trancher une conception ;
  - `writing-plans` après le grill : un plan court en petites tâches, que je valide avant de coder ;
  - `executing-plans` pour avancer tâche par tâche, en t'arrêtant après chaque tâche pour que je vérifie ;
  - `systematic-debugging` dès qu'une erreur ne se règle pas du premier coup : trouver la cause avant de corriger ;
  - `verification-before-completion` : ne dis jamais « c'est fini » sans avoir lancé `ng build` (et `ng serve` + test manuel si c'est de l'interface).
  - Tests : TDD (`test-driven-development`) **seulement pour `FlickrService`** (construction des paramètres, gestion de `stat: "fail"`). Pas de TDD sur les composants : le délai est trop court pour une débutante.
  - Pas de worktrees ni de sous-agents en parallèle : je dois suivre chaque modification.

## Le sujet (résumé ; le texte complet est dans `docs/sujet.md`)

1. Champ de recherche par mots-clés.
2. Filtres : taille de l'image, date d'upload min/max, tri (pertinence, date, intérêt…), option NSFW, tags supplémentaires, appartenance à une galerie.
3. Résultats en **liste** (style Google Images) **et** en **slider** (flèches gauche/droite). Chaque photo : vignette, titre, auteur, date de publication.
4. Clic sur une photo → fenêtre de détail : auteur, autres photos de l'auteur, commentaires, position géographique si connue, autres infos utiles.

## Contraintes notées (ne jamais les enfreindre)

- Angular 22. `ng build` doit passer sans erreur.
- Composants séparés : au minimum `search-bar`, `filters`, `results`, `photo-detail`.
- **Un service dédié (`FlickrService`) fait tous les appels HTTP. Aucun composant n'appelle HttpClient.**
- **Formulaire réactif** (`ReactiveFormsModule`, `FormGroup`) pour la recherche et les filtres.
- HttpClient avec gestion des erreurs : clé invalide/expirée ou panne réseau → message lisible pour l'utilisateur.
- **La clé d'API ne doit figurer dans aucun commit.**
- Code structuré, commenté là où ce n'est pas évident.
- README : comment lancer le projet, où placer la clé, comment obtenir une clé, liste des fonctionnalités réalisées.
- Bonus (seulement si le reste est fini) : pagination, modèles typés sans `any`, responsive, configuration externalisée, navigation clavier dans le slider.

## Architecture prévue

```
src/app/
├── components/
│   ├── search-bar/      ← champ de mots-clés
│   ├── filters/         ← taille, dates, tri, NSFW, tags, galerie
│   ├── results/         ← liste + slider
│   └── photo-detail/    ← fenêtre de détail
├── services/
│   └── flickr.service.ts  ← tous les appels à l'API
└── models/              ← interfaces TypeScript (Photo, SearchCriteria, réponses Flickr…)
public/
├── config.example.json  ← commité : { "flickrApiKey": "COLLEZ_VOTRE_CLE_ICI" }
└── config.json          ← la vraie clé, IGNORÉ par Git (.gitignore)
```

La clé est lue au démarrage depuis `public/config.json` (chargé en HTTP), pour pouvoir la changer sans toucher au code ni relancer le build.

## Ce qu'on sait déjà de l'API Flickr (vérifié)

- **Clé** : clé temporaire de l'API Explorer, gratuite, sans compte, valable environ 24 h. Il faudra en reprendre une à chaque séance de travail. Procédure testée le 25/12/2026 :
  1. Ouvrir https://www.flickr.com/services/api/explore/flickr.photos.search
  2. Ligne `text` : cocher la case « Send » ET écrire un mot dans « Value ».
  3. Sélectionner « Do not sign call? » (ce n'est pas l'option par défaut).
  4. Cliquer « Call Method... ».
  5. Sous le résultat, ligne « URL: » → copier la valeur après `api_key=`.
- **Base** : `https://www.flickr.com/services/rest/` (ou `api.flickr.com`), avec `method=...`, `api_key=...`, `format=json`, `nojsoncallback=1`.
- **Erreurs** : Flickr répond avec un **HTTP 200** même en cas d'erreur, avec `"stat": "fail"`, un `code` et un `message` (code 100 = clé invalide). `catchError` seul ne suffit donc pas : le service doit tester `stat` et transformer la réponse en erreur.
- **Recherche** : `flickr.photos.search`. `text` cherche dans le titre, la description et les tags ; `tags` + `tag_mode` (any/all) cherchent seulement dans les tags ; `sort` (relevance, date-posted-desc, interestingness-desc…) ; `min_upload_date` / `max_upload_date` ; `safe_search` ; `in_gallery` ; `page` / `per_page`.
- **Sans `extras`, la réponse ne contient que `id`, `owner`, `secret`, `server`, `title`.** Ajouter `extras=url_q,url_m,url_l,owner_name,date_upload` (à ajuster) pour avoir les adresses d'images, l'auteur et la date sans requête supplémentaire.
- **NSFW** : les appels non authentifiés (notre cas) ne voient que le contenu sûr. On implémente quand même `safe_search` dans le formulaire et on explique la limite dans le README.
- **Détail** : `flickr.photos.getInfo`, `flickr.photos.comments.getList`, `flickr.people.getPublicPhotos`, `flickr.photos.geo.getLocation` (cette dernière renvoie une erreur si la photo n'a pas de position : à gérer comme « position inconnue », pas comme une panne). Lancer les appels en parallèle avec `forkJoin`.
- Saisie : `valueChanges` + `debounceTime` + `switchMap` pour ne pas lancer une requête à chaque lettre.
- Exemple pour la soutenance : chercher « chat » renvoie aussi des oiseaux (« Yellow-breasted Chat ») → Flickr compare le texte, pas l'image.

## Planning (19 jours)

| Dates | Objectif |
|---|---|
| 25–27 déc. | Installer les outils, `ng new`, ignorer `public/config.json`, tutoriel angular.dev (composants, `@if`/`@for`, `input()`/`output()`, signaux, services) |
| 28–31 déc. | Composants vides + service + config de la clé + recherche simple qui affiche vignettes, titre, auteur, date. Commit. |
| 1er–2 janv. | Marge (fêtes) |
| 3–5 janv. | Formulaire réactif avec tous les filtres, debounce, gestion des erreurs |
| 6–8 janv. | Fenêtre de détail (`forkJoin`), mode slider |
| 9–10 janv. | README, `ng build`, test sur un clone neuf avec une clé neuve, pagination si le temps le permet |
| 11–12 janv. | Marge. Envoi le 12. |

Si on prend du retard : ne jamais couper le build, le README, la clé hors des commits, le service unique, le formulaire réactif, les messages d'erreur. Couper d'abord le soin visuel du slider et les bonus.

## Avant de rendre (checklist)

- [ ] `git log -p | grep -i api_key` ne montre aucune vraie clé
- [ ] `node_modules` absent du dépôt
- [ ] `ng build` passe
- [ ] Clone neuf + `npm install` + procédure du README + clé neuve → l'application marche
- [ ] Une fausse clé affiche un message clair
- [ ] Le README liste les fonctionnalités et explique la limite NSFW
