/**
 * Caméra du monde de H² et interactions des chapitres.
 *
 * Le défilement fixe une caméra cible (centre + largeur visible) entre des images clés.
 * Entre deux clés, la trajectoire suit le modèle de van Wijk et Nuij (2003) : quand la
 * distance est grande, la caméra recule avant d'avancer. La caméra réelle rejoint sa
 * cible avec un amortissement (en échelle logarithmique pour le zoom), ce qui lisse
 * les à-coups de la molette. Tout est réversible : remonter, c'est rembobiner.
 */
import { dijkstra, type Graphe } from "../lib/graphe";
import type { Cle, Cam } from "../lib/monde/poi";

type Pt = [number, number];
type Donnees = {
  cameras: Record<string, Cle[]>; graphe: Graphe; source: string; labels: Record<string, string>;
  halte: { table: number; chapiteau: number; micro: number; scene: number };
  logo: { x: number; y: number; w: number; h: number };
  sentier: Pt[]; feu: Pt; bouches: { a: Pt; b: Pt }; pente: number;
};

const racine = document.querySelector<HTMLElement>("[data-monde]");
const donneesEl = document.getElementById("donnees-monde");
if (racine && donneesEl) {
  const D: Donnees = JSON.parse(donneesEl.textContent || "{}");
  const vues = [...racine.querySelectorAll<SVGSVGElement>("svg.vue")];
  const planSvg = (n: number) => racine.querySelector<SVGSVGElement>(`.plan[data-plan="${n}"] svg`);
  const sections = [...document.querySelectorAll<HTMLElement>("[data-chapitre]")];
  const trace = racine.querySelector<SVGRectElement>("[data-trace]");
  const sentierEl = racine.querySelector<SVGPathElement>("[data-sentier]");
  const marcheur = racine.querySelector<SVGGElement>("[data-marcheur]");
  const foulard = marcheur?.querySelector<SVGGElement>("[data-foulard]");
  const nez = marcheur?.querySelector<SVGGElement>("[data-nez]");
  const fedora = marcheur?.querySelector<SVGGElement>("[data-fedora]");
  const recit = document.querySelector<HTMLElement>(".recit")!;
  const entete = document.querySelector<HTMLElement>(".site-header")!;
  const fin = recit.querySelector<HTMLElement>(".fin")!;
  const html = document.documentElement;
  const reduit = () => html.dataset.mouvement === "reduit" || matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- le sentier : longueurs cumulées ---------- */
  const S = D.sentier;
  const L = [0];
  for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
  const TOTAL = L[L.length - 1];
  function parcours(p: number) {
    const cible = Math.max(0, Math.min(1, p)) * TOTAL;
    let i = 1;
    while (i < L.length - 1 && L[i] < cible) i++;
    const t = L[i] === L[i - 1] ? 0 : (cible - L[i - 1]) / (L[i] - L[i - 1]);
    const pt: Pt = [S[i - 1][0] + t * (S[i][0] - S[i - 1][0]), S[i - 1][1] + t * (S[i][1] - S[i - 1][1])];
    let d = "M" + S.slice(0, i).map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L");
    d += `L${pt[0].toFixed(2)} ${pt[1].toFixed(2)}`;
    return { d, pt };
  }

  /* ---------- trajectoire de van Wijk & Nuij ---------- */
  const RHO = Math.SQRT2;
  function interpZoom(a: Cam, b: Cam) {
    const [ux0, uy0] = a.c, w0 = a.w, [ux1, uy1] = b.c, w1 = b.w;
    const dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy;
    if (d2 < 1e-6) {
      return (t: number): Cam => ({ c: [ux0 + t * dx, uy0 + t * dy], w: w0 * Math.pow(w1 / w0, t) });
    }
    const d1 = Math.sqrt(d2);
    const b0 = (w1 * w1 - w0 * w0 + RHO ** 4 * d2) / (2 * w0 * RHO ** 2 * d1);
    const b1 = (w1 * w1 - w0 * w0 - RHO ** 4 * d2) / (2 * w1 * RHO ** 2 * d1);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
    const Sv = (r1 - r0) / RHO;
    return (t: number): Cam => {
      const s = t * Sv, ch = Math.cosh(r0);
      const u = (w0 / (RHO ** 2 * d1)) * (ch * Math.tanh(RHO * s + r0) - Math.sinh(r0));
      return { c: [ux0 + u * dx, uy0 + u * dy], w: (w0 * ch) / Math.cosh(RHO * s + r0) };
    };
  }

  /* ---------- images clés positionnées dans la page ---------- */
  // Les grandeurs interpolées d'une clé à l'autre ; une grandeur absente vaut sa valeur par défaut.
  const VARS = ["p", "theatre", "nuit", "rev", "com", "ann", "cage", "rideau"] as const;
  type Var = (typeof VARS)[number];
  const DEFAUT: Partial<Record<Var, number>> = {};
  type Ancre = Cle & { y: number; interp?: (t: number) => Cam };
  let ancres: Ancre[] = [];
  let portrait = false;
  // Téléphone, tablette en portrait : le monde devient un bandeau au-dessus du texte.
  const bandeau = matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1100px)");
  const boite = () => ({ w: racine!.clientWidth || innerWidth, h: racine!.clientHeight || innerHeight });
  let origineLecture = 0;
  let finParcours = 0;
  let hauteurLogo = 1;
  const logoFinal = racine.querySelector<SVGSVGElement>(".logo-final")!;
  function mesurer() {
    const barre = entete.offsetHeight;
    recit.parentElement!.style.setProperty("--barre", barre + "px");
    const { w, h } = boite();
    portrait = bandeau.matches;
    const haut = barre + (portrait ? racine!.offsetHeight : 0);
    origineLecture = recit.getBoundingClientRect().top + scrollY - haut;
    finParcours = origineLecture + recit.offsetHeight - (portrait ? 0 : h);
    // Le logo tient dans la colonne libre, sous la barre et au-dessus du sommaire.
    const gauche = portrait ? 0 : fin.getBoundingClientRect().right;
    const reserve = portrait ? 0 : 48;
    const logo = D.logo;
    hauteurLogo = Math.max(1, h - reserve);
    logoFinal.style.transformOrigin = `${(w + gauche) / 2}px ${hauteurLogo}px`;
    const echelle = Math.min((w - gauche) * .86 / logo.w, hauteurLogo * .88 / logo.h);
    const finale: Cam = {
      c: [logo.x + logo.w / 2 - gauche / (2 * echelle), logo.y + logo.h / 2 + reserve / (2 * echelle)],
      w: w / echelle,
    };
    ancres = [];
    for (const s of sections) {
      const id = s.dataset.chapitre!;
      const cles = D.cameras[id] || [];
      let debut = s.getBoundingClientRect().top + scrollY - haut;
      let longueur = s.offsetHeight;
      if (id === "revelation") {
        // Toutes les clés doivent se jouer avant que le pied libère la scène sticky.
        const disponible = longueur - (portrait ? innerHeight - haut : h);
        const avance = Math.max(0, disponible) * .45;
        debut -= avance;
        longueur = Math.max(1, disponible + avance);
      }
      for (const k of cles) {
        const cadre = id === "revelation" ? { d: finale, m: finale } : {};
        ancres.push({ ...k, ...cadre, y: Math.max(0, debut + k.at * longueur) });
      }
    }
    ancres.sort((a, b) => a.y - b.y);
    for (let i = 0; i < ancres.length - 1; i++) {
      ancres[i].interp = interpZoom(portrait ? ancres[i].m : ancres[i].d, portrait ? ancres[i + 1].m : ancres[i + 1].d);
    }
  }
  const lisse = (t: number) => t * t * (3 - 2 * t);
  const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const etape = (x: number, a: number, b: number) => clamp((x - a) / (b - a));

  // Le masque suit le bord inférieur du bandeau, sans amortissement de la caméra.
  function masquer() {
    if (portrait) recit.style.setProperty("--lisiere", Math.max(0, scrollY - origineLecture) + "px");
    // À la sortie, le logo reste entier dans l'espace qui sépare le menu du pied.
    const repli = clamp((scrollY - finParcours) / hauteurLogo);
    logoFinal.style.transform = repli ? `scale(${1 - repli})` : "";
  }

  // Les seuils sont des distances sur le sentier. Aucun état de direction ni minuterie.
  function habiller(p: number) {
    const { table, chapiteau, micro, scene } = D.halte;
    const arrivee = (de: number, a: number, fraction: number) => lisse(etape(p, a - (a - de) * fraction, a));
    const clown = arrivee(table, chapiteau, .12);
    const poete = arrivee(chapiteau, micro, .36);
    const chapeau = poete * (1 - lisse(etape(p, micro, micro + .45 * (scene - micro))));
    const rouge = clown * (1 - poete);
    foulard?.setAttribute("opacity", String(1 - clown));
    nez?.setAttribute("opacity", String(rouge));
    fedora?.setAttribute("opacity", String(chapeau));
    const rebond = reduit() ? 1 : 1 + .17 * Math.sin(Math.PI * rouge);
    nez?.setAttribute("transform", `translate(.78 -6.45) scale(${rebond})`);
    fedora?.setAttribute("transform", `translate(.3 ${-6.77 - (1 - chapeau) * .64}) rotate(${7 + (1 - chapeau) * 12})`);
  }

  type Etat = { c: Pt; w: number; foyer: Pt } & Record<Var, number>;
  // Mise au point (développement seulement) : ?cam=x,y,w&nuit=0.8… fige la caméra pour inspecter une vignette.
  const reglage = import.meta.env.DEV ? new URLSearchParams(location.search) : null;
  const camFixe = reglage?.get("cam")?.split(",").map(Number);
  function cible(): Etat | null {
    if (camFixe && camFixe.length === 3) {
      const e = { c: [camFixe[0], camFixe[1]] as Pt, w: camFixe[2], foyer: D.feu } as Etat;
      for (const k of VARS) e[k] = Number(reglage!.get(k) ?? DEFAUT[k] ?? 0);
      return e;
    }
    if (!ancres.length) return null;
    const y = scrollY;
    let i = ancres.findIndex((a) => a.y > y) - 1;
    if (i < 0) i = ancres[0].y > y ? 0 : ancres.length - 1;
    const A = ancres[i], B = ancres[Math.min(i + 1, ancres.length - 1)];
    let t = A === B ? 0 : clamp((y - A.y) / (B.y - A.y));
    if (reduit()) t = t < 0.5 ? 0 : 1; // coupe franche, sans mouvement de caméra
    const te = lisse(t);
    const cam = A.interp && A !== B ? A.interp(te) : portrait ? A.m : A.d;
    // une hauteur minimale à garder (bandeaux larges des tablettes) : on élargit le cadre si besoin
    const ha = (portrait ? A.m : A.d).h ?? 0, hb = (portrait ? B.m : B.d).h ?? 0, { w: bw, h: bh } = boite();
    const hMin = ha + (hb - ha) * te;
    const e = { c: [cam.c[0], cam.c[1]] as Pt, w: Math.max(cam.w, hMin * (bw / bh)), foyer: (te < 0.5 ? A.foyer ?? B.foyer : B.foyer ?? A.foyer) ?? D.feu } as Etat;
    for (const k of VARS) { const a = A[k] ?? DEFAUT[k] ?? 0, b = B[k] ?? DEFAUT[k] ?? 0; e[k] = a + (b - a) * te; }
    return e;
  }

  let E: Etat | null = null; // état affiché
  let dernier = "", dernierP = -1, dernierCle = "";
  function afficher(e: Etat) {
    const { w: bw, h: bh } = boite();
    const ratio = bw / bh;
    const w = e.w, h = w / ratio;
    const vb = (dx = 0, dy = 0) => `${(e.c[0] - w / 2 + dx).toFixed(3)} ${(e.c[1] - h / 2 + dy).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}`;
    const cle = vb();
    if (cle !== dernier) {
      dernier = cle;
      for (const v of vues) v.setAttribute("viewBox", cle);
      const par = (1 - e.rev) * clamp(w / 1000);
      planSvg(0)?.setAttribute("viewBox", vb((e.c[0] - 600) * 0.08 * par, (e.c[1] - 690) * 0.05 * par));
      planSvg(1)?.setAttribute("viewBox", vb((e.c[0] - 600) * 0.04 * par, (e.c[1] - 690) * 0.025 * par));
    }
    const st = racine!.style;
    // niveaux de détail : de près, les hachures lointaines deviendraient des rayures
    st.setProperty("--lod-loin", etape(w, 45, 140).toFixed(3));
    st.setProperty("--lod-1", etape(w, 90, 420).toFixed(3));
    // les médaillons de détail n'ont de sens que de près
    st.setProperty("--notes", (1 - etape(w, 170, 340)).toFixed(3));
    racine!.classList.toggle("profond", w < 140);
    for (const k of ["nuit", "rev", "com", "ann", "cage", "rideau", "theatre"] as const) st.setProperty(`--${k}`, e[k].toFixed(3));
    st.setProperty("--feu-x", (((e.foyer[0] - (e.c[0] - w / 2)) / w) * 100).toFixed(2));
    st.setProperty("--feu-y", (((e.foyer[1] - (e.c[1] - h / 2)) / h) * 100).toFixed(2));
    racine!.classList.toggle("theatre", e.theatre > 0.5 && !reduit());
    if (trace) trace.setAttribute("width", String(760 * etape(e.rev, 0.3, 0.95)));
    if (Math.abs(e.p - dernierP) > 1e-5 || cle !== dernierCle) {
      dernierP = e.p; dernierCle = cle;
      habiller(e.p);
      const { d, pt } = parcours(e.p);
      sentierEl?.setAttribute("d", d);
      // le marcheur garde l'échelle des personnages de près (7 unités), et grandit un peu de loin pour rester visible
      const k = Math.min(2.4, Math.max(1, w / 140));
      marcheur?.setAttribute("transform", `translate(${pt[0].toFixed(2)} ${pt[1].toFixed(2)}) scale(${k.toFixed(3)})`);
    }
    if (marcheur) marcheur.style.opacity = String(1 - e.rev);
  }

  /* ---------- amortissement ---------- */
  let anim = 0, t0 = 0;
  function boucle(t: number) {
    const c = cible();
    if (!c) { anim = 0; return; }
    if (!E || reduit()) E = c;
    else {
      const dt = Math.min(0.1, (t - (t0 || t)) / 1000);
      const k = 1 - Math.exp(-dt / 0.14);
      const lw = Math.log(E.w) + (Math.log(c.w) - Math.log(E.w)) * k;
      const n = { c: [E.c[0] + (c.c[0] - E.c[0]) * k, E.c[1] + (c.c[1] - E.c[1]) * k] as Pt, w: Math.exp(lw), foyer: [E.foyer[0] + (c.foyer[0] - E.foyer[0]) * k, E.foyer[1] + (c.foyer[1] - E.foyer[1]) * k] as Pt } as Etat;
      let proche = Math.abs(Math.log(c.w / E.w)) < 1e-4 && Math.hypot(c.c[0] - E.c[0], c.c[1] - E.c[1]) < E.w * 1e-4;
      for (const v of VARS) { n[v] = v === "theatre" ? c[v] : E[v] + (c[v] - E[v]) * k; if (Math.abs(c[v] - E[v]) > 1e-3) proche = false; }
      E = proche ? c : n;
    }
    t0 = t;
    afficher(E);
    if (E === c) { anim = 0; t0 = 0; return; }
    anim = requestAnimationFrame(boucle);
  }
  const planifier = () => { if (!anim) anim = requestAnimationFrame(boucle); };

  mesurer(); masquer(); E = cible(); if (E) afficher(E);
  addEventListener("scroll", () => { masquer(); planifier(); }, { passive: true });
  addEventListener("resize", () => { mesurer(); masquer(); dernier = ""; E = cible(); planifier(); });
  addEventListener("load", () => { mesurer(); planifier(); });
  addEventListener("h2:mouvement", planifier);
  const taille = new ResizeObserver(() => { mesurer(); masquer(); dernier = ""; planifier(); });
  taille.observe(entete);
  taille.observe(recit);
  taille.observe(racine);
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", planifier);
  document.addEventListener("visibilitychange", () => racine.classList.toggle("pause", document.hidden));

  // chapitre courant (sommaire)
  const sommaire = () => {
    const courant = sections.findLast((s) => s.getBoundingClientRect().top < innerHeight * 0.5);
    document.querySelectorAll<HTMLAnchorElement>("[data-sommaire] a").forEach((a) => {
      if (a.hash === `#${courant?.id}`) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };
  addEventListener("scroll", sommaire, { passive: true }); sommaire();

  /* ---------- Le plus court chemin ---------- */
  const sortie = document.querySelector<HTMLElement>("[data-chemin-sortie]");
  const g = racine.querySelector<SVGGElement>("[data-graphe]");
  function chemin(cibleId: string) {
    const ch = dijkstra(D.graphe, D.source, cibleId);
    // les arêtes du chemin se tracent l'une après l'autre, dans le sens du parcours
    const aretes = [...(g?.querySelectorAll<SVGElement>(".arete") ?? [])];
    aretes.forEach((e) => e.classList.remove("active"));
    void g?.getBoundingClientRect();
    aretes.forEach((e) => {
      const i = ch ? ch.ordre.indexOf(e.dataset.a!) : -1, j = ch ? ch.ordre.indexOf(e.dataset.b!) : -1;
      if (!(i >= 0 && j >= 0 && Math.abs(i - j) === 1)) return;
      e.style.setProperty("--k", String(Math.min(i, j)));
      e.style.setProperty("--dir", j > i ? "1" : "-1");
      e.classList.add("active");
    });
    g?.querySelectorAll<SVGElement>(".sommet").forEach((n) => {
      n.classList.toggle("actif", !!ch && ch.ordre.includes(n.dataset.id!));
      n.classList.toggle("cible", n.dataset.id === cibleId);
    });
    if (!sortie) return;
    if (!ch) {
      sortie.innerHTML = `<strong>Aucun chemin.</strong> ${D.labels[cibleId]} ne partage aucune technologie ni aucun domaine avec les autres projets. Je n'ai pas inventé de lien pour en fabriquer un.`;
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

  /* ---------- Entre les lignes : la distance ---------- */
  const curseur = document.querySelector<HTMLInputElement>("[data-distance]");
  const voix = racine.querySelector<SVGPathElement>("[data-voix]");
  const cote = racine.querySelector<SVGPathElement>("[data-cote]");
  const coteTxt = racine.querySelector<SVGTextElement>("[data-cote-texte]");
  const zones = [...document.querySelectorAll<HTMLElement>(".zones [data-zone]")];
  const metres = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
  const libelle = document.querySelector<HTMLElement>("[data-distance-sortie]");
  // La tête glisse jusqu'à sa nouvelle place (amortie), la voix et la cote la suivent.
  let dxVu = 0, dxCible = 0, animDx = 0;
  function dessinerVoix(dx: number, z: string) {
    racine!.style.setProperty("--dx", dx.toFixed(2));
    const [ax, ay] = D.bouches.a, [bx0, by0] = D.bouches.b;
    const x0 = ax + 4, y0 = ay, x1 = bx0 + dx - 4, y1 = by0 + dx * D.pente;
    const amp = ({ intime: 0, personnelle: 2, sociale: 5, publique: 10 } as Record<string, number>)[z] ?? 2;
    const n = Math.max(2, Math.round((x1 - x0) / 18));
    let d = `M${x0.toFixed(1)} ${y0.toFixed(1)}`;
    for (let i = 1; i <= n; i++) {
      const ta = (i - 0.5) / n, tb = i / n;
      d += `Q${(x0 + ta * (x1 - x0)).toFixed(1)} ${(y0 + ta * (y1 - y0) + (i % 2 ? -amp : amp)).toFixed(1)} ${(x0 + tb * (x1 - x0)).toFixed(1)} ${(y0 + tb * (y1 - y0)).toFixed(1)}`;
    }
    voix?.setAttribute("d", d);
    cote?.setAttribute("d", `M${ax} 606H${(bx0 + dx).toFixed(1)}`);
    if (coteTxt) coteTxt.setAttribute("x", ((ax + bx0 + dx) / 2).toFixed(1));
  }
  let zone = "personnelle";
  function glisser() {
    dxVu += (dxCible - dxVu) * 0.16;
    if (Math.abs(dxCible - dxVu) < 0.05 || reduit()) dxVu = dxCible;
    dessinerVoix(dxVu, zone);
    animDx = dxVu === dxCible ? 0 : requestAnimationFrame(glisser);
  }
  function distance() {
    if (!curseur) return;
    const cm = Number(curseur.value);
    // la tête du fût droit glisse le long de la liaison ; à 80 cm, le logo est exact
    dxCible = clamp(66 * Math.log(cm / 80), -110, 132);
    zone = cm < 45 ? "intime" : cm < 120 ? "personnelle" : cm < 360 ? "sociale" : "publique";
    zones.forEach((el) => (el.hidden = el.dataset.zone !== zone));
    racine!.dataset.zone = zone;
    document.querySelector("[data-hall]")?.setAttribute("data-zone", zone);
    const txt = `${cm < 100 ? cm + " cm" : metres.format(cm / 100) + " m"} — distance ${zone}`;
    if (libelle) libelle.textContent = txt;
    curseur.setAttribute("aria-valuetext", txt);
    if (coteTxt) coteTxt.textContent = `distance ${zone}`;
    if (!animDx) animDx = requestAnimationFrame(glisser);
  }
  curseur?.addEventListener("input", distance);
  distance();

  /* ---------- Scène / coulisses ---------- */
  const bascule = document.querySelector<HTMLButtonElement>("[data-coulisses]");
  bascule?.addEventListener("click", () => {
    const c = bascule.getAttribute("aria-pressed") !== "true";
    bascule.setAttribute("aria-pressed", String(c));
    bascule.querySelector("[data-libelle]")!.textContent = c ? "Revenir sur scène" : "Passer en coulisses";
    racine.classList.toggle("coulisses", c);
    document.querySelectorAll<HTMLElement>("[data-face]").forEach((el) => (el.hidden = (el.dataset.face === "coulisses") !== c));
  });

  /* ---------- Objets du camp, gestes de la table ---------- */
  function onglets(selecteur: string, attr: string, cibleEl?: Element | null, attrCible = attr) {
    const boutons = [...document.querySelectorAll<HTMLButtonElement>(selecteur)];
    boutons.forEach((b) => b.addEventListener("click", () => {
      boutons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const v = b.dataset[attr]!;
      document.querySelectorAll<HTMLElement>(`[data-${attr}-panneau]`).forEach((p) => (p.hidden = p.dataset[`${attr}Panneau`] !== v));
      cibleEl?.setAttribute(`data-${attrCible}`, v);
    }));
  }
  onglets("[data-objet-btn]", "objet", racine, "eclaire");
  onglets("button[data-geste]", "geste", racine.querySelector("[data-mains]"));
}
