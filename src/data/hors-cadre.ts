/**
 * HORS CADRE — identité visuelle d'un festival fictif de cinéma indépendant.
 * Contenu éditorial et inventaire des ressources de l'étude de cas.
 *
 * Les visuels viennent des exports originaux (dossier Drive « Hors cadre »,
 * décembre 2026). Les calques (astronaute, coureur, silhouettes, câble) ont été
 * détourés depuis ces exports par scripts/hors-cadre/*.py : rien n'est redessiné.
 *
 * AJOUTER UNE RESSOURCE MANQUANTE — aucune ligne de code à modifier :
 *   • image → src/assets/hors-cadre/<id>.(jpg|png|webp|avif)
 *   • vidéo → public/hors-cadre/<id>.mp4
 * Le fichier est détecté au build et remplace l'emplacement réservé.
 * Ne jamais déposer ici les sources lourdes (.ai, .psd, .aep).
 */

/** Publication Behance (doublon pratique de meta.behanceUrl). */
export const behance = "https://www.behance.net/gallery/260469249/HORS-CADRE-Film-Festival-Visual-Identity";

/** Emplacements réservés visibles pour les ressources manquantes (version de travail). Passer à false pour les masquer. */
export const emplacementsVisibles = true;

export const meta = {
  slug: "hors-cadre",
  behanceUrl: "https://www.behance.net/gallery/260469249/HORS-CADRE-Film-Festival-Visual-Identity",
  url: "/laboratoire/graphisme/hors-cadre/",
  titre: "HORS CADRE",
  sousTitre: "Identité visuelle d'un festival de cinéma indépendant",
  annee: "2026",
  festival: "Toulon — 2027",
  nature: "Projet personnel fictif",
  disciplines: ["Direction artistique", "Identité visuelle", "Design graphique", "Motion design"],
  logiciels: ["Adobe Illustrator", "Adobe Photoshop", "Adobe After Effects"],
  seoTitre: "HORS CADRE — Identité visuelle et motion design | Hedil HIBA",
  seoDescription:
    "Conception de l'identité visuelle d'un festival fictif de cinéma indépendant à Toulon. Direction artistique, affiches, billetterie, communication digitale et motion design.",
};

/** Couleurs relevées sur la planche 05 « Langage graphique » (fichier original). */
export const couleurs = [
  { nom: "Bleu électrique", hex: "#243BFF", cmjn: null, usage: "Écrans, réseaux, motion", clair: false },
  { nom: "Bleu campagne", hex: "#30519F", cmjn: "C89 M71 J0 N0", usage: "Affiches et supports imprimés", clair: false },
  { nom: "Ivoire", hex: "#F4F1E8", cmjn: null, usage: "Fonds, respirations", clair: true },
  { nom: "Blanc", hex: "#FFFFFF", cmjn: null, usage: "Logo sur fond bleu", clair: true },
  { nom: "Noir", hex: "#000000", cmjn: null, usage: "Textes, troisième affiche", clair: false },
];

/** Typographies relevées sur la même planche. */
export const typos = [
  { nom: "Anton", graisses: "Regular", role: "Titres et slogans" },
  { nom: "Space Grotesk", graisses: "Regular, Medium, Bold", role: "Affiches en Medium et Bold, présentation en Regular" },
];

export const affiches = [
  { id: "affiche-coureur", n: "01", titre: "Le coureur", l1: "24 images par seconde", l2: "Une qui s'échappe" },
  { id: "affiche-danseuse", n: "02", titre: "La danseuse", l1: "24 images par seconde", l2: "Une qui danse" },
  { id: "affiche-astronaute", n: "03", titre: "L'astronaute", l1: "24 images par seconde", l2: "Une qui défie la gravité" },
] as const;

/** Les neuf publications, dans l'ordre de la grille du profil (01 en haut à gauche). */
export const publications = [
  "un gant d'astronaute franchit un cadre blanc, « Quelque chose dépasse »",
  "le logo HORS CADRE, blanc sur fond bleu",
  "18-21 juin 2027, Toulon",
  "le coureur accroupi au départ, un câble bleu le traverse",
  "le coureur s'élance à travers un cadre blanc",
  "le coureur en plein saut sur fond noir, le câble bleu le suit",
  "deux billets HORS CADRE, « Billetterie ouverte »",
  "le programme : ouverture, rencontres, projections, clôture",
  "J-1, l'astronaute flotte dans le chiffre, « Demain, on sort du cadre »",
].map((alt, i) => ({ id: `instagram-${String(i + 1).padStart(2, "0")}`, alt: `Publication ${i + 1} : ${alt}` }));

export const competences = [
  "Recherche de concept",
  "Direction artistique",
  "Création d'une identité visuelle",
  "Composition typographique",
  "Conception de supports imprimés",
  "Photomontage",
  "Motion design",
  "Déclinaison multicanale",
  "Organisation et conduite d'un projet personnel",
];

