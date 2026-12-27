# Sujet : moteur de recherche de photos

## Le sujet

Un moteur de recherche de photos qui exploite l'API de Flickr (flickr.com/services/api), en HTML et CSS (Bootstrap optionnel) et Angular. Une autre API au choix est permise (photos, films...), si elle offre l'équivalent : une recherche, des filtres et un détail.

1. **Le champ de recherche.** Un champ permet de saisir des mots-clés pour rechercher des photos.
2. **Les champs de filtrage.**
   - La taille de l'image (petite, moyenne, grande, etc.).
   - La date d'upload : date minimum et date maximum.
   - Le tri des résultats selon divers paramètres (pertinence, date, intérêt, etc.).
   - L'option de recherche NSFW (contenu pour adultes).
   - Des tags supplémentaires pour affiner la recherche.
   - L'appartenance ou non de la photo à une galerie.
3. **L'affichage des résultats.** L'utilisateur choisit de voir les photos soit en liste (comme le propose Google Images), soit dans un slider avec des flèches gauche et droite. Les deux modes existent. Chaque photo montre une vignette et ses informations de base : titre, auteur, date de publication.
4. **Le détail d'une photo.** En cliquant sur une photo, une fenêtre montre :
   - Le nom de son auteur.
   - Les autres photos de l'auteur.
   - Les commentaires de la photo.
   - La position géographique de la prise de vue, si elle est connue.
   - Tout autre élément pertinent que l'API permet de récupérer.

## Ce que vous rendez

- Le dépôt Git du projet, sans `node_modules`. Envoyé sur pro@gilbertnzeka.com.
- Un `README.md` qui dit comment lancer le projet et où placer sa propre clé, et qui liste les fonctionnalités réalisées.

## Critères de réussite

- **Structure et build** : `ng build` passe sans erreur, et le projet se lance avec la seule procédure du README.
- **Fonctionnalités** : la recherche, chaque filtre, l'affichage en liste et en slider, la fenêtre de détail, comme décrits par le sujet. Avec une autre API, chaque filtre et chaque élément du détail a son équivalent le plus proche, ou le README explique pourquoi l'API ne le permet pas.
- **Bonnes pratiques Angular** :
  - Des composants séparés, au moins la barre de recherche, les filtres, les résultats, le détail.
  - Un service dédié aux appels à l'API, aucun appel HTTP dans un composant.
  - Un formulaire réactif pour la recherche et les filtres.
  - HttpClient avec une gestion des erreurs : une clé invalide ou une panne réseau donne un message lisible.
- **Bonus** : expérience utilisateur soignée, pagination, modèles typés sans `any`, rendu responsive, SSR, configuration externalisée, tout ajout pertinent.

## Contraintes

- Angular 22.
- Des composants séparés, au moins la barre de recherche, les filtres, les résultats et le détail.
- Un service dédié aux appels à l'API. Aucun composant n'appelle l'API directement.
- Un formulaire réactif pour la recherche et les filtres.
- HttpClient pour les requêtes. Une clé invalide ou une panne réseau donne un message lisible.
- La clé d'API ne figure dans aucun commit.
- Le code est structuré et commenté là où il n'est pas évident.

## Pistes de recherche

- Quelle méthode de l'API répond à chaque besoin du sujet : la recherche, les informations d'une photo, ses commentaires, les photos d'un auteur, la position ? La liste des méthodes est sur la page de l'API.
- Comment Flickr signale-t-il une erreur ? Essayez un appel avec une fausse clé et lisez la réponse.
- Comment construire une adresse d'image à partir d'une réponse de recherche, et quel paramètre ajoute directement les adresses aux résultats ?
- Comment lancer plusieurs requêtes en parallèle et attendre toutes les réponses ? Regardez les opérateurs RxJS.
- Comment éviter une requête à chaque lettre tapée ?
- Comment garder une clé hors du dépôt tout en laissant le projet se lancer chez quelqu'un d'autre ?

## Pour aller plus loin

- La géolocalisation sur une carte.
- Des favoris gardés d'une visite à l'autre.
- La navigation au clavier dans le slider.
