# H² — HIBA Hedil

> La créativité à la puissance H.
> *Je ne suis pas une somme de compétences. Je suis leur multiplication.*

Portfolio indépendant de HIBA Hedil (L3 Information-Communication, Ingémédia — Université de Toulon).
Projet distinct de [dilo.homes](https://dilo.homes), qui n'est ni modifié ni remplacé. Déploiement visé : `h2.dilo.homes`.

---

## 1. Le concept : un seul trait

Vectorisé, le logo H² se décompose **exactement en trois formes** :

| Forme | Ce qu'elle est | Ce qu'elle raconte |
|---|---|---|
| `l-hiba` | le demi-fût haut-gauche, qui ne touche plus le sol | HIBA — l'héritage, ce qui vient d'avant |
| `l-hedil` | le demi-fût bas-droit, qui ne touche plus le ciel | Hedil — la personne, ce qui se construit |
| `l-liaison` | **un trait continu** : il part du sol à gauche, traverse la lettre, devient le fût droit puis l'exposant « 2 » | la multiplication : rien n'est posé à côté, tout est relié par le même geste |

Toute l'identité découle de cette lecture :
- **le vermillon est réservé à la liaison** : ce qui relie, ce qui multiplie, ce qui est « à moi » (contributions personnelles, liens actifs, exposants) ;
- la courbe en S de la liaison sert de tracé à l'interaction signature ;
- les compétences s'écrivent avec « × », jamais avec « + ».

## 2. Direction artistique

- **Concept « deux encres »** : le site est pensé comme une risographie. Deux encres seulement, sans noir : un **bleu** `#2A44A0` (la technologie, le texte) et un **rose fluo** `#F23590` (l'humain, la liaison), sur un papier `#FBFAF6` à grain. Là où les deux encres se superposent (`mix-blend-mode: multiply`), une troisième couleur apparaît : c'est H × H, la multiplication. Effets d'impression : grain du papier, trame de demi-teinte, léger défaut de calage du rose sous les grands titres, plaque rose décalée derrière les images. Teintes de travail pour les contrastes WCAG : rose-texte `#B4126A` (6:1), bleu tramé `#56649A` (5,3:1), rose clair `#FFB8DC` sur bleu (5,4:1).
- **Typographies** (auto-hébergées) :
  - *Anybody* (variable, largeur 50–150 %) — grotesque de caractère d'affiche : titres très larges, mots d'accent étroits, comme des caractères en bois de chasses différentes composés sur la même ligne ;
  - *Atkinson Hyperlegible Next* — police conçue pour les personnes malvoyantes : un choix cohérent avec un parcours tourné vers l'inclusion numérique.
- **Grille** 12 colonnes, compositions asymétriques, filets fins, alternance de pages claires et de sections encre.
- Chaque page a son rythme : réserve muséale (H⁰), magazine (H¹), dossier technique (H²), chambre noire (H³), page de correspondance (H∞).

## 3. Parcours et architecture

```
/                     Ouverture : logo qui se trace, couples « × », lecture du logo, puissances, trois sites en ligne, La liaison, accès rapide
/origines/            H⁰ — La réserve : 6 objets → 6 fiches d'inventaire (contexte, rôle, responsabilités, difficultés, actions, compétences, influence)
/qui-suis-je/         H¹ — Citation, parcours, traits, manière de penser, vision, forces, « Chantier en cours » (axes de progression)
/projets/             H² — Trois sites en ligne : La Balise, Site Projet ON, ON gère (public, accès, fonctions, captures)
/laboratoire/         H³ — Développement : 15 projets par catégorie (Web, Technique, Cybersécurité), comme l'ancien portfolio
/laboratoire/[slug]/  Fiche projet : description, « Voir plus », technologies, tags, GitHub, démo
/laboratoire/graphisme/  H³ — Création graphique : logos, affiches, cartes de visite, carnet de voyage (visionneuse au clavier)
/la-suite/            H∞ — Ambitions, master CIMPN, contact (formulaire mailto, rien n'est stocké), CV, réseaux
/essentiel/           Mode « recruteur pressé » : tout en une page, imprimable
/accessibilite/       Déclaration honnête (aucun audit RGAA revendiqué)
```

Deux modes de découverte : le récit (accueil → H⁰ → H∞) et l'accès rapide (bouton « L'essentiel 60 s » dans l'en-tête, toujours visible).

## 4. Interaction signature — « La liaison »

Quatre colonnes : *Vécu → Savoir-faire → Transfert → Réalisation*. Chaque chaîne est tracée par une courbe en S à tangentes horizontales — le geste du trait de H². Sélectionner un nœud partagé (ex. « Créativité ») révèle **toutes** les chaînes qui le traversent : c'est la multiplication rendue visible. Chaque chaîne se lit comme une équation : `Scoutisme × Encadrement × Coordination = Management de projet`, avec un lien vers la preuve.

Accessibilité : nœuds = boutons (`aria-pressed`), récits dans une région `aria-live`, liste des chaînes comme alternative, version mobile sans tracé, tous les récits lisibles sans JavaScript.

## 5. Choix techniques

**Astro (site statique)**, parce que :
- zéro JavaScript envoyé par défaut ; les quelques interactions sont de petits scripts natifs (aucune bibliothèque) ;
- pages générées à partir de **données TypeScript typées** : ajouter un projet = ajouter un objet ;
- optimisation d'images intégrée (WebP, tailles multiples, `lazy`) ;
- HTML statique → excellent référencement, hébergement gratuit partout, aucune clé secrète.

Dépendances d'exécution : `astro`, `@astrojs/sitemap`, deux paquets de polices. Développement : `axe-core` (audit).

## 6. Modifier les contenus

Tout est centralisé dans `src/data/` :

| Fichier | Contenu |
|---|---|
| `site.ts` | identité, signature, e-mail, téléphone, CV, réseaux, **`showDrafts`** |
| `origines.ts` | les 6 objets de H⁰ et leurs fiches |
| `profil.ts` | H¹ : parcours, traits, méthode, forces, chantiers |
| `sites.ts` | les trois sites de H² (fonctions, captures, rôle et technologies à compléter) |
| `dev.ts` | les 15 projets de développement (repris de l'ancien portfolio) |
| `graphisme.ts` | galeries de logos, affiches, cartes et carnet |
| `liens.ts` | chaînes de « La liaison » |

**Contenus manquants** : utilisez `todo("indice")` au lieu d'inventer. Le site affiche alors une note hachurée « À compléter ». Avant la mise en ligne, passez `site.showDrafts` à `false` : toutes les notes et les emplacements photo vides disparaissent.

### Médias

- Images : dans `src/assets/…`, référencées par leur chemin relatif (ex. `"labo/apps/dilopass.png"`). Optimisation automatique.
- Un `MediaSlot` sans `src` affiche un emplacement décrivant la photo attendue.
- **Règle** : aucune photo identifiable de tiers — en particulier d'enfants — sans autorisation écrite. Le champ `autorisation` permet de le tracer. Les affiches de l'ancien portfolio montrant des visages de jeunes ou de clients n'ont volontairement pas été reprises.
- Vidéos : privilégier un hébergement externe (ou un MP4 compressé < 10 Mo dans `public/`).

## 7. Commandes

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # génère dist/
npm run preview      # sert dist/
npm run check:a11y   # audit axe-core (preview lancé), pages principales × 2 tailles d'écran
node scripts/logo-assets.mjs   # régénère sprite et favicon depuis src/lib/logo.ts
node scripts/og-image.mjs      # régénère og.png et icônes (Playwright requis)
```

## 8. Déploiement (non effectué)

Rien n'a été publié et aucune configuration DNS n'a été touchée. Pour `h2.dilo.homes`, par exemple avec Vercel ou Netlify :
1. importer ce dépôt (framework détecté : Astro, commande `npm run build`, dossier `dist`) ;
2. ajouter le domaine `h2.dilo.homes` dans l'hébergeur ;
3. chez le registrar de `dilo.homes`, créer un enregistrement `CNAME h2 → <cible indiquée par l'hébergeur>`.

## 9. Contenus à compléter

Voir les notes « À compléter » sur le site (`showDrafts: true`), ou chercher `todo(` dans `src/data/`. Principaux :
- CV en PDF, URL LinkedIn, portrait, photographies des six objets et des expériences ;
- les trois sites : mon rôle exact et les technologies utilisées ;
- distribution de repas : association, période, missions ;
- licence d'informatique : établissement et années ;
- noms et contextes des logotypes et affiches ;
- formulations marquées « à valider » (méthode, vision de l'innovation, ambitions).

---

Identité, design et développement : HIBA Hedil.
