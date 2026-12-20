import { todo, type Txt } from "./types";

/** H¹ — Qui suis-je ? Sources : mini-portfolio de compétences (2026). */

export const intro = {
  phrase: "J'ai passé six ans dans l'ombre, sans pouvoir vraiment exprimer ce que je sais faire. Aujourd'hui, c'est mon moment de briller… alors excusez-moi si je déborde un peu du cadre !",
  source: "Mini-portfolio de compétences, 2026",
};

export const parcours: { quand: Txt; quoi: string; ou?: Txt; note?: string }[] = [
  { quand: "Enfance", quoi: "Scoutisme", note: "Jusqu'au rôle de guide." },
  { quand: "18 ans", quoi: "Premier métier : animateur", note: "L'animation devient une compétence professionnelle." },
  { quand: todo("Années"), quoi: "Licence en informatique", ou: todo("Établissement"), note: "Algorithmique, Pascal, Python, C, C++, web, bases de données, théorie des graphes, infographie, notions de cybersécurité." },
  { quand: "2026", quoi: "L3 Information-Communication", ou: "Ingémédia, Université de Toulon", note: "Projet ON : direction de projet." },
  { quand: "Prochaine étape", quoi: "Master CIMPN", ou: "Ingémédia — Communication, Innovation et Management des projets numériques", note: "Candidature en cours." },
];

export const traits = [
  { titre: "L'humour", texte: "L'humour occupe une place importante dans ma façon d'interagir — jusque dans un dossier de compétences évalué.", preuve: "« Promis, je n'ai pas pris la grosse tête, c'est juste le tableau qui est trop petit ! »" },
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
  "Pour moi, innover n'est pas ajouter de la technologie : c'est rendre une chose possible pour quelqu'un qui en était exclu. Le projet ON en est la forme la plus aboutie — le numérique y est un droit avant d'être un outil.";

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
    constat: "J'aime m'investir et produire un travail de qualité, mais mon exigence peut me rendre impatient lorsque le groupe n'avance pas comme je l'espérais.",
    methode: "Écouter les propositions de chacun avant de réagir ; quand je sens l'impatience monter, prendre du recul avant de répondre.",
  },
  {
    titre: "Déléguer",
    constat: "En direction de projet, vouloir garantir soi-même chaque résultat devient une limite : cela retire de la place aux autres.",
    aValider: true,
    methode: "Définir avec l'équipe une répartition claire des tâches et des échéances communes, puis faire confiance au cadre fixé ensemble.",
  },
  {
    titre: "Accueillir d'autres façons de travailler",
    constat: "Je souhaite apprendre à mieux accueillir les méthodes différentes de la mienne et à exprimer mes désaccords sans créer de tensions.",
    methode: "Demander des retours sur ma manière de collaborer, régulièrement, et pas seulement en fin de projet.",
  },
];
export const objectifChantier = "Garder mon exigence, tout en laissant davantage de place aux autres.";

/** Blocs rédigés à partir des documents, dont la formulation est à relire par HIBA Hedil. */
export const formulationsAValider = ["methode", "innovation"] as const;
