/**
 * H² (laboratoire) — Création graphique. Chemins relatifs à src/assets/.
 *
 * La rubrique présente des projets complets, pas un catalogue :
 *   1. les études de cas (src/data/etudes.ts) — HORS CADRE en tête ;
 *   2. la charte de ce site ;
 *   3. le carnet de voyage ;
 *   4. une sélection de commandes (affiches, logos, cartes), en bande défilante.
 *
 * Pour nommer une pièce, remplacez la chaîne par { src, titre }.
 */
export type Piece = string | { src: string; titre: string };

const num = (prefix: string, ext: string, ids: string[]) => ids.map((n) => `${prefix}${n}.${ext}`);

/** Commandes conservées : associatives, scoutes, professionnelles. */
export const selection: { id: string; titre: string; intro: string; alt: string; pieces: { src: string; titre: string; format: "carre" | "portrait" | "paysage" }[] } = {
  id: "commandes",
  titre: "Pour des associations, des commerces et des lieux",
  intro: "Affiches, logos et cartes de visite conçus pour le scoutisme, une compétition de lecture, des commerces et mon lieu de travail. Je les garde pour ce qu'ils racontent du parcours.",
  alt: "Création graphique",
  pieces: [
    { src: "labo/affiches/poster-02.jpg", titre: "Affiche de sensibilisation à la cybersécurité, Auto-Techno", format: "portrait" },
    { src: "labo/cartes/carte06.jpg", titre: "Carte de visite, DAF'AUTOS", format: "paysage" },
    { src: "labo/affiches/poster-01.jpg", titre: "Affiche de la formation Photoshop en ligne, 2020", format: "portrait" },
    { src: "labo/logos/logo-05.jpg", titre: "Logo du salon Le Parisien Coiff", format: "carre" },
    { src: "labo/cartes/carte12.jpg", titre: "Carte de visite, librairie Khashan", format: "paysage" },
    { src: "labo/affiches/poster-06.jpg", titre: "Affiche d'un championnat de lecture", format: "portrait" },
    { src: "labo/logos/logo-02.jpg", titre: "Logo du musicien Monty", format: "carre" },
    { src: "labo/cartes/carte14.jpg", titre: "Carte de visite, Benhmiti Finance", format: "paysage" },
    { src: "labo/affiches/poster-04.jpg", titre: "Tarifs de la consigne à bagages, Safe Bag", format: "portrait" },
    { src: "labo/logos/logo-07.jpg", titre: "Logo du campement d'été scout, 2019", format: "carre" },
    { src: "labo/cartes/carte18.jpg", titre: "Carte de visite, café-restaurant La Sonata", format: "paysage" },
  ],
};

/**
 * Non affichées (décembre 2026). Les fichiers restent dans src/assets/labo/.
 * Avant d'en réafficher une, vérifier les coordonnées visibles et les QR codes :
 * celui de poster-10 donne accès au Wi-Fi du restaurant.
 */
export const archive = {
  logos: ["labo/logos/logo-01.jpg" /* MiaouMarket : la boutique figure parmi les programmes */, "labo/logos/logo-03.jpg", "labo/logos/logo-04.png", "labo/logos/logo-06.jpg"],
  affiches: num("labo/affiches/poster-", "jpg", ["03", "07", "08", "10", "11", "12"]),
  cartes: num("labo/cartes/carte", "jpg", ["00", "01", "02", "03", "04", "05", "07", "08", "09", "10", "11", "13", "15", "16", "17", "19", "20", "21"]),
};

export const carnet = {
  id: "carnet",
  titre: "Carnet de voyage — Nice",
  intro: "Un carnet illustré, de la couverture au dos : une promenade dans Nice, monument par monument. Il se feuillette seul ; tournez les pages avec les flèches, ou ouvrez-en une en grand.",
  pages: ["labo/carnet/cover.webp", ...Array.from({ length: 10 }, (_, i) => `labo/carnet/${i + 1}.webp`), "labo/carnet/back.webp"],
};
