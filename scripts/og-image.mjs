// Génère public/og.png (1200×630), public/apple-touch-icon.png, public/icon-512.png et public/favicon.ico.
// Usage : node scripts/og-image.mjs (nécessite Playwright + Chromium)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_PATH ?? "playwright")); }
const root = fileURLToPath(new URL("..", import.meta.url));
const src = readFileSync(root + "src/lib/logo.ts", "utf8");
const get = (n) => src.match(new RegExp(`export const ${n} = "([^"]+)"`))[1];
const [vb, liaison, hiba, hedil] = ["LOGO_VIEWBOX", "liaison", "hibaStem", "hedilStem"].map(get);
const font = (p) => "data:font/woff2;base64," + readFileSync(root + "node_modules/" + p).toString("base64");
// Selon la charte : logo monochrome, sans exception.
const logo = (c = "#000000", v = c) => `<svg viewBox="${vb}"><path fill="${c}" d="${hiba}"/><path fill="${c}" d="${hedil}"/><path fill="${v}" d="${liaison}"/></svg>`;
const og = `<html><head><style>
@font-face{font-family:B;src:url(${font("@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2")})}
@font-face{font-family:B;font-style:italic;src:url(${font("@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2")})}
@font-face{font-family:M;src:url(${font("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2")})}
body{margin:0;width:1200px;height:630px;background:#F1EFE6;color:#171717;display:grid;grid-template-columns:520px 1fr;align-items:center;font-family:B}
.l{padding:60px 0 60px 70px}.l svg{width:100%}
.t{padding:0 70px 0 40px}
.k{font-family:M;font-size:20px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:28px}
h1{font-weight:400;font-size:86px;line-height:.95;margin:0 0 28px;letter-spacing:-.02em}h1 span{color:#D93824}
p{font-size:30px;margin:0;line-height:1.2}.eq{font-size:52px;margin-bottom:14px}.eq sup{font-size:.55em}
.b{position:absolute;left:0;right:0;bottom:0;height:14px;background:#171717}
</style></head><body><div class="l">${logo()}</div><div class="t"><div class="k">H² — portfolio</div><h1>Hedil HIBA</h1><p class="eq">H<sup>2</sup> <span style="color:#C1301D">≠</span> H + H</p><p>Je ne suis pas la somme de mes expériences</p><p><i style="color:#C1301D">Je suis le produit de leurs rencontres</i></p></div><div class="b"></div></body></html>`;
const icon = (s) => `<html><body style="margin:0;width:${s}px;height:${s}px;background:#F1EFE6;display:grid;place-items:center"><div style="width:${s * 0.72}px">${logo()}</div></body></html>`;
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
