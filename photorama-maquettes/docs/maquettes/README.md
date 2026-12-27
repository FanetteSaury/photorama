# Maquettes Photorama

Les écrans validés pour le développement, exportés du canevas de maquettes le 27 décembre 2026. Ce dossier sert de référence : en cas de doute entre la maquette et le `CLAUDE.md`, c'est le `CLAUDE.md` qui décide.

## Trois formats, trois usages

| Dossier | Format | À quoi il sert |
|---|---|---|
| `png/` | PNG haute définition (`@2x` : deux fois la taille réelle) | Regarder un écran, le comparer à l'application, le donner à l'agent `design-review`. |
| `svg/` | SVG vectoriel | Ouvrir dans Figma, Inkscape ou Illustrator pour mesurer une marge ou reprendre une forme. Le texte est vectorisé et les photos d'exemple sont des images. |
| `html/` | Page HTML statique | Ouvrir dans le navigateur, puis clic droit → « Inspecter » pour lire une couleur, une taille ou un espacement exact. **Ne pas copier ce code dans Angular** : ce sont des maquettes avec des styles en ligne, pas des composants. |

Les photos des maquettes sont des aplats de couleur qui tiennent la place des vraies photos Flickr. L'image de négatifs des écrans d'état est `html/images/negatifs-bande.jpg` : c'est elle qui va dans `public/images/` du projet.

## Les écrans

Largeur des écrans : 1 280 px (ordinateur), 375 px (téléphone).

| # | Écran | Fichiers | Obligatoire | Bonus |
|---|---|---|---|---|
| 1 | Accueil | `01-accueil` | En-tête, une seule barre de recherche, grande et centrée, suggestions « Essayer », pied de page. | L'appareil photo et sa sélection Explore qui change toutes les 3 s (pause au survol, au focus, bouton pause, arrêt si l'utilisateur réduit les animations). |
| 1 bis | Accueil sur téléphone | `01b-accueil-telephone` | La barre de recherche visible sans défiler (au-dessus de la ligne rouge, 667 px). Pas de suggestions. | Tout l'écran relève du bonus « responsive », et l'appareil photo réduit en dessous de la barre. |
| 2 | Grille (mode liste) | `02-grille` | Recherche, les 6 filtres du sujet, choix Grille / Pellicule, cartes (photo entière dans sa marie-louise, titre, auteur, date, licence), pied de page. Filtre actif : contour noir et « × » ; inactif : contour gris. | Filtres Couleur (bouton qui ouvre les pastilles), Style et Licence, pagination. |
| 3 | Pellicule (mode slider) | `03-pellicule` | Mêmes en-tête et filtres, grande pellicule qu'on fait glisser et flèches, cartel (auteur, titre, date, licence), « Ouvrir la vue », pied de page. | Petite pellicule de miniatures et compteur, clavier ← →, pagination. |
| 4 | Détail d'une photo | `04-detail` | Photo intacte, auteur, titre, date, licence, lieu et coordonnées, description, tags, commentaires, autres vues de l'auteur, « Fermer » toujours visible (et `Échap`), bandeau « Voir cette vue sur Flickr ». | « Au dos du tirage » (EXIF), « Ouvrir la carte », flèches photo précédente / suivante. |
| 5 | États | `05-etats` | Chargement, aucun résultat, clé expirée (les 5 étapes pour obtenir une clé et « Recharger la page »), pas de connexion. Message dans un encart blanc plein sur la bande de négatifs. « Aucun résultat » n'est pas une erreur : pas de point rouge, `role="status"`. | — |
| 6 | Contenu restreint | `06-contenu-restreint` | Confirmation avant le mode restreint (focus sur « Annuler »), vignettes floutées avec « Afficher l'image » / « Masquer », légende gardée, choix jamais mémorisé. | — |
| 7 | Mentions légales | `07-mentions-legales` | Tout. Les zones jaunes [ … ] sont à remplir ; l'adresse de l'hébergeur se recopie depuis sa page légale officielle. | — |
| 8 | Confidentialité | `08-confidentialite` | Tout, sauf les deux encadrés en pointillés. | Encadré des favoris (et « Réinitialiser mes données locales »), encadré de la carte. |

Chaque écran existe en trois fichiers : `png/<nom>@2x.png`, `svg/<nom>.svg` et `html/<nom>.html`.

## Rappels de design

- Blanc `#ffffff`, texte `#111111`, gris `#5e5e5e`, filets `#e4e4e4`, marie-louise `#f7f7f5`, un seul rouge `#c8321f` (un état, jamais une action).
- Détail : fond marron `#1c1917`, noir `#000000` pour les bandes, les boutons et la pellicule.
- Noir plein = action principale, contour = action secondaire, souligné = action tertiaire.
- Polices : Schibsted Grotesk et Newsreader, hébergées dans le projet (`@fontsource`).
- Aucun angle arrondi, sauf l'appareil photo de l'accueil. Aucune photo Flickr recadrée.

© 2026 Fanette Saury. Tous droits réservés.
