// Audit d'accessibilité automatisé (axe-core, règles WCAG 2.x A/AA) sur toutes les pages.
// Prérequis : `npm run build && npm run preview` dans un autre terminal.
// Usage : npm run check:a11y [-- http://localhost:4321]
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { pages } from "./pages.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH ?? "playwright");
const base = process.argv[2] ?? "http://localhost:4321";
const axe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const b = await chromium.launch();
let total = 0;
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  for (const path of pages) {
    const p = await b.newPage({ viewport: vp, reducedMotion: "reduce" });
    const response = await p.goto(base + path);
    if (!response.ok()) throw new Error(`${path} — HTTP ${response.status()}`);
    await p.evaluate(() => document.fonts.ready);
    await p.addScriptTag({ content: axe });
    const r = await p.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
    for (const v of r.violations) {
      total++;
      console.log(`[${vp.width}] ${path} — ${v.id} (${v.impact}) : ${v.help}`);
      for (const n of v.nodes.slice(0, 3)) console.log("    ", n.target.join(" "), n.failureSummary?.split("\n")[1] ?? "");
    }
    await p.close();
  }
}
await b.close();
console.log(`${pages.length} pages × 2 largeurs. ` + (total ? `${total} problème(s)` : "Aucune violation détectée."));
process.exit(total ? 1 : 0);
