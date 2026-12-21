/**
 * Géographie du monde de H² et trajectoire de la caméra.
 *
 * Le parcours suit l'ordre réel des choses : scoutisme → organisations → animation →
 * poésie → théâtre → licence d'informatique → licence d'information-communication.
 * Chaque étape est posée sur un même sentier vermillon, de gauche à droite puis vers
 * le haut : il passe au pied des falaises, traverse la scène, monte à l'échelle,
 * suit la liaison du logo (le pont) et finit dans la « ² ».
 *
 * Repère : celui du logo vectoriel (src/lib/logo.ts). Une caméra = un centre [x, y]
 * et une largeur visible w ; « m » est le cadrage des écrans en portrait.
 */
import { axeTraverse, axeDeux } from "../logo";
import type { Pt } from "./gravure";

export const SOL = 946;
export const PLATEAU = 942; // plancher de la scène, entre les deux fûts (1 m au-dessus du sol)

/** Hauteur de l'axe du pont à l'abscisse x (interpolation sur l'axe de la liaison). */
export function pontY(x: number) {
  const a = axeTraverse;
  if (x <= a[0][0]) return a[0][1];
  for (let i = 1; i < a.length; i++) {
    if (a[i][0] >= x) {
      const t = (x - a[i - 1][0]) / (a[i][0] - a[i - 1][0]);
      return a[i - 1][1] + t * (a[i][1] - a[i - 1][1]);
    }
  }
  return a[a.length - 1][1];
}
export function pontE(x: number) {
  const a = axeTraverse;
  const k = a.reduce((best, p, i) => (Math.abs(p[0] - x) < Math.abs(a[best][0] - x) ? i : best), 0);
  return a[k][2];
}

/** Les stations, dans l'ordre du parcours. */
export const ST = {
  depart: [24, SOL] as Pt,
  noeud: [64, 942.3] as Pt, // sur le hauban de faîtage de la tente (détail A)
  tente: [78, SOL] as Pt,
  feu: [104, SOL] as Pt,
  boussole: [115.8, SOL] as Pt, // posée sur une pierre (détail B)
  salut: [131, SOL] as Pt, // la porte du camp, qui porte le salut gravé
  table: [226, SOL] as Pt,
  chapiteau: [528, PLATEAU] as Pt,
  micro: [565, PLATEAU] as Pt,
  chaise: [602, PLATEAU] as Pt,
  echelle: [616, PLATEAU] as Pt,
  bouche: { a: [476, 533] as Pt, b: [659, 538] as Pt }, // lèvres des deux profils
};
export const ECHELLE_HAUT: Pt = [ST.echelle[0], pontY(ST.echelle[0]) + pontE(ST.echelle[0]) / 2];

/* ---------- Le sentier ---------- */
const lisser = (pts: Pt[], n = 2): Pt[] => {
  let p = pts;
  for (let k = 0; k < n; k++) {
    p = p.map((q, i) => (i === 0 || i === p.length - 1 ? q : [(p[i - 1][0] + 2 * q[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * q[1] + p[i + 1][1]) / 4]));
  }
  return p;
};
const sol: Pt[] = [
  ST.depart, [44, SOL + 0.6], [64, SOL + 0.8], ST.tente, [90, SOL + 0.6], ST.feu, [118, SOL + 0.6], ST.salut, [180, SOL + 1],
  [206, SOL + 0.5], [212, SOL], ST.table, [270, SOL + 3], [330, SOL + 5], [400, SOL + 5], [470, SOL + 4], [492, SOL + 0.4],
  [500, PLATEAU], [515.6, PLATEAU], ST.chapiteau, [551.5, PLATEAU], [561.8, PLATEAU], ST.micro, [595, PLATEAU], ST.chaise, ST.echelle,
];
const pont: Pt[] = axeTraverse
  .filter(([x]) => x > ST.echelle[0] + 2)
  .map(([x, y, e]) => [x, y - e / 2 + 0.6]); // on marche sur le tablier
const deux: Pt[] = lisser(axeDeux as Pt[], 3);
export const sentier: Pt[] = [...sol, ECHELLE_HAUT, ...lisser(pont, 2), ...deux.slice(2)];

const longueurs = (() => {
  const l = [0];
  for (let i = 1; i < sentier.length; i++) l.push(l[i - 1] + Math.hypot(sentier[i][0] - sentier[i - 1][0], sentier[i][1] - sentier[i - 1][1]));
  return l;
})();
const TOTAL = longueurs[longueurs.length - 1];
/** Fraction du sentier parcourue au point le plus proche de p. */
export function avance(p: Pt) {
  let k = 0, d = Infinity;
  sentier.forEach((q, i) => { const e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e < d) { d = e; k = i; } });
  return +(longueurs[k] / TOTAL).toFixed(4);
}
const pSur = (x: number) => avance([x, pontY(x)]);

/* ---------- Caméra ---------- */
/** Une caméra : centre, largeur visible, et (facultatif) hauteur minimale à garder visible. */
export type Cam = { c: [number, number]; w: number; h?: number };
/**
 * Une image clé. Outre la caméra : p (avancée sur le sentier), nuit, theatre (plans
 * décrochés), com (les profils bougent), rev (le monogramme), ann (les annotations
 * de la révélation), cage (la frise et les rideaux descendent des cintres),
 * rideau (0 ouvert, 1 fermé), foyer (où tombe la lumière quand il fait sombre).
 */
