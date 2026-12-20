# 06 — Médias : inventaire, photographies, prompts

## Dessins fournis

- **Logo H²** (nouvelle liaison) : `src/assets/logo/h2-source.webp`, vectorisé par `scripts/vectorize-logo.py` → `src/lib/logo.ts`.
- **Salut scout** : `src/assets/logo/salut-source.png`, dessin fourni par HIBA Hedil, vectorisé (potrace) → `src/lib/monde/salut.ts`. **À préciser** : auteur du dessin et droits de diffusion ; signification du geste à valider par le mouvement.

## Photographies du Drive (dossier fourni, 30 fichiers)

Toutes ont été regardées une à une. Règle appliquée : **rien de publié qui montre un tiers identifiable**, a fortiori un enfant ou une personne en situation de handicap, sans autorisation écrite. Les métadonnées EXIF (dont GPS) ont été retirées des copies.

> Confirmé par HIBA Hedil (20 décembre 2026) : la personne seule sur les photos retenues, c'est lui.

### Publiées (12) — `src/assets/origines/`

| Fichier | Source Drive (début d'ID) | Traitement | Fiche |
|---|---|---|---|
| scout-camp-2019.jpg | 1n7EmmJI | redimensionnée | Foulard |
| colis-local-scout.jpg | 1Ic5gIBq | — (aucune personne) | Foulard |
| plateaux-repas.jpg | 15y0DnEE | — (aucune personne) | Foulard |
| maquillage-clown.jpg | 1BsmsJhU | — | Nez rouge |
| mascottes.jpg | 1uhHAwX2 | arrière-plan flouté (silhouettes lointaines) | Nez rouge |
| pirate-2022.jpg | 1V0lr8WG | recadrée, redimensionnée | Nez rouge |
| costume-escalier.jpg | 1m_02RcN (24682) | — | Nez rouge |
| monologue-2026.jpg | 1ZI_7c4S | — | Microphone |
| micro-chapeau.jpg | 1NEbFg7Y | — | Microphone |
| decor-theatre.jpg | 11LkHecd | — | Microphone |
| scene-maison-jeunes.jpg | 1VUgMSwE | recadrée pour exclure une personne au bord gauche | Microphone |
| formation-photoshop-2020.jpg | 1do9cbIa | recadrée sur l'écran Photoshop : noms et visages des participants retirés | Ordinateur |

### Non publiées

| ID | Raison |
|---|---|
| 1TQ7XzRb | groupe d'enfants identifiables |
| 1be4fzmb | foule d'enfants et de parents |
| 1reUJKHd | veillée avec mineurs |
| 1f4eqhzY, 1hd3Ux8K, 1Kvd7FGh, 1g33HpdE, 1eZqMo4w, 17w3iSKP | scouts mineurs / enfants identifiables |
| 1pjhpMX4, 1KMds1v2, 1YQtMHyg | participants en situation de handicap identifiables |
| 1OUihUZn, 1LMwjamz, 1p4gyDZZ, 1CPrpsQ1 | adultes identifiables (remises de prix, groupe) |
| 1rLuRki_ | costume intéressant, mais plusieurs adultes identifiables derrière |
| 1WNzo1mq | doublon basse définition de micro-chapeau |
| 1cVMIzpm (24675) | doublon de costume-escalier |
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
