import { todo, type Txt, type Who, type MediaSlot } from "./types";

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
  cadre: "L3 Information-Communication, Ingémédia · Agence étudiante Com'Osé (groupe 5) · Commande du Conseil de développement de la Métropole TPM",
  role: "Direction de projet",
  tags: ["Inclusion numérique", "Pilotage de projet", "Diagnostic territorial", "Design de service", "Sites web", "Partenariats"],
  couleur: "#1E22AA",
  resume:
    "Un dispositif d'inclusion numérique pour les habitants de la Métropole Toulon Provence Méditerranée en situation de précarité économique : collecter et redistribuer du matériel, accompagner en petits groupes, rendre autonome grâce à des tutoriels locaux.",
  liens: [
    { label: "La Balise — labalise.info", href: "https://labalise.info" },
    { label: "Site Projet ON — on.labalise.info", href: "https://on.labalise.info" },
  ],
  couverture: { src: "projets/on/page-01.jpg", alt: "Couverture du dossier de conception ON : « Rallumer un écran, rallumer un droit. »", legende: "Dossier de conception, soutenance 2 — couverture." },
  complet: true,
  sections: [
    {
      id: "problematique",
      titre: "Problématique",
      intro:
        "Comment faciliter l'accès aux services numériques essentiels des personnes en situation de précarité économique sur le territoire de TPM ?",
    },
    {
      id: "contexte",
      titre: "Contexte",
      items: [
        { t: "Le Conseil de développement de la Métropole TPM, instance consultative qui rend des avis aux élus, travaille en 2026-2027 sur l'inclusion numérique. Il nous pose trois questions : l'accès à la technologie, la confiance dans les usages, le risque que le numérique renforce les inégalités.", who: "equipe" },
        { t: "Le commanditaire n'est ni financeur ni opérateur : son soutien ne vaut pas validation par la Métropole. ON est donc un circuit à contractualiser, pas une activité lancée.", who: "equipe" },
        { t: "Notre angle : la précarité économique. Quand chaque euro compte, un ordinateur ou un forfait passe après l'essentiel. Territoire d'expérimentation : Toulon, avant d'étendre aux douze communes.", who: "equipe" },
      ],
      chiffres: [
        { valeur: "16,6 %", label: "taux de pauvreté monétaire, Métropole TPM, 2019", source: "Insee-DGFiP-Cnaf-Cnav-CCMSA, Filosofi 2019" },
        { valeur: "21,2 %", label: "taux de pauvreté monétaire, ville de Toulon, 2019", source: "Filosofi 2019" },
        { valeur: "17 %", label: "des 15 ans ou plus en illectronisme, TPM (estimation, 2019)", source: "Insee Flash PACA n° 88, mars 2023" },
        { valeur: "34 %", label: "des 16-74 ans aux compétences numériques faibles ou absentes, France, 2025", source: "Insee Focus n° 376, février 2026" },
        { valeur: "61 %", label: "des 18-79 ans déclarent des difficultés dans leurs démarches, 2024", source: "Défenseur des droits, octobre 2025" },
      ],
    },
    {
      id: "objectifs",
      titre: "Objectifs",
      intro: "Vision : aucun habitant de TPM ne doit perdre l'accès à ses droits faute d'écran, de connexion ou de savoir-faire.",
      items: [
        { t: "300 appareils collectés en 6 mois, sur 5 points de collecte.", statut: "Hypothèse" },
        { t: "120 Kits ON remis (hypothèse centrale ; prudente 60, ambitieuse 180).", statut: "Hypothèse" },
        { t: "40 Escales : 2 ateliers par semaine sur 20 semaines, 6 à 8 personnes.", statut: "Hypothèse" },
        { t: "Des objectifs de pilote présentés comme des objectifs, jamais comme des résultats.", who: "equipe" },
      ],
    },
    {
      id: "publics",
      titre: "Publics concernés",
      intro: "Des situations, pas des étiquettes. Personas fictifs et illustratifs, construits à partir du diagnostic : ce ne sont pas des témoignages.",
      special: "personas",
    },
    {
      id: "recherches",
      titre: "Recherches préalables",
      items: [
        { t: "Diagnostic sourcé : chaque chiffre conservé avec son année, sa population et son territoire — et la mention qu'ils ne se comparent pas terme à terme.", who: "equipe", statut: "Réalisé" },
        { t: "Benchmark des acteurs (ecosystem, Ecologic, Emmaüs Connect, NumériSud, L'ALTernativ', France Services) et carte de positionnement.", who: "equipe", statut: "Réalisé" },
        { t: "Entretien avec NumériSud : coût réel du reconditionnement, effacement professionnel distinct de la réinstallation, besoin de financements.", who: "equipe", statut: "Réalisé" },
        { t: "Questionnaire « ON écoute » : 12 réponses d'étudiants analysées (14-16 décembre 2026). Échantillon non représentatif : il oriente, il ne prouve rien.", who: "equipe", statut: "En cours" },
        { t: "Carte d'empathie et analyse SWOT.", who: "equipe", statut: "Réalisé" },
        { t: todo("Préciser ma part personnelle dans ces recherches (ex. entretien NumériSud, prises de contact)"), who: "moi" },
      ],
      medias: [{ src: "projets/on/page-11.jpg", alt: "Planche du dossier : carte de positionnement et analyse SWOT", legende: "Positionnement : équiper, accompagner, rendre autonome — à l'échelle locale." }],
    },
    {
      id: "demarche",
      titre: "Démarche de conception",
      intro: "Un concept — rallumer. OFF → ON : le moment où l'appareil se rallume est celui où la personne retrouve l'accès à ses droits.",
      special: "volets",
      medias: [
        { src: "projets/on/page-19.jpg", alt: "Planche du dossier : les trois Kits ON", legende: "ON partage — trois kits, une même famille." },
        { src: "projets/on/page-21.jpg", alt: "Planche du dossier : les quatre Escales", legende: "ON apprend — quatre ateliers, à la carte." },
      ],
    },
    {
      id: "choix",
      titre: "Choix stratégiques",
      items: [
        { t: "S'insérer dans l'écosystème local, pas remplacer les structures existantes.", who: "equipe" },
        { t: "Non-stigmatisation : remise sur orientation d'une structure sociale, aucune question sur les revenus.", who: "equipe" },
        { t: "Jamais d'information essentielle uniquement en ligne ou uniquement par QR code.", who: "equipe" },
        { t: "La Balise dispose de sa propre identité (un phare) pour pouvoir vivre seule, sans le reste de ON.", who: "equipe" },
        { t: "Règles d'honnêteté affichées : aucun chiffre, partenaire ou résultat inventé ; un acteur contacté n'est pas un partenaire.", who: "equipe" },
      ],
      medias: [
        { src: "projets/on/page-34.jpg", alt: "Planche du dossier : charte et design system de ON", legende: "Une charte qui devient un système." },
        { src: "projets/on/page-35.jpg", alt: "Planche du dossier : identité de La Balise", legende: "La Balise : une charte propre, un phare." },
      ],
    },
    {
      id: "role",
      titre: "Mon rôle",
      items: [
        { t: "Direction de projet au sein de l'agence Com'Osé.", who: "moi" },
        { t: todo("Décrire concrètement : coordination de l'équipe, planning, arbitrages, relation commanditaire, prises de contact partenaires, prise de parole en soutenance…"), who: "moi" },
        { t: todo("Préciser ma contribution technique éventuelle aux trois sites (La Balise, Projet ON, ON gère)"), who: "moi" },
      ],
    },
    {
      id: "equipe",
      titre: "Composition de l'équipe",
      special: "equipe",
    },
    {
      id: "organisation",
      titre: "Organisation du travail",
      items: [
        { t: "Un dossier structuré en sept questions, du contexte à la mise en œuvre, et une nomenclature de statuts partagée par toute l'équipe (réalisé, prototype, à tester, à valider, hypothèse…).", who: "equipe" },
        { t: todo("Outils, rituels et répartition : réunions, outil de suivi, échéancier, gestion des désaccords"), who: "moi" },
      ],
    },
    {
      id: "contraintes",
      titre: "Contraintes",
      items: [
        "Commanditaire consultatif : un circuit à contractualiser, pas une activité déjà lancée.",
        "Agence étudiante : une structure porteuse doit recevoir les dons, signer, assurer.",
        "Données personnelles (RGPD) : effacement vérifié, minimisation des données.",
        "Batteries lithium : jamais de batterie abîmée dans un meuble ou un casier.",
        "Aucun financement acquis : budget en hypothèses, à remplacer par des devis.",
        "Public parfois éloigné du numérique.",
      ],
    },
    {
      id: "decisions",
      titre: "Décisions prises",
      items: [
        { t: "Charte technique : smartphones 4G avec VoLTE vérifiée ; un appareil 3G seul n'est pas redistribué.", who: "equipe" },
        { t: "Chargeur demandé au dépôt : jamais de kit sans l'accessoire indispensable.", who: "equipe" },
        { t: "Le locker connecté reste une option, hors budget du pilote (9 600 à 23 000 € indicatifs, plus que toute la collecte).", who: "equipe" },
        { t: "Remplacer les QR codes passant par un service tiers par des QR codes directs : aucune dépendance, aucun suivi des scans.", who: "equipe", statut: "À produire" },
        { t: "Budget testé selon trois scénarios de redistribution (20, 40 et 60 %) avec 8 % d'imprévus.", who: "equipe" },
      ],
    },
    {
      id: "difficultes",
      titre: "Difficultés rencontrées",
      items: [
        { t: "La première soutenance (11 décembre 2026) a validé l'idée mais pointé cinq sujets à approfondir : demande initiale, capacités techniques des appareils, chargeurs, diversité des publics, mise en œuvre.", who: "equipe" },
        "Coût réel du reconditionnement, sous-estimé avant l'entretien avec un professionnel.",
        "Aucune structure porteuse ni partenaire engagé à ce jour ; stock de matériel incertain.",
        { t: todo("Difficultés humaines vécues en tant que directeur de projet, et ce qu'elles m'ont appris"), who: "moi" },
      ],
    },
    {
      id: "solutions",
      titre: "Solutions apportées",
      items: [
        { t: "Chaque sujet du jury relié à une réponse et à une page du dossier.", who: "equipe" },
        { t: "Budget confronté au repère de NumériSud (≈ 70 € par ordinateur reconditionné) : notre fourchette, ≈ 37 à 99 €, est cohérente.", who: "equipe" },
        { t: "Plans de repli : pas de collecte publique avant accord avec une structure porteuse ; liste d'attente si la demande dépasse le stock.", who: "equipe" },
      ],
      medias: [{ src: "projets/on/page-47.jpg", alt: "Planche du dossier : planning du pilote, indicateurs et risques", legende: "Six mois pour tester, mesurer, ajuster." }],
    },
    {
      id: "livrables",
      titre: "Livrables",
      items: [
        { t: "Note d'intention, charte graphique, logo ON", statut: "Réalisé" },
        { t: "Sites Projet ON et La Balise, en ligne", statut: "Réalisé" },
        { t: "Espace de gestion interne « ON gère »", statut: "Prototype réalisé" },
        { t: "Personas, carte d'empathie, cartographies, storyboard", statut: "Réalisé" },
        { t: "Fiches pédagogiques des quatre Escales", statut: "Réalisé" },
        { t: "Stratégie de communication, benchmark, charte éditoriale, moodboard", statut: "Réalisé" },
        { t: "Budget prévisionnel du pilote", statut: "Réalisé" },
        { t: "Maquettes des quatre campagnes", statut: "Prototype réalisé" },
        { t: "Kits ON : habillage, guides courts, Passeports ON", statut: "Prototype réalisé" },
        { t: "Tutoriels La Balise : 7 vidéos réalisées, suite en production", statut: "En cours" },
        { t: "Prototypes physiques des kits", statut: "En cours" },
        { t: "UI kit de La Balise", statut: "À produire" },
      ],
      medias: [
        { src: "projets/on/page-23.jpg", alt: "Planche du dossier : les trois sites — La Balise, Projet ON, ON gère", legende: "Trois sites, trois portes d'entrée." },
        { src: "projets/on/page-25.jpg", alt: "Planche du dossier : captures de La Balise", legende: "La Balise : 13 tutoriels, aide près de chez soi, panneau d'accessibilité." },
        { src: "projets/on/page-26.jpg", alt: "Planche du dossier : l'outil interne ON gère", legende: "ON gère : suivre chaque appareil, du dépôt à la remise." },
      ],
    },
    {
      id: "resultats",
      titre: "Résultats disponibles",
      intro: "Ce qui est fait, distingué de ce qui est prévu.",
      items: [
        { t: "Première soutenance (11 décembre 2026) : l'idée est validée.", statut: "Réalisé" },
        { t: "La Balise et le site Projet ON sont en ligne ; 13 tutoriels publiés, 12 communes couvertes par « Aide près de moi ».", statut: "Réalisé" },
        { t: "Entretien réalisé avec NumériSud : ouvert à une collaboration éventuelle, aucun engagement formel.", statut: "Réalisé" },
        { t: "Emmaüs Connect : intérêt exprimé, visioconférence le 6 janvier 2027.", statut: "Programmé" },
        { t: "L'ALTernativ' (Ligue de l'enseignement du Var) : rendez-vous le 13 janvier 2027.", statut: "Programmé" },
        { t: "Aucun test utilisateur réalisé à ce jour ; aucune conformité RGAA revendiquée sans audit.", statut: "À tester" },
      ],
    },
    {
      id: "enseignements",
      titre: "Enseignements",
      items: [
        { t: "Un acteur contacté n'est pas un partenaire : afficher le statut de chaque information protège la crédibilité du projet.", who: "equipe" },
        { t: "Le terrain corrige la conception : un seul entretien professionnel a modifié notre budget et nos protocoles.", who: "equipe" },
        { t: todo("Ce que j'ai appris personnellement en dirigeant ce projet (délégation, patience, arbitrage…)"), who: "moi" },
      ],
    },
    {
      id: "perspectives",
      titre: "Perspectives",
      items: [
        { t: "Soutenance 2 le 5 janvier 2027, devant le Conseil de développement.", statut: "Programmé" },
        { t: "Cahier des charges à partir du 12 février 2027 ; finale le 12 mars 2027.", statut: "Programmé" },
        { t: "Premiers tests de La Balise avec des habitants, prototypes physiques des kits, choix de l'axe créatif.", statut: "À produire" },
        { t: "Un temps fort imaginé pour lancer le pilote : le Grand Rallumage.", statut: "Proposition" },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  LE PORT DES CRÉATEURS                                              */
/* ------------------------------------------------------------------ */

const port: Projet = {
  slug: "port-des-createurs",
  titre: "Le Port des Créateurs",
  sousTitre: "Médiation culturelle et découverte artistique à Toulon.",
  annee: todo("Année"),
  cadre: "Projet de médiation culturelle",
  role: todo("Mon rôle dans le projet"),
  tags: ["Médiation culturelle", "Découverte artistique", "Toulon"],
  resume:
    "Un projet de médiation culturelle et de découverte artistique à Toulon. Étude de cas en cours de rédaction : les contenus seront ajoutés à partir des documents du projet.",
  complet: false,
  sections: [
    { id: "problematique", titre: "Problématique", intro: todo("La question de départ du projet") },
    { id: "contexte", titre: "Contexte", items: [todo("Cadre (cours, commanditaire, lieu), calendrier")] },
    { id: "objectifs", titre: "Objectifs", items: [todo("Objectifs du projet")] },
    { id: "publics", titre: "Publics concernés", items: [todo("Publics visés")] },
    { id: "demarche", titre: "Démarche de conception", items: [todo("Étapes et outils de conception")] },
    { id: "role", titre: "Mon rôle", items: [{ t: todo("Ma contribution personnelle"), who: "moi" }] },
    { id: "equipe", titre: "Composition de l'équipe", items: [todo("Membres et rôles (avec leur accord)")] },
    { id: "livrables", titre: "Livrables", items: [todo("Livrables produits")] },
    { id: "resultats", titre: "Résultats disponibles", items: [todo("Résultats vérifiables uniquement")] },
    { id: "enseignements", titre: "Enseignements", items: [todo("Ce que j'en retiens")] },
  ],
};

export const projets: Projet[] = [on, port];

/** Données spéciales du projet ON (rendues par des composants dédiés). */
export const onVolets = [
  { nom: "ON partage", verbe: "équipe", question: "Comment s'assurer que tout le monde ait accès à cette technologie ?", reponse: "Collecter, effacer, vérifier et remettre gratuitement un Kit ON, sur orientation sociale, en huit étapes du tiroir au kit." },
  { nom: "ON apprend", verbe: "accompagne", question: "Comment créer de la confiance dans l'usage du numérique ?", reponse: "Les Escales : quatre ateliers de 1 h 30 pour 6 à 8 personnes, à suivre dans n'importe quel ordre, avec des Vigies — celui qui a appris hier montre aujourd'hui." },
  { nom: "ON avance", verbe: "rend autonome", question: "Comment éviter que le numérique renforce les inégalités ?", reponse: "La Balise : des tutoriels courts qui parlent de TPM, gratuits, sans compte, sans cookie, avec réglages de lecture." },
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
    { nom: "Hedil Hiba", role: "Direction de projet", moi: true },
    { nom: "Elen Poudoulec", role: "Communication" },
    { nom: "Charlène Liebisch Blumert", role: "Rédaction" },
    { nom: "Henrique Cintra", role: "Graphisme" },
    { nom: "Kelya Guillaud", role: "Infographie et chiffres" },
    { nom: "Ilan Atse", role: "Photo et vidéo" },
  ],
};
