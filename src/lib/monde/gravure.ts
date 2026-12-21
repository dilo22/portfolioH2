/**
 * Outils de gravure : tout le paysage de l'accueil est dessiné ici, en SVG,
 * de façon déterministe (graine fixe). Chaque famille de traits est regroupée
 * en un seul chemin pour que le navigateur dessine peu d'éléments.
 */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const f = (n: number, d = 1) => {
  const p = 10 ** d;
  return String(Math.round(n * p) / p);
};

export type Pt = [number, number];
export const ligne = (pts: Pt[], d = 1) => "M" + pts.map(([x, y]) => `${f(x, d)} ${f(y, d)}`).join("L");

/** Crête de montagne par déplacement du point milieu. */
export function crete(x0: number, x1: number, y: number, amp: number, r: () => number, niveaux = 7): Pt[] {
  let pts: Pt[] = [[x0, y], [x1, y]];
  let a = amp;
  for (let n = 0; n < niveaux; n++) {
    const nv: Pt[] = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      nv.push([(ax + bx) / 2 + (r() - 0.5) * a * 0.15, (ay + by) / 2 + (r() - 0.5) * a]);
      nv.push(pts[i]);
    }
    pts = nv;
    a *= 0.55;
  }
  return pts;
}

/** Hachures sous une crête : traits obliques plus serrés côté ombre. */
export function hachuresSous(pts: Pt[], r: () => number, longueur: number, pas: number, ombre = 0.5) {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const pente = (by - ay) / Math.max(0.001, bx - ax);
    const ombreux = pente > 0; // versant qui descend vers la droite : à l'ombre
    const p = ombreux ? pas * ombre : pas;
    for (let x = ax; x < bx; x += p * (0.7 + r() * 0.6)) {
      const y = ay + (x - ax) * pente;
      const l = longueur * (ombreux ? 1 : 0.45) * (0.5 + r());
      d += `M${f(x)} ${f(y + 0.6)}l${f(-l * 0.18)} ${f(l)}`;
    }
  }
  return d;
}

/** Conifère gravé : silhouette en étages + hachures du côté ombre. */
export function sapin(x: number, y: number, h: number, r: () => number) {
  const w = h * (0.26 + r() * 0.08);
  const etages = 4 + Math.floor(h / 14);
  let contour = `M${f(x)} ${f(y - h)}`;
  const droite: Pt[] = [], gauche: Pt[] = [];
  for (let i = 1; i <= etages; i++) {
    const t = i / etages;
    const yy = y - h + h * 0.86 * t;
    const ww = w * (0.25 + 0.75 * t) * (0.9 + r() * 0.2);
    droite.push([x + ww, yy], [x + ww * 0.45, yy - h * 0.04]);
    gauche.push([x - ww, yy], [x - ww * 0.45, yy - h * 0.04]);
  }
  for (const [px, py] of droite) contour += `L${f(px)} ${f(py)}`;
  contour += `L${f(x + w * 0.1)} ${f(y - h * 0.14)}L${f(x + w * 0.1)} ${f(y)}L${f(x - w * 0.1)} ${f(y)}L${f(x - w * 0.1)} ${f(y - h * 0.14)}`;
  for (const [px, py] of gauche.reverse()) contour += `L${f(px)} ${f(py)}`;
  contour += "Z";
  let hach = "";
  for (let yy = y - h * 0.85; yy < y - h * 0.16; yy += Math.max(0.9, h * 0.045)) {
    const t = (yy - (y - h)) / (h * 0.86);
    const ww = w * (0.25 + 0.75 * t) * 0.8;
    hach += `M${f(x + ww * 0.1)} ${f(yy)}l${f(ww * 0.75)} ${f(h * 0.02)}`;
  }
  return { contour, hach };
}

