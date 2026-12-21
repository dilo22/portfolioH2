/**
 * Types partagés par toutes les données du site.
 *
 * Convention « brouillon » : tout champ textuel peut recevoir `todo("indice")`
 * au lieu d'un texte. Le composant <T> l'affiche comme une note éditoriale
 * « À compléter » (visible tant que `site.showDrafts` vaut true), ce qui évite
 * d'inventer un contenu manquant.
 */
export type Todo = { todo: string };
export type Txt = string | Todo;
export const todo = (hint: string): Todo => ({ todo: hint });
export const isTodo = (v: unknown): v is Todo =>
  typeof v === "object" && v !== null && "todo" in (v as object);

/** Qui a fait quoi : distinguer mes contributions du travail collectif. */
export type Who = "moi" | "equipe" | "partage";

export type MediaSlot = {
  /** chemin dans src/assets (ex. "projets/on/page-01.jpg") ; absent = emplacement à fournir */
  src?: string;
  alt: string;
  legende?: string;
  qualite?: number;
  /** à fournir : description de la photo attendue */
  attendu?: string;
  /** personnes identifiables : autorisation obtenue ? */
  autorisation?: boolean;
};
