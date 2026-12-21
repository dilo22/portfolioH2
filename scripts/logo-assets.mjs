// Génère public/h2.svg (sprite) et public/favicon.svg à partir de src/lib/logo.ts.
// Usage : node scripts/logo-assets.mjs
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync(new URL("../src/lib/logo.ts", import.meta.url), "utf8");
const get = (n) => src.match(new RegExp(`export const ${n} = "([^"]+)"`))[1];
const [vb, liaison, hiba, hedil] = ["LOGO_VIEWBOX", "liaison", "hibaStem", "hedilStem"].map(get);
const [x, y, w, h] = vb.split(" ").map(Number);
writeFileSync(new URL("../public/h2.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg"><symbol id="h2" viewBox="${vb}"><path d="${hiba}"/><path d="${hedil}"/><path class="liaison" d="${liaison}"/></symbol></svg>`);
// Favicon : carré ivoire, logo noir (la charte : noir et blanc, sans exception).
const c = Math.max(w, h) * 1.12, cx = x + w / 2, cy = y + h / 2;
writeFileSync(new URL("../public/favicon.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(cx - c / 2).toFixed(0)} ${(cy - c / 2).toFixed(0)} ${c.toFixed(0)} ${c.toFixed(0)}"><rect x="${(cx - c / 2).toFixed(0)}" y="${(cy - c / 2).toFixed(0)}" width="${c.toFixed(0)}" height="${c.toFixed(0)}" rx="${(c * 0.14).toFixed(0)}" fill="#F1EFE6"/><g fill="#000000"><path d="${hiba}"/><path d="${hedil}"/><path d="${liaison}"/></g></svg>`);
console.log("ok");
