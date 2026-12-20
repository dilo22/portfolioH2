"""
Vectorise le logo H² (image source) en trois formes :
  hiba    — montant gauche (profil tourné vers la droite)
  hedil   — montant droit (profil tourné vers la gauche)
  liaison — le trait calligraphique, du pied gauche jusqu'à l'exposant ²
Usage : python3 scripts/vectorize-logo.py <image> > src/lib/logo.ts
Dépendances (outil de conception uniquement) : pillow, numpy, scipy, potracer.
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage
import potrace

im = np.array(Image.open(sys.argv[1]).convert("L"))
noir = im < 128
lab, n = ndimage.label(noir)
tailles = ndimage.sum(noir, lab, range(1, n + 1))
ordre = np.argsort(tailles)[::-1] + 1
# composantes : la plus grande = fûts + traverse ; puis la ² ; puis le haut du fût droit
grande = lab == ordre[0]
autres = [lab == k for k in ordre[1:3]]
bb = [ndimage.find_objects(a.astype(int))[0] for a in autres]
exposant = autres[0] if bb[0][1].stop > bb[1][1].stop else autres[1]
haut_droit = autres[1] if exposant is autres[0] else autres[0]

H, W = noir.shape
yy, xx = np.mgrid[0:H, 0:W]
# bord intérieur des fûts (mesuré sur l'image source)
G, D1, D2 = 437, 697, 780
# (le profil du fût gauche, au-dessus de y=640, reste au fût)
# bord inférieur de la traverse à l'intérieur du fût droit (raccord linéaire)
bas = 606 + (xx - D1) * (569 - 606) / (D2 - D1)
liaison = exposant | (grande & (yy < 850) & (
    ((xx >= G) & (xx < D1) & ~((xx < 520) & (yy < 640))) | ((xx >= D1) & (xx < D2) & (yy < bas))
))
reste = noir & ~liaison
hiba = reste & (xx < (G + D1) // 2)
hedil = reste & ~hiba

def chemin(masque):
    bm = potrace.Bitmap(~masque)  # potracer trace les pixels « faux »
    pl = bm.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.2)
    out = []
    for c in pl:
        s = c.start_point
        out.append(f"M{s.x:.1f} {s.y:.1f}")
        for seg in c.segments:
            if seg.is_corner:
                out.append(f"L{seg.c.x:.1f} {seg.c.y:.1f}L{seg.end_point.x:.1f} {seg.end_point.y:.1f}")
            else:
                out.append(f"C{seg.c1.x:.1f} {seg.c1.y:.1f} {seg.c2.x:.1f} {seg.c2.y:.1f} {seg.end_point.x:.1f} {seg.end_point.y:.1f}")
        out.append("Z")
    return "".join(out)

ys, xs = np.nonzero(noir)
x0, y0, x1, y1 = xs.min() - 4, ys.min() - 4, xs.max() + 4, ys.max() + 4
print("// Généré par scripts/vectorize-logo.py à partir du logo source. Ne pas modifier à la main.")
print("// Le logo se décompose en trois formes : deux fûts (chacun porte un profil) et la liaison.")
print(f'export const LOGO_VIEWBOX = "{x0} {y0} {x1 - x0} {y1 - y0}";')
print(f"export const LOGO_BOX = {{ x: {x0}, y: {y0}, w: {x1 - x0}, h: {y1 - y0} }};")
print(f'export const hibaStem = "{chemin(hiba)}";')
print(f'export const hedilStem = "{chemin(hedil)}";')
print(f'export const liaison = "{chemin(liaison)}";')

# ---- Géométrie dérivée, utilisée par le monde de l'accueil ----
# Axe de la traverse (le « sentier ») : centre de la liaison colonne par colonne.
axe, prev = [], 700
for x in range(440, 876, 6):
    col = np.nonzero(liaison[:, x])[0]
    if not len(col):
        continue
    runs = np.split(col, np.nonzero(np.diff(col) > 1)[0] + 1)
    best = min(runs, key=lambda r: abs(r.mean() - prev))
    if abs(best.mean() - prev) > 40 and axe:
        break
    prev = best.mean()
    axe.append((x, round(float(prev), 1), int(len(best))))
print("/** Axe de la traverse : [x, y, épaisseur] tous les 6 unités. */")
print("export const axeTraverse: [number, number, number][] = " + str([list(a) for a in axe]) + ";")

# Étoiles de l'exposant : points du squelette de la « ² », ordonnés le long du tracé.
from skimage.morphology import skeletonize
deux = exposant & (yy < 505) & (xx > 860)
sk = np.argwhere(skeletonize(deux))
# point de départ : l'extrémité la plus à gauche (la boucle haute du 2)
start = sk[np.argmin(sk[:, 1])]
choisis = [start]
for _ in range(13):
    d = np.min([np.hypot(*(sk - c).T) for c in choisis], axis=0)
    choisis.append(sk[np.argmax(d)])
# ordonner par plus proche voisin
reste_ = [tuple(c) for c in choisis[1:]]
ordre_ = [tuple(choisis[0])]
while reste_:
    last = np.array(ordre_[-1])
    k = min(range(len(reste_)), key=lambda i: np.hypot(*(np.array(reste_[i]) - last)))
    ordre_.append(reste_.pop(k))
print("/** Étoiles posées sur le squelette de l'exposant (y, x → [x, y]). */")
print("export const etoilesExposant: [number, number][] = " + str([[int(c[1]), int(c[0])] for c in ordre_]) + ";")
