import { todo, type Txt } from "./types";

/** H¹ — Qui suis-je ? Sources : mini-portfolio de compétences (2026). */

/** L'échelle : un barreau par année, du bas (2000) vers le haut. Informations fournies par HIBA Hedil. */
export type Barreau = { annee: string; titre: string; lignes: Txt[]; cle?: boolean; futur?: boolean };
export const echelle: Barreau[] = [
  { annee: "2000", titre: "Naissance", lignes: [] },
  { annee: "2008", titre: "J'entre chez les scouts", lignes: ["Le foulard, pour la première fois."] },
  { annee: "2017", titre: "Je deviens guide", lignes: ["Encadrer à mon tour."] },
  { annee: "2018", titre: "Animateur, à mon compte", cle: true, lignes: [
    "Des contrats avec des jardins d'enfants, des animations à domicile.",
    "Clown et animateur à l'espace familial ZIZOU.",
    "21 mars 2018 : meilleure poésie de ma ville, lors d'une compétition scolaire.",
  ] },
  { annee: "2019", titre: "Le micro, la caméra", lignes: [
    "Animateur radio régional chez Rimel TV : micro-trottoir, je tends le micro aux passants.",
    "Lenz Prod : retouche photo et montage vidéo.",
  ] },
  { annee: "2020", titre: "Bac informatique", lignes: ["Je commence la licence d'informatique."] },
  { annee: "2022", titre: "Aéroport de Nice", lignes: ["Je commence à y travailler.", "Première session du BAFA : la formation générale, du 24 octobre au 4 novembre."] },
  { annee: "2023", titre: "Coordinateur", lignes: ["Distribution de repas : je coordonne les groupes étudiants de La Garde et de Toulon."] },
  { annee: "2026", titre: "Licence d'informatique, obtenue", cle: true, lignes: [
    "Six ans. Les plus durs de ma vie. Je n'ai pas baissé les bras.",
    "L3 Information-Communication à Ingémédia, Université de Toulon.",
    "Novembre : je monte MiaouMarket, une boutique Shopify. Elle ne marche pas, faute de moyens pour la publicité.",
  ] },
  { annee: "Ensuite", titre: "Master CIMPN", futur: true, lignes: ["Communication, Innovation et Management des projets numériques, à Ingémédia. Candidature en cours."] },
];

export const traits = [
  { titre: "L'humour", texte: "L'humour occupe une place importante dans ma façon d'interagir — jusque dans un dossier de compétences évalué." },
  { titre: "L'engagement", texte: "Quand je m'engage, je ne fais pas les choses à moitié : je donne de mon temps, de mon énergie et de mes idées.", preuve: "« Être présent, c'est bien. S'investir vraiment, c'est ce qui compte pour moi. »" },
  { titre: "L'entraide", texte: "Mes engagements associatifs m'ont donné le réflexe d'aider sans rien attendre en retour. Même au travail, je préfère refuser les pourboires : rendre service me fait déjà plaisir.", preuve: "Aider, c'est devenu un réflexe." },
  { titre: "Le sens du détail", texte: "Je prends le temps de soigner chaque détail pour réaliser un travail précis.", preuve: "Ce site : identité, mise en page et code, de A à Z." },
];

export const methode = [
  { verbe: "Comprendre", texte: "Partir du problème réel, des gens concernés et des chiffres vérifiables — pas de la solution que j'ai envie de construire." },
  { verbe: "Relier", texte: "Chercher ce qu'un univers peut apprendre à l'autre : l'animation à la communication, le code à la médiation, la scène à la soutenance." },
  { verbe: "Faire", texte: "Prototyper vite, montrer, corriger. Une idée ne vaut que si elle survit au terrain." },
  { verbe: "Rendre compte", texte: "Distinguer ce qui est fait de ce qui est supposé. Dire ce qui n'a pas marché." },
];

export const innovation =
  "Pour moi, innover n'est pas ajouter de la technologie : c'est rendre une chose possible pour quelqu'un qui en était exclu. Le numérique doit être un droit avant d'être un outil.";

export const forces = [
  "Capacité à fédérer et à encadrer",
  "Aisance à l'oral et devant un public",
  "Créativité et prise d'initiative",
  "Double culture : informatique et communication",
  "Débrouillardise avec des moyens limités",
  "Gestion du stress",
];

export const chantiers = [
  {
    titre: "La patience dans le travail en équipe",
    court: "Écouter avant de réagir.",
    constat: "J'aime m'investir et produire un travail de qualité, mais mon exigence peut me rendre impatient lorsque le groupe n'avance pas comme je l'espérais.",
    methode: "Écouter les propositions de chacun avant de réagir ; quand je sens l'impatience monter, prendre du recul avant de répondre.",
  },
  {
    titre: "Déléguer",
    court: "Répartir, puis faire confiance.",
    constat: "En direction de projet, vouloir garantir soi-même chaque résultat devient une limite : cela retire de la place aux autres.",
    aValider: true,
    methode: "Définir avec l'équipe une répartition claire des tâches et des échéances communes, puis faire confiance au cadre fixé ensemble.",
  },
  {
    titre: "Accueillir d'autres façons de travailler",
    court: "Demander des retours, souvent.",
    constat: "Je souhaite apprendre à mieux accueillir les méthodes différentes de la mienne et à exprimer mes désaccords sans créer de tensions.",
    methode: "Demander des retours sur ma manière de collaborer, régulièrement, et pas seulement en fin de projet.",
  },
];
export const objectifChantier = "Garder mon exigence, tout en laissant davantage de place aux autres.";

/** Blocs rédigés à partir des documents, dont la formulation est à relire par HIBA Hedil. */
export const formulationsAValider = ["methode", "innovation"] as const;