export const credits = [
  { role: "Conception et direction artistique", qui: "Hedil HIBA" },
  { role: "Conception graphique et mise en situation", qui: "Adobe Illustrator et Photoshop" },
  { role: "Motion design", qui: "Adobe After Effects" },
  {
    role: "Ressources et assistance",
    qui: "Certaines illustrations et mises en situation ont été produites avec des outils d'IA générative. Des assistants IA ont également accompagné l'apprentissage, l'automatisation et une partie de la réalisation technique.",
  },
];

/**
 * Position des calques détourés, en % de l'export original (5760 × 3240).
 * Mesurée par scripts/hors-cadre/extract.py.
 */
export const calques = {
  couverture: {
    logo: { x: 4.46, y: 18.7, w: 43.45 },
    astronaute: { x: 32.5, y: 12.9, w: 61.28 },
  },
  /** Concept : la scène reprend la partie gauche de la planche 02 (0 → 60,42 % de la largeur). */
  concept: {
    largeur: 60.42,
    coureur: { x: 18.75, y: 16.94, w: 40.31 },
    silhouettes: [
      { x: 5.05, y: 79.91, w: 3.84 },
      { x: 9.7, y: 76.42, w: 3.54 },
      { x: 14.15, y: 74.1, w: 3.91 },
    ],
  },
  /** FIN : fond sans câble (80 % supérieurs de la planche 16) et câble seul. */
  fin: { hauteur: 80, cable: { x: 0, y: 26.57, w: 93.54 } },
};

/* -------------------------------------------------------------------------
 * Ressources encore manquantes : section, dimensions recommandées, fichier.
 * ---------------------------------------------------------------------- */
/** facultative : la page a déjà une solution de repli (image fixe), son absence ne bloque pas la publication. */
export type Attendue = { id: string; type: "image" | "video"; section: string; alt: string; l: number; h: number; format: string; note?: string; facultative?: boolean };
export const attendues = {
  mur: { id: "affiches-mur", type: "image", section: "08 Affichage urbain", alt: "Les trois affiches collées côte à côte sur un mur de crépi clair, dans l'ombre d'une palme : le coureur sur fond bleu, la danseuse sur fond ivoire, l'astronaute sur fond noir", l: 2880, h: 1620, format: "JPEG ou WebP, moins de 10 Mo", note: "Export 08_Affichage_Urbain : l'original (21 Mo) dépasse la limite de téléchargement du connecteur Drive." },
  billetterie: { id: "billetterie", type: "image", section: "09 Billetterie", alt: "Trois billets du 18 juin 2027 posés sur un fond clair — bleu avec le coureur (salle 01), ivoire avec la danseuse (salle 02), noir avec l'astronaute (salle 03) — et le verso d'un billet bleu avec un code QR et « 24 images par seconde. Une qui s'échappe. »", l: 2880, h: 1620, format: "JPEG ou WebP, moins de 10 Mo", note: "Export 09_Billetterie (18 Mo). Les billets séparés (billet-bleu, billet-ivoire, billet-noir et leurs versos -verso) permettraient l'éventail interactif." },
  badges: { id: "badges", type: "image", section: "10 Accréditations", alt: "Trois badges d'accréditation suspendus à leurs tours de cou : STAFF en bleu avec le coureur, ARTISTE en ivoire avec la danseuse, PRESSE en noir avec l'astronaute", l: 2880, h: 1620, format: "JPEG ou WebP, moins de 10 Mo", note: "Export 10_Accreditations (16,5 Mo)." },
  smartphone: { id: "smartphone", type: "image", section: "12 Smartphone", alt: "Un smartphone posé sur un fond bleu affiche une publication du compte fictif horscadre.festival : un gant d'astronaute franchit un cadre blanc, « Quelque chose dépasse »", l: 2880, h: 1800, format: "JPEG ou WebP, moins de 10 Mo", note: "Export 12_Smartphone (12 Mo). Une vidéo public/hors-cadre/smartphone.mp4 sera lue à la place si elle existe." },
  totebags: { id: "totebags", type: "image", section: "13 Tote bags", alt: "Tote bags tenus à bout de bras : à gauche le sac bleu avec le coureur, à droite les sacs ivoire avec la danseuse et noir avec l'astronaute", l: 2880, h: 1800, format: "JPEG ou WebP, moins de 10 Mo", note: "Export 13_Tote_Bags (16 Mo)." },
  danseuse: { id: "danseuse", type: "video", facultative: true, section: "06 Mouvement", alt: "Animation de la danseuse : quatre poses dans le cadre bleu", l: 1920, h: 1080, format: "MP4 H.264 sans son", note: "Intégrée depuis HC_06_Danseuse_Behance_Leger.gif (960 × 540, 6 s). Un export MP4 1920 × 1080 depuis After Effects serait plus net." },
} satisfies Record<string, Attendue>;
