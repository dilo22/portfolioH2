import { readdirSync, readFileSync } from "node:fs";

// Les redirections déclarées dans astro.config sont des pages HTML de rafraîchissement
// produites par Astro : on les reconnaît à leur balise meta, quelle que soit leur URL.
const dist = new URL("../dist/", import.meta.url);
const fichiers = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith(".html"));
const url = (file) => "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "");
const estRedirection = (file) => /http-equiv="refresh"/i.test(readFileSync(new URL(file.replaceAll("\\", "/"), dist), "utf8"));

export const pages = fichiers.filter((f) => !estRedirection(f)).map(url);
export const redirects = fichiers.filter(estRedirection).map(url);
if (!pages.includes("/")) throw new Error("Lancez npm run build avant la recette.");
