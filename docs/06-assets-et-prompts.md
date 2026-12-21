# 06 — Médias : inventaire, photographies, prompts

## Dessins fournis

- **Logo H²** (nouvelle liaison) : `src/assets/logo/h2-source.webp`, vectorisé par `scripts/vectorize-logo.py` → `src/lib/logo.ts`.
- **Salut scout** : `src/assets/logo/salut-source.png`, dessin fourni par Hedil HIBA, vectorisé (potrace) → `src/lib/monde/salut.ts`. **À préciser** : auteur du dessin et droits de diffusion ; signification du geste à valider par le mouvement.

## Photographies du Drive (dossier fourni, 30 fichiers)

Toutes ont été regardées une à une. Règle appliquée : **rien de publié qui montre un tiers identifiable**, a fortiori un enfant ou une personne en situation de handicap, sans autorisation écrite. Les métadonnées EXIF (dont GPS) ont été retirées des copies.

> Confirmé par Hedil HIBA (20 décembre 2026) : la personne seule sur les photos retenues, c'est lui.

### Tirage ajouté en local

`scout-rassemblement.jpg` (Drive 1f4eqhzY, 720 × 720) est le JPEG original, sans recadrage ni flou. Les visages sont identifiables. Vérifier les accords de diffusion avant publication.

### Publiées (19) — `src/assets/origines/`

Traitement « isolement » (script `isole.py`, décembre 2026) : en dehors d'un masque adouci autour de Hedil HIBA, flou gaussien fort (rayon ≥ 1,6 % de la largeur), virage vers le papier et trame d'encre légère. Aucun visage de tiers ne reste lisible. Les photos ont été recadrées au plus près quand un tiers restait au bord du masque.

| Fichier | Source Drive (début d'ID) | Traitement | Fiche |
|---|---|---|---|
| scout-camp-2019.jpg | 1n7EmmJI | redimensionnée | Foulard |
| scout-micro-veillee.jpg | 17w3iSKP | isolement : la troupe floutée | Foulard |
| scout-foulard-trio.jpg | 1hd3Ux8K | recadrée sur la personne du milieu (**identité à confirmer**) | Foulard |
| scout-chant-plage.jpg | 1Kvd7FGh | isolement, recadrée (**identité à confirmer**) | Foulard |
| scout-colis-covid.jpg | 1CPrpsQ1 | isolement : les voisins floutés | Foulard |
| maquillage-clown.jpg | 1BsmsJhU | — | Nez rouge |
| animation-atelier.jpg | 1g33HpdE | isolement : enfants floutés, vu de dos | Nez rouge |
| clown-selfie.jpg | 1eZqMo4w | recadrée ; un visage partiel flouté | Nez rouge |
| joker-bafa.jpg | 1cVMIzpm (24675) | recadrée ; remplace la photo à la cigarette | Nez rouge |
| pirate-2022.jpg | 1V0lr8WG | recadrée, redimensionnée | Nez rouge |
| animation-costume.jpg | 1rLuRki_ | isolement : personnes de l'arrière-plan floutées | Nez rouge |
| mascottes.jpg | 1uhHAwX2 | arrière-plan flouté | Nez rouge |
| animation-foule.jpg | 1be4fzmb | recadrée sur le haut, public flouté, vu de dos | Nez rouge |
| monologue-2026.jpg | 1ay6OhZ4 (WhatsApp) | recadrée pour retirer la tête d'un spectateur | Microphone |
| micro-chapeau.jpg | 1NEbFg7Y | — | Microphone |
| poesie-prix-bibliotheque.jpg | 1LMwjamz | recadrée : les deux autres personnes retirées | Microphone |
| poesie-certificat.jpg | 1p4gyDZZ | recadrée : les autres personnes retirées | Microphone |
| decor-theatre.jpg | 11LkHecd | — | Microphone |
| formation-photoshop-2020.jpg | 1do9cbIa | recadrée sur l'écran : participants retirés | Ordinateur |

Retirées en décembre 2026, à la demande de Hedil HIBA : `colis-local-scout.jpg`, `plateaux-repas.jpg` (photos de repas), `costume-escalier.jpg` (cigarette), `scene-maison-jeunes.jpg`.

### Non publiées

| ID | Raison |
|---|---|
| 1TQ7XzRb | groupe d'enfants identifiables |
| 1reUJKHd | veillée avec mineurs |
| 1f4eqhzY | scouts mineurs identifiables |
| animation près d'un arbre | un enfant restait visible au bord du masque |
| veillée au feu | trop abstraite une fois floutée |
| 1pjhpMX4, 1KMds1v2, 1YQtMHyg | participants en situation de handicap : non publiés, même floutés |
| 1OUihUZn | adultes identifiables |
| 1WNzo1mq | doublon basse définition de micro-chapeau |
| 1m2xmqvK | capture du dossier BAFA (données personnelles) : seule l'appréciation de l'organisme est citée en texte |

Pour publier l'une d'elles : obtenir l'autorisation écrite des personnes (des responsables légaux pour les mineurs), puis renseigner `autorisation: true` dans le `MediaSlot`.

## Emplacements encore vides

Visibles sur le site (« Photographie à fournir ») tant que `showDrafts` vaut `true` :
- le foulard scout seul, sur fond neutre ;
- le carnet de comptes du campement (données floutées) ;
- la préparation d'une distribution à La Garde / Toulon, sans bénéficiaires ;
- un portrait photographique (page Qui suis-je) ;
- captures des trois sites si elles changent.

## Prompts de génération (illustrations uniquement)

Ces prompts servent à produire des **illustrations** clairement présentées comme telles. Ils ne doivent jamais servir à fabriquer une fausse photo de souvenir ni un visage.

1. **Texture papier** — « Scan haute résolution d'une feuille de papier ivoire légèrement grainée, teinte #F1EFE6, sans pli ni tache, éclairage uniforme, vue orthogonale, 4000×4000 px. »
2. **Gravure de paysage (référence de style)** — « Gravure au burin, trait encre noire sur fond ivoire, deux hautes falaises verticales se faisant face au-dessus d'une rivière, un pont fin les relie, hachures parallèles et croisées, aucun personnage, aucun dégradé, style planche d'encyclopédie du XIXᵉ siècle. »
3. **Planche d'objets** — « Planche d'inventaire de musée, dessin au trait encre sur ivoire : un foulard scout plié, un nez rouge de clown, un microphone ancien, un carnet de comptes, un carton, un ordinateur portable ; chaque objet avec une cote et un numéro d'inventaire, aucune couleur sauf un unique détail vermillon #D93824. »
4. **Ciel d'observatoire** — « Carte céleste gravée, étoiles en points d'encre de tailles variables sur ivoire, lignes de constellation fines, une seule étoile vermillon, aucun dégradé, aucune nébuleuse. »

Toute image générée doit être légendée « Illustration » sur le site.
