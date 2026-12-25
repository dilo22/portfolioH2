/**
 * Ressources HORS CADRE : retrouve le fichier déposé pour un id, quelle que
 * soit son extension. Images : src/assets/hors-cadre/. Vidéos : public/hors-cadre/.
 */
import type { ImageMetadata } from "astro";
import { existsSync } from "node:fs";
import { attendues } from "../data/hors-cadre";

const images = import.meta.glob<{ default: ImageMetadata }>("/src/assets/hors-cadre/*.{webp,png,jpg,jpeg,avif}");
const EXT = ["webp", "png", "jpg", "jpeg", "avif"];

export async function hcImage(id: string): Promise<ImageMetadata | null> {
  for (const e of EXT) {
    const l = images[`/src/assets/hors-cadre/${id}.${e}`];
    if (l) return (await l()).default;
  }
  return null;
}

/** Image obligatoire : échoue au build si le fichier manque (jamais d'image cassée). */
export async function hcImageRequise(id: string): Promise<ImageMetadata> {
  const i = await hcImage(id);
  if (!i) throw new Error(`HORS CADRE : ressource introuvable src/assets/hors-cadre/${id}.*`);
  return i;
}

export function hcVideo(id: string): string | null {
  return existsSync(`${process.cwd()}/public/hors-cadre/${id}.mp4`) ? `/hors-cadre/${id}.mp4` : null;
}

/** Ressources attendues encore absentes. */
export async function hcManquantes() {
  const r = [];
  for (const a of Object.values(attendues)) {
    const ok = a.type === "video" ? hcVideo(a.id) : await hcImage(a.id);
    if (!ok) r.push(a);
  }
  return r;
}
