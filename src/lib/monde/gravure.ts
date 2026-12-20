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

/** Silhouette humaine minuscule (debout), hauteur h. */
export function silhouette(x: number, y: number, h: number, sens = 1) {
  const t = h / 10;
  return `M${f(x)} ${f(y - 9 * t)}a${f(t)} ${f(t)} 0 1 0 0.01 0Z` +
    `M${f(x - 1.1 * t)} ${f(y - 7.6 * t)}h${f(2.2 * t)}l${f(0.5 * t * sens)} ${f(3.6 * t)}h${f(-0.7 * t)}l${f(-0.2 * t)} ${f(4 * t)}h${f(-0.8 * t)}l-0.01 ${f(-2.4 * t)}l-0.01 ${f(2.4 * t)}h${f(-0.8 * t)}l${f(-0.2 * t)} ${f(-4 * t)}h${f(-0.7 * t)}Z`;
}
