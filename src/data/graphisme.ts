/**
 * H² (laboratoire) — Création graphique. Chemins relatifs à src/assets/.
 *
 * La rubrique présente des projets complets, pas un catalogue :
 *   1. les études de cas (src/data/etudes.ts) — HORS CADRE en tête ;
 *   2. la charte de ce site ;
 *   3. le carnet de voyage ;
 *   4. une sélection de commandes (affiches), en bande défilante.
 *
 * Pour nommer une pièce, remplacez la chaîne par { src, titre }.
 */
export type Piece = string | { src: string; titre: string };

/** Commandes conservées : associatives, scoutes, professionnelles. */
export const selection: { id: string; titre: string; intro: string; alt: string; pieces: { src: string; titre: string; format: "carre" | "portrait" | "paysage" }[] } = {
  id: "commandes",
  titre: "Pour des associations, des commerces et des lieux",
  intro: "Du championnat de lecture à la cybersécurité, je commence chaque affiche par une question. Que doit-on lire en premier ?",
  alt: "Création graphique",
  pieces: [
    { src: "labo/affiches/poster-02.jpg", titre: "Affiche de sensibilisation à la cybersécurité, Auto-Techno", format: "portrait" },
    { src: "labo/affiches/poster-01.jpg", titre: "Affiche de la formation Photoshop en ligne, 2020", format: "portrait" },
    { src: "labo/affiches/poster-06.jpg", titre: "Affiche d'un championnat de lecture", format: "portrait" },
    { src: "labo/affiches/poster-04.jpg", titre: "Tarifs de la consigne à bagages, Safe Bag", format: "portrait" },
  ],
};

/**
 * Les pièces non affichées sont dans archives/commandes/ (hors de src/, non publiées) :
 * tout fichier laissé dans src/assets/ peut finir en ligne, même sans être affiché.
 * Avant d'en réafficher une, vérifier les coordonnées visibles et les QR codes.
 */

export const carnet = {
  id: "carnet",
  titre: "Carnet de voyage — Nice",
  intro: "Un carnet illustré, de la couverture au dos : une promenade dans Nice, monument par monument. Il se feuillette seul ; tournez les pages avec les flèches, ou ouvrez-en une en grand.",
  pages: ["labo/carnet/cover.webp", ...Array.from({ length: 10 }, (_, i) => `labo/carnet/${i + 1}.webp`), "labo/carnet/back.webp"],
};
