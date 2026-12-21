import { readdirSync } from "node:fs";

// Les anciennes URL de /projets/ sont des redirections HTML produites par Astro.
const routes = readdirSync(new URL("../dist/", import.meta.url), { recursive: true })
  .filter((file) => file.endsWith(".html"))
  .map((file) => "/" + file.replaceAll("\\", "/").replace(/index\.html$/, ""));

export const pages = routes.filter((url) => !url.startsWith("/projets/"));
export const redirects = routes.filter((url) => url.startsWith("/projets/"));
if (!pages.includes("/")) throw new Error("Lancez npm run build avant la recette.");
