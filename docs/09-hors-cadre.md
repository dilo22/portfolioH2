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

## Ressources manquantes

Le connecteur Drive refuse les fichiers de plus de 10 Mo. Les exports suivants n'ont donc pas pu être récupérés. La page affiche à leur place un emplacement en pointillés qui décrit le visuel attendu, et la page reste en `noindex` tant qu'il en manque.

| Section | Fichier à déposer | Dimensions conseillées | Original trop lourd |
|---|---|---|---|
| 08 Affichage urbain | `src/assets/hors-cadre/affiches-mur.jpg` | 2880 × 1620 | 08_Affichage_Urbain (21 Mo) |
| 09 Billetterie | `src/assets/hors-cadre/billetterie.jpg` | 2880 × 1620 | 09_Billetterie (18 Mo) |
| 10 Accréditations | `src/assets/hors-cadre/badges.jpg` | 2880 × 1620 | 10_Accreditations (16,5 Mo) |
| 12 Smartphone | `src/assets/hors-cadre/smartphone.jpg` (ou `public/hors-cadre/smartphone.mp4`) | 2880 × 1800 | 12_Smartphone (12 Mo) |
| 13 Tote bags | `src/assets/hors-cadre/totebags.jpg` | 2880 × 1800 | 13_Tote_Bags (16 Mo) |
| 06 Danseuse (vidéo) | `public/hors-cadre/danseuse.mp4` | 1920 × 1080, H.264, sans son | HC_06_Danseuse_Behance.gif (16,7 Mo) |

Formats : JPEG (qualité 85–90) ou WebP, sous 10 Mo. Il suffit de déposer le fichier sous ce nom puis de relancer `npm run build` : l'emplacement est remplacé automatiquement, sans toucher au code.

Facultatif, pour aller plus loin :
- billets séparés `billet-bleu`, `billet-ivoire`, `billet-noir` et leurs versos `-verso` : ils permettraient l'éventail et le retournement recto/verso (non construits tant que les fichiers n'existent pas) ;
- l'animation originale du logo en MP4 (meilleure qualité que la conversion depuis le GIF) ;
- les sources des photographies utilisées dans les montages, pour les créditer.

Pour masquer les emplacements sans attendre les fichiers : `emplacementsVisibles = false` dans `src/data/hors-cadre.ts` (les sections sans visuel se replient ; la page reste en `noindex` tant que des fichiers manquent).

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
