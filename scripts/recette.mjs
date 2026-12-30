// Usage après build et preview : npm run check:site -- http://localhost:4321 [webkit]
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { pages, redirects } from "./pages.mjs";

const require = createRequire(import.meta.url);
const { chromium, webkit } = require(process.env.PLAYWRIGHT_PATH ?? "playwright");
const base = new URL(process.argv[2] ?? "http://localhost:4321").origin;
const engine = process.argv[3] === "webkit" ? webkit : chromium;
const browser = await engine.launch();
const errors = [];
const anchors = new Map();
const links = [];
const screens = [[1440, 900], [1171, 830], [844, 390], [768, 1024], [390, 844], [320, 568]];

try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", (e) => errors.push(`${page.url()} — ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`${page.url()} — ${m.text()}`); });
  page.on("response", (r) => { if (r.status() >= 400) errors.push(`${r.url()} — HTTP ${r.status()}`); });

  for (const route of pages) {
    await page.goto(base + route);
    const data = await page.evaluate(() => ({
      ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
      urls: [...document.querySelectorAll("a[href], use[href], link[href], img[src], script[src], [srcset]")]
        .flatMap((e) => [
          e.getAttribute("href"), e.getAttribute("src"),
          ...(e.getAttribute("srcset") ?? "").split(",").map((s) => s.trim().split(" ")[0]),
        ])
        .filter(Boolean).map((s) => new URL(s, location.href))
        .filter((u) => u.origin === location.origin)
        .map((u) => u.pathname + u.hash),
    }));
    anchors.set(route, new Set(data.ids));
    if (anchors.get(route).size !== data.ids.length) errors.push(`${route} — id en double`);
    for (const url of data.urls) links.push([route, url]);

    for (const [width, height] of screens) {
      await page.setViewportSize({ width, height });
      const overflow = await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        await document.fonts.ready;
        await new Promise(requestAnimationFrame);
        const root = document.documentElement;
        return root.scrollWidth - root.clientWidth;
      });
      if (overflow > 0) errors.push(`${route} à ${width} px — débordement de ${overflow} px`);
    }
  }

  for (const [from, url] of links) {
    const [target, id] = url.split("#");
    if (anchors.has(target)) {
      if (id && !anchors.get(target).has(decodeURIComponent(id))) errors.push(`${from} → ${url}`);
    } else if (!redirects.includes(target) && (target.endsWith("/") || !existsSync("dist" + decodeURIComponent(target)))) {
      errors.push(`${from} → ${url}`);
    }
  }

  for (const route of redirects) {
    await page.goto(base + route);
    await page.waitForURL((u) => u.pathname !== route && u.pathname.startsWith("/laboratoire/"));
    const { pathname, hash } = new URL(page.url());
    if (!anchors.has(pathname) || (hash && !anchors.get(pathname).has(hash.slice(1)))) errors.push(`${route} → ${page.url()}`);
  }
  console.log(`${engine.name()} — ${pages.length} pages × ${screens.length} formats, ${links.length} liens et ressources, ${redirects.length} redirections.`);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "/laboratoire/");
  const cards = page.locator(".carte[data-id]:visible");
  const count = await cards.count();
  assert.ok(count > 1);
  await page.fill("[data-recherche]", "DiloPass");
  assert.equal(await cards.count(), 1);
  assert.equal(await cards.getAttribute("data-id"), "dilopass");
  assert.equal(await page.locator(".sommet:not(.eteint)").count(), 1);
  assert.equal(await page.locator("#carte").getAttribute("hidden"), null);
  await page.fill("[data-recherche]", "");
  assert.equal(await cards.count(), count);
  const category = page.locator("[data-filtre]").first();
  await category.uncheck();
  assert.equal(await page.locator(`.carte[data-cat="${await category.inputValue()}"]:visible`).count(), 0);
  await category.check();
  assert.equal(await cards.count(), count);

  await page.click("[data-carte-btn]");
  await page.click('#carte a[href="/#communication"]');
  await page.waitForURL(base + "/#communication");
  await page.locator("[data-distance]").press("Home");
  assert.equal(await page.locator(".zones [data-zone]:visible").getAttribute("data-zone"), "intime");
  await page.locator("[data-distance]").press("End");
  assert.equal(await page.locator(".zones [data-zone]:visible").getAttribute("data-zone"), "publique");
  assert.equal(await page.locator("[data-hall]").getAttribute("hidden"), null);
  await page.locator("[data-distance]").press("ArrowLeft");
  assert.match(await page.locator("[data-distance]").getAttribute("aria-valuetext"), /^5,95 m/);

  await page.goto(base + "/laboratoire/graphisme/");
  const first = page.locator("[data-galerie] a").first();
  await first.click();
  await page.keyboard.press("ArrowRight");
  assert.match(await page.locator("[data-vis-compte]").innerText(), /^2 \//);
  await page.keyboard.press("Escape");
  await page.locator("[data-vis]").waitFor({ state: "hidden" });
  assert.ok(await first.evaluate((a) => document.activeElement === a));

  const sansJS = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  await sansJS.goto(base + "/laboratoire/charte/");
  assert.equal(await sansJS.locator("[data-fiche]:visible").count(), 7);
  assert.equal(await sansJS.locator(".nav a:visible").count(), 4);
  assert.ok(await sansJS.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

  assert.deepEqual(errors, []);
  console.log("Contrôles réussis, y compris les filtres, la carte, le curseur et la galerie.");
} finally {
  await browser.close();
}
