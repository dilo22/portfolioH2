// Génère cv/CV-HIBA-Hedil-master-CIMPN.pdf (A4, une page) et sa source HTML.
// Usage : NODE_PATH=$(npm root -g) PLAYWRIGHT_PATH=$(npm root -g)/playwright node scripts/cv-master.mjs
// Identité : charte H² — logo noir, Cormorant Garamond (titres) + Inter (texte), rouge réservé aux repères.
// Contenu : CV existant (public/cv/CV-Hedil-HIBA.pdf) + informations fournies par HIBA Hedil. Rien d'inventé.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");

const root = new URL("..", import.meta.url).pathname;
const src = readFileSync(root + "src/lib/logo.ts", "utf8");
const get = (n) => src.match(new RegExp(`export const ${n} = "([^"]+)"`))[1];
const font = (p) => "data:font/woff2;base64," + readFileSync(root + "node_modules/" + p).toString("base64");
const logo = `<svg viewBox="${get("LOGO_VIEWBOX")}" aria-hidden="true"><path d="${get("hibaStem")}"/><path d="${get("hedilStem")}"/><path d="${get("liaison")}"/></svg>`;

const entree = (titre, lieu, date, lignes = []) => `
  <div class="e"><p class="e-t"><b>${titre}</b>${lieu ? ` <span class="lieu">· ${lieu}</span>` : ""}<span class="date">${date}</span></p>
  ${lignes.map((l) => `<p class="e-l">${l}</p>`).join("")}</div>`;

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>CV — HIBA Hedil — Master CIMPN</title><style>
@font-face{font-family:"Cormorant";font-weight:500;src:url(${font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2")})}
@font-face{font-family:"Cormorant";font-weight:600;src:url(${font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2")})}
@font-face{font-family:"Cormorant";font-weight:500;font-style:italic;src:url(${font("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2")})}
@font-face{font-family:"Inter";font-weight:100 900;src:url(${font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")})}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-variant-numeric:lining-nums;font-family:Inter,Arial,sans-serif;font-size:8.6pt;line-height:1.38;color:#000;background:#fff}
.page{width:210mm;height:297mm;padding:13mm 14mm 11mm;display:flex;flex-direction:column}
p{margin:0}
header{display:grid;grid-template-columns:20mm 1fr auto;gap:6mm;align-items:center;padding-bottom:5mm;border-bottom:1.2pt solid #000}
header svg{width:20mm;height:auto;fill:#000;display:block}
.nom{font-family:Cormorant,serif;font-weight:500;font-size:25pt;letter-spacing:.24em;line-height:1}
.sous{font-size:7.4pt;letter-spacing:.28em;text-transform:uppercase;margin-top:2.2mm}
.cible{font-family:Cormorant,serif;font-style:italic;font-size:12.5pt;margin-top:1.6mm}
.contact{text-align:right;font-size:7.8pt;line-height:1.6}
.accroche{font-family:Cormorant,serif;font-size:11.6pt;line-height:1.28;margin:4.2mm 0 4mm;padding-left:4mm;border-left:2pt solid #D93824}
.g{display:grid;grid-template-columns:1fr 57mm;gap:7mm;flex:1}
h2{font-family:Inter;font-size:7pt;font-weight:600;letter-spacing:.22em;text-transform:uppercase;margin:0 0 2mm;padding-bottom:1mm;border-bottom:.5pt solid #000;display:flex;gap:2mm;align-items:baseline}
h2 i{font-style:normal;color:#D93824;font-weight:500}
section{margin-bottom:4.4mm}
.e{margin-bottom:2.7mm}
.e-t{display:flex;gap:1.5mm;align-items:baseline;font-size:8.7pt}
.e-t b{font-weight:600}
.lieu{color:#3e3b36}
.date{margin-left:auto;white-space:nowrap;font-size:7.6pt;color:#3e3b36;padding-left:2mm}
.e-l{padding-left:3mm;position:relative;margin-top:.5mm;color:#1c1c1c}
.e-l::before{content:"";position:absolute;left:0;top:.62em;width:1.6mm;height:.5pt;background:#000}
aside .bloc p{margin-bottom:1.4mm}
aside b{font-weight:600}
.k{display:block;font-size:7pt;letter-spacing:.12em;text-transform:uppercase;color:#3e3b36;margin-bottom:.3mm}
.tampon{border:1pt solid #D93824;color:#B32A18;padding:2mm 2.5mm;transform:rotate(-1.5deg);margin:1mm 0 3.5mm;font-family:Cormorant,serif;font-size:10.5pt;line-height:1.15}
.tampon span{display:block;font-family:Inter;font-size:6.6pt;letter-spacing:.16em;text-transform:uppercase;margin-bottom:.6mm}
footer{display:flex;justify-content:space-between;align-items:end;border-top:.5pt solid #000;padding-top:2.6mm;margin-top:1mm}
.sl{font-family:Cormorant,serif;font-size:10.5pt;line-height:1.2}
.sl .eq{font-size:13pt;font-weight:600}
.sl .eq sup{font-size:.55em}
.sl em{color:#B32A18}
.port{font-size:7.4pt;text-align:right;color:#3e3b36}
</style></head><body><div class="page">
<header>
  ${logo}
  <div>
    <p class="nom">HIBA HEDIL</p>
    <p class="sous">Portfolio · Projets numériques et communication</p>
    <p class="cible">Candidature au master CIMPN — Ingémédia, Université de Toulon</p>
  </div>
  <div class="contact">Toulon<br>07 67 83 61 87<br>hibahedil8@gmail.com<br>dilo.homes · github.com/dilo22</div>
</header>

<p class="accroche">Diplômé d'une licence d'informatique et étudiant en L3 Information-Communication à Ingémédia, je dirige une équipe de six étudiants sur un projet d'inclusion numérique à Toulon. Je souhaite rejoindre le master CIMPN pour approfondir le pilotage de projets web et la conception de services adaptés aux publics.</p>

<div class="g"><main>
<section><h2><i>01</i> Projets numériques</h2>
${entree("Projet ON / Direction de projet", "Com'Osé · Ingémédia", "2026 – en cours", [
  "Coordination des contributions en rédaction, communication, graphisme et audiovisuel d'une équipe de six étudiants.",
  "Conception d'un dispositif d'inclusion numérique pour la métropole de Toulon : don de matériel, ateliers de proximité, tutoriels.",
  "Trois sites en ligne : labalise.info, on.labalise.info et un outil de gestion. Première soutenance le 11 décembre 2026 : l'idée est validée.",
])}
${entree("H² / Identité et portfolio", "projet personnel", "2026", [
  "Logo, charte graphique de 16 pages et site portfolio conçus, dessinés et développés seul (Astro, accessibilité testée).",
])}
${entree("AirFind / Développement web", "Node.js · PostgreSQL", "", [
  "Application pour enregistrer les objets trouvés en aéroport, les rechercher et suivre leur statut.",
])}
${entree("MiaouMarket / Boutique en ligne", "Shopify", "Nov. 2026", [
  "Création et lancement d'une boutique ; arrêtée faute de budget pour la publicité.",
])}
</section>

<section><h2><i>02</i> Expériences professionnelles</h2>
${entree("Agent de service, CDI", "Safe Bag · Aéroport Nice-Côte d'Azur", "Depuis 2022", [
  "Accueil et assistance des voyageurs, gestion de la consigne et des objets trouvés, emballage des bagages.",
])}
${entree("Animateur radio régional", "Rimel TV", "2019", [
  "Micro-trottoir : aller à la rencontre des passants et les interviewer.",
])}
${entree("Assistant photographe", "Lenz Prod · Bizerte, Tunisie", "2019", [
  "Retouche photo, montage vidéo, préparation des fichiers clients.",
])}
${entree("Animateur événementiel indépendant", "Bizerte, Tunisie", "2018 – 2020", [
  "Harouj &amp; Marouj : anniversaires et événements privés, jeux adaptés à l'âge des enfants, en lien avec les familles.",
  "Contrats avec des jardins d'enfants ; clown et animateur à l'espace familial ZIZOU.",
])}
</section>

<section><h2><i>03</i> Formation</h2>
${entree("L3 Information-Communication", "Ingémédia · Université de Toulon", "Depuis 2026")}
${entree("Licence Informatique", "Université de Toulon", "Obtenue en 2026")}
${entree("BAFA, formation générale", "IMSAT · La Garde", "2022")}
${entree("Baccalauréat, section informatique", "", "2020")}
</section>
</main>

<aside>
<section class="bloc"><h2><i>04</i> Engagements</h2>
<p><b>Guide scout</b> · Scouts Tunisiens<br><span class="k">2008 – 2020</span>Membre, puis guide en 2017. Encadrement de jeunes, organisation de camps ; trésorier d'un campement : budget, achats, bilan des dépenses.</p>
<p><b>Solidarité étudiante</b><br><span class="k">Depuis 2023</span>Responsable des groupes de distribution de repas de La Garde et de Toulon.</p>
<p><b>Scène</b><br>Pièces avec la maison de jeunesse ; monologue au club de théâtre de la fac (8 octobre 2026).</p>
</section>
<div class="tampon"><span>21 mars 2018</span>Meilleure poésie de ma ville, compétition scolaire</div>

<section class="bloc"><h2><i>05</i> Compétences</h2>
<p><span class="k">Gestion de projet</span>Coordination d'équipe, budget, organisation d'événements.</p>
<p><span class="k">Communication</span>Prise de parole, animation de groupes, interview, écriture.</p>
<p><span class="k">Création visuelle</span>Illustrator, Photoshop, Premiere Pro ; initiations à Photoshop animées.</p>
<p><span class="k">Développement</span>Python, C/C++, SQL, HTML, CSS, JavaScript, TypeScript, React, GitHub, GitLab.</p>
</section>

<section class="bloc"><h2><i>06</i> Langues</h2>
<p>Arabe (langue maternelle) · français et anglais (courants) · espagnol (notions)</p>
</section>
</aside></div>

<footer>
  <div class="sl"><p class="eq">H<sup>2</sup> ≠ H + H</p><p>Je ne suis pas la somme de mes expériences. <em>Je suis le produit de leurs rencontres.</em></p></div>
  <p class="port">Scoutisme, animation, scène,<br>informatique, communication.</p>
</footer>
</div></body></html>`;

mkdirSync(root + "cv", { recursive: true });
writeFileSync(root + "cv/cv-master-cimpn.html", html);
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(html, { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
const h = await p.evaluate(() => document.querySelector(".page").scrollHeight);
await p.pdf({ path: root + "cv/CV-HIBA-Hedil-master-CIMPN.pdf", format: "A4", printBackground: true, preferCSSPageSize: true });
await p.setViewportSize({ width: 794, height: 1123 });
await p.screenshot({ path: root + "cv/apercu.png", fullPage: false });
await b.close();
console.log("hauteur contenu (px)", h, "/ 1123");
