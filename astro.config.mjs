// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Site statique : aucun serveur requis, déployable sur n'importe quel hébergeur
// (Vercel, Netlify, GitHub Pages, OVH…). Domaine visé : h2.dilo.homes.
export default defineConfig({
  site: "https://h2.dilo.homes",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: { inlineStylesheets: "auto" },
  image: { responsiveStyles: false },
});
