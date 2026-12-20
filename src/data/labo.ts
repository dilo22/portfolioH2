import { todo, type Txt } from "./types";

/**
 * H³ — Le laboratoire. Ajoutez une entrée = une ligne dans `labo`.
 * `img` : chemin relatif à src/assets/ (optimisé automatiquement au build).
 * Projets repris de dilo.homes (code source : github.com/dilo22).
 */
export const categories = [
  "Développement web",
  "Applications",
  "Programmation",
  "Identités visuelles",
  "Affiches",
  "Supports imprimés",
  "Photographie",
  "Montage vidéo",
  "Idées en cours",
] as const;
export type Categorie = (typeof categories)[number];

export type Experience = {
  id: string;
  titre: string;
  cat: Categorie;
  annee?: Txt;
  note: string;
  outils?: string[];
  img?: string;
  imgAlt?: string;
  code?: string;
  demo?: string;
  format?: "portrait" | "paysage" | "carre";
};

export const labo: Experience[] = [
  // Développement web
  { id: "dilofun", titre: "DILO FUN", cat: "Développement web", note: "Plateforme web ludique : une collection de mini-jeux dans une interface unique.", outils: ["Web"], img: "labo/apps/dilofun.png", code: "https://github.com/dilo22/DiloFun", demo: "https://dilo-fun.vercel.app", format: "paysage" },
  { id: "myqr", titre: "MyQR", cat: "Développement web", note: "Générateur de QR codes personnalisés, avec design sur mesure et suivi des QR codes dynamiques.", img: "labo/apps/myqr.png", code: "https://github.com/dilo22/Qr-Code", demo: "https://neonpulseqr.vercel.app/", format: "paysage" },
  { id: "airfind", titre: "AirFind", cat: "Développement web", note: "Gestion des objets trouvés en aéroport : enregistrer, rechercher, suivre.", img: "labo/apps/airfind.png", code: "https://github.com/dilo22/AirFind", format: "paysage" },
  { id: "miaoumarket", titre: "MiaouMarket", cat: "Développement web", note: "E-commerce d'accessoires pour chats avec blog et contenu éditorial — identité visuelle comprise.", img: "labo/apps/miaoumarket.png", code: "https://github.com/dilo22/MiaouMarket", format: "paysage" },
  // Applications
  { id: "dilopass", titre: "DiloPass", cat: "Applications", note: "Gestionnaire de mots de passe desktop chiffré : coffre-fort, notes sécurisées, coffre de fichiers, audit.", img: "labo/apps/dilopass.png", code: "https://github.com/dilo22/DiloPass", format: "paysage" },
  { id: "facturation", titre: "Facturation", cat: "Applications", note: "Outil pour artisans : clients, devis convertis en factures, suivi des paiements.", outils: ["Python", "PyQt"], img: "labo/apps/facturation.png", code: "https://github.com/dilo22/Facturation", format: "paysage" },
  { id: "dilo", titre: "Dilo", cat: "Applications", note: "Une suite de mini-applications (outils, jeux, utilitaires) dans une seule interface.", outils: ["Python", "Tkinter"], img: "labo/apps/dilo.png", code: "https://github.com/dilo22/Dilo", format: "paysage" },
  { id: "jo", titre: "Jeux Olympiques 2024", cat: "Applications", note: "Exploration d'une base de données des JO 2024 : filtres par pays, médailles, statistiques.", img: "labo/apps/jo.png", code: "https://github.com/dilo22/Jeux-olympiques", format: "paysage" },
  // Programmation
  { id: "raytracing", titre: "Raytracing", cat: "Programmation", note: "Moteur de rendu 3D : lancer de rayons récursif, ombres, modèle de Phong, surfaces réfléchissantes.", outils: ["Python"], img: "labo/apps/raytracing.png", code: "https://github.com/dilo22/Raytracing", format: "paysage" },
  { id: "compilateur", titre: "Compilateur ALGO → RAM", cat: "Programmation", note: "Analyse lexicale, syntaxique et sémantique, arbre abstrait, génération de code RAM.", img: "labo/apps/compil.png", code: "https://github.com/dilo22/Compilateur-ALGO-RAM", format: "paysage" },
  { id: "chemin", titre: "Plus court chemin", cat: "Programmation", note: "Géométrie algorithmique : enveloppe convexe, carte trapézoïdale, graphe, chemin optimal entre obstacles.", img: "labo/apps/plus-court-chemin.png", code: "https://github.com/dilo22/Plus-court-chemin", format: "paysage" },
  { id: "bateau", titre: "Simulation de bateau", cat: "Programmation", note: "Moteur physique 2D : un bateau en mer simulé en C++.", outils: ["C++", "SFML"], img: "labo/apps/bateau.png", code: "https://github.com/dilo22/bateau", format: "paysage" },
  { id: "robowars", titre: "Robowars", cat: "Programmation", note: "Robots programmables qui s'affrontent dans une arène : exécution synchrone, mines, multijoueur réseau.", img: "labo/apps/robowars.png", code: "https://github.com/dilo22/robowars", format: "paysage" },
  { id: "lacata", titre: "La Cata", cat: "Programmation", note: "Jeu de stratégie médiéval : village, territoire, économie, impôts.", img: "labo/apps/la-cata.png", code: "https://github.com/dilo22/La-Cata", format: "paysage" },
  { id: "engarde", titre: "En Garde !", cat: "Programmation", note: "Prototype d'interface du jeu de société, en hot-seat, selon les règles officielles.", img: "labo/apps/en-garde.png", code: "https://github.com/dilo22/En-Garde", format: "paysage" },
  // Identités visuelles
  ...["01", "02", "03", "04", "05", "06", "07"].map((n) => ({
    id: `logo-${n}`, titre: `Logotype ${n}`, cat: "Identités visuelles" as Categorie,
    note: "Logotype réalisé pour une organisation ou un projet.", img: `labo/logos/logo-${n}.${n === "04" ? "png" : "jpg"}`, imgAlt: `Logotype ${n}`, format: "carre" as const,
  })),
  // Affiches
  ...["01", "02", "03", "04", "06", "08", "10", "11", "12"].map((n) => ({
    id: `affiche-${n}`, titre: `Affiche ${n}`, cat: "Affiches" as Categorie,
    note: "Affiche conçue pour une organisation, un commerce ou un événement.", img: `labo/affiches/poster-${n}.jpg`, imgAlt: `Affiche ${n}`, format: "portrait" as const,
  })),
  // Supports imprimés
  ...["02", "05", "06"].map((n) => ({
    id: `carte-${n}`, titre: `Carte de visite ${n}`, cat: "Supports imprimés" as Categorie,
    note: "Carte de visite conçue pour un client.", img: `labo/cartes/carte${n}.jpg`, imgAlt: `Carte de visite ${n}`, format: "paysage" as const,
  })),
  // Emplacements prêts à remplir
  { id: "photo", titre: "Série photographique", cat: "Photographie", note: "Emplacement prêt : déposez vos photos dans src/assets/labo/photo/.", annee: todo("Série à fournir") },
  { id: "video", titre: "Montages vidéo", cat: "Montage vidéo", note: "Emplacement prêt : vidéos hébergées (ou fichiers compressés) à fournir.", annee: todo("Vidéos à fournir") },
  { id: "h2", titre: "H², ce site", cat: "Idées en cours", note: "Identité, direction artistique, design d'interaction et développement : un portfolio qui sert lui-même de preuve. Code ouvert.", code: "https://github.com/dilo22/portfolioH2" },
];

/** Titres réels des identités et affiches à renseigner (remplacent « Logotype 01 », etc.). */
export const laboTodo = todo("Nommer chaque logotype et affiche (client, année, contexte) dans src/data/labo.ts");
