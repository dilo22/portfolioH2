// Génère public/h2.svg (sprite), public/favicon.svg à partir de src/lib/logo.ts.
// Usage : node scripts/logo-assets.mjs
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync(new URL("../src/lib/logo.ts", import.meta.url), "utf8");
const get = (n) => src.match(new RegExp(`export const ${n} = "([^"]+)"`))[1];
const [liaison, hiba, hedil] = ["liaison", "hibaStem", "hedilStem"].map(get);
const all = `<path d="${hiba}"/><path d="${hedil}"/><path d="${liaison}"/>`;
writeFileSync(new URL("../public/h2.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg"><symbol id="h2" viewBox="0 0 604 566">${all}</symbol></svg>`);
// Favicon : logo encre sur carré ivoire, lisible sur onglets clairs comme sombres.
writeFileSync(new URL("../public/favicon.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -60 684 684"><rect x="-40" y="-60" width="684" height="684" rx="96" fill="#F1EFE6"/><g fill="#171717"><path d="${hiba}"/><path d="${hedil}"/></g><path fill="#D93824" d="${liaison}"/></svg>`);
console.log("ok");
