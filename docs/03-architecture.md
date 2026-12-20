# 03 — Architecture et plan du site

## Plan du site

```
/                          Le monde de H² — paysage, 7 étapes chronologiques + révélation finale
/origines/                 H⁰ Cabinet de curiosités : 6 objets, 6 fiches d'inventaire, photos réelles
/qui-suis-je/              H¹ Portrait multiple (7 silhouettes superposées), parcours, méthode
/projets/                  H² Table de conception (+ mode index, #index)
/projets/projet-on/        Étude de cas ON, bascule Scène / Coulisses / Tout
/projets/la-balise/        Fiche site
/projets/site-projet-on/   Fiche site
/projets/on-gere/          Fiche site
/laboratoire/              H³ Atlas des 15 projets (carte / liste / recherche / filtres / plus court chemin)
/laboratoire/[slug]/       Carnet d'ingénieur (15 pages) ; démo Lambert sur le raytracing
/laboratoire/graphisme/    Chambre noire (révélateur) + étude du logo
/la-suite/                 H∞ Observatoire, master CIMPN, contact (mailto, aucune donnée stockée)
/essentiel/                Une page, imprimable
/references/               « Ce que vous n'avez peut-être pas remarqué »
/accessibilite/            Déclaration (aucune conformité RGAA revendiquée)
```

## Technique

- **Astro 7** en génération statique : aucun serveur, aucune base de données, aucune clé secrète.
- `trailingSlash: "always"`, sitemap, images optimisées par `astro:assets` (WebP, tailles multiples, `lazy`).
- Pas de bibliothèque d'animation ni de framework client : scripts natifs.

## Arborescence

```
src/
  data/            toutes les données (typées) — c'est ici qu'on modifie le contenu
  lib/logo.ts      géométrie vectorisée du logo
  lib/graphe.ts    graphe des projets + Dijkstra
  lib/atlas.ts     disposition circulaire de l'atlas
  lib/monde/       points de vue de la caméra (poi.ts), gravures (gravure.ts)
  scripts/monde.ts caméra de l'accueil (zoom de van Wijk, niveaux de détail)
  components/      composants ; components/monde/ = le monde de l'accueil
  pages/           routes
  assets/          images (origines/, projets/, sites/, labo/, logo/)
scripts/           audit a11y, génération du logo, image OG
docs/              cette documentation
```

## Le monde de l'accueil

- Cinq plans SVG superposés en 3D CSS (`.plan[data-plan=0..4]`) partagent un même `viewBox` caméra.
- La caméra suit des points de vue (`src/lib/monde/poi.ts`) ; les transitions utilisent le zoom optimal de van Wijk & Nuij (2003), et la caméra affichée rejoint sa cible avec un amortissement (zoom en échelle logarithmique) pour lisser la molette.
- `poi.ts` définit aussi les stations et le sentier (sol → scène → échelle → tablier → « ² ») ; `monde.ts` redessine la part parcourue et place le marcheur.
- `src/lib/monde/salut.ts` : le salut scout vectorisé depuis `src/assets/logo/salut-source.png` (dessin fourni).
- Niveaux de détail : variables CSS `--lod-*` calculées selon la largeur visible ; classe `.profond` quand on est très près.
- Sans JavaScript ou avec mouvement réduit : les chapitres restent lisibles en texte, dans l'ordre.

## Le graphe du laboratoire

Deux projets sont reliés s'ils partagent une technologie ou un tag. Poids de l'arête = 12 ÷ nombre d'attributs partagés. Dijkstra naïf (15 sommets). L'explication pas à pas est affichée sous le résultat.