/** Feuillu (chêne, olivier) : houppier en festons. */
export function feuillu(x: number, y: number, h: number, r: () => number) {
  const rr = h * 0.36;
  const cy = y - h + rr;
  let c = "";
  const n = 9;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (1 + i / n) + (r() - 0.5) * 0.2;
    const px = x + Math.cos(a) * rr * (1 + r() * 0.15);
    const py = cy + Math.sin(a) * rr * 0.85;
    c += (i ? "A" + f(rr * 0.32) + " " + f(rr * 0.32) + " 0 0 1 " : "M") + f(px) + " " + f(py);
  }
  c += `Q${f(x + rr * 0.6)} ${f(cy + rr)} ${f(x)} ${f(cy + rr * 0.85)}Q${f(x - rr * 0.6)} ${f(cy + rr)} ${f(x - rr)} ${f(cy)}`;
  c += `M${f(x)} ${f(cy + rr * 0.6)}L${f(x - 0.4)} ${f(y)}M${f(x + 1)} ${f(cy + rr * 0.7)}L${f(x + 0.5)} ${f(y)}`;
  let hach = "";
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * (0.05 + 0.5 * r());
    hach += `M${f(x + Math.cos(a) * rr * 0.3)} ${f(cy + Math.sin(a) * rr * 0.3)}l${f(rr * 0.4)} ${f(rr * 0.12)}`;
  }
  return { contour: c, hach };
}

/** Nuage en festons, base plate, hachures horizontales dessous. */
export function nuage(x: number, y: number, w: number, r: () => number) {
  const n = 5 + Math.floor(r() * 4);
  let d = `M${f(x)} ${f(y)}`;
  let px = x;
  for (let i = 0; i < n; i++) {
    const nx = x + (w * (i + 1)) / n;
    const rad = (nx - px) * (0.55 + r() * 0.35) * (i === 0 || i === n - 1 ? 0.8 : 1.3);
    d += `A${f(rad)} ${f(rad)} 0 0 1 ${f(nx)} ${f(y - (i === n - 1 ? 0 : (r() - 0.5) * 2))}`;
    px = nx;
  }
  let hach = "";
  for (let k = 1; k <= 3; k++) hach += `M${f(x + w * 0.08 * k)} ${f(y + k * 1.6)}h${f(w * (0.8 - 0.18 * k))}`;
  return { d: d + `L${f(x)} ${f(y)}`, hach };
}

/** Ondes d'eau : traits courts et horizontaux. */
export function ondes(x0: number, x1: number, y0: number, y1: number, r: () => number, densite = 1) {
  let d = "";
  for (let y = y0; y < y1; y += 1.6 / densite) {
    let x = x0 + r() * 6;
    while (x < x1) {
      const l = 2 + r() * 9;
      d += `M${f(x)} ${f(y + (r() - 0.5) * 0.6)}h${f(l)}`;
      x += l + 1.5 + r() * 6;
    }
  }
  return d;
}

/** Strates rocheuses : lignes horizontales ondulées (seront découpées par les fûts). */
export function strates(x0: number, x1: number, y0: number, y1: number, r: () => number) {
  let d = "";
  for (let y = y0; y < y1; y += 2.4 + r() * 3.2) {
    let x = x0;
    d += `M${f(x)} ${f(y)}`;
    while (x < x1) {
      x += 6 + r() * 10;
      d += `L${f(x)} ${f(y + (r() - 0.5) * 2.4)}`;
    }
  }
  return d;
}

/** Hachures parallèles obliques dans un rectangle (ombre portée, découpée ensuite). */
export function hachuresRect(x0: number, y0: number, x1: number, y1: number, pas: number, angle = 1.1) {
  let d = "";
  const h = y1 - y0;
  for (let x = x0 - h / angle; x < x1; x += pas) d += `M${f(x)} ${f(y1)}l${f(h / angle)} ${f(-h)}`;
  return d;
}

/** Courbes de niveau autour d'un point (cartographie). */
export function niveaux(cx: number, cy: number, rx: number, ry: number, n: number, r: () => number) {
  let d = "";
  for (let k = 1; k <= n; k++) {
    const sx = (rx * k) / n, sy = (ry * k) / n;
    const pts: Pt[] = [];
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const j = 1 + (r() - 0.5) * 0.12;
      pts.push([cx + Math.cos(a) * sx * j, cy + Math.sin(a) * sy * j]);
    }
    pts[36] = pts[0];
    d += ligne(pts);
  }
  return d;
}

