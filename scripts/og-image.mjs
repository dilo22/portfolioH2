// Génère public/og.png (1200×630), public/apple-touch-icon.png, public/icon-512.png et public/favicon.ico.
// Usage : node scripts/og-image.mjs (nécessite Playwright + Chromium)
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_PATH ?? "playwright")); }
const root = new URL("..", import.meta.url).pathname;
const src = readFileSync(root + "src/lib/logo.ts", "utf8");
const get = (n) => src.match(new RegExp(`export const ${n} = "([^"]+)"`))[1];
const [liaison, hiba, hedil] = ["liaison", "hibaStem", "hedilStem"].map(get);
const font = (p) => "data:font/woff2;base64," + readFileSync(root + "node_modules/" + p).toString("base64");
const logo = (c = "#2A44A0", v = "#F23590") => `<svg viewBox="0 0 604 566"><path fill="${c}" d="${hiba}"/><path fill="${c}" d="${hedil}"/><path fill="${v}" d="${liaison}"/></svg>`;
const og = `<html><head><style>
@font-face{font-family:B;font-weight:100 900;font-stretch:50% 150%;src:url(${font("@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2")})}
@font-face{font-family:M;font-weight:200 800;src:url(${font("@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2")})}
body{margin:0;width:1200px;height:630px;background:#FBFAF6;color:#2A44A0;display:grid;grid-template-columns:520px 1fr;align-items:center;font-family:B}
.l{padding:60px 0 60px 70px}.l svg{width:100%}
.t{padding:0 70px 0 40px}
.k{font-family:B;font-weight:700;font-stretch:78%;font-size:22px;letter-spacing:.04em;text-transform:uppercase;margin-bottom:28px}
h1{font-weight:780;font-stretch:112%;font-size:70px;line-height:.95;margin:0 0 28px;letter-spacing:-.025em;text-shadow:3px 3px 0 #F23590}h1 span{color:#F23590}
p{font-family:M;font-size:30px;margin:0;line-height:1.2}
.b{position:absolute;left:0;right:0;bottom:0;height:14px;background:#2A44A0}
</style></head><body><div class="l">${logo()}</div><div class="t"><div class="k">H² — HIBA Hedil</div><h1>La créativité à la puissance <span>H</span>.</h1><p>Je ne suis pas une somme de compétences. Je suis leur multiplication.</p></div><div class="b"></div></body></html>`;
const icon = (s) => `<html><body style="margin:0;width:${s}px;height:${s}px;background:#FBFAF6;display:grid;place-items:center"><div style="width:${s * 0.72}px">${logo()}</div></body></html>`;
const b = await chromium.launch();
const shot = async (html, w, h, out) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(html, { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: root + "public/" + out });
  await p.close();
};
await shot(og, 1200, 630, "og.png");
await shot(icon(180), 180, 180, "apple-touch-icon.png");
await shot(icon(512), 512, 512, "icon-512.png");
await shot(icon(32), 32, 32, "favicon-32.png");
await b.close();
// favicon.ico : conteneur ICO embarquant le PNG 32×32
const png = readFileSync(root + "public/favicon-32.png");
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
writeFileSync(root + "public/favicon.ico", Buffer.concat([head, png]));
console.log("ok");
