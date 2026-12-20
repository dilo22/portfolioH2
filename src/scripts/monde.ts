/**
 * Caméra du monde de H² et interactions des chapitres.
 *
 * Le défilement pilote une caméra virtuelle (centre + largeur visible) entre des
 * images clés. Entre deux clés, la trajectoire suit le modèle de van Wijk et Nuij
 * (2003) : quand la distance est grande, la caméra recule avant d'avancer, ce qui
 * rend les zooms extrêmes lisibles. Tout est réversible : remonter, c'est rembobiner.
 */
import { dijkstra, type Graphe } from "../lib/graphe";
import type { Cle, Cam } from "../lib/monde/poi";

type Donnees = { cameras: Record<string, Cle[]>; graphe: Graphe; source: string; labels: Record<string, string> };

const racine = document.querySelector<HTMLElement>("[data-monde]");
const donneesEl = document.getElementById("donnees-monde");
if (racine && donneesEl) {
  const D: Donnees = JSON.parse(donneesEl.textContent || "{}");
  const vues = [...racine.querySelectorAll<SVGSVGElement>("svg.vue")];
  const planSvg = (n: number) => racine.querySelector<SVGSVGElement>(`.plan[data-plan="${n}"] svg`);
  const sections = [...document.querySelectorAll<HTMLElement>("[data-chapitre]")];
  const trace = racine.querySelector<SVGRectElement>("[data-trace]");
  const html = document.documentElement;

  /* ---------- trajectoire de van Wijk & Nuij ---------- */
  const RHO = Math.SQRT2;
  function interpZoom(a: Cam, b: Cam) {
    const [ux0, uy0] = a.c, w0 = a.w, [ux1, uy1] = b.c, w1 = b.w;
    const dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy;
    if (d2 < 1e-12) {
      const S = Math.log(w1 / w0) / RHO;
      return (t: number): Cam => ({ c: [ux0 + t * dx, uy0 + t * dy], w: w0 * Math.exp(RHO * t * S) });
    }
    const d1 = Math.sqrt(d2);
    const b0 = (w1 * w1 - w0 * w0 + RHO ** 4 * d2) / (2 * w0 * RHO ** 2 * d1);
    const b1 = (w1 * w1 - w0 * w0 - RHO ** 4 * d2) / (2 * w1 * RHO ** 2 * d1);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
    const S = (r1 - r0) / RHO;
    return (t: number): Cam => {
      const s = t * S, ch = Math.cosh(r0);
      const u = (w0 / (RHO ** 2 * d1)) * (ch * Math.tanh(RHO * s + r0) - Math.sinh(r0));
      return { c: [ux0 + u * dx, uy0 + u * dy], w: (w0 * ch) / Math.cosh(RHO * s + r0) };
    };
  }

  /* ---------- images clés positionnées dans la page ---------- */
  type Ancre = Cle & { y: number; interp?: (t: number) => Cam };
  let ancres: Ancre[] = [];
  let portrait = false;
  const reduit = () => html.dataset.mouvement === "reduit";
  function mesurer() {
    portrait = innerWidth / innerHeight < 0.85;
    ancres = [];
    for (const s of sections) {
      const cles = D.cameras[s.dataset.chapitre!] || [];
      const top = s.getBoundingClientRect().top + scrollY;
      for (const k of cles) ancres.push({ ...k, y: top + k.at * s.offsetHeight });
    }
    ancres.sort((a, b) => a.y - b.y);
    for (let i = 0; i < ancres.length - 1; i++) {
      ancres[i].interp = interpZoom(portrait ? ancres[i].m : ancres[i].d, portrait ? ancres[i + 1].m : ancres[i + 1].d);
    }
  }
  const lisse = (t: number) => t * t * (3 - 2 * t);
  const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const etape = (x: number, a: number, b: number) => clamp((x - a) / (b - a)); // a → b : 0 → 1

  let dernier = "";
  function rendre() {
    if (!ancres.length) return;
    const y = scrollY;
    let i = ancres.findIndex((a) => a.y > y) - 1;
    if (i < 0) i = ancres[0].y > y ? 0 : ancres.length - 1;
    const A = ancres[i], B = ancres[Math.min(i + 1, ancres.length - 1)];
    let t = A === B ? 0 : clamp((y - A.y) / (B.y - A.y));
    if (reduit()) t = t < 0.5 ? 0 : 1; // coupe franche, sans mouvement de caméra
    const te = lisse(t);
    const cam = A.interp && A !== B ? A.interp(te) : portrait ? A.m : A.d;
    const val = (k: "theatre" | "nuit" | "rev") => {
      const a = A[k] ?? 0, b = B[k] ?? 0;
      return a + (b - a) * te;
    };
    const ratio = innerWidth / innerHeight;
    const w = cam.w, h = w / ratio;
    const vb = (dx = 0, dy = 0) => `${(cam.c[0] - w / 2 + dx).toFixed(4)} ${(cam.c[1] - h / 2 + dy).toFixed(4)} ${w.toFixed(4)} ${h.toFixed(4)}`;
    const cle = vb();
    if (cle !== dernier) {
      dernier = cle;
      for (const v of vues) v.setAttribute("viewBox", cle);
      // légère parallaxe des plans lointains (jamais au moment de la révélation)
      const p = (1 - val("rev")) * clamp(w / 1000);
      planSvg(0)?.setAttribute("viewBox", vb((cam.c[0] - 600) * 0.08 * p, (cam.c[1] - 690) * 0.05 * p));
      planSvg(1)?.setAttribute("viewBox", vb((cam.c[0] - 600) * 0.04 * p, (cam.c[1] - 690) * 0.025 * p));
    }
    // niveaux de détail : chaque univers n'apparaît qu'à la bonne distance
    const st = racine.style;
    st.setProperty("--lod-toile", String(1 - etape(w, 80, 160)));
    st.setProperty("--g", String(1 - etape(w, 26, 60)));
    st.setProperty("--lod-goutte", String(1 - etape(w, 2.2, 6)));
    st.setProperty("--lod-noeud", String(1 - etape(w, 14, 30)));
    st.setProperty("--lod-carnet", String(1 - etape(w, 12, 22)));
    // les grands plans s'effacent quand la caméra entre dans un détail
    st.setProperty("--lod-loin", String(etape(w, 45, 140)));
    racine.classList.toggle("profond", w < 140);
    const nuit = val("nuit"), rev = val("rev");
    st.setProperty("--nuit", nuit.toFixed(3));
    st.setProperty("--rev", rev.toFixed(3));
    st.setProperty("--feu-x", String(((606 - (cam.c[0] - w / 2)) / w) * 100));
    st.setProperty("--feu-y", String(((941 - (cam.c[1] - h / 2)) / h) * 100));
    racine.classList.toggle("theatre", val("theatre") > 0.5 && !reduit());
    racine.classList.toggle("loin", w > 200);
    if (trace) trace.setAttribute("width", String(760 * etape(rev, 0.35, 1)));
    // chapitre courant (sommaire)
    const courant = sections.findLast((s) => s.getBoundingClientRect().top < innerHeight * 0.5);
    document.querySelectorAll<HTMLAnchorElement>("[data-sommaire] a").forEach((a) => {
      a.toggleAttribute("aria-current", a.hash === `#${courant?.id}`);
    });
  }
  let prevu = false;
  const planifier = () => { if (!prevu) { prevu = true; requestAnimationFrame(() => { prevu = false; rendre(); }); } };
  mesurer(); rendre();
  addEventListener("scroll", planifier, { passive: true });
  addEventListener("resize", () => { mesurer(); dernier = ""; planifier(); });
  addEventListener("load", () => { mesurer(); planifier(); });
  addEventListener("h2:mouvement", planifier);
  new ResizeObserver(() => { mesurer(); planifier(); }).observe(document.body);
  document.addEventListener("visibilitychange", () => racine.classList.toggle("pause", document.hidden));

  /* ---------- 1. Le plus court chemin ---------- */
  const sortie = document.querySelector<HTMLElement>("[data-chemin-sortie]");
  const g = racine.querySelector<SVGGElement>("[data-graphe]");
  function chemin(cible: string) {
    const ch = dijkstra(D.graphe, D.source, cible);
    g?.querySelectorAll<SVGElement>(".arete").forEach((e) => {
      const i = ch ? ch.ordre.indexOf(e.dataset.a!) : -1, j = ch ? ch.ordre.indexOf(e.dataset.b!) : -1;
      e.classList.toggle("active", i >= 0 && j >= 0 && Math.abs(i - j) === 1);
    });
    g?.querySelectorAll<SVGElement>(".sommet").forEach((n) => {
      n.classList.toggle("actif", !!ch && ch.ordre.includes(n.dataset.id!));
      n.classList.toggle("cible", n.dataset.id === cible);
    });
    if (!sortie) return;
    if (!ch) {
      sortie.innerHTML = `<strong>Aucun chemin.</strong> ${D.labels[cible]} ne partage aucune technologie ni aucun domaine avec les autres projets de cette toile. Je n'ai pas inventé de lien pour en fabriquer un.`;
      return;
    }
    const pas: string[] = [];
    for (let k = 1; k < ch.ordre.length; k++) {
      const a = ch.ordre[k - 1], b = ch.ordre[k];
      const e = D.graphe.aretes.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a))!;
      pas.push(`${D.labels[a]} → ${D.labels[b]} <span class="pas">(${e.communs.join(", ")} · ${e.poids})</span>`);
    }
    sortie.innerHTML = ch.ordre.length === 1
      ? `Départ et arrivée confondus : distance 0.`
      : `<strong>Distance ${String(ch.distance).replace(".", ",")}</strong> en ${ch.ordre.length - 1} pas.<br>${pas.join("<br>")}`;
  }
  document.querySelectorAll<HTMLInputElement>("input[name=destination]").forEach((r) => {
    r.addEventListener("change", () => r.checked && chemin(r.value));
    if (r.checked) chemin(r.value);
  });

  /* ---------- 2. Entre les lignes : la distance ---------- */
  const curseur = document.querySelector<HTMLInputElement>("[data-distance]");
  const interieur = racine.querySelector<SVGGElement>(".goutte .interieur");
  const voix = racine.querySelector<SVGPathElement>("[data-voix]");
  const zones = [...document.querySelectorAll<HTMLElement>("[data-zone]")];
  const libelle = document.querySelector<HTMLElement>("[data-distance-sortie]");
  function distance() {
    if (!curseur || !interieur) return;
    const cm = Number(curseur.value);
    const ecart = 30 + Math.log(cm / 15) / Math.log(600 / 15) * 760;
    interieur.style.setProperty("--ecart", ecart.toFixed(1));
    const z = cm < 45 ? "intime" : cm < 120 ? "personnelle" : cm < 360 ? "sociale" : "publique";
    zones.forEach((el) => (el.hidden = el.dataset.zone !== z));
    if (libelle) libelle.textContent = `${cm < 100 ? cm + " cm" : (cm / 100).toFixed(1).replace(".", ",") + " m"} — distance ${z}`;
    // le fil : un lien tendu de près, une onde dès que la voix doit porter
    const x0 = -ecart + 40, x1 = ecart - 38, y = -128;
    const amp = { intime: 0, personnelle: 8, sociale: 26, publique: 52 }[z];
    const n = Math.max(2, Math.round((x1 - x0) / 46));
    let d = `M${x0.toFixed(1)} ${y}`;
    for (let i = 1; i <= n; i++) {
      const xa = x0 + ((i - 0.5) / n) * (x1 - x0), xb = x0 + (i / n) * (x1 - x0);
      d += `Q${xa.toFixed(1)} ${(y + (i % 2 ? -amp : amp)).toFixed(1)} ${xb.toFixed(1)} ${y}`;
    }
    voix?.setAttribute("d", d);
    curseur.setAttribute("aria-valuetext", libelle?.textContent || "");
  }
  curseur?.addEventListener("input", distance);
  distance();

  /* ---------- 3. Scène / coulisses ---------- */
  const bascule = document.querySelector<HTMLButtonElement>("[data-coulisses]");
  bascule?.addEventListener("click", () => {
    const c = bascule.getAttribute("aria-pressed") !== "true";
    bascule.setAttribute("aria-pressed", String(c));
    bascule.querySelector("[data-libelle]")!.textContent = c ? "Revenir sur scène" : "Passer en coulisses";
    racine.classList.toggle("coulisses", c);
    document.querySelectorAll<HTMLElement>("[data-face]").forEach((el) => (el.hidden = (el.dataset.face === "coulisses") !== c));
  });

  /* ---------- 4 et 5. Objets du camp, gestes de la table ---------- */
  function onglets(selecteur: string, attr: string, cible?: Element | null, attrCible = attr) {
    const boutons = [...document.querySelectorAll<HTMLButtonElement>(selecteur)];
    boutons.forEach((b) => b.addEventListener("click", () => {
      boutons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const v = b.dataset[attr]!;
      document.querySelectorAll<HTMLElement>(`[data-${attr}-panneau]`).forEach((p) => (p.hidden = p.dataset[`${attr}Panneau`] !== v));
      cible?.setAttribute(`data-${attrCible}`, v);
    }));
  }
  onglets("[data-objet-btn]", "objet", racine, "eclaire");
  onglets("[data-geste]", "geste", racine.querySelector("[data-mains]"));
  // clic direct sur un objet du décor → même effet que le bouton correspondant
  racine.addEventListener("click", (e) => {
    const o = (e.target as Element).closest<SVGElement>("[data-objet]");
    if (o) document.querySelector<HTMLButtonElement>(`[data-objet-btn][data-objet="${o.dataset.objet}"]`)?.click();
  });
}
