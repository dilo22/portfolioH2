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
  // Les anciennes adresses de « Projets » mènent au laboratoire, où les programmes ont été regroupés.
  redirects: {
    "/laboratoire/mioumarket-site-e-commerce-specialise/": "/laboratoire/miaoumarket-site-e-commerce-specialise/",
    "/projets/": "/laboratoire/#programmes",
    "/projets/projet-on/": "/laboratoire/on/projet-on/",
    "/projets/la-balise/": "/laboratoire/on/la-balise/",
    "/projets/site-projet-on/": "/laboratoire/on/site-projet-on/",
    "/projets/on-gere/": "/laboratoire/on/on-gere/",
    "/projets/hors-cadre/": "/laboratoire/graphisme/hors-cadre/",
  },
});
