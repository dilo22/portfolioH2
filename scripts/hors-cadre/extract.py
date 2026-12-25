# Extraction des calques HORS CADRE à partir des exports originaux (fonds unis).
import json, sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
RAW, OUT = sys.argv[1], sys.argv[2]
info = {}
BLEU = np.array([36, 59, 255.]); IVOIRE = np.array([244, 241, 232.]); NOIR = np.array([0, 0, 0.])

def load(f): return np.array(Image.open(f"{RAW}/{f}").convert("RGB")).astype(np.float32)

def c2a(px, bg):
    """Couleur-vers-alpha (comme GIMP) : retire la part de fond bg dans px."""
    d = px - bg
    lim = np.where(d > 0, 255 - bg, bg); lim = np.maximum(lim, 1e-3)
    a = np.clip(np.max(np.abs(d) / lim, axis=-1), 0, 1)
    fg = bg + d / np.maximum(a[..., None], 1e-3)
    return np.clip(fg, 0, 255), a

def layer(img, keep, bgcol, band=3, name=None, scale=0.5, W=None, H=None, teinte=None):
    """keep : masque des pixels du calque. Bord : couleur-vers-alpha contre bgcol (couleur, ou carte de couleurs)."""
    H0, W0 = keep.shape
    edge = nd.binary_dilation(keep, iterations=band) & ~nd.binary_erosion(keep, iterations=band)
    rgba = np.zeros((H0, W0, 4), np.float32)
    rgba[..., :3] = img; rgba[..., 3] = np.where(keep, 255, 0)
    bgmap = bgcol if bgcol.ndim == 3 else np.broadcast_to(bgcol, img.shape)
    fg, a = c2a(img[edge], bgmap[edge])
    rgba[edge, :3] = fg; rgba[edge, 3] = a * 255
    if teinte is not None:  # pixels mêlés de bleu à l'intérieur (cheveux) : retirer le bleu
        m = keep & ~edge & (img[..., 2] - img[..., 0] > 40)
        fg, a = c2a(img[m], teinte); rgba[m, :3] = fg; rgba[m, 3] = a * 255
    ys, xs = np.where(rgba[..., 3] > 8)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    crop = Image.fromarray(rgba[y0:y1, x0:x1].astype(np.uint8), "RGBA")
    crop = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)
    crop.save(f"{OUT}/{name}.png", optimize=True)
    info[name] = dict(x=x0 / W0 * 100, y=y0 / H0 * 100, w=(x1 - x0) / W0 * 100, h=(y1 - y0) / H0 * 100, px=[crop.width, crop.height])
    return info[name]

def petits_trous(m, maxi=2500, img=None):
    tr = nd.binary_fill_holes(m) & ~m
    l, n = nd.label(tr); sz = nd.sum(tr, l, range(n + 1))
    ok = [i for i in range(1, n + 1) if sz[i] < maxi]
    if img is not None:  # ne pas boucher un trou qui laisse voir le bleu du fond
        bleu = (img[..., 2] - img[..., 0] > 80).astype(float)
        mb = nd.mean(bleu, l, range(n + 1))
        ok = [i for i in ok if mb[i] < 0.5]
    return m | np.isin(l, ok)

def near(img, col, t): return np.abs(img - col).max(-1) <= t

# ---------- 01 Couverture : astronaute + câble ; logo (plan 3) ----------
c = load("01-couverture.png"); H, W = c.shape[:2]
fgm = ~near(c, BLEU, 6)
blanc = (c.min(-1) > 225) & (np.arange(W)[None, :] < 2900)          # lettres du logo
fgm &= ~blanc
lab, n = nd.label(fgm, structure=np.ones((3, 3)))
astro_id = lab[int(600 / 1449 * H), int(1900 / 2576 * W)]           # un point du torse
sizes = nd.sum(fgm, lab, range(n + 1))
keep = lab == astro_id
X = np.arange(W)[None, :]; Y = np.arange(H)[:, None]
gauche = X < 2740
cable = (c[..., 2] - np.maximum(c[..., 0], c[..., 1]) > 70)
embout = (X > 2480) & (X < 2740) & (Y > 1280) & (Y < 1440)
keep &= ~gauche | cable | embout
keep = nd.binary_opening(keep, iterations=1) | (keep & ~gauche)
lab2, n2 = nd.label(keep, structure=np.ones((3, 3))); sz2 = nd.sum(keep, lab2, range(n2 + 1))
keep = lab2 == np.argmax(sz2[1:]) + 1
print("astronaute : composante", astro_id, int(sizes[astro_id]), "px")
keep = petits_trous(keep)
layer(c, keep, BLEU, name="astronaute", scale=0.45)
# position du logo dans la couverture (pour caler le calque logo)
ys, xs = np.where(blanc & (np.arange(H)[:, None] > 400) & (np.arange(H)[:, None] < 2800))
info["logo-dans-couverture"] = dict(x=xs.min() / W * 100, y=ys.min() / H * 100, w=(xs.max() - xs.min() + 1) / W * 100, h=(ys.max() - ys.min() + 1) / H * 100)

