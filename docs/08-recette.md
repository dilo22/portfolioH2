# 08 — Recette : tests réalisés et résultats

## Recette du 21 décembre 2026 après les retouches du parcours

Tests sur le build statique servi par `astro preview`. Les commandes sont décrites dans le [README](../README.md#recette-locale).

| Contrôle | Résultat |
|---|---|
| Génération Astro | 30 pages et 5 redirections depuis `/projets/` |
| Chromium et WebKit sous Playwright | Aucun débordement horizontal sur les 30 pages, aucune erreur JavaScript relevée |
| Liens et ressources locales | 2 227 occurrences contrôlées par moteur, aucune cible manquante |
| axe-core sous Chromium | Aucune violation détectée sur les 30 pages à 390 et 1 440 px |
| CV depuis la page de contact | Une page A4, contenu binaire identique au PDF de candidature |

Les six formats testés sont 320 × 568, 390 × 844, 768 × 1 024, 844 × 390, 1 171 × 830 et 1 440 × 900. Le parcours au clavier a également été vérifié sur l’accueil à 1 366 × 768.

### Corrections vérifiées

- Dans le laboratoire, le nombre de fiches visibles suit la recherche et les catégories. La recherche « DiloPass » affiche une seule fiche et laisse le menu Carte intact.
- Les liens de référence restent accessibles au clavier sous le bandeau illustré et au-dessus du sommaire. Les titres du dossier ON restent visibles après un saut depuis le sommaire.
- Le curseur de distance affiche les pas de 5 cm sans arrondi au décimètre. Les libellés visuel et accessible du lien de contact dans l’observatoire concordent.
- Sans JavaScript, les quatre entrées de navigation et les sept fiches de la charte restent accessibles. Les brouillons et le profil LinkedIn sans adresse sont masqués.

Les vérifications complémentaires couvrent les accessoires du marcheur à l’aller et au retour, la révélation du logo, les objets du camp, la scène et les coulisses, les calques du portrait et la navigation dans la galerie.

### Limites avant publication

WebKit a été testé sous Playwright. Safari et Firefox sur appareil réel, les lecteurs d’écran et les destinations externes restent à vérifier. Aucun message n’a été envoyé depuis le formulaire. L’audit automatique ne suffit pas à établir la conformité RGAA.

La photo de groupe `scout-rassemblement.jpg` est intégrée au build local. Les accords de diffusion restent à vérifier, voir [l’inventaire des médias](06-assets-et-prompts.md).

---

## Recette du 21 décembre 2026 (fusion Projets → Laboratoire, charte, échelle)

- Build : 30 pages + 5 redirections `/projets/…`, aucune erreur.
- axe-core, 17 pages × 1440 px et 390 px : **aucune violation** (une corrigée : `aria-label` sur un `<p>` dans le slogan).
- Liens internes de `dist/` : **0 cassé**.
- Console : aucune erreur sur 7 pages × 2 largeurs.
- Captures vérifiées : accueil, origines, qui suis-je, laboratoire, charte, essentiel (desktop et 390 × 844).

---


Mesures prises le 20 décembre 2026 sur le build statique servi par `astro preview` (Chromium headless, Playwright).

## Build

- `npm run build` : **30 pages générées**, aucune erreur ni avertissement.

## Accessibilité (axe-core, `npm run check:a11y`)

- 17 pages représentatives × 2 largeurs (1440 px et 390 px) : **aucune violation détectée**.
- Deux erreurs réelles trouvées puis corrigées pendant la refonte : `aria-pressed` posé sur `<html>` ; liens imbriqués dans un SVG `role="img"` (atlas).
- Limites : axe ne couvre qu'une partie des critères. **Aucune conformité RGAA n'est revendiquée** ; pas de test avec lecteur d'écran réel ni d'audit humain.

## Liens internes

- 1 733 liens et ancres internes vérifiés sur les 30 pages : **0 cassé** (1 lien corrigé : `/projets/#la-balise` → `/projets/la-balise/`).

## Erreurs JavaScript

- 29 pages × 2 largeurs, chargées et défilées jusqu'en bas : **aucune erreur de console ni exception**.

## Performance (réseau simulé : 10 Mbit/s, 40 ms de latence)

| Page | LCP 1440 | CLS 1440 | LCP 390 | CLS 390 | Transfert |
|---|---|---|---|---|---|
| / | 576 ms | 0,009 | 508 ms | 0,006 | 543 Ko |
| /origines/ | 268 ms | 0,003 | 244 ms | 0,002 | 288 Ko |
| /projets/ | 260 ms | 0,003 | 252 ms | 0,002 | 334 Ko |
| /laboratoire/ | 252 ms | 0,080 | 244 ms | 0,014 | 312 Ko |
| /la-suite/ | 248 ms | 0,005 | 236 ms | 0,030 | 281 Ko |

- Le serveur de prévisualisation ne compresse pas : en production (gzip/brotli), le transfert sera nettement inférieur.
- Corrigé pendant la recette : décalage de mise en page de 0,142 sur `/la-suite/` en mobile (le titre passait à deux lignes au chargement de Fraunces) → hauteur réservée ; polices latines préchargées sur toutes les pages.

## Contrôles visuels (captures relues)

Accueil, nouveau parcours chronologique (paysage, camp, nœud, salut, table, chapiteau, micro, théâtre, pont, visages, logo final ; desktop et 390 × 844), laboratoire (calcul automatique, liste affichée), observatoire (lunette qui vise), table de conception (desktop et mobile), étude ON, fiche La Balise, atlas, démo Lambert, observatoire, chambre noire et étude du logo, portrait multiple, fiches Origines avec photos.

## Points relevés le 20 décembre 2026

1. **Poids du HTML de l'accueil** : 756 Ko non compressés (le monde est un SVG en ligne). Acceptable compressé, mais à surveiller ; piste : sortir les gravures en fichiers SVG externes mis en cache.
2. **CLS de `/laboratoire/` en desktop** : 0,08, sous le seuil de 0,1 mais le plus élevé du site.
3. **Contenus manquants** : les notes « À compléter » sont désormais masquées avec `showDrafts: false` (voir `07-contenus-a-fournir.md`).
4. **Photos** : identité confirmée ; lieu et date encore à préciser (voir `06-assets-et-prompts.md`).
5. **Salut scout** : la représentation reste en attente de validation par le mouvement.
6. **Non testé** : Safari et Firefox réels, lecteurs d'écran (NVDA, VoiceOver), appareils mobiles physiques, `astro check` (paquet `@astrojs/check` non installé).

## Recette HORS CADRE (25 décembre 2026, branche feature/hors-cadre-integration)

- Build Astro : OK (31 pages).
- axe-core (WCAG 2.x A/AA), toutes les pages, 1440 et 390 px : aucune violation.
- Liens internes, `src`, `srcset` et `poster` du site construit : 0 cassé. Aucune image cassée sur la page (vérifié dans le navigateur).
- Console : aucune erreur à 320, 375, 390, 430, 768, 1024, 1440, 1920 px.
- Débordement horizontal : aucun sur la page HORS CADRE ni sur la galerie, de 320 à 1920 px. Corrigé au passage dans l'en-tête du site (boutons trop larges entre 1020 et 1180 px et sous 400 px). Restent, hors périmètre : l'accueil et Origines à 320 px, Origines à 1024 px, le Laboratoire à 375 px.
- Clavier : visionneuse (Entrée, flèches, Échap, focus rendu au lien), étapes du logo, boutons Pause et flottement.
- Vidéos : en pause hors écran, lecture à l'écran, muettes, en boucle, `playsinline`, image d'attente ; bouton Pause/Lecture.
- Mouvement réduit : aucune animation en cours, vidéos en pause, astronaute immobile au défilement, bouton de flottement masqué.
- SEO : titre « HORS CADRE — Identité visuelle et motion design | Hedil HIBA », description, image de partage, URL canonique ; page indexable depuis l'intégration des dernières ressources.
- Toutes ressources intégrées (second passage) : axe sans violation, aucun débordement de 320 à 1920 px, aucune image cassée, vidéos en pause hors écran.
- Poids (Chromium, cache vide) : 680 Ko au chargement à 390 px, 800 Ko à 1440 px ; 2,1 à 2,8 Mo en parcourant toute la page (images en `lazy`, vidéos en `preload="none"`).
- Non testé : Safari et Firefox réels, lecteurs d'écran réels, mesures Lighthouse.
