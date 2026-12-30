import { todo, type Txt } from "./types";

/**
 * Réglages globaux et coordonnées.
 * Modifiez ici : liens, e-mail, CV, réseaux, affichage des brouillons.
 */
export const site = {
  name: "H²",
  author: "Hedil HIBA",
  givenName: "Hedil",
  familyName: "HIBA",
  url: "https://h2.dilo.homes",
  locale: "fr_FR",
  /** Le slogan : H² ≠ H + H. */
  signature: "Je ne suis pas la somme de mes expériences. Je suis le produit de leurs rencontres",
  equation: "H² ≠ H + H",
  manifeste: "Je ne suis pas une somme de compétences. Je suis leur multiplication.",
  final: "Ce qui me relie",
  description:
    "H² — portfolio de Hedil HIBA : licence d'informatique, L3 Information-Communication à Ingémédia (Université de Toulon). Direction de projet, développement, création graphique, scène, scoutisme et engagement associatif.",
  /** Passez à false avant la mise en ligne pour masquer toutes les notes « À compléter ». */
  showDrafts: false,
};

export const contact = {
  email: "hibahedil8@gmail.com",
  /** Déjà publié sur dilo.homes. Mettre showPhone à false pour le masquer. */
  phone: "+33 7 67 83 61 87",
  showPhone: true,
  ville: "Toulon",
  /** Déposez le PDF dans public/cv/ puis renseignez le chemin. */
  cv: "/cv/CV-Hedil-HIBA.pdf",
  cvTodo: todo("Déposer le CV (PDF) dans public/cv/ et renseigner contact.cv"),
};

/** externe : s'ouvre dans un nouvel onglet. */
export type Lien = { label: string; href: string | null; todo?: string; externe?: boolean };
export const liens: Lien[] = [
  { label: "GitHub", href: "https://github.com/dilo22" },
  { label: "Behance", href: "https://www.behance.net/dilohedil1", externe: true },
  { label: "Portfolio précédent", href: "https://dilo.homes" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hedil-hiba-797a623b5/" },
];

/** Navigation par puissances — libellés explicites obligatoires. */
export const puissances = [
  { exp: "⁰", key: "0", href: "/origines/", label: "Les origines", court: "Origines", resume: "Le cabinet de curiosités : six objets, six expériences qui m'ont construit." },
  { exp: "¹", key: "1", href: "/qui-suis-je/", label: "Qui suis-je ?", court: "Qui suis-je", resume: "Personnalité, parcours, manière de penser — et ce que je travaille encore." },
  { exp: "²", key: "2", href: "/laboratoire/", label: "Le laboratoire", court: "Laboratoire", resume: "Dix-huit programmes de développement, cinq sites en ligne, la création graphique et la charte de H²." },
  { exp: "∞", key: "inf", href: "/la-suite/", label: "La suite", court: "La suite", resume: "L'observatoire : le master CIMPN, les ambitions, et le contact." },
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
