/**
 * Graphe des projets de développement et algorithme de Dijkstra.
 *
 * Sommets : les projets. Arêtes : uniquement de vrais points communs
 * (technologie ou étiquette identique, sans tenir compte de la casse).
 * Poids : 12 ÷ (nombre de points communs), arrondi à 1 décimale.
 *   1 point commun → 12 · 2 → 6 · 3 → 4 · 4 → 3 …
 * Plus deux projets ont en commun, plus le pas entre eux est court.
 * Aucune arête n'est ajoutée à la main : un projet sans point commun reste isolé.
 *
 * E. W. Dijkstra, « A note on two problems in connexion with graphs »,
 * Numerische Mathematik 1, 1959, p. 269-271.
 */
export type Sommet = { id: string; label: string; attributs: string[] };
export type Arete = { a: string; b: string; communs: string[]; poids: number };
export type Graphe = { sommets: Sommet[]; aretes: Arete[] };

const norm = (s: string) => s.trim().toLowerCase();

export function construireGraphe(sommets: Sommet[]): Graphe {
  const aretes: Arete[] = [];
  for (let i = 0; i < sommets.length; i++) {
    for (let j = i + 1; j < sommets.length; j++) {
      const A = new Map(sommets[i].attributs.map((x) => [norm(x), x]));
      const communs = [...new Set(sommets[j].attributs.map(norm))].filter((x) => A.has(x)).map((x) => A.get(x)!);
      if (communs.length) aretes.push({ a: sommets[i].id, b: sommets[j].id, communs, poids: Math.round((12 / communs.length) * 10) / 10 });
    }
  }
  return { sommets, aretes };
}

export type Chemin = { ordre: string[]; distance: number } | null;

/** Dijkstra classique (file de priorité naïve : 15 sommets suffisent largement). */
export function dijkstra(g: Graphe, source: string, cible: string): Chemin {
  const dist = new Map<string, number>(g.sommets.map((s) => [s.id, Infinity]));
  const prec = new Map<string, string>();
  const vus = new Set<string>();
  dist.set(source, 0);
  const voisins = (id: string) =>
    g.aretes.filter((e) => e.a === id || e.b === id).map((e) => ({ v: e.a === id ? e.b : e.a, w: e.poids }));
  while (vus.size < g.sommets.length) {
    let u: string | null = null;
    for (const [k, d] of dist) if (!vus.has(k) && d < Infinity && (u === null || d < dist.get(u)!)) u = k;
    if (u === null) break;
    if (u === cible) break;
    vus.add(u);
    for (const { v, w } of voisins(u)) {
      const nd = dist.get(u)! + w;
      if (nd < dist.get(v)!) { dist.set(v, nd); prec.set(v, u); }
    }
  }
  if (dist.get(cible) === Infinity) return null;
  const ordre = [cible];
  while (ordre[0] !== source) ordre.unshift(prec.get(ordre[0])!);
  return { ordre, distance: Math.round(dist.get(cible)! * 10) / 10 };
}

/** Disposition déterministe (ressorts) — calculée au build, jamais au hasard. */
export function disposer(g: Graphe, largeur: number, hauteur: number, iterations = 600, ressort = 0.62, gravite = 0.012) {
  const n = g.sommets.length;
  const pos = new Map(g.sommets.map((s, i) => {
    const a = (i / n) * Math.PI * 2;
    return [s.id, { x: largeur / 2 + Math.cos(a) * largeur * 0.32, y: hauteur / 2 + Math.sin(a) * hauteur * 0.32 }];
  }));
  const k = Math.sqrt((largeur * hauteur) / n) * ressort;
  for (let it = 0; it < iterations; it++) {
    const t = (1 - it / iterations) * largeur * 0.04;
    const d = new Map(g.sommets.map((s) => [s.id, { x: 0, y: 0 }]));
    for (const a of g.sommets) for (const b of g.sommets) {
      if (a === b) continue;
      const pa = pos.get(a.id)!, pb = pos.get(b.id)!;
      const dx = pa.x - pb.x, dy = pa.y - pb.y, l = Math.max(0.01, Math.hypot(dx, dy));
      const f = (k * k) / l;
      d.get(a.id)!.x += (dx / l) * f; d.get(a.id)!.y += (dy / l) * f;
    }
    for (const e of g.aretes) {
      const pa = pos.get(e.a)!, pb = pos.get(e.b)!;
      const dx = pa.x - pb.x, dy = pa.y - pb.y, l = Math.max(0.01, Math.hypot(dx, dy));
      const f = ((l * l) / k) * (e.communs.length / 3);
      d.get(e.a)!.x -= (dx / l) * f; d.get(e.a)!.y -= (dy / l) * f;
      d.get(e.b)!.x += (dx / l) * f; d.get(e.b)!.y += (dy / l) * f;
    }
    for (const s of g.sommets) {
      const p = pos.get(s.id)!, v = d.get(s.id)!, l = Math.max(0.01, Math.hypot(v.x, v.y));
      p.x += (v.x / l) * Math.min(l, t); p.y += (v.y / l) * Math.min(l, t);
      // gravité douce vers le centre (garde les sommets isolés dans le cadre)
      p.x += (largeur / 2 - p.x) * gravite; p.y += (hauteur / 2 - p.y) * gravite;
      p.x = Math.min(largeur * 0.94, Math.max(largeur * 0.06, p.x));
      p.y = Math.min(hauteur * 0.92, Math.max(hauteur * 0.08, p.y));
    }
  }
  return pos;
}
