import { type Txt } from "./types";

/** H¹ — Qui suis-je ? Sources : mini-portfolio de compétences (2026). */

/** L'échelle : un barreau par année, de 2000 à 2026. Informations fournies par Hedil HIBA. */
export type Barreau = { annee: string; titre: string; lignes: Txt[]; cle?: boolean };
export const evenements: Barreau[] = [
  { annee: "2000", titre: "Naissance", lignes: [] },
  { annee: "2008", titre: "J'entre chez les scouts", lignes: ["Mon premier foulard scout."] },
  { annee: "2017", titre: "Je deviens guide", lignes: ["Je prépare les activités et j’encadre les jeunes pendant les camps."] },
  { annee: "2018", titre: "Animateur, à mon compte", cle: true, lignes: [
    "Des contrats avec des jardins d'enfants, des animations à domicile.",
    "Clown et animateur à l'espace familial ZIZOU.",
    "21 mars 2018 · Premier prix d'un concours d'écriture poétique en milieu scolaire.",
  ] },
  { annee: "2019", titre: "Le micro, la caméra", lignes: [
    "Animateur radio régional chez Rimel TV : micro-trottoir, je tends le micro aux passants.",
    "Lenz Prod : retouche photo et montage vidéo.",
  ] },
  { annee: "2020", titre: "Bac informatique", lignes: ["Je commence la licence d'informatique."] },
  { annee: "2022", titre: "Aéroport de Nice", lignes: ["Je commence à y travailler.", "Première session du BAFA : la formation générale, du 24 octobre au 4 novembre."] },
  { annee: "2023", titre: "Coordinateur", lignes: ["Distribution de repas : je coordonne les groupes étudiants de La Garde et de Toulon."] },
  { annee: "2026", titre: "J’obtiens ma licence d’informatique", cle: true, lignes: [
    "Il m’a fallu six ans. Ce sont les années qui m’ont le plus coûté.",
    "L3 Information-Communication à Ingémédia, Université de Toulon.",
    "Novembre : je monte MiaouMarket, une boutique Shopify. Elle ne marche pas, faute de moyens pour la publicité.",
  ] },
];

// Les années sans événement restent des graduations, sans inventer de récit.
export const echelle = Array.from({ length: 2026 - 2000 + 1 }, (_, i) => {
  const annee = String(2000 + i);
  return { annee, evenement: evenements.find((e) => e.annee === annee) };
});

export const traits = [
  {
    titre: "L'humour",
    texte: "Je suis assez allergique au protocole. J'arrive à glisser une touche d'humour à peu près partout, même dans un dossier de compétences qui va être noté. J'aime détendre l'atmosphère, créer une complicité et rappeler qu'on peut faire les choses sérieusement sans forcément se prendre au sérieux. Toujours avec bienveillance.",
    note: "C'est tout simplement ma raison d'être",
  },
  { titre: "L'engagement", texte: "J’ai commencé par aller chercher un repas. Aujourd’hui, je coordonne les groupes étudiants de La Garde et de Toulon.", note: "« Être présent, c'est bien. S'investir vraiment, c'est ce qui compte pour moi. »" },
  { titre: "L'entraide", texte: "Même au travail, je préfère refuser les pourboires. Rendre service me fait déjà plaisir.", note: "Aider, c'est devenu un réflexe." },
  { titre: "Le sens du détail", texte: "Pour ce portfolio, j’ai dessiné le logo et choisi d’en faire le paysage de la page d’accueil. Le sentier suit son tracé.", note: "Ce site : identité, mise en page et code, de A à Z." },
];

export const methode = [
  { verbe: "Comprendre", texte: "Qui rencontre le problème ? Qu’est-ce que je sais déjà et que me reste-t-il à vérifier ?" },
  { verbe: "Relier", texte: "Chercher ce qu'un univers peut apprendre à l'autre : l'animation à la communication, le code à la médiation, la scène à la soutenance." },
  { verbe: "Faire", texte: "Montrer une première version assez tôt pour pouvoir encore changer d’avis." },
  { verbe: "Rendre compte", texte: "Distinguer ce qui est fait de ce qui est supposé. Dire ce qui n'a pas marché." },
];

export const innovation =
  "Ce qui m’intéresse dans une innovation, c’est de savoir qui pourra enfin s’en servir.";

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
    court: "Écouter avant de réagir",
    constat: "J'aime m'investir et produire un travail de qualité, mais mon exigence peut me rendre impatient lorsque le groupe n'avance pas comme je l'espérais.",
    methode: "Quand je sens l’impatience monter, j’essaie de laisser chacun aller au bout de sa proposition avant de répondre.",
  },
  {
    titre: "Déléguer",
    court: "Répartir, puis faire confiance",
    constat: "En direction de projet, vouloir garantir soi-même chaque résultat devient une limite : cela retire de la place aux autres.",
    methode: "Définir avec l'équipe une répartition claire des tâches et des échéances communes, puis faire confiance au cadre fixé ensemble.",
  },
  {
    titre: "Accueillir d'autres façons de travailler",
    court: "Demander des retours en cours de projet",
    constat: "Je souhaite apprendre à mieux accueillir les méthodes différentes de la mienne et à exprimer mes désaccords sans créer de tensions.",
    methode: "Demander des retours sur ma manière de collaborer, régulièrement, et pas seulement en fin de projet.",
  },
  {
    titre: "Choisir mes combats",
    court: "Apprendre à ne pas répondre à tout ce qui mérite une réponse",
    constat: "J'ai parfois du mal à laisser passer une information que je sais fausse. Je cherche, je vérifie, je rassemble des arguments et je finis par consacrer une énergie considérable à une affirmation qui n'a pris que quelques secondes à formuler.",
    reference: "brandolini",
    decouverte: "Puis j'ai découvert la loi de Brandolini",
    recul: "Et je me suis un peu reconnu dans le problème.",
    methode: "Avant de me lancer dans une démonstration, j'essaie désormais de me poser trois questions.",
    questions: ["Est-ce important ?", "Est-ce le bon moment ?", "Est-ce que cela fera réellement avancer la discussion ?"],
    bilan: "J'apprends à mieux choisir où investir mon énergie, tout en conservant mon esprit critique.",
    note: "Toutes les erreurs ne nécessitent pas une soutenance de vingt minutes",
  },
];

/** Blocs rédigés à partir des documents, dont la formulation est à relire par Hedil HIBA. */
export const formulationsAValider = ["methode", "innovation"] as const;
