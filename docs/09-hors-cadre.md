# 09 — HORS CADRE : intégration de l'étude de cas

Branche : `feature/hors-cadre-integration` (non fusionnée, non déployée).

## Où se trouve quoi

| Élément | Emplacement |
|---|---|
| Page d'étude de cas | `src/pages/laboratoire/graphisme/hors-cadre.astro` → `/laboratoire/graphisme/hors-cadre/` |
| Redirection | `/projets/hors-cadre/` → `/laboratoire/graphisme/hors-cadre/` (`astro.config.mjs`) |
| Galerie « Création graphique » | `src/pages/laboratoire/graphisme/index.astro` (HORS CADRE en tête, puis la charte H², le carnet, les commandes) |
| Contenus, couleurs, crédits, inventaire | `src/data/hors-cadre.ts` |
| Résolution des fichiers | `src/lib/hc.ts` |
| Composants | `src/components/hc/HCEntree.astro` (entrée de galerie), `src/components/hc/HCSlot.astro` (emplacement réservé) |
| Visuels | `src/assets/hors-cadre/` (optimisés au build en WebP) |
| Vidéos | `public/hors-cadre/*.mp4` |
| Image de partage | `public/og-hors-cadre.jpg` (1200 × 630, tirée de la couverture) |
| Scripts de préparation | `scripts/hors-cadre/` (détourage des calques, découpes, fond de FIN) |

## Provenance des visuels

Tous viennent des exports de la créatrice (dossier Drive « Hors cadre », décembre 2026). Rien n'a été redessiné ni généré pour le site.

- Calques détourés automatiquement depuis les planches à fond uni : astronaute + câble (couverture), logo blanc (plan de travail 3), coureur et trois silhouettes (planche 02), câble et embout seuls (planche 16), FIN sans câble (planche 16).
- Découpes : les trois affiches (planche 07), les neuf publications (planche 11), les trois étapes et le tracé du logo (planche 04), la danseuse sans son slogan incrusté (planche 06), t-shirts, stickers, langage graphique.
- Le « 24 » du concept est du texte (Anton, #243BFF) calé sur l'original : la boîte d'encre coïncide au pixel près (x 240–3087, y 415–3060 sur 5760 × 3240).
- Vidéos converties depuis les GIF exportés : `logo-animation.mp4` (1280 × 720, 5 s, 80 Ko) et `affiche-vivante.mp4` (720 × 900, 8 s, 750 Ko). H.264, sans son.
- Couleurs et typographies relevées sur la planche 05. Aucun code CMJN n'a été déduit : seul le bleu campagne a un CMJN, celui de la planche (C89 M71 J0 N0).

## Ressources

Toutes les ressources attendues sont intégrées. La page n'est plus en `noindex`.

Les cinq mises en situation trop lourdes en PNG (plus de 10 Mo pour le connecteur Drive) ont été fournies en JPEG dans un second dossier (« HC_Behance_Presentation_*.jpg ») puis ramenées à 2880 px de large : `affiches-mur`, `billetterie`, `badges`, `smartphone`, `totebags`.
La vidéo de la danseuse vient de `HC_06_Danseuse_Behance_Leger.gif` (960 × 540, 6 s), convertie en `public/hors-cadre/danseuse.mp4` (240 Ko). Le slogan est dans l'image : le titre HTML de la section reste lisible par les lecteurs d'écran seulement. Image d'attente : la dernière image du GIF.

Améliorations possibles :
- un export MP4 1920 × 1080 de la danseuse depuis After Effects (plus net que le GIF agrandi) ;
- l'animation originale du logo en MP4 ;
- billets séparés (`billet-bleu`, `billet-ivoire`, `billet-noir` et versos) pour un éventail interactif ;
- les sources des photographies employées dans les montages, pour les créditer.

Mécanisme conservé pour l'avenir : un fichier déposé sous `src/assets/hors-cadre/<id>.jpg` ou `public/hors-cadre/<id>.mp4` est détecté au build ; une ressource attendue absente s'affiche en emplacement réservé (`emplacementsVisibles`) et remet la page en `noindex`, sauf si elle est marquée `facultative`.

## Animations

Toutes respectent `prefers-reduced-motion` et le bouton « Réduire les animations » du site. Aucune information ne dépend du survol ou d'une animation.

- Entrée de galerie : au survol ou au focus, l'astronaute sort du cadre intérieur, les calques se décalent selon le pointeur ; sur écran tactile, il sort quand l'entrée est bien visible.
- Ouverture : le logo se dévoile (clip-path), l'astronaute arrive, puis les informations. Au défilement, l'astronaute dérive et quitte la section. Le défilement natif n'est jamais bloqué (écoute passive, `requestAnimationFrame`, active seulement à l'écran).
- Concept : les trois silhouettes apparaissent l'une après l'autre, puis le coureur sort du « 24 ».
- Logo : vidéo muette, en boucle, lue seulement quand elle est visible, avec un bouton Pause/Lecture.
- Construction : trois étapes au clic (boutons `aria-pressed`, annonce `aria-live`), qui défilent seules une fois à l'arrivée.
- Danseuse : les quatre poses se révèlent image par image (masque en escalier, aucune déformation du corps).
- Affiches, publications, t-shirts, stickers, tracé du logo : visionneuse du site (Échap, flèches, focus rendu au lien).
- FIN : le câble flotte très légèrement ; un bouton l'arrête.

## Galerie : œuvres retirées de l'affichage

Les fichiers restent dans le dépôt (`src/assets/labo/`) et sont listés dans `archive` (`src/data/graphisme.ts`) :
logos 01 à 06 (dont MiaouMarket), affiches 02, 03, 07, 08, 10, 11, 12, et les 22 cartes de visite.

Toujours affichés : la charte H², le carnet de voyage de Nice, et quatre commandes (logo du campement scout 2019, affiche de la formation Photoshop 2020, affiche du championnat de lecture, tarifs de la consigne Safe Bag).

À trancher par la créatrice : garder ou non l'affiche Safe Bag (plus commerciale que les autres), le carnet de voyage et le logo scout.
