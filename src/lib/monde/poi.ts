/**
 * Points d'intérêt du monde (repère du logo) et trajectoire de la caméra.
 * Une caméra = un centre [x, y] et une largeur visible w (en unités du logo).
 * « m » : cadrage spécifique aux écrans en portrait (mobile).
 */
import { rng } from "./gravure";

/** Angles des rayons de la toile (même graine que le dessin : les sommets sont posés sur les fils). */
export function anglesToile(n = 13) {
  const r = rng(53);
  return Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2 + (r() - 0.5) * 0.22);
}
export const TOILE = { x: 535, y: 928, s: 0.0085 }; // rayon 1000 → 8,5 unités
export const GOUTTE = { x: 420, y: -300, s: 0.034 }; // dans le repère de la toile
export const monde = (p: { x: number; y: number }, parent = TOILE) => ({ x: parent.x + p.x * parent.s, y: parent.y + p.y * parent.s });
const g = monde(GOUTTE);
const rG = 1000 * GOUTTE.s * TOILE.s;

export type Cam = { c: [number, number]; w: number };
export type Cle = { at: number; d: Cam; m: Cam; theatre?: number; nuit?: number; rev?: number };

/** Images clés par chapitre (at = fraction de la hauteur du chapitre). */
export const cameras: Record<string, Cle[]> = {
  paysage: [
    { at: 0, d: { c: [440, 590], w: 1360 }, m: { c: [568, 655], w: 360 } },
    { at: 0.45, d: { c: [440, 590], w: 1360 }, m: { c: [568, 655], w: 360 } },
  ],
  "plus-court-chemin": [
    { at: 0, d: { c: [TOILE.x - 5.5, TOILE.y], w: 28 }, m: { c: [TOILE.x, TOILE.y + 4], w: 19 } },
    { at: 0.6, d: { c: [TOILE.x - 5.5, TOILE.y], w: 28 }, m: { c: [TOILE.x, TOILE.y + 4], w: 19 } },
  ],
  "entre-les-lignes": [
    { at: 0, d: { c: [g.x - rG * 1.05, g.y], w: rG * 5.6 }, m: { c: [g.x, g.y + rG * 0.9], w: rG * 2.5 } },
    { at: 0.6, d: { c: [g.x - rG * 1.05, g.y], w: rG * 5.6 }, m: { c: [g.x, g.y + rG * 0.9], w: rG * 2.5 } },
  ],
  "autre-cote-du-decor": [
    { at: 0, d: { c: [560, 700], w: 1100 }, m: { c: [568, 680], w: 520 }, theatre: 0 },
    { at: 0.18, d: { c: [560, 700], w: 1100 }, m: { c: [568, 680], w: 520 }, theatre: 1 },
    { at: 0.8, d: { c: [560, 700], w: 1100 }, m: { c: [568, 680], w: 520 }, theatre: 1 },
    { at: 0.97, d: { c: [560, 700], w: 1100 }, m: { c: [568, 680], w: 520 }, theatre: 0 },
  ],
  "faire-des-liens": [
    { at: 0, d: { c: [569, 939.4], w: 8 }, m: { c: [571.5, 940.4], w: 4.5 }, nuit: 0.2 },
    { at: 0.3, d: { c: [569, 939.4], w: 8 }, m: { c: [571.5, 940.4], w: 4.5 }, nuit: 0.6 },
    { at: 0.62, d: { c: [578, 932], w: 76 }, m: { c: [592, 936], w: 46 }, nuit: 1 },
    { at: 0.9, d: { c: [578, 932], w: 76 }, m: { c: [592, 936], w: 46 }, nuit: 1 },
  ],
  "autre-cote-de-la-table": [
    { at: 0, d: { c: [898, 936], w: 44 }, m: { c: [902, 938], w: 24 }, nuit: 0.15 },
    { at: 0.6, d: { c: [898, 936], w: 44 }, m: { c: [902, 938], w: 24 }, nuit: 0 },
  ],
  carnet: [
    { at: 0, d: { c: [909.6, 936.3], w: 8.4 }, m: { c: [911.7, 936.6], w: 6.2 } },
    { at: 0.6, d: { c: [909.6, 936.3], w: 8.4 }, m: { c: [911.7, 936.6], w: 6.2 } },
  ],
  revelation: [
    { at: 0, d: { c: [600, 690], w: 1050 }, m: { c: [600, 640], w: 700 }, rev: 0 },
    { at: 0.45, d: { c: [640, 620], w: 1380 }, m: { c: [650, 600], w: 900 }, rev: 1 },
    { at: 1, d: { c: [640, 620], w: 1380 }, m: { c: [650, 600], w: 900 }, rev: 1 },
  ],
};
