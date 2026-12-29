import { todo, type Txt, type MediaSlot } from "./types";

/**
 * H⁰ — Les origines. Chaque expérience est « conservée » sous la forme d'un objet
 * d'inventaire. Les sept rubriques suivent la grille demandée.
 * Sources : mini-portfolio de compétences (L3, 2026). Rien n'est inventé :
 * les informations absentes sont marquées todo().
 */
export type Objet = {
  id: string;
  inv: string; // numéro d'inventaire
  objet: string; // l'objet symbolique
  titre: string; // l'expérience
  periode: Txt;
  matiere: string; // « matière » du cartel : ce que l'expérience a façonné
  glyph: "foulard" | "nez" | "micro" | "carnet" | "carton" | "ordinateur";
  accroche: string;

  citation?: string;
  /** une date qui compte, affichée comme un tampon */
  tampon?: { date: string; texte: string };
  /** significations d'un geste (salut scout), fournies par Hedil HIBA */
  signes?: { geste: string; sens: string[] }[];
  medias: MediaSlot[];
} & ({
  contexte: Txt;
  role: Txt;
  responsabilites: Txt[];
  difficultes: Txt[];
  actions: Txt[];
  competences: string[];
  influence?: Txt;
} | { carnet: PageCarnet[] });

export type PageCarnet = {
  titre: string;
  rubriques: { titre: string; taches: string[] }[];
  note: string;
};

