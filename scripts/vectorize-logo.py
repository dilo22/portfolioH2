"""
Vectorise le logo H² (version 2 : la liaison naît du fût gauche, détache la tête
du fût droit et devient la « ² » d'un seul tenant).

Formes produites, dans le repère historique du site (sol y = 946, haut des fûts y = 376) :
  hibaStem   — fût gauche (profil A, tourné vers la droite)
  hedilTete  — haut du fût droit (profil B, tourné vers la gauche), détaché par la liaison
  hedilPied  — bas du fût droit
  hedilStem  — hedilTete + hedilPied
  liaison    — le trait, du fût gauche jusqu'à l'exposant, « ² » comprise

Usage : python3 scripts/vectorize-logo.py <image> > src/lib/logo.ts
Dépendances (outil de conception uniquement) : pillow, numpy, scipy, scikit-image, potracer.
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage
import potrace
from skimage.morphology import skeletonize

a = np.array(Image.open(sys.argv[1]).convert("RGBA")).astype(int)
noir = (a[..., 3] > 128) & (a[..., :3].mean(-1) < 128)
H, W = noir.shape
yy, xx = np.mgrid[0:H, 0:W]
lab, _ = ndimage.label(noir)
haut = lab == lab[1400, 300]   # fût gauche + liaison + tête droite + ²
pied = lab == lab[1400, 1200]  # bas du fût droit

# Mesures relevées sur l'image source (2000 × 1867)
G = 458                 # bord intérieur du fût gauche
TOP, SOL = 393, 1769    # haut des fûts, sol

# Bord supérieur de la liaison : mesuré de part et d'autre du fût droit,
# interpolé à travers le fût (où la liaison et la tête se confondent).
xs_mes = np.array([620, 700, 780, 860, 940, 980, 1020, 1300, 1340, 1380, 1420, 1460, 1500])
ys_mes = np.array([1063, 1041, 1019, 996, 971, 959, 945, 817, 793, 768, 741, 712, 681])
coef = np.polyfit(xs_mes, ys_mes, 3)
dessus = np.polyval(coef, xx)

hiba = haut & ((xx <= G) | ((yy < 1010) & (xx < 700)) | ((yy > 1330) & (xx < 800)))
tete = haut & ~hiba & (xx > 900) & (xx < 1470) & (yy < dessus)
liaison = haut & ~hiba & ~tete

# Repère du site : les fûts gardent la place et la hauteur qu'ils ont toujours eues.
S = (946 - 376) / (SOL - TOP)
CX_SRC, CX = (275 + 1291) / 2, 568
def X(x): return CX + (x - CX_SRC) * S
def Y(y): return 376 + (y - TOP) * S

def chemin(masque):
    bm = potrace.Bitmap(~masque)  # potracer trace les pixels « faux »
    pl = bm.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.2)
    out = []
    p = lambda pt: f"{X(pt.x):.1f} {Y(pt.y):.1f}"
    for c in pl:
        out.append("M" + p(c.start_point))
        for seg in c.segments:
            if seg.is_corner:
                out.append(f"L{p(seg.c)}L{p(seg.end_point)}")
            else:
                out.append(f"C{p(seg.c1)} {p(seg.c2)} {p(seg.end_point)}")
        out.append("Z")
    return "".join(out)

ys, xs = np.nonzero(noir)
x0, y0, x1, y1 = np.floor(X(xs.min())) - 4, np.floor(Y(ys.min())) - 4, np.ceil(X(xs.max())) + 4, np.ceil(Y(ys.max())) + 4
print("// Généré par scripts/vectorize-logo.py à partir du logo source. Ne pas modifier à la main.")
print("// Quatre formes : le fût gauche, la tête et le pied du fût droit, la liaison (avec la « ² »).")
print(f'export const LOGO_VIEWBOX = "{x0:.0f} {y0:.0f} {x1 - x0:.0f} {y1 - y0:.0f}";')
print(f"export const LOGO_BOX = {{ x: {x0:.0f}, y: {y0:.0f}, w: {x1 - x0:.0f}, h: {y1 - y0:.0f} }};")
hb, ht, hp, li = chemin(hiba), chemin(tete), chemin(pied), chemin(liaison)
print(f'export const hibaStem = "{hb}";')
print(f'export const hedilTete = "{ht}";')
print(f'export const hedilPied = "{hp}";')
print(f'export const hedilStem = "{ht}{hp}";')
print(f'export const liaison = "{li}";')

# ---- Géométrie dérivée, utilisée par le monde de l'accueil ----
# Axe de la liaison (le « sentier ») : milieu entre le bord supérieur et le bord inférieur,
# du fût gauche jusqu'au pied de la « ² ».
axe = []
for x in range(470, 1560, 14):
    col = np.nonzero(liaison[:, x])[0]
    if not len(col):
        continue
    runs = np.split(col, np.nonzero(np.diff(col) > 1)[0] + 1)
    best = max(runs, key=lambda r: r.mean())  # la bande la plus basse = le trait (pas la boucle du 2)
    axe.append([round(X(x), 1), round(Y(float(best.mean())), 1), round(len(best) * S, 1)])
print("/** Axe de la liaison : [x, y, épaisseur], du fût gauche au pied de la « ² ». */")
print("export const axeTraverse: [number, number, number][] = " + str(axe) + ";")

# Squelette de la « ² » : du pied (où arrive la liaison) jusqu'à l'extrémité de la boucle.
deux = liaison & (xx > 1500)
sk = skeletonize(deux)
pts = {tuple(p) for p in np.argwhere(sk)}
def voisins(p):
    y, x = p
    return [(y + dy, x + dx) for dy in (-1, 0, 1) for dx in (-1, 0, 1) if (dy or dx) and (y + dy, x + dx) in pts]
depart = min(pts, key=lambda p: (p[1] - 1500) ** 2 + (p[0] - 700) ** 2)
# plus long chemin depuis le départ (parcours en largeur)
prec, file, vu = {depart: None}, [depart], {depart}
while file:
    q = file.pop(0)
    for v in voisins(q):
        if v not in vu:
            vu.add(v); prec[v] = q; file.append(v)
# extrémité visée : la pointe haute-gauche de la boucle
fin = min(pts, key=lambda p: (p[1] - 1500) ** 2 + (p[0] - 240) ** 2)
trace, q = [], fin
while q is not None:
    trace.append(q); q = prec[q]
trace = trace[::-1][::18]
print("/** Ligne médiane de la « ² », du pied jusqu'à la pointe de la boucle. */")
print("export const axeDeux: [number, number][] = " + str([[round(float(X(x)), 1), round(float(Y(y)), 1)] for y, x in trace]) + ";")
