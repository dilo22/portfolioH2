import { type Txt, type Who, type MediaSlot } from "./types";

/**
 * H² — De l'idée à l'action. Études de cas.
 *
 * Chaque affirmation peut porter `who` :
 *   "moi"     → ma contribution personnelle
 *   "equipe"  → réalisation collective
 *   "partage" → co-construit, rôle à préciser
 * et un `statut` (repris de la nomenclature du dossier ON) pour ne jamais
 * présenter une hypothèse comme un résultat.
 */
export type Statut =
  | "Réalisé"
  | "Prototype réalisé"
  | "En cours"
  | "À tester"
  | "À valider"
  | "À produire"
  | "Proposition"
  | "Hypothèse"
  | "Programmé"
  | "Abandonné";

export type Item = Txt | { t: Txt; who?: Who; statut?: Statut; note?: string };

export type Chiffre = { valeur: string; label: string; source: string };

export type Section = {
  id: string;
  titre: string;
  intro?: Txt;
  items?: Item[];
  chiffres?: Chiffre[];
  medias?: MediaSlot[];
  /** bloc libre rendu par un composant dédié (ex. "volets", "personas", "equipe") */
  special?: string;
};

export type Projet = {
  slug: string;
  titre: string;
  sousTitre: string;
  annee: Txt;
  cadre: string;
  role: Txt;
  tags: string[];
  couleur?: string; // accent propre au projet (utilisé avec parcimonie)
  resume: string;
  liens?: { label: string; href: string }[];
  couverture?: MediaSlot;
  sections: Section[];
  complet: boolean; // false = étude de cas encore squelettique
};

/* ------------------------------------------------------------------ */
/*  PROJET ON                                                          */
/* ------------------------------------------------------------------ */

const on: Projet = {
  slug: "projet-on",
  titre: "ON",
  sousTitre: "Rallumer un écran, rallumer un droit.",
  annee: "2026 — 2027",
  cadre: "RéaCo · L3 Information-Communication à Ingémédia · Conseil de développement de la Métropole Toulon Provence Méditerranée",
  role: "Chef de projet",
  tags: ["Inclusion numérique", "Réemploi", "Design de service"],
  resume:
    "À Toulon, ON propose de donner une seconde vie aux appareils inutilisés. Le projet associe un équipement gratuit, des ateliers en petit groupe et des tutoriels pour refaire seul les gestes du quotidien.",
  liens: [
    { label: "La Balise — labalise.info", href: "https://labalise.info" },
    { label: "Site Projet ON — on.labalise.info", href: "https://on.labalise.info" },
    { label: "ON gère — prototype à accès réservé", href: "https://gestion.labalise.info" },
  ],
  couverture: { src: "projets/on/page-01.jpg", alt: "Couverture du dossier de conception ON : « Rallumer un écran, rallumer un droit. »", legende: "Dossier de conception, soutenance 2 — couverture." },
  complet: true,
  sections: [
    {
      id: "problematique",
      titre: "Le point de départ",
      intro: "Comment envoyer un justificatif quand on n’a plus de téléphone ou qu’on ne sait pas joindre un fichier ?",
    },
    {
      id: "demarche",
      titre: "Du premier geste à l’autonomie",
      special: "volets",
      medias: [
        { src: "projets/on/page-19.jpg", alt: "Planche du dossier : les trois Kits ON", legende: "ON partage — trois kits, une même famille." },
        { src: "projets/on/page-21.jpg", alt: "Planche du dossier : les quatre Escales", legende: "ON apprend — quatre ateliers, à la carte." },
      ],
    },
    {
      id: "publics",
      titre: "Pour qui ?",
      intro: "Ces portraits fictifs illustrent les obstacles repérés dans la métropole toulonnaise.",
      special: "personas",
    },
    {
      id: "equipe",
      titre: "L’équipe Com’Osé",
      intro: "Je pilote le projet au sein de l’agence étudiante Com’Osé. Après la première soutenance, l’équipe a repris chaque remarque du jury pour en faire une décision concrète, jusqu’au chargeur à prévoir dans chaque kit.",
      special: "equipe",
    },
    {
      id: "recherches",
      titre: "Ce que le terrain a changé",
      intro: "En 2019, selon l’Insee, 17 % des habitants de 15 ans et plus de la métropole toulonnaise étaient en situation d’illectronisme (Insee Flash PACA, n° 88).",
      items: [
        "Un appareil donné a un coût. NumériSud estime par exemple à 70 € le reconditionnement d’un ordinateur.",
        "L’équipe a revu le budget et ajouté un contrôle de l’effacement des données, distinct de la réinstallation.",
        "Les 12 réponses étudiantes au questionnaire « ON écoute » donnent de premières pistes, sans représenter toute la population.",
      ],
      medias: [{ src: "projets/on/page-11.jpg", alt: "Planche du dossier : carte de positionnement et analyse SWOT", legende: "Positionnement : équiper, accompagner, rendre autonome — à l'échelle locale." }],
    },
    {
      id: "choix",
      titre: "Les détails qui comptent",
      items: [
        "Un téléphone utilisable dès la remise, avec son chargeur et des appels en 4G vérifiés.",
        "Une orientation par une structure sociale, sans demander aux bénéficiaires de justifier leurs revenus auprès de l’équipe.",
        "Une version hors ligne de chaque information essentielle, pour que personne ne dépende d’un QR code.",
      ],
      medias: [
        { src: "projets/on/page-34.jpg", alt: "Planche du dossier : charte et design system de ON", legende: "Une charte qui devient un système." },
        { src: "projets/on/page-35.jpg", alt: "Planche du dossier : identité de La Balise", legende: "La Balise : une charte propre, un phare." },
      ],
    },
    {
      id: "livrables",
      titre: "Trois sites, trois usages",
      items: [
        { t: "Projet ON permet de proposer un don, de demander de l’aide ou de prendre contact avec l’équipe.", statut: "Réalisé" },
        { t: "La Balise rassemble 13 tutoriels et répertorie les lieux d’aide dans les 12 communes de la métropole.", statut: "Réalisé" },
        { t: "ON gère permet à l’équipe de suivre chaque appareil, du dépôt à la remise.", statut: "Prototype réalisé" },
      ],
      medias: [
        { src: "projets/on/page-23.jpg", alt: "Planche du dossier : les trois sites — La Balise, Projet ON, ON gère", legende: "Trois sites, trois portes d'entrée." },
        { src: "projets/on/page-25.jpg", alt: "Planche du dossier : captures de La Balise", legende: "La Balise : 13 tutoriels, aide près de chez soi, panneau d'accessibilité." },
        { src: "projets/on/page-26.jpg", alt: "Planche du dossier : l'outil interne ON gère", legende: "ON gère : suivre chaque appareil, du dépôt à la remise." },
      ],
    },
    {
      id: "objectifs",
      titre: "Six mois pour tester ON",
      intro: "Le scénario central prévoit cinq points de collecte à Toulon. Ces chiffres restent des objectifs.",
      items: [
        { t: "Collecter 300 appareils et remettre 120 kits après contrôle et reconditionnement.", statut: "Hypothèse" },
        { t: "Organiser 40 ateliers de 6 à 8 personnes, à raison de deux séances par semaine pendant 20 semaines.", statut: "Hypothèse" },
      ],
      medias: [{ src: "projets/on/page-47.jpg", alt: "Planche du dossier : planning du pilote, indicateurs et risques", legende: "Six mois pour tester, mesurer, ajuster." }],
    },
    {
      id: "perspectives",
      titre: "Avant le premier don",
      intro: "La collecte publique dépend encore d’un financement et d’un accord avec une structure capable de recevoir et d’assurer les dons.",
      items: [
        { t: "Fabriquer les premiers kits et poursuivre le tournage des tutoriels.", statut: "En cours" },
        { t: "Observer des habitants utiliser La Balise pour repérer les étapes où ils hésitent ou abandonnent.", statut: "À tester" },
      ],
    },
  ],
};

