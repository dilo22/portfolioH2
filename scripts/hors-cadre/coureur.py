# Coureur (planche 02) : calque opaque. Les seuls trous gardés sont ceux qui montrent
# vraiment le fond (ivoire ou bleu purs) ; le bleu des mèches de cheveux est retiré.
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as nd
RAW, OUT = sys.argv[1], sys.argv[2]
BLEU = np.array([36, 59, 255.]); IVOIRE = np.array([244, 241, 232.])
k = np.array(Image.open(f"{RAW}/02-concept.png").convert("RGB")).astype(np.float32); H, W = k.shape[:2]
near = lambda c, t: np.abs(k - c).max(-1) <= t
t = np.clip(((k - BLEU) @ (IVOIRE - BLEU)) / ((IVOIRE - BLEU) @ (IVOIRE - BLEU)), 0, 1)
proj = BLEU + t[..., None] * (IVOIRE - BLEU)
fond = np.abs(k - proj).max(-1) <= 9
fgm = ~fond; fgm[:, int(W * 0.6):] = False; fgm[: int(H * 0.06)] = False
fgm = nd.binary_opening(fgm, iterations=1)
lab, n = nd.label(fgm, structure=np.ones((3, 3))); sz = nd.sum(fgm, lab, range(n + 1))
m = lab == np.argmax(sz[1:]) + 1
tr = nd.binary_fill_holes(m) & ~m
pur = (near(IVOIRE, 4) | near(BLEU, 4)).astype(float)
l, nn = nd.label(tr); s = nd.sum(tr, l, range(nn + 1)); pm = nd.mean(pur, l, range(nn + 1))
vrais = [i for i in range(1, nn + 1) if s[i] > 400 and pm[i] > 0.85]
m = m | (tr & ~np.isin(l, vrais))
# baies du contour (tissu clair presque ivoire) : refermées, sauf là où le fond est pur
ferme = nd.binary_closing(np.pad(m, 40), iterations=30)[40:-40, 40:-40]
m = m | (ferme & ~near(IVOIRE, 5) & ~near(BLEU, 5))
m = nd.binary_fill_holes(m) & ~(np.isin(l, vrais))
# bord : couleur-vers-alpha contre le fond local (ivoire ou bleu)
edge = nd.binary_dilation(m, iterations=3) & ~nd.binary_erosion(m, iterations=3)
def c2a(px, bg):
    d = px - bg; lim = np.maximum(np.where(d > 0, 255 - bg, bg), 1e-3)
    a = np.clip(np.max(np.abs(d) / lim, axis=-1), 0, 1)
    return np.clip(bg + d / np.maximum(a[..., None], 1e-3), 0, 255), a
rgba = np.zeros((H, W, 4), np.float32); rgba[..., :3] = k; rgba[..., 3] = np.where(m, 255, 0)
fg, a = c2a(k[edge], proj[edge]); rgba[edge, :3] = fg; rgba[edge, 3] = a * 255
# reflets bleus à l'intérieur (pixels mêlés) : ramenés au gris de même luminance
bl = m & ~edge & (k[..., 2] - k[..., 0] > 30)
lum = (k[..., 0] * 0.3 + k[..., 1] * 0.59 + k[..., 2] * 0.11)
rgba[bl, :3] = lum[bl, None]
ys, xs = np.where(rgba[..., 3] > 8); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
im = Image.fromarray(rgba[y0:y1, x0:x1].astype(np.uint8), "RGBA")
im = im.resize((round(im.width * 0.45), round(im.height * 0.45)), Image.LANCZOS)
im.save(f"{OUT}/coureur.png", optimize=True)
print(json.dumps(dict(x=x0 / W * 100, y=y0 / H * 100, w=(x1 - x0) / W * 100, px=im.size)), "trous gardés", len(vrais), "pixels bleus regrisés", int(bl.sum()))