p3 = load("03-logo-plan3.png")
lm = ~near(p3, BLEU, 0)
layer(p3, lm, BLEU, band=2, name="logo-blanc", scale=0.4)

# ---------- 02 Concept : coureur, silhouettes ----------
k = load("02-concept.png"); H, W = k.shape[:2]
# Fonds : ivoire, bleu, et les mélanges ivoire/bleu des bords du 24
t = np.clip(((k - BLEU) @ (IVOIRE - BLEU)) / ((IVOIRE - BLEU) @ (IVOIRE - BLEU)), 0, 1)
proj = BLEU + t[..., None] * (IVOIRE - BLEU)
fond = np.abs(k - proj).max(-1) <= 9
fgm = ~fond
fgm[:, int(W * 0.6):] = False; fgm[: int(H * 0.06)] = False
fgm = nd.binary_opening(fgm, iterations=1)
lab, n = nd.label(fgm, structure=np.ones((3, 3)))
sizes = nd.sum(fgm, lab, range(n + 1))
order = np.argsort(sizes)[::-1]
coureur = order[0]
keep = petits_trous(lab == coureur, img=k)
# le fond local pour l'alpha : ivoire ou bleu selon t
layer(k, keep, proj, name="coureur", scale=0.45, teinte=BLEU)
sil = [i for i in order[1:12] if sizes[i] > 3000]
objs = nd.find_objects(lab)
sil = sorted(sil, key=lambda i: objs[i - 1][1].start)
print("silhouettes :", [(int(sizes[i]), objs[i - 1][1].start) for i in sil])
for j, i in enumerate(sil[:3]):
    layer(k, petits_trous(lab == i), proj, name=f"silhouette-{j + 1}", scale=0.6)
# le 24 : position (pour caler le texte HTML)
bl = near(k, BLEU, 12); bl[:, int(W * 0.6):] = False
ys, xs = np.where(bl)
info["24"] = dict(x=xs.min() / W * 100, y=ys.min() / H * 100, w=(xs.max() - xs.min() + 1) / W * 100, h=(ys.max() - ys.min() + 1) / H * 100)

# ---------- 16 FIN : câble seul ----------
f = load("16-fin.png"); H, W = f.shape[:2]
cab = (f[..., 2] - f[..., 0] > 60) | ((f.max(-1) - f.min(-1) < 40) & (f.mean(-1) > 60) & (f.mean(-1) < 225))  # bleu ou métal
X = np.arange(W)[None, :]; Y = np.arange(H)[:, None]
cab |= (X > 5030) & (X < 5420) & (Y > 1410) & (Y < 1640) & ~near(f, IVOIRE, 10)
cab[int(H * 0.82):] = False
cab = nd.binary_opening(cab, iterations=2)
lab, n = nd.label(cab, structure=np.ones((3, 3)))
sizes = nd.sum(cab, lab, range(n + 1))
keep = np.isin(lab, [i for i in range(1, n + 1) if sizes[i] > 20000])
keep = petits_trous(nd.binary_closing(keep, iterations=3), maxi=4000)
bgmap = np.where(near(f, NOIR, 40)[..., None], NOIR, IVOIRE)
layer(f, keep, bgmap.astype(np.float32), name="fin-cable", scale=0.5)
fm = near(f, NOIR, 30); fm[int(H * 0.82):] = False
ys, xs = np.where(fm)
info["fin-lettres"] = dict(x=xs.min() / W * 100, y=ys.min() / H * 100, w=(xs.max() - xs.min() + 1) / W * 100, h=(ys.max() - ys.min() + 1) / H * 100)

json.dump(info, open(f"{OUT}/calques.json", "w"), indent=1)
print(json.dumps(info, indent=1))
