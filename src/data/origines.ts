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
  contexte: Txt;
  role: Txt;
  responsabilites: Txt[];
  difficultes: Txt[];
  actions: Txt[];
  competences: string[];
  influence: Txt;
  citation?: string;
  medias: MediaSlot[];
};

export const objets: Objet[] = [
  {
    id: "foulard",
    inv: "H⁰-01",
    objet: "Le foulard scout",
    titre: "Scoutisme : de membre à guide",
    periode: "Depuis l'enfance",
    matiere: "Responsabilité, encadrement, autonomie",
    glyph: "foulard",
    accroche: "Entré enfant, devenu guide. C'est là que j'ai appris qu'un groupe ne s'organise pas tout seul.",
    contexte:
      "Un engagement scout commencé dans l'enfance, poursuivi jusqu'à un rôle de guide avec des responsabilités dans l'organisation et le fonctionnement du groupe.",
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
    influence:
      "Le pilotage de projet, je l'ai d'abord pratiqué sous une tente : un programme, un budget, des autorisations, un groupe à faire avancer ensemble. La direction de projet du dispositif ON prolonge directement ce rôle.",
    medias: [
      { alt: "Photographie d'un campement scout", attendu: "Campement ou activité de groupe — sans enfants identifiables, ou avec autorisation écrite" },
      { alt: "Le foulard scout, photographié comme un objet de collection", attendu: "Photo du foulard seul, sur fond neutre" },
    ],
  },
  {
    id: "nez-rouge",
    inv: "H⁰-02",
    objet: "Le nez rouge",
    titre: "L'animation, de passion à métier",
    periode: "Premier métier à 18 ans",
    matiere: "Compréhension des publics, créativité, présence",
    glyph: "nez",
    accroche: "Découverte au scoutisme, l'animation est devenue mon premier métier à 18 ans.",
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
      "Suivre une première session de formation BAFA, où les formateurs ont souligné mon investissement et mon implication.",
    ],
    competences: ["Compréhension des publics", "Capacité d'adaptation", "Créativité", "Aisance devant un public", "Sens de l'humour"],
    influence:
      "Animer, c'est lire une salle en temps réel. C'est la même compétence qui sert à construire un persona, à choisir un ton de campagne ou à sentir qu'un jury décroche.",
    citation: "La compétence dont je suis le plus fier : l'animation. Elle raconte mon évolution.",
    medias: [
      { alt: "Moi en animation, costume et nez rouge", attendu: "Photo de moi en animation — cadrer pour qu'aucun enfant ne soit identifiable" },
    ],
  },
  {
    id: "microphone",
    inv: "H⁰-03",
    objet: "Le microphone",
    titre: "Théâtre et poésie",
    periode: "Du lycée à la fac",
    matiere: "Expression orale, narration, gestion du trac",
    glyph: "micro",
    accroche: "Le théâtre n'est pas seulement ma passion, c'est mon oxygène.",
    contexte:
      "Plusieurs pièces jouées avec la maison de jeunesse de ma ville ; un club de littérature rejoint un peu par hasard au lycée ; aujourd'hui le club de théâtre de la fac.",
    role: "Comédien et déclamateur de poésie.",
    responsabilites: ["Interpréter des rôles sur scène.", "Écrire et dire des textes en public."],
    difficultes: ["Le trac — toujours là, mais transformé en énergie pour captiver et transmettre."],
    actions: [
      "Jouer dans plusieurs pièces avec la maison de jeunesse.",
      "Participer à plusieurs événements de poésie et remporter un premier prix dans ma ville.",
      "Interpréter un monologue lors de la dernière séance du club de théâtre de la fac, le 8 octobre 2026.",
    ],
    competences: ["Expression orale", "Storytelling", "Écriture", "Gestion du stress"],
    influence:
      "Une soutenance est une scène : un texte, un rythme, un public à convaincre. Le théâtre m'a appris à défendre une idée sans la réciter.",
    citation: "Le trac ? Mon meilleur ami !",
    medias: [
      { alt: "Moi sur scène pendant un monologue", attendu: "Photo ou extrait vidéo du monologue du 8 octobre 2026 (lien Drive à transformer en vidéo hébergée)" },
    ],
  },
  {
    id: "carnet",
    inv: "H⁰-04",
    objet: "Le carnet de gestion",
    titre: "Trésorier d'un campement",
    periode: todo("Année du campement"),
    matiere: "Budget, rigueur, rendre des comptes",
    glyph: "carnet",
    accroche: "Un budget, des courses, des factures, un rapport final. Ma première gestion financière de projet.",
    contexte: "Lors d'un campement scout, j'ai assuré le rôle de trésorier en plus de l'organisation des activités.",
    role: "Trésorier du campement.",
    responsabilites: [
      "Gérer le budget du campement.",
      "Effectuer les courses.",
      "Conserver l'ensemble des factures.",
    ],
    difficultes: [todo("Contrainte budgétaire précise (montant, imprévu, arbitrage) — si vous souhaitez la rendre publique")],
    actions: ["Réaliser un rapport final détaillant l'ensemble des dépenses."],
    competences: ["Gestion financière", "Rigueur", "Transparence", "Gestion du temps"],
    influence:
      "Rendre des comptes, c'est rendre une confiance. Le même réflexe guide l'honnêteté budgétaire d'un projet : des hypothèses affichées comme telles, jamais des chiffres présentés comme acquis.",
    medias: [{ alt: "Le carnet de comptes du campement", attendu: "Photo du carnet ou d'une page de rapport (données sensibles floutées)" }],
  },
  {
    id: "carton",
    inv: "H⁰-05",
    objet: "Le carton de distribution",
    titre: "Distribution de repas : l'autre côté de la table",
    periode: todo("Période (depuis quand ?)"),
    matiere: "Solidarité, mobilisation, coordination",
    glyph: "carton",
    accroche: "J'y suis d'abord venu comme bénéficiaire. J'y coordonne aujourd'hui des groupes d'étudiants.",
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
      "Je sais ce que coûte le fait de demander de l'aide. C'est une conviction que j'ai portée dans le projet ON : ne jamais demander à quelqu'un de prouver qu'il est « précaire ».",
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
    accroche: "J'étais ce jeune qui se promenait toujours avec son ordinateur, prêt à créer un logo, une affiche ou un certificat.",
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
    influence:
      "Le laboratoire (H³) en est la suite directe — et ce site aussi : une identité conçue, dessinée et développée par la même personne.",
    medias: [{ alt: "Affiche « Photoshop online courses »", src: "labo/affiches/poster-01.jpg", legende: "Affiche de la formation Photoshop en ligne, 2020." }],
  },
];
