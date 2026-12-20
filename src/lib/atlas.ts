/**
 * L'atlas du laboratoire : les 15 projets de développement reliés par leurs
 * vrais points communs (technologies et étiquettes). Voir graphe.ts.
 */
import { devProjets } from "../data/dev";
import { construireGraphe } from "./graphe";

export const etiquette = (titre: string) => titre.split(/\s[–—-]\s|\s:\s/)[0].trim();

export const atlas = construireGraphe(
  devProjets.map((p) => ({ id: p.slug, label: etiquette(p.title), attributs: [...p.tech, ...p.tags] })),
);

export const ATLAS_L = 1000, ATLAS_H = 700;

/**
 * Disposition en cercle, déterministe : les projets sont rangés par catégorie,
 * puis chacun est placé à côté de celui avec lequel il partage le plus.
 * Les liens deviennent des cordes : aucune étiquette ne se chevauche.
 */
const ordreCat = ["Technique", "Cybersécurité", "Web"];
const poidsEntre = (a: string, b: string) => atlas.aretes.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))?.communs.length ?? 0;
const ordre: string[] = [];
for (const c of ordreCat) {
  const reste = devProjets.filter((p) => p.category === c).map((p) => p.slug);
  while (reste.length) {
    const dernier = ordre[ordre.length - 1];
    reste.sort((x, y) => (dernier ? poidsEntre(dernier, y) - poidsEntre(dernier, x) : 0));
    ordre.push(reste.shift()!);
  }
}
export const CENTRE = { x: ATLAS_L / 2, y: ATLAS_H / 2 }, RAYON = { x: 300, y: 270 };
export const positions = new Map(
  ordre.map((id, i) => {
    const a = -Math.PI / 2 + (i / ordre.length) * Math.PI * 2;
    return [id, { x: CENTRE.x + Math.cos(a) * RAYON.x, y: CENTRE.y + Math.sin(a) * RAYON.y, a }];
  }),
);
/** Corde légèrement courbée vers le centre. */
export const corde = (a: string, b: string) => {
  const p = positions.get(a)!, q = positions.get(b)!;
  const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
  const cx = mx + (CENTRE.x - mx) * 0.45, cy = my + (CENTRE.y - my) * 0.45;
  return `M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
};

/** Voisins d'un projet, du plus proche au plus lointain. */
export const voisins = (slug: string) =>
  atlas.aretes
    .filter((e) => e.a === slug || e.b === slug)
    .map((e) => ({ slug: e.a === slug ? e.b : e.a, communs: e.communs, poids: e.poids }))
    .sort((x, y) => x.poids - y.poids);
