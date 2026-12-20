import { todo, type Txt, type MediaSlot } from "./types";

/**
 * H² — Projets : sites web en ligne.
 * Fonctions décrites d'après leur état réel (décembre 2026) ; captures d'écran des sites.
 */
export type Site = {
  id: string;
  nom: string;
  url: string;
  urlAffichee: string;
  acces: string;
  accroche: string;
  public: string;
  role: Txt;
  techno: Txt;
  statut: "En ligne" | "Prototype en ligne";
  fonctions: string[];
  enCours?: string[];
  captures: MediaSlot[];
};

export const contexteSites =
  "Trois sites conçus pour un dispositif d'inclusion numérique sur la Métropole Toulon Provence Méditerranée, dans le cadre de ma L3 Information-Communication.";

export const sites: Site[] = [
  {
    id: "la-balise",
    nom: "La Balise",
    url: "https://labalise.info",
    urlAffichee: "labalise.info",
    acces: "Public, sans compte, sans cookie",
    accroche: "Des tutoriels gratuits pour faire seul ses démarches numériques, et une aide près de chez soi.",
    public: "Tout public, en particulier les personnes peu à l'aise avec le numérique.",
    role: todo("Ton rôle sur ce site (conception, développement, tournage des vidéos…)"),
    techno: todo("Technologies utilisées"),
    statut: "En ligne",
    fonctions: [
      "Accueil « Comment faire ? » : une recherche et des tutoriels à découvrir.",
      "« Je veux… » : sept entrées par besoin.",
      "13 tutoriels en 4 étapes, filtrables par sujet ou avec vidéo.",
      "« Aide près de chez moi » : 12 communes, une carte, les lieux qui accompagnent gratuitement.",
      "Panneau d'accessibilité : thème, texte jusqu'à 200 %, contraste renforcé, police adaptée à la dyslexie.",
      "Identité visuelle propre : un phare.",
    ],
    enCours: ["7 tutoriels vidéo réalisés, les suivants en production.", "Pages « Vos données » et « Utiliser La Balise sans Internet » (prototype)."],
    captures: [
      { src: "sites/balise-accueil.jpg", alt: "Accueil de La Balise : « Comment faire ? », une barre de recherche, un phare et trois tutoriels à découvrir.", legende: "Accueil" },
      { src: "sites/balise-tutoriels.jpg", alt: "Page « Tous les tutoriels » : 13 fiches avec vignettes, durée et filtres.", legende: "Tous les tutoriels" },
      { src: "sites/balise-aide.jpg", alt: "Page « Trouver de l'aide près de chez moi » : liste des communes et carte de la métropole.", legende: "Aide près de chez moi" },
    ],
  },
  {
    id: "projet-on",
    nom: "Site Projet ON",
    url: "https://on.labalise.info",
    urlAffichee: "on.labalise.info",
    acces: "Public",
    accroche: "Le site qui présente le dispositif : donner un appareil, demander de l'aide, proposer un partenariat.",
    public: "Donateurs, personnes qui ont besoin d'un appareil, partenaires.",
    role: todo("Ton rôle sur ce site"),
    techno: todo("Technologies utilisées"),
    statut: "En ligne",
    fonctions: [
      "Accueil « Rallumez un écran. » avec double entrée : « J'ai besoin d'aide » / « Je veux donner ».",
      "Trois portes d'entrée, une par besoin.",
      "Parcours donateur en trois étapes, avec une checklist de préparation de l'appareil.",
      "FAQ, accès direct à La Balise, bouton de lecture audio.",
    ],
    captures: [
      { src: "sites/on-accueil.jpg", alt: "Accueil du site Projet ON : « Rallumez un écran. », boutons « J'ai besoin d'aide » et « Je veux donner ».", legende: "Accueil" },
      { src: "sites/on-volets.jpg", alt: "Section « On commence là où vous en êtes » : trois cartes, une par besoin.", legende: "Trois portes d'entrée" },
      { src: "sites/on-donateur.jpg", alt: "Section donateurs : « Votre ancien téléphone peut se rallumer pour quelqu'un », trois étapes.", legende: "Parcours donateur" },
      { src: "sites/on-checklist.jpg", alt: "Checklist de préparation de l'appareil avant dépôt, avec cases à cocher.", legende: "Checklist avant dépôt" },
    ],
  },
  {
    id: "on-gere",
    nom: "ON gère",
    url: "https://gestion.labalise.info",
    urlAffichee: "gestion.labalise.info",
    acces: "Outil interne, accès avec compte et rôle",
    accroche: "Un outil de gestion pour suivre chaque appareil, du dépôt à la remise.",
    public: "L'équipe qui gère la collecte et la redistribution.",
    role: todo("Ton rôle sur cet outil"),
    techno: todo("Technologies utilisées"),
    statut: "Prototype en ligne",
    fonctions: [
      "Tableau de bord : appareils à contrôler, prêts à donner, demandes en attente, appareils remis.",
      "Registre des appareils : numéro, lieu de collecte, statut, recherche et filtres.",
      "Demandes de don reçues depuis le formulaire du site public.",
      "Demandes de partenariat, bénéficiaires et remises.",
      "Comptes et rôles de l'équipe.",
    ],
    captures: [
      { src: "sites/gere-tableau.jpg", alt: "Tableau de bord de ON gère : prochaine étape et quatre compteurs (données de test).", legende: "Tableau de bord (données de test)" },
      { src: "sites/gere-registre.jpg", alt: "Registre des appareils avec recherche et filtre par statut (données de test).", legende: "Registre des appareils" },
    ],
  },
];