export const projets: Projet[] = [on];

/**
 * Jalons datés du projet ON (sources : dossier de conception, statuts inclus).
 * Seules des dates attestées figurent ici. La flèche « précède » indique l'ordre
 * des étapes du cursus, pas un planning interne d'équipe (à documenter).
 */
export const onJalons: { date: string; iso: string; quoi: string; statut: Statut }[] = [
  { date: "11 déc. 2026", iso: "2026-12-11", quoi: "Soutenance 1 — l'idée est validée", statut: "Réalisé" },
  { date: "14-16 déc. 2026", iso: "2026-12-14", quoi: "Questionnaire « ON écoute » analysé", statut: "En cours" },
  { date: "5 janv. 2027", iso: "2027-01-05", quoi: "Soutenance 2 devant le Conseil de développement", statut: "Programmé" },
  { date: "12 févr. 2027", iso: "2027-02-12", quoi: "Cahier des charges", statut: "Programmé" },
  { date: "12 mars 2027", iso: "2027-03-12", quoi: "Finale", statut: "Programmé" },
];

/** Données spéciales du projet ON (rendues par des composants dédiés). */
export const onVolets = [
  { nom: "ON partage", verbe: "équipe", question: "Pas d’appareil ?", reponse: "Après contrôle et effacement des données, la personne reçoit gratuitement un kit sur orientation sociale." },
  { nom: "ON apprend", verbe: "accompagne", question: "Besoin d’un coup de main ?", reponse: "Les Escales proposent quatre ateliers de 90 minutes en petit groupe, à suivre dans l’ordre de son choix." },
  { nom: "ON avance", verbe: "rend autonome", question: "Et une fois chez soi ?", reponse: "Sur La Balise, chacun peut revoir un geste à son rythme, gratuitement et sans créer de compte." },
];

export const onPersonas = [
  { nom: "Nadia", age: 37, ville: "La Seyne-sur-Mer", dimension: "Les moyens", volet: "ON partage" },
  { nom: "Karim", age: 54, ville: "Toulon", dimension: "Les compétences", volet: "ON apprend" },
  { nom: "Lucas", age: 20, ville: "Hyères", dimension: "La maîtrise des usages", volet: "ON avance" },
  { nom: "Odette", age: 72, ville: "La Garde", dimension: "La confiance", volet: "ON apprend" },
  { nom: "Michel", age: 63, ville: "Six-Fours", dimension: "L'accessibilité", volet: "ON apprend · ON avance" },
];
export const onPersonasComplementaires = [
  { nom: "Catherine", age: 68, note: "Bien équipée, sans les bases" },
  { nom: "Philippe", age: 49, note: "Artisan, sans les bases" },
  { nom: "Thomas", age: 38, note: "Donateur, inquiet pour ses données" },
];

/**
 * Équipe Com'Osé — crédits tels qu'ils figurent dans le dossier.
 * Vérifiez l'accord de chaque membre avant publication (ou passez publierNoms à false).
 */
export const onEquipe = {
  publierNoms: true,
  membres: [
    { nom: "Hedil HIBA", role: "Chef de projet", moi: true },
    { nom: "Elen Poudoulec", role: "Communication" },
    { nom: "Charlène Liebisch Blumert", role: "Rédaction" },
    { nom: "Henrique Cintra", role: "Graphisme" },
    { nom: "Kelya Guillaud", role: "Infographie et chiffres" },
    { nom: "Ilan Atse", role: "Photo et vidéo" },
  ],
};
