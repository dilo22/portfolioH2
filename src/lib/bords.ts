import { join } from "node:path";
import sharp from "sharp";

/** Couleur la plus fréquente d'une ligne de pixels. */
async function couleurLigne(fichier: string, top: number, width: number) {
  const { data, info } = await sharp(fichier)
    .extract({ left: 0, top, width, height: 1 })
    .flatten({ background: "#fff" })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const compte = new Map<string, { n: number; rvb: number[] }>();
  for (let i = 0; i < data.length; i += info.channels) {
    const rvb = [data[i], data[i + 1], data[i + 2]];
    // Regroupe les teintes voisines, pour ignorer le bruit de compression.
    const cle = rvb.map((v) => v >> 3).join();
    const c = compte.get(cle);
    if (c) c.n++;
    else compte.set(cle, { n: 1, rvb });
  }
  const { rvb } = [...compte.values()].sort((a, b) => b.n - a.n)[0];
  return `rgb(${rvb.join(" ")})`;
}

/** Fond CSS qui prolonge les bords haut et bas d'une image de src/assets. */
export async function fondDesBords(src: string) {
  const fichier = join(process.cwd(), "src/assets", src);
  const { width, height } = await sharp(fichier).metadata();
  const haut = await couleurLigne(fichier, 2, width);
  const bas = await couleurLigne(fichier, height - 3, width);
  return `linear-gradient(${haut} 50%, ${bas} 50%)`;
}
