# H² — Hedil HIBA

> **H² ≠ H + H** — Je ne suis pas la somme de mes expériences. *Je suis le produit de leurs rencontres.*

Portfolio expérientiel de Hedil HIBA : L3 Information-Communication (Ingémédia, Université de Toulon), après une licence d'informatique ; candidat au master CIMPN.
Projet indépendant de dilo.homes, qui n'est ni modifié ni remplacé. Déploiement visé : `h2.dilo.homes` (**rien n'est publié**).

## Branches

| Branche | Contenu |
|---|---|
| `main` | v1 « Un seul trait » (inchangée) |
| `vision-riso` | v2, piste graphique alternative (inchangée) |
| `feature/h2-immersive-world` | **v3, le monde immersif** : nouveau logo, accueil en un seul monde, table de conception, atlas, chambre noire, observatoire |

## Le concept en bref

Le logo H² cache deux profils dans ses fûts. Le site applique la même règle, sur trois niveaux de lecture : **Comprendre** (l'essentiel, en une minute), **Explorer** (le monde, la table, l'atlas), **Déchiffrer** (notes de marge et références cachées, toutes listées sur `/references/`).

L'accueil est un seul paysage gravé, parcouru par une caméra le long d'un sentier vermillon, dans l'ordre réel du parcours : scoutisme, organisations, animation, poésie, théâtre, licence d'informatique, licence d'information-communication. Le sentier finit dans la « ² » ; au dernier chapitre, le logo entier apparaît et reste : « Maintenant, vous savez ce qui me relie ».

## Documentation

| Fichier | Contenu |
|---|---|
| [docs/01-audit.md](docs/01-audit.md) | état de départ, ce qui a été repris, problèmes relevés |
| [docs/02-concept-et-charte.md](docs/02-concept-et-charte.md) | concept, niveaux de lecture, couleurs, typographies, règles |
| [docs/03-architecture.md](docs/03-architecture.md) | plan du site, arborescence, technique du monde et du graphe |
| [docs/04-storyboard-direction-artistique.md](docs/04-storyboard-direction-artistique.md) | storyboard des chapitres, direction artistique par scène |
| [docs/05-references.md](docs/05-references.md) | inventaire des références et de leur nature |
| [docs/06-assets-et-prompts.md](docs/06-assets-et-prompts.md) | photos publiées / écartées et pourquoi, emplacements vides, prompts d'illustration |
| [docs/07-contenus-a-fournir.md](docs/07-contenus-a-fournir.md) | liste à cocher de tout ce qui manque |
| [docs/08-recette.md](docs/08-recette.md) | tests réalisés, résultats mesurés, problèmes restants |

## Commandes

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

### Recette locale

Après `npm run build`, garder `npm run preview` ouvert. Dans un second terminal, exécuter les contrôles avec Playwright et ses navigateurs installés. Si Playwright est installé hors du projet, la variable `PLAYWRIGHT_PATH` peut pointer vers le dossier du module `playwright`.

```bash
npm run check:site
npm run check:site -- http://localhost:4321 webkit
npm run check:a11y
```

`check:site` parcourt les pages de `dist/`, contrôle les liens locaux, les ancres, les redirections et les débordements horizontaux, puis teste plusieurs interactions. `check:a11y` exécute axe-core sous Chromium. Les deux commandes acceptent l’adresse du serveur de prévisualisation en premier argument après `--`.

### Ressources graphiques

Régénérer le sprite et le favicon depuis la géométrie du logo :

```bash
node scripts/logo-assets.mjs
```

Régénérer l'image de partage et les icônes (Playwright requis) :

```bash
node scripts/og-image.mjs
```

## Modifier le contenu

Tout est dans `src/data/` (TypeScript typé) : `origines.ts`, `profil.ts`, `projets.ts` (étude ON), `sites.ts`, `dev.ts` (15 projets), `graphisme.ts`, `references.ts`, `chapitres.ts`, `site.ts`.

- **Ne rien inventer** : un contenu manquant s'écrit `todo("indice")` ; il s'affiche comme « À compléter ».
- Avant la mise en ligne : `showDrafts: false` dans `site.ts` masque toutes les notes et emplacements vides.
- **Photos** : dans `src/assets/`, référencées par `MediaSlot` (`src`, `alt`, `legende`, `attendu`, `autorisation`). Aucune personne identifiable autre que moi sans autorisation écrite, jamais d'enfant.

## Déploiement (non effectué)

Aucune publication, aucune modification DNS. Le jour venu, sur Vercel ou Netlify : importer le dépôt (Astro, `npm run build`, dossier `dist`), ajouter `h2.dilo.homes`, puis créer chez le registrar un `CNAME h2` vers la cible indiquée. Site statique : aucune clé secrète, aucune variable d'environnement.

---

Identité, design et développement : Hedil HIBA.
