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
export const PLATEAU = 936; // plancher de la scène, entre les deux fûts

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
  depart: [26, SOL] as Pt,
  noeud: [60, 939] as Pt, // sur le hauban de la tente
  tente: [80, SOL] as Pt,
  feu: [104, SOL] as Pt,
  salut: [132, SOL] as Pt, // poteau gravé du salut scout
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
  ST.depart, ST.noeud, [70, SOL], ST.tente, ST.feu, ST.salut, [180, SOL + 1], ST.table,
  [270, SOL + 3], [330, SOL + 5], [400, SOL + 5], [470, SOL + 4], [502, SOL - 2],
  [512, PLATEAU], ST.chapiteau, ST.micro, ST.chaise, ST.echelle,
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
export type Cam = { c: [number, number]; w: number };
export type Cle = { at: number; d: Cam; m: Cam; p: number; theatre?: number; nuit?: number; rev?: number; com?: number };

/**
 * Cadre un sujet (x, y) de largeur w. Sur grand écran, le texte occupe la gauche
 * (ou la droite) : le sujet est décalé de l'autre côté. Sur téléphone, le texte
 * arrive par le bas : le sujet monte dans le tiers supérieur.
 */
function cadre(x: number, y: number, w: number, cote: "g" | "d" = "g", wm = w * 0.62): { d: Cam; m: Cam } {
  const dx = cote === "g" ? -0.17 * w : 0.17 * w;
  return { d: { c: [x + dx, y], w }, m: { c: [x, y + 0.24 * wm * 2.16], w: wm } };
}

const vue = { d: { c: [540, 612] as [number, number], w: 1560 }, m: { c: [560, 700] as [number, number], w: 1080 } };
const fin = { d: { c: [470, 572] as [number, number], w: 1640 }, m: { c: [658, 1010] as [number, number], w: 920 } };

const camp = cadre(92, 926, 150), noeud = cadre(62, 936, 34, "g", 26), salut = cadre(122, 926, 74, "g", 52);
const table = cadre(226, 934, 70), chapiteau = cadre(528, 922, 66), micro = cadre(568, 924, 48);
const scene = cadre(565, 792, 580, "d", 420), pontV = cadre(650, 680, 600, "g", 420), visages = cadre(600, 505, 470, "g", 330);

export const cameras: Record<string, Cle[]> = {
  paysage: [
    { at: 0, ...vue, p: 0 },
    { at: 0.5, ...vue, p: 0 },
  ],
  scoutisme: [
    { at: 0, ...camp, p: avance(ST.noeud), nuit: 0.3 },
    { at: 0.3, ...noeud, p: avance(ST.noeud), nuit: 0.75 },
    { at: 0.6, ...salut, p: avance(ST.salut), nuit: 0.9 },
    { at: 0.8, ...salut, p: avance(ST.salut), nuit: 0.9 },
  ],
  organisations: [
    { at: 0, ...table, p: avance(ST.table), nuit: 0.1 },
    { at: 0.6, ...table, p: avance(ST.table), nuit: 0 },
  ],
  animation: [
    { at: 0, ...chapiteau, p: avance(ST.chapiteau) },
    { at: 0.6, ...chapiteau, p: avance(ST.chapiteau) },
  ],
  poesie: [
    { at: 0, ...micro, p: avance(ST.micro) },
    { at: 0.6, ...micro, p: avance(ST.micro) },
  ],
  theatre: [
    { at: 0, ...scene, p: avance(ST.chaise), theatre: 0 },
    { at: 0.18, ...scene, p: avance(ST.chaise), theatre: 1 },
    { at: 0.78, ...scene, p: avance(ST.chaise), theatre: 1 },
    { at: 0.95, ...scene, p: avance(ST.echelle), theatre: 0 },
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
    { at: 0, d: { c: [600, 600], w: 1100 }, m: { c: [640, 700], w: 760 }, p: pSur(840), rev: 0 },
    { at: 0.4, ...fin, p: 1, rev: 1 },
    { at: 1, ...fin, p: 1, rev: 1 },
  ],
};