/* =========================================================================
   Outils de taille-douce : hachures dans une forme, courbes, cordes, tissus.
   Les vignettes des étapes sont vues de très près (jusqu'à 50 px par unité) :
   elles sont écrites avec deux décimales.
   ========================================================================= */

const rot = ([x, y]: Pt, a: number): Pt => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
export const tr = (pts: Pt[], dx: number, dy: number, sx = 1, sy = sx): Pt[] => pts.map(([x, y]) => [dx + x * sx, dy + y * sy]);
export const poly = (pts: Pt[], d = 2) => ligne(pts, d) + "Z";

/** Courbe lisse (Catmull-Rom → Bézier cubiques) passant par tous les points. */
export function courbe(pts: Pt[], ferme = false, d = 2): string {
  if (pts.length < 3) return ligne(pts, d) + (ferme ? "Z" : "");
  const n = pts.length;
  const P = ferme ? [pts[n - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[n - 1]];
  let s = `M${f(P[1][0], d)} ${f(P[1][1], d)}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    s += `C${f(p1[0] + (p2[0] - p0[0]) / 6, d)} ${f(p1[1] + (p2[1] - p0[1]) / 6, d)} ${f(p2[0] - (p3[0] - p1[0]) / 6, d)} ${f(p2[1] - (p3[1] - p1[1]) / 6, d)} ${f(p2[0], d)} ${f(p2[1], d)}`;
  }
  return ferme ? s + "Z" : s;
}

/** Échantillonne la même courbe (pour poser des torsades, des coutures, des plis). */
export function echantillons(pts: Pt[], parSegment = 10): Pt[] {
  const n = pts.length;
  if (n < 3) return pts;
  const P = [pts[0], ...pts, pts[n - 1]];
  const out: Pt[] = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let k = i === 1 ? 0 : 1; k <= parSegment; k++) {
      const t = k / parSegment, u = 1 - t;
      out.push([
        u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0],
        u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1],
      ]);
    }
  }
  return out;
}

/** Point à la fraction t (0–1) de la longueur d'une polyligne. */
export function surLigne(pts: Pt[], t: number): Pt {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const c = Math.max(0, Math.min(1, t)) * L[L.length - 1];
  let i = 1;
  while (i < L.length - 1 && L[i] < c) i++;
  const u = L[i] === L[i - 1] ? 0 : (c - L[i - 1]) / (L[i] - L[i - 1]);
  return [pts[i - 1][0] + u * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + u * (pts[i][1] - pts[i - 1][1])];
}

/**
 * Hachures parallèles découpées exactement dans un polygone (balayage).
 * angle en degrés (0 = horizontales), pas en unités du monde ;
 * dens(t) module l'écart de 0 à 1 à travers la forme : c'est le modelé de la taille-douce.
 */
export function hachuresDans(
  forme: Pt[], angle: number, pas: number,
  o: { r?: () => number; jitter?: number; retrait?: number; dens?: (t: number) => number; d?: number; de?: number; a?: number } = {},
): string {
  const { r, jitter = 0, retrait = 0, dens, d = 2, de = 0, a: jusque = 1 } = o;
  const a = (angle * Math.PI) / 180;
  const P = forme.map((p) => rot(p, -a));
  const ys = P.map((p) => p[1]);
  const y0 = Math.min(...ys), y1 = Math.max(...ys), H = y1 - y0 || 1;
  let s = "";
  for (let y = y0 + pas * 0.5; y < y1; ) {
    const t = (y - y0) / H;
    if (t >= de && t <= jusque) {
      const xs: number[] = [];
      for (let i = 0; i < P.length; i++) {
        const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length];
        if ((ay <= y && by > y) || (by <= y && ay > y)) xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
      }
      xs.sort((m, n) => m - n);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        let xa = xs[k] + retrait, xb = xs[k + 1] - retrait;
        if (r && jitter) { xa += r() * jitter; xb -= r() * jitter; }
        if (xb - xa < pas * 0.3) continue;
        const A = rot([xa, y], a), B = rot([xb, y], a);
        s += `M${f(A[0], d)} ${f(A[1], d)}L${f(B[0], d)} ${f(B[1], d)}`;
      }
    }
    y += pas * (dens ? Math.max(0.25, dens(t)) : 1) * (r ? 0.85 + r() * 0.3 : 1);
  }
  return s;
}

/** Pointillé (grain de la pierre, du sable, de la toile) : points tirés dans un polygone. */
export function pointsDans(forme: Pt[], n: number, r: () => number, d = 2): string {
  const xs = forme.map((p) => p[0]), ys = forme.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const dedans = (x: number, y: number) => {
    let c = false;
    for (let i = 0, j = forme.length - 1; i < forme.length; j = i++) {
      const [xi, yi] = forme[i], [xj, yj] = forme[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  let s = "", k = 0, essais = 0;
  while (k < n && essais++ < n * 20) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0);
    if (dedans(x, y)) { s += `M${f(x, d)} ${f(y, d)}h0.01`; k++; }
  }
  return s;
}

/** Décale une polyligne de part et d'autre : épaisseur e (constante ou fonction de t). */
export function ruban(c: Pt[], e: number | ((t: number) => number)) {
  const g: Pt[] = [], dr: Pt[] = [];
  c.forEach((p, i) => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    const w = (typeof e === "number" ? e : e(i / (c.length - 1))) / 2;
    g.push([p[0] + nx * w, p[1] + ny * w]);
    dr.push([p[0] - nx * w, p[1] - ny * w]);
  });
  return { g, d: dr, forme: [...g, ...dr.reverse()] as Pt[] };
}

/**
 * Corde commise : un ruban plein, ses deux bords, et les torsades obliques
 * (le « pas » du cordage), posées le long de l'âme c.
 */
export function corde(c: Pt[], e: number, d = 2) {
  const { g, d: dr } = ruban(c, e);
  const droite = [...dr].reverse();
  let tors = "";
  const L = [0];
  for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  const total = L[L.length - 1], pas = e * 0.95;
  for (let s = pas * 0.5; s < total - pas * 0.4; s += pas) {
    const i = L.findIndex((v) => v >= s), j = L.findIndex((v) => v >= Math.min(total, s + pas * 0.9));
    if (i < 0 || j < 0) continue;
    tors += `M${f(g[i][0], d)} ${f(g[i][1], d)}L${f(droite[j][0], d)} ${f(droite[j][1], d)}`;
  }
  return { forme: poly([...g, ...dr], d), bords: ligne(g, d) + ligne(droite, d), torsades: tors };
}

/** Lignes tirées d'une courbe à l'autre : fuseaux, plis de toile, modelé d'un cylindre. */
export function fuseau(c1: Pt[], c2: Pt[], n: number, de = 0, a = 1, d = 2): string {
  let s = "";
  for (let k = 0; k <= n; k++) {
    const t = de + ((a - de) * k) / n;
    const p = surLigne(c1, t), q = surLigne(c2, t);
    s += `M${f(p[0], d)} ${f(p[1], d)}L${f(q[0], d)} ${f(q[1], d)}`;
  }
  return s;
}

/** Fibres du bois dans un rectangle (planche, tréteau, pupitre) : lignes à peine ondulées, un nœud parfois. */
export function fibres(x: number, y: number, w: number, h: number, r: () => number, n = 4, d = 2): string {
  let s = "";
  for (let k = 1; k <= n; k++) {
    const yy = y + (h * k) / (n + 1);
    s += `M${f(x + r() * w * 0.08, d)} ${f(yy, d)}`;
    const seg = 3 + Math.floor(r() * 3);
    for (let i = 1; i <= seg; i++) s += `L${f(x + (w * i) / seg - (i === seg ? r() * w * 0.08 : 0), d)} ${f(yy + (r() - 0.5) * h * 0.12, d)}`;
  }
  if (r() < 0.5 && w > h * 2) {
    const cx = x + w * (0.3 + r() * 0.4), cy = y + h * 0.5, rx = Math.min(w * 0.06, h * 0.3);
    s += `M${f(cx - rx, d)} ${f(cy, d)}a${f(rx, d)} ${f(rx * 0.45, d)} 0 1 0 ${f(rx * 2, d)} 0a${f(rx, d)} ${f(rx * 0.45, d)} 0 1 0 ${f(-rx * 2, d)} 0`;
  }
  return s;
}

/** Contour festonné autour d'une ellipse (houppier, nuage, buisson). */
export function festons(cx: number, cy: number, rx: number, ryH: number, ryB: number, n: number, r: () => number, d = 2): string {
  let s = "";
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * Math.PI * 2;
    const haut = Math.sin(a) < 0;
    const j = 1 + (r() - 0.5) * 0.18;
    const px = cx + Math.cos(a) * rx * j, py = cy + Math.sin(a) * (haut ? ryH : ryB) * j;
    if (!i) { s = `M${f(px, d)} ${f(py, d)}`; continue; }
    const corde = (Math.PI * 2 * Math.max(rx, ryH)) / n;
    const rad = corde * (haut ? 0.62 : 0.8) * (0.9 + r() * 0.3);
    s += `A${f(rad, d)} ${f(rad, d)} 0 0 1 ${f(px, d)} ${f(py, d)}`;
  }
  return s + "Z";
}

type Trace = { contour: string; hach: string };

/** Pin parasol : tronc penché et nu, houppier plat en plusieurs nappes, ombre dessous. */
export function pinParasol(x: number, y: number, h: number, r: () => number): Trace {
  const pen = (r() - 0.5) * h * 0.3, hautT = y - h * 0.7, xt = x + pen;
  const e = h * 0.028;
  let contour = courbe([[x - e, y], [x - e * 0.8 + pen * 0.4, y - h * 0.35], [xt - e * 0.5, hautT]], false, 1)
    + `L${f(xt + e * 0.5)} ${f(hautT)}` + courbe([[xt + e * 0.5, hautT], [x + e * 0.8 + pen * 0.4, y - h * 0.35], [x + e, y]], false, 1).replace(/^M[^C]+/, "") + "Z";
  // deux charpentières
  contour += `M${f(xt)} ${f(hautT + h * 0.04)}l${f(-h * 0.14)} ${f(-h * 0.1)}M${f(xt)} ${f(hautT + h * 0.02)}l${f(h * 0.16)} ${f(-h * 0.09)}`;
  const w = h * (0.46 + r() * 0.12), cy = y - h * 0.84;
  const nappes = [[xt - w * 0.35, cy + h * 0.03, w * 0.55], [xt + w * 0.3, cy + h * 0.02, w * 0.6], [xt - w * 0.02, cy - h * 0.03, w * 0.75]];
  for (const [nx, ny, nw] of nappes) contour += festons(nx, ny, nw, h * 0.11, h * 0.05, 9, r, 1);
  let hach = "";
  for (let k = 0; k < 4; k++) {
    const yy = cy + h * 0.02 + k * h * 0.015;
    hach += `M${f(xt - w * 0.7 + k * w * 0.1)} ${f(yy)}h${f(w * (1.3 - k * 0.22))}`;
  }
  hach += `M${f(xt + e * 0.2)} ${f(hautT + h * 0.06)}L${f(x + e * 0.5)} ${f(y - h * 0.05)}`;
  return { contour, hach };
}

/** Cyprès : une flamme sombre, hachures verticales serrées du côté de l'ombre. */
export function cypres(x: number, y: number, h: number, r: () => number): Trace {
  const w = h * (0.11 + r() * 0.04);
  const droite: Pt[] = [], gauche: Pt[] = [];
  for (let i = 7; i >= 0; i--) {
    const t = i / 8, yy = y - h * 0.06 - t * h * 0.94;
    const larg = w * Math.sin(Math.PI * (0.22 + t * 0.78)) * (1.05 - t * 0.3) * (0.9 + r() * 0.2);
    droite.push([x + larg, yy]);
    gauche.unshift([x - larg * (0.9 + r() * 0.15), yy]);
  }
  const contour = courbe([[x, y - h], ...droite], false, 1)
    + `L${f(x + w * 0.12)} ${f(y - h * 0.05)}L${f(x + w * 0.12)} ${f(y)}L${f(x - w * 0.12)} ${f(y)}L${f(x - w * 0.12)} ${f(y - h * 0.05)}`
    + courbe([...gauche, [x, y - h]], false, 1).replace(/^M/, "L") + "Z";
  let hach = "";
  for (let k = 0; k < 5; k++) hach += `M${f(x + w * (0.05 + k * 0.15))} ${f(y - h * (0.12 + k * 0.03))}L${f(x + w * 0.02 * k)} ${f(y - h * (0.82 - k * 0.07))}`;
  return { contour, hach };
}

/** Olivier : tronc noueux à deux brins, houppier clair et irrégulier. */
export function olivier(x: number, y: number, h: number, r: () => number): Trace {
  const e = h * 0.05, ht = y - h * 0.38;
  let contour = courbe([[x - e * 1.3, y], [x - e * 0.4, y - h * 0.12], [x - e * 1.2, y - h * 0.26], [x - e * 0.6, ht]], false, 1)
    + `L${f(x + e * 0.8)} ${f(ht)}` + courbe([[x + e * 0.8, ht], [x + e * 0.2, y - h * 0.24], [x + e * 1.1, y - h * 0.1], [x + e * 1.4, y]], false, 1).replace(/^M[^C]+/, "") + "Z";
  contour += `M${f(x - e * 0.2)} ${f(y - h * 0.05)}q${f(e * 0.6)} ${f(-h * 0.12)} ${f(-e * 0.1)} ${f(-h * 0.28)}`;
  const w = h * 0.5;
  for (const [dx, dy, s] of [[-0.42, 0.04, 0.55], [0.4, 0.02, 0.6], [0, -0.1, 0.75]]) contour += festons(x + dx * w, y - h * 0.66 + dy * h, w * s, h * 0.2 * s + h * 0.06, h * 0.1, 11, r, 1);
  let hach = "";
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, rr = r() * w * 0.7;
    const px = x + Math.cos(a) * rr, py = y - h * 0.66 + Math.abs(Math.sin(a)) * h * 0.16;
    hach += `M${f(px)} ${f(py)}l${f(h * 0.05)} ${f(h * 0.012)}`;
  }
  return { contour, hach };
}

/** Buisson du maquis : un dôme bas, festonné, ombré en pied. */
export function buisson(x: number, y: number, w: number, r: () => number): Trace {
  const contour = festons(x, y - w * 0.18, w * 0.5, w * 0.32, w * 0.16, 8, r, 1);
  let hach = "";
  for (let k = 0; k < 3; k++) hach += `M${f(x - w * 0.3 + k * w * 0.06)} ${f(y - w * 0.07 + k * w * 0.03)}h${f(w * (0.55 - k * 0.12))}`;
  return { contour, hach };
}

/** Touffe d'herbe : des brins en éventail. */
export function touffe(x: number, y: number, h: number, r: () => number, n = 7, d = 2): string {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / (n - 1) - 0.5) * 1.6 + (r() - 0.5) * 0.3, l = h * (0.55 + r() * 0.45);
    const ex = x + Math.sin(a) * l, ey = y - Math.cos(a) * l;
    s += `M${f(x + (r() - 0.5) * h * 0.15, d)} ${f(y, d)}Q${f(x + Math.sin(a) * l * 0.3, d)} ${f(y - l * 0.6, d)} ${f(ex, d)} ${f(ey, d)}`;
  }
  return s;
}

/** Silhouette humaine minuscule (debout), hauteur h. */
export function silhouette(x: number, y: number, h: number, sens = 1) {
  const t = h / 10;
  return `M${f(x)} ${f(y - 9 * t)}a${f(t)} ${f(t)} 0 1 0 0.01 0Z` +
    `M${f(x - 1.1 * t)} ${f(y - 7.6 * t)}h${f(2.2 * t)}l${f(0.5 * t * sens)} ${f(3.6 * t)}h${f(-0.7 * t)}l${f(-0.2 * t)} ${f(4 * t)}h${f(-0.8 * t)}l-0.01 ${f(-2.4 * t)}l-0.01 ${f(2.4 * t)}h${f(-0.8 * t)}l${f(-0.2 * t)} ${f(-4 * t)}h${f(-0.7 * t)}Z`;
}
