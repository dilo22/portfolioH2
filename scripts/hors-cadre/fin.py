# FIN : image de fond sans le câble (lettres et ivoire restaurés), le câble restant en calque séparé.
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
RAW, OUTDIR = sys.argv[1], sys.argv[2]
f = np.array(Image.open(f"{RAW}/16-fin.png").convert("RGB"))
H, W = f.shape[:2]
fi = f.astype(int)
IV = np.array([244, 241, 232])
noir = fi.max(-1) < 40
ivoire = np.abs(fi - IV).max(-1) < 14
cable = ~(noir | ivoire)
cable = nd.binary_dilation(cable, iterations=3)
cable[int(H * 0.80):] = False
out = f.copy()
def remplir_ligne(lig, cab, nr):
    """pour une ligne de pixels : chaque segment de câble prend la couleur noir si ses deux voisins sont noirs."""
    res = np.zeros_like(cab)  # True = noir
    n = len(cab); i = 0
    while i < n:
        if cab[i]:
            j = i
            while j < n and cab[j]: j += 1
            a = nr[i - 1] if i > 0 else False
            b = nr[j] if j < n else False
            res[i:j] = a and b
            i = j
        else: i += 1
    return res
v = np.zeros_like(cable); h = np.zeros_like(cable)
for x in range(W):
    if cable[:, x].any(): v[:, x] = remplir_ligne(None, cable[:, x], noir[:, x])
for y in range(H):
    if cable[y].any(): h[y] = remplir_ligne(None, cable[y], noir[y])
# vertical d'abord ; l'horizontale seulement là où le câble court verticalement (segments verticaux longs)
long_v = np.zeros_like(cable)
for x in range(W):
    col = cable[:, x]
    if not col.any(): continue
    lab, n = nd.label(col)
    for i in range(1, n + 1):
        if (lab == i).sum() > 220: long_v[lab == i, x] = True
fill_noir = cable & np.where(long_v, h, v)
out[cable] = IV
out[fill_noir] = 0
# taches isolées (trou de l'embout, poussières) : rendues à l'ivoire
nm = out.astype(int).max(-1) < 40
lab, n = nd.label(nm); sz = nd.sum(nm, lab, range(n + 1))
out[np.isin(lab, [i for i in range(1, n + 1) if sz[i] < 20000])] = IV
im = Image.fromarray(out[: int(H * 0.80)])
im = im.resize((2880, round(im.height * 2880 / W)), Image.LANCZOS)
im.save(f"{OUTDIR}/fin-fond.png", optimize=True)
print(im.size, "hauteur source %", 80)
