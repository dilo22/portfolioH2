# 02 — Concept et charte

## Concept

> **H² ≠ H + H** — Je ne suis pas la somme de mes expériences. *Je suis le produit de leurs rencontres.*

Le logo H² cache deux visages dans ses fûts. Le site applique la même règle : chaque élément a une lecture immédiate, et une lecture qui n'apparaît qu'en s'approchant.

### Trois niveaux de lecture

| Niveau | Pour qui | Ce qu'on y trouve |
|---|---|---|
| **Comprendre** | recruteur pressé, jury | titres, phrases d'accroche, page `/essentiel/` imprimable, mode index des projets, liste du laboratoire |
| **Explorer** | visiteur curieux | le monde de l'accueil (caméra, chapitres), la table de conception, l'atlas, la chambre noire, l'observatoire |
| **Déchiffrer** | qui s'attarde | notes de marge, coordonnées réelles du logo, références cachées (Dijkstra, Hall, Goffman, Mauss…), toutes listées et sourcées sur `/references/` |

Rien n'est réservé au niveau 3 : toute information utile est aussi accessible au niveau 1.

## Charte

### Couleurs

| Nom | Hex | Usage |
|---|---|---|
| Ivoire | `#F1EFE6` | fond |
| Encre | `#171717` | texte, traits, logo |
| Vermillon | `#D93824` | **rare** : la liaison, le fil conducteur, l'élément actif. Jamais en aplat décoratif |
| Vermillon texte | `#C1301D` | texte vermillon sur ivoire (contraste 4,9:1) |
| Papier | `#E7E3D6` | surfaces secondaires, cartels |
| Graphite | `#5C5850` | texte secondaire, annotations |

### Typographies (auto-hébergées, Fontsource)

- **Fraunces** (variable, axe `opsz`) — titres, citations ; italique pour les mots qui portent le sens.
- **Archivo** (variable, axe `wdth`) — texte courant, interface.
- **IBM Plex Mono** — cartels, coordonnées, métadonnées, notes « À compléter ».

### Règles

- Pas de point final aux titres.
- Pas de très grands titres gratuits : la taille suit la hiérarchie.
- Filets fins, angles droits, grille 12 colonnes asymétrique.
- Interdits : grilles de cartes arrondies, dégradés, glassmorphism, particules, jauges de compétences, emojis, apparitions en fondu systématiques.
- Mouvement : toujours désactivable (bouton « Réduire les animations », mémorisé ; `prefers-reduced-motion` respecté).

### Le logo

Fichier source : `src/assets/logo/`. Géométrie : `src/lib/logo.ts` (viewBox `282 249 752 700`).
Ne jamais redessiner les profils, ne jamais remplir la coupe, ne jamais déplacer l'exposant. L'étude interactive est sur `/laboratoire/graphisme/#etude-logo`.


## Mise à jour — décembre 2026 : la charte du logo

La charte « H² — Charte graphique » (16 pages, HIBA Hedil) fait foi pour le logo : **noir et blanc, sans exception** ; le rouge n'y sert qu'à annoter. Le site s'y conforme : le logo (en-tête, favicon, image de partage, révélation finale de l'accueil) est désormais monochrome, et le vermillon ne sert plus qu'à montrer (annotations, repères). La charte est présentée en entier sur `/laboratoire/charte/`. Cormorant Garamond et Inter n'y sont chargées que pour les spécimens et la signature.