export const objets: Objet[] = [
  {
    id: "foulard",
    inv: "H⁰-01",
    objet: "Le foulard scout",
    titre: "De membre à guide",
    periode: "2008 → 2020 — guide en 2017",
    matiere: "Responsabilité, encadrement, autonomie",
    glyph: "foulard",
    accroche: "J’ai noué mon premier foulard en 2008. Neuf ans plus tard, c’était à moi d’encadrer les plus jeunes. J’ai arrêté en 2020, mais scout un jour, scout toujours.",
    citation: "J’y ai appris qu’être guide, ce n’est pas seulement donner des ordres : c’est accompagner l’équipe vers le sommet.",
    contexte:
      "J’ai commencé comme membre du groupe avant de devenir guide en 2017.",
    role: "Guide : responsable d'activités et d'une partie de l'organisation du groupe.",
    responsabilites: [
      "Encadrer des jeunes pendant les activités et les campements.",
      "Organiser des actions de sensibilisation et des campements.",
      "Contribuer au suivi administratif et financier des activités.",
    ],
    difficultes: [
      "Réaliser des activités avec des moyens matériels limités.",
      todo("Une situation difficile précise vécue comme guide (conflit, imprévu, sécurité…) et comment elle a été gérée"),
    ],
    actions: [
      "Préparer les campements : autorisations nécessaires, programme mêlant ateliers éducatifs et jeux, planification des repas.",
      "Apporter à chaque occasion une nouveauté pour rendre les activités plus originales.",
      "Participer à la mobilisation du groupe pour aider pendant la Covid-19.",
      "Encourager des élèves lors de leurs premières épreuves du bac.",
    ],
    competences: ["Encadrement", "Coordination", "Débrouillardise", "Autonomie", "Sens des responsabilités"],
    signes: [
      { geste: "Trois doigts levés", sens: ["Le devoir envers Dieu", "Le devoir envers soi-même", "Le devoir envers les autres"] },
      { geste: "Le pouce posé sur l'auriculaire", sens: ["Le plus jeune respecte l'aîné", "L'aîné prend soin du plus jeune", "Le cercle de la fraternité"] },
      { geste: "Le geste entier", sens: ["La bonne humeur du scout", "Le chemin du scout"] },
    ],
    medias: [
      { src: "origines/scout-camp-2019.jpg", alt: "En uniforme scout, béret et foulard, devant la banderole d'un campement d'été daté de 2019", legende: "Campement d'été, 2019." },
      { src: "origines/scout-rassemblement.jpg", alt: "Des scouts en uniforme et béret, alignés entre les arbres derrière un jeune en foulard rouge et vert", qualite: 90 },
      { src: "origines/scout-micro-veillee.jpg", alt: "En uniforme et béret, micro à la main, devant un groupe aux visages floutés", legende: "Micro en main, devant la troupe.", attendu: "Événement et date à préciser" },
      { src: "origines/scout-foulard-trio.jpg", alt: "Portrait en polo noir, foulard scout rouge et noir noué autour du cou", legende: "Le foulard, noué.", attendu: "Date à préciser" },
      { src: "origines/scout-chant-plage.jpg", alt: "En uniforme scout et béret, en pleine voix, au milieu d'un groupe flouté", legende: "En pleine voix, au milieu du groupe.", attendu: "Événement et date à préciser" },
      { src: "origines/scout-colis-covid.jpg", alt: "Debout en uniforme scout complet, foulard et béret, dans une salle floutée", legende: "En uniforme complet.", attendu: "Contexte à préciser (mobilisation Covid-19 ?)" },
    ],
  },
  {
    id: "nez-rouge",
    inv: "H⁰-02",
    objet: "Le nez rouge",
    titre: "L'animation, de passion à métier",
    periode: "Depuis 2018",
    matiere: "Compréhension des publics, créativité, présence",
    glyph: "nez",
    accroche: "J’ai découvert l’animation chez les scouts. À 18 ans, j’en ai fait mon métier.",
    contexte:
      "L'animation découverte au scoutisme, développée ensuite dans des contextes variés : espaces familiaux, jardins d'enfants, anniversaires, événements bénévoles.",
    role: "Animateur — bénévole puis professionnel.",
    responsabilites: [
      "Concevoir et animer des activités pour enfants.",
      "Adapter les animations au lieu, à l'âge et au nombre de participants.",
    ],
    difficultes: [
      "Passer d'activités bénévoles à des prestations professionnelles, avec les attentes qui vont avec.",
      todo("Un exemple concret de public ou de situation difficile en animation"),
    ],
    actions: [
      "Animer dans des contextes très différents, du jardin d'enfants à l'événement associatif.",
      "Proposer des animations bénévoles, notamment pour des personnes porteuses de trisomie 21.",
      "Suivre la formation générale BAFA (24 octobre – 4 novembre 2022), validée avec un avis favorable. Appréciation de l'organisme de formation : « Investi, Hedil a su se mettre en avant dès le début du stage. À l'aise face à un groupe, il a su jouer des personnages crédibles afin d'accompagner ses activités. »",
    ],
    competences: ["Compréhension des publics", "Capacité d'adaptation", "Créativité", "Aisance devant un public", "Sens de l'humour"],
    influence:
      "Si je sens que le groupe décroche, je change de rythme. Ça me sert aussi en soutenance.",
    citation: "La compétence dont je suis le plus fier : l'animation. Elle raconte mon évolution.",
    medias: [
      { src: "origines/maquillage-clown.jpg", alt: "Gros plan d'un visage maquillé en clown, nez rouge peint et perruque verte bouclée", legende: "Le nez rouge, peint.", attendu: "Lieu et date à préciser" },
      { src: "origines/animation-atelier.jpg", alt: "De dos, le bras levé, lançant un jeu devant un groupe d'enfants aux visages floutés", legende: "Lancer le jeu.", attendu: "Lieu et date à préciser" },
      { src: "origines/clown-selfie.jpg", alt: "En clown : perruque multicolore, nez rouge, salopette rouge à bretelles vertes", legende: "Avant d'entrer en scène.", attendu: "Lieu et date à préciser" },
      { src: "origines/joker-bafa.jpg", alt: "Costume rouge et maquillage blanc de Joker, perruque verte, assis sur un muret", legende: "Joker. Pendant la formation BAFA, 2022." },
      { src: "origines/pirate-2022.jpg", alt: "Assis sur une marche, costumé en pirate : tricorne, dreadlocks, sabre", legende: "Pirate. Pendant la formation BAFA, 3 novembre 2022." },
      { src: "origines/animation-costume.jpg", alt: "En grand costume de clown à franges vertes et rouges, perruque multicolore, en pleine marche", legende: "Grand costume, grand pas.", attendu: "Événement et date à préciser" },
      { src: "origines/mascottes.jpg", alt: "Deux costumes de mascotte, un lapin rose et un écureuil, en soirée", legende: "Deux mascottes. L'une est un écureuil. Ce n'est pas un hasard.", attendu: "Préciser lequel des deux costumes je porte" },
      { src: "origines/animation-foule.jpg", alt: "De dos, casquette rouge, face à un public en plein air aux visages floutés", legende: "Face au public.", attendu: "Événement et date à préciser" },
    ],
  },
  {
    id: "microphone",
    inv: "H⁰-03",
    objet: "Le microphone",
    titre: "Théâtre et poésie",
    periode: "2018 → 2026",
    matiere: "Expression orale, narration, gestion du trac",
    glyph: "micro",
    accroche: "Le théâtre n'est pas ma passion. C'est mon oxygène.",
    contexte:
      "J’ai joué plusieurs pièces avec la maison de jeunesse de ma ville. Au lycée, j’ai rejoint un club de littérature un peu par hasard. Aujourd’hui, je fais du théâtre à la fac.",
    role: "Comédien et déclamateur de poésie.",
    responsabilites: ["Interpréter des rôles sur scène.", "Écrire et dire des textes en public."],
    difficultes: ["Le trac — toujours là, mais transformé en énergie pour captiver et transmettre."],
    actions: [
      "Jouer dans plusieurs pièces avec la maison de jeunesse.",
      "Participer à plusieurs événements de poésie.",
      "Interpréter un monologue lors de la dernière séance du club de théâtre de la fac, le 8 octobre 2026.",
    ],
    competences: ["Expression orale", "Storytelling", "Écriture", "Gestion du stress"],
    citation: "Le trac ? Mon meilleur ami !",
    tampon: { date: "21 mars 2018", texte: "Premier prix d'un concours d'écriture poétique en milieu scolaire" },
    medias: [
      { src: "origines/monologue-2026.jpg", alt: "Debout, vêtu de noir, une main ouverte, pendant un monologue dans une salle de cours", legende: "Monologue, club de théâtre de la fac, 8 octobre 2026." },
      { src: "origines/micro-chapeau.jpg", alt: "Chapeau blanc, micro à la main, en train de dire un texte", legende: "Dire un poème, hors de la scène.", attendu: "Événement et date à préciser" },
      { src: "origines/poesie-prix-bibliotheque.jpg", alt: "Debout, keffieh sur les épaules, un trophée transparent à la main, sous une banderole en arabe", legende: "Remise d’un trophée", attendu: "Préciser : est-ce le prix du 21 mars 2018 ?" },
      { src: "origines/poesie-certificat.jpg", alt: "En doudoune noire et bonnet, souriant, un certificat et un cadeau dans les mains", legende: "Un certificat, un cadeau.", attendu: "Concours et date à préciser" },
      { src: "origines/decor-theatre.jpg", alt: "Accroupi, seul, dans un décor de théâtre fait de draps blancs suspendus", legende: "Dans un décor de draps suspendus.", attendu: "Pièce et date à préciser" },
    ],
  },
  {
    id: "carnet",
    inv: "H⁰-04",
    objet: "Le carnet de gestion",
    titre: "Organiser un camp scout",
    periode: "Scoutisme",
    matiere: "Programme, dossiers et budget",
    glyph: "carnet",
    accroche: "Avant de planter la première tente, j’ai déjà passé quelques heures derrière un bureau. Et une fois les tentes rangées, il me reste le rapport à rédiger.",
    carnet: [
      {
        titre: "Avant le départ",
        rubriques: [
          { titre: "Le programme", taches: [
            "Écrire le programme des activités et en ordonner les étapes.",
            "Prévoir le matériel, les repas et la logistique. Préparer les documents pour chaque activité.",
          ] },
          { titre: "Les inscriptions", taches: [
            "Enregistrer les inscriptions et suivre le dossier de chaque participant.",
            "Regrouper les informations utiles au fonctionnement du groupe.",
          ] },
          { titre: "Le dossier du camp", taches: [
            "Préparer les autorisations et réunir les documents d’assurance.",
            "Constituer les dossiers, les tenir à jour et vérifier les pièces avant le départ.",
          ] },
        ],
        note: "Tout le monde est inscrit ?",
      },
      {
        titre: "Du camp au bilan",
        rubriques: [
          { titre: "La trésorerie", taches: [
            "Pour le camp où j’étais trésorier, tenir le budget et faire les courses.",
            "Conserver toutes les factures et détailler les dépenses dans le rapport financier.",
          ] },
          { titre: "Après chaque activité", taches: [
            "Comparer le programme prévu à ce qu’on a pu faire sur place.",
            "Rédiger le rapport de l’activité et en faire le bilan.",
            "Classer les rapports et conserver les documents du groupe.",
          ] },
        ],
        note: "Les tentes sont pliées. Le dossier, presque.",
      },
    ],
    medias: [{ alt: "Le carnet de comptes du campement", attendu: "Photo du carnet ou d'une page de rapport (données sensibles floutées)" }],
  },
  {
    id: "carton",
    inv: "H⁰-05",
    objet: "Le carton de distribution",
    titre: "Distribution de repas : l'autre côté de la table",
    periode: "Depuis 2023",
    matiere: "Solidarité, mobilisation, coordination",
    glyph: "carton",
    accroche: "J'y suis venu pour recevoir. J'y reste pour coordonner.",
    contexte: "Une distribution de repas à La Garde et à Toulon, à laquelle j'ai d'abord participé comme bénéficiaire.",
    role: "Responsable des groupes étudiants de La Garde et de Toulon.",
    responsabilites: [
      "Coordonner les groupes étudiants de deux sites.",
      todo("Missions précises : planning des bénévoles, logistique, accueil, lien avec l'association…"),
    ],
    difficultes: [todo("Difficulté rencontrée (effectifs, logistique, horaires…) et solution")],
    actions: [todo("Actions concrètes menées comme responsable")],
    competences: ["Mobilisation collective", "Solidarité", "Coordination", "Capacité à fédérer"],
    influence:
      "Je sais ce que coûte une demande d’aide. Je tiens à ce que personne n’ait à prouver sa précarité pour recevoir un repas.",
    medias: [{ alt: "Préparation d'une distribution", attendu: "Photo de la préparation (cartons, équipe) — sans bénéficiaires identifiables" }],
  },
  {
    id: "ordinateur",
    inv: "H⁰-06",
    objet: "L'ordinateur",
    titre: "Premières créations graphiques",
    periode: "Depuis le plus jeune âge",
    matiere: "Design, montage, transmission",
    glyph: "ordinateur",
    accroche: "Toujours un ordinateur sous le bras. Prêt pour un logo, une affiche, un certificat.",
    contexte:
      "Le design appris très jeune, puis développé au sein des différentes organisations rejointes : logos, affiches, certificats, montages vidéo.",
    role: "Graphiste et monteur bénévole, puis formateur débutant.",
    responsabilites: ["Créer des supports visuels adaptés aux besoins de chaque organisation."],
    difficultes: ["Adapter mes créations aux contraintes et aux goûts de chacun."],
    actions: [
      "Concevoir logos, affiches, certificats et montages vidéo pour différentes organisations.",
      "Animer des formations pour initier des débutants aux bases de Photoshop.",
    ],
    competences: ["Conception numérique", "Identité visuelle", "Transmission", "Sens du détail"],
    medias: [
      { alt: "Affiche « Photoshop online courses »", src: "labo/affiches/poster-01.jpg", legende: "Affiche de la formation Photoshop en ligne, 2020." },
      { src: "origines/formation-photoshop-2020.jpg", alt: "Écran partagé de Photoshop : une affiche en cours de montage, panneau des calques ouvert", legende: "Pendant la formation Photoshop en visioconférence, 26 décembre 2020." },
    ],
  },
];
