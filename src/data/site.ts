import { todo, type Txt } from "./types";

/**
 * Réglages globaux et coordonnées.
 * Modifiez ici : liens, e-mail, CV, réseaux, affichage des brouillons.
 */
export const site = {
  name: "H²",
  author: "HIBA Hedil",
  url: "https://h2.dilo.homes",
  locale: "fr_FR",
  signature: "La créativité à la puissance H",
  manifeste: "Je ne suis pas une somme de compétences. Je suis leur multiplication.",
  description:
    "H² — portfolio de HIBA Hedil : étudiant en Information-Communication à Ingémédia (Université de Toulon), passé par l'informatique. Pilotage de projets numériques, conception, médiation, création.",
  /** Passez à false avant la mise en ligne pour masquer toutes les notes « À compléter ». */
  showDrafts: true,
};

export const contact = {
  email: "hibahedil8@gmail.com",
  /** Déjà publié sur dilo.homes. Mettre showPhone à false pour le masquer. */
  phone: "+33 7 67 83 61 87",
  showPhone: true,
  ville: "Toulon",
  /** Déposez le PDF dans public/cv/ puis renseignez le chemin. */
  cv: null as string | null,
  cvTodo: todo("Déposer le CV (PDF) dans public/cv/ et renseigner contact.cv"),
};

export type Lien = { label: string; href: string | null; todo?: string };
export const liens: Lien[] = [
  { label: "GitHub", href: "https://github.com/dilo22" },
  { label: "Portfolio précédent", href: "https://dilo.homes" },
  { label: "LinkedIn", href: null, todo: "URL du profil LinkedIn à renseigner" },
];

/** Navigation par puissances — libellés explicites obligatoires. */
export const puissances = [
  { exp: "⁰", key: "0", href: "/origines/", label: "Les origines", court: "Origines", resume: "Ce qui m'a construit avant les études : scoutisme, animation, scène, engagement." },
  { exp: "¹", key: "1", href: "/qui-suis-je/", label: "Qui suis-je ?", court: "Qui suis-je", resume: "Personnalité, parcours, manière de penser — et ce que je travaille encore." },
  { exp: "²", key: "2", href: "/projets/", label: "De l'idée à l'action", court: "Projets", resume: "Trois sites web en ligne : La Balise, le site Projet ON et l'outil ON gère." },
  { exp: "³", key: "3", href: "/laboratoire/", label: "Le laboratoire", court: "Laboratoire", resume: "Projets de développement d'un côté, création graphique de l'autre." },
  { exp: "∞", key: "inf", href: "/la-suite/", label: "La suite", court: "La suite", resume: "Ambitions, collaborations possibles, CV et contact." },
] as const;

/** Les couples que H² multiplie (accueil). */
export const couples: [string, string][] = [
  ["Humain", "Technologie"],
  ["Créativité", "Logique"],
  ["Imagination", "Action"],
  ["Individu", "Collectif"],
  ["Communication", "Innovation"],
];

export const ignoreTxt = (t: Txt) => t;
