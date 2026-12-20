# 01 — Audit de départ

État constaté avant la refonte « monde immersif » (branche `feature/h2-immersive-world`).

## Ce qui existait

| Version | Où | Statut |
|---|---|---|
| dilo.homes (ancien portfolio) | hors de ce dépôt | **non modifié**, non consulté en ligne (domaine bloqué depuis l'environnement de travail) |
| H² v1 « Un seul trait » | `main` (d38224b) | conservée telle quelle |
| H² v2 « Riso » | branche `vision-riso` (c236eb4) | conservée telle quelle |
| H² v3 « Monde immersif » | branche `feature/h2-immersive-world` | cette refonte |

## Ce qui a été repris de la v1

- Toutes les données réelles de `src/data/` : 6 objets des origines, profil, 15 projets de développement, galeries graphiques, 3 sites, chaînes de la liaison. **Aucune réalisation n'a été supprimée.**
- Les choix validés par l'utilisateur après la v1 : typographies lisibles (Fraunces remplace Bodoni Moda), séparation développement / graphisme, laboratoire proche de l'ancien portfolio, les 3 sites de ON dans Projets.
- La convention `todo()` : tout contenu manquant reste visible comme « À compléter », jamais inventé.

## Ce qui posait problème

1. **Le logo** : l'ancienne lecture (trois formes) ne correspondait plus au nouveau logo fourni (deux profils cachés dans les fûts, coupes, liaison vers l'exposant). Le logo a été revectorisé (potrace, `scripts/vectorize-logo.py`) et toutes les géométries du site en dérivent (`src/lib/logo.ts`).
2. **L'accueil** : une page de sections successives, sans « monde ». Le brief demande un espace continu à trois niveaux de lecture.
3. **Le projet ON** : retiré de la v1 à la demande de l'utilisateur, puis redemandé dans le brief v3 comme étude de cas approfondie. Il a été restauré depuis l'historique (`de29c9e`) et adapté au format scène / coulisses.
4. **Signes « IA »** relevés par l'utilisateur : palette et polices génériques, grilles de cartes arrondies. Interdits retenus : dégradés, glassmorphism, particules, jauges, emojis, fondus systématiques.
5. **Accessibilité** : deux erreurs réelles détectées par axe pendant la refonte (`aria-pressed` posé sur `<html>` par un sélecteur trop large ; SVG `role="img"` contenant des liens). Corrigées.

## Ce qui n'a pas pu être vérifié

- Le contenu en ligne de dilo.homes et labalise.info (bloqués par le proxy réseau de l'environnement).
- L'identité exacte des personnes sur les photographies du Drive (voir `06-assets-et-prompts.md`).
