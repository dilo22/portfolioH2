/**
 * H² (laboratoire) — Création graphique. Chemins relatifs à src/assets/.
 * Pour nommer une pièce, remplacez la chaîne par { src, titre }.
 */
export type Piece = string | { src: string; titre: string };

const num = (prefix: string, ext: string, ids: string[]) => ids.map((n) => `${prefix}${n}.${ext}`);

export const galeries: { id: string; titre: string; intro: string; format: "carre" | "portrait" | "paysage"; pieces: Piece[]; alt: string }[] = [
  {
    id: "logos",
    titre: "Logos",
    intro: "Identités conçues pour des commerces, des associations et des projets.",
    format: "carre",
    alt: "Logo",
    pieces: ["labo/logos/logo-01.jpg", "labo/logos/logo-02.jpg", "labo/logos/logo-03.jpg", "labo/logos/logo-04.png", "labo/logos/logo-05.jpg", "labo/logos/logo-06.jpg", "labo/logos/logo-07.jpg"],
  },
  {
    id: "affiches",
    titre: "Affiches",
    intro: "Affiches pour des formations, des commerces, des services et des événements.",
    format: "portrait",
    alt: "Affiche",
    // poster-05 et poster-09 (visages de jeunes) volontairement non publiées.
    pieces: num("labo/affiches/poster-", "jpg", ["01", "02", "03", "04", "06", "07", "08", "10", "11", "12"]),
  },
  {
    id: "cartes",
    titre: "Cartes de visite",
    intro: "Recto et verso, souvent avec QR code.",
    format: "paysage",
    alt: "Carte de visite",
    pieces: num("labo/cartes/carte", "jpg", Array.from({ length: 22 }, (_, i) => String(i).padStart(2, "0"))),
  },
];

export const carnet = {
  id: "carnet",
  titre: "Carnet de voyage — Nice",
  intro: "Un carnet illustré, de la couverture au dos. Cliquez sur une page pour le feuilleter.",
  pages: ["labo/carnet/cover.webp", ...Array.from({ length: 10 }, (_, i) => `labo/carnet/${i + 1}.webp`), "labo/carnet/back.webp"],
};