export type Cle = {
  at: number; d: Cam; m: Cam; p: number;
  theatre?: number; nuit?: number; rev?: number; com?: number; ann?: number; cage?: number; rideau?: number; foyer?: Pt;
};

/**
 * Cadre un sujet (x, y) de largeur w. Sur grand écran, le texte occupe la gauche
 * (ou la droite) : le sujet est décalé de l'autre côté et occupe les deux tiers libres.
 * Sur téléphone et tablette en portrait, le monde est un bandeau au-dessus du texte :
 * le sujet y est centré (wm = largeur visible).
 */
function cadre(x: number, y: number, w: number, cote: "g" | "d" = "g", wm = w * 0.66, hm?: number): { d: Cam; m: Cam } {
  const dx = cote === "g" ? -0.17 * w : 0.17 * w;
  return { d: { c: [x + dx, y], w }, m: { c: [x, y], w: wm, h: hm } };
}

const vue = { d: { c: [540, 612] as [number, number], w: 1560 }, m: { c: [642, 620] as [number, number], w: 880, h: 800 } };
// La caméra finale est ajustée au dessin et à la place disponible au redimensionnement.
const fin = { d: { c: [658, 600] as Pt, w: 1500 }, m: { c: [658, 600] as Pt, w: 864, h: 800 } };

const foyerFeu: Pt = [ST.feu[0], SOL - 3];
const camp = cadre(84, 931, 124, "g", 74), campNuit = cadre(92, 932, 104, "g", 62), porte = cadre(129, 933, 46, "g", 34);
const table = cadre(225, 933, 64, "g", 42, 33);
const chapiteau = cadre(526, 931, 74, "g", 50, 32);
const micro = cadre(567, 933, 44, "g", 28, 23);
chapiteau.d.h = 32;
micro.d.h = 23;
const scene = cadre(568, 866, 440, "d", 300, 190), echelle = cadre(612, 800, 300, "d", 220, 260);
const pontV = cadre(572, 706, 440, "g", 270, 230), visages = cadre(590, 530, 480, "g", 330, 280);
const servante: Pt = [588.5, PLATEAU - 5];
// Le voyageur s'arrête juste avant chaque étape, pour ne jamais cacher ce qu'il regarde.
export const halte = { camp: avance([44, SOL]), feu: avance([90, SOL]), table: avance([212, SOL]), chapiteau: avance([515.6, PLATEAU]), micro: avance([561.8, PLATEAU]), scene: avance([595, PLATEAU]) };

export const cameras: Record<string, Cle[]> = {
  paysage: [
    { at: 0, ...vue, p: 0 },
    { at: 0.45, ...vue, p: 0 },
  ],
  scoutisme: [
    { at: 0, ...camp, p: halte.camp, nuit: 0.25, foyer: foyerFeu },
    { at: 0.3, ...campNuit, p: halte.feu, nuit: 0.8, foyer: foyerFeu },
    { at: 0.6, ...porte, p: avance(ST.salut), nuit: 0.9, foyer: foyerFeu },
    { at: 0.8, ...porte, p: avance(ST.salut), nuit: 0.9, foyer: foyerFeu },
  ],
  organisations: [
    { at: 0, ...table, p: halte.table, nuit: 0.05, foyer: foyerFeu },
    { at: 0.6, ...table, p: halte.table, nuit: 0 },
  ],
  animation: [
    { at: 0, ...chapiteau, p: halte.chapiteau },
    { at: 0.6, ...chapiteau, p: halte.chapiteau },
  ],
  poesie: [
    { at: 0, ...micro, p: halte.micro, nuit: 0.4, foyer: [ST.micro[0] + 3, PLATEAU - 4] },
    { at: 0.6, ...micro, p: halte.micro, nuit: 0.45, foyer: [ST.micro[0] + 3, PLATEAU - 4] },
  ],
  theatre: [
    { at: 0, ...scene, p: halte.scene, nuit: 0.45, cage: 0, rideau: 1, foyer: servante },
    { at: 0.14, ...scene, p: halte.scene, nuit: 0.5, cage: 1, rideau: 1, foyer: servante },
    { at: 0.28, ...scene, p: halte.scene, nuit: 0.5, cage: 1, rideau: 0, foyer: servante },
    { at: 0.38, ...scene, p: halte.scene, nuit: 0.3, cage: 1, theatre: 1, foyer: servante },
    { at: 0.8, ...scene, p: halte.scene, nuit: 0.3, cage: 1, theatre: 1, foyer: servante },
    { at: 0.95, ...echelle, p: avance(ST.echelle), cage: 1, theatre: 0 },
  ],
  informatique: [
    { at: 0, ...pontV, p: avance(ECHELLE_HAUT) },
    { at: 0.65, ...pontV, p: pSur(690) },
  ],
  communication: [
    { at: 0, ...visages, p: pSur(700), com: 1 },
    { at: 0.65, ...visages, p: pSur(760), com: 1 },
  ],
  revelation: [
    { at: 0, ...fin, p: pSur(840), rev: 0 },
    { at: 0.3, ...fin, p: 1, rev: 1, ann: 1 },
    { at: 0.55, ...fin, p: 1, rev: 1, ann: 1 },
    { at: 0.88, ...fin, p: 1, rev: 1, ann: 0 },
    { at: 1, ...fin, p: 1, rev: 1, ann: 0 },
  ],
};
