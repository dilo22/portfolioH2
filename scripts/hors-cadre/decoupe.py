import sys, numpy as np
from PIL import Image
RAW, OUT = sys.argv[1], sys.argv[2]
IV = np.array([244, 241, 232])
def op(f): return Image.open(f"{RAW}/{f}").convert("RGB")
def runs(mask):
    """segments [a,b) où mask est vrai"""
    r, on = [], None
    for i, v in enumerate(mask):
        if v and on is None: on = i
        if not v and on is not None: r.append((on, i)); on = None
    if on is not None: r.append((on, len(mask)))
    return r
def cells(im, y0, y1, x0, x1, n_min=200):
    a = np.array(im).astype(int)[y0:y1, x0:x1]
    nonbg = np.abs(a - IV).max(-1) > 12
    cols = [(p + x0, q + x0) for p, q in runs(nonbg.mean(0) > 0.02) if q - p > n_min]
    rows = [(p + y0, q + y0) for p, q in runs(nonbg.mean(1) > 0.02) if q - p > n_min]
    return cols, rows
def save(im, name, w=None, q=88):
    if w and im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(f"{OUT}/{name}.jpg", quality=q, optimize=True, progressive=True); print(name, im.size)

# Affiches
im = op("07-affiches.png")
cols, rows = [(240, 1920), (2039, 3719), (3839, 5520)], [(431, 2809)]  # l'affiche ivoire se confond avec le fond : cadrage fixe
for (x0, x1), nom in zip(cols, ["affiche-coureur", "affiche-danseuse", "affiche-astronaute"]):
    y0, y1 = rows[0]
    save(im.crop((x0, y0, x1, y1)), nom, 1600, 90)
# Instagram
im = op("11-instagram.png")
cols, rows = cells(im, 350, 7100, 150, 5600)
print("instagram", cols, rows)
n = 0
for (y0, y1) in rows:
    for (x0, x1) in cols:
        n += 1; save(im.crop((x0, y0, x1, y1)), f"instagram-{n:02d}", 1080, 88)
# Construction du logo : trois étapes et grand tracé
im = op("04-construction.png"); f = 5760 / 2576
for nom, (x0, y0, x1, y1) in {"logo-etape-1": (380, 150, 830, 490), "logo-etape-2": (380, 605, 830, 945), "logo-etape-3": (380, 1040, 830, 1380), "logo-construction": (885, 160, 2475, 1080)}.items():
    save(im.crop(tuple(round(v * f) for v in (x0, y0, x1, y1))), nom, 1800, 90)
# Danseuse : on retire le slogan incrusté (fond noir uni), recomposé en HTML
im = op("06-mouvement.png"); a = np.array(im)
a[round(70 * f):round(250 * f), round(95 * f):round(840 * f)] = 0
save(Image.fromarray(a), "danseuse-poster", 2880, 88)
# Photographies de mise en situation, couverture, langage
for src, nom in [("14-tshirts.png", "tshirts"), ("15-stickers.png", "stickers"), ("01-couverture.png", "couverture"), ("05-langage.png", "langage-visuel")]:
    save(op(src), nom, 2880, 88)
# Image de partage 1200 × 630
c = op("01-couverture.png").resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
c.save(f"{OUT}/og-hors-cadre.jpg", quality=86); print("og", c.size)
