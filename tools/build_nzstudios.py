"""Gera o kit NZ Blob / nzstudios a partir da matriz MASTER 28x19, sem nomes antigos.
Expressoes, animacoes e banner de fundo derivados da mesma matriz e paleta."""

import os, struct
from collections import Counter
from PIL import Image, ImageDraw, ImageFont

ROOT = "C:/Users/Lucas/AppData/Local/Temp/opencode/nz-portfolio-work"
OUT = os.path.join(ROOT, "assets", "nzstudios")
os.makedirs(OUT, exist_ok=True)

PALETTE = {"W": (253, 252, 252, 255), "S": (191, 202, 235, 255), "E": (6, 14, 44, 255)}
NAVY = (2, 8, 35, 255)
DEEP = (6, 14, 44, 255)
ACCENT = (185, 163, 255, 255)
LAV = (191, 202, 235, 255)
MASTER = [
    "..................WWW.......",
    "...............WWWWWWW......",
    "..............WWWWWWWWW.....",
    "..............WWWWWWWS......",
    "..........WWWWWWWWWWWS......",
    "......WWWWWWWWWWWWWWWS......",
    "......WWWWWWWWWWWWWWWSSS....",
    ".....WWWWWWWWWWWWWWWWWSS....",
    "....WWWWWWWWWWWWWWWWWWSSS...",
    "....WWWWWWWWWWWWWWWWWWWWS...",
    "...WWWWWWWWWWWWWWWWWWWWWS...",
    "...WWWWWEEEWWWWWWEEEWWWWS...",
    "..WWWWWWEEEWWWWWWEEEWWWWSS..",
    "..WWWWWWEEEWWWWWWEEEWWWWWSS.",
    ".WWWWWWWEEEWWWWWWEEEWWWWWSSS",
    ".WWWWWWWWWWWWWWWWWWWWWWSSSSS",
    "WWWWWWWWWWWWWWWWWWWWWWSSSSSS",
    ".WWWWWWWWWWWWWWWWWWWSSSSS...",
    ".....WWWWWWWWWSSSSSSSSS.....",
]


def validate(grid):
    w = len(grid[0])
    for i, row in enumerate(grid):
        assert len(row) == w, f"linha {i}: {len(row)} != {w}"
        for c in row:
            assert c in PALETTE or c == ".", f"char {c!r}"
    return w, len(grid)


def render(grid, scale=8, bg=None, pad=0):
    validate(grid)
    w, h = len(grid[0]), len(grid)
    W, H = (w + pad * 2) * scale, (h + pad * 2) * scale
    img = Image.new("RGBA", (W, H), bg if bg is not None else (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for y, row in enumerate(grid):
        for x, c in enumerate(row):
            if c == ".":
                continue
            x0, y0 = (x + pad) * scale, (y + pad) * scale
            d.rectangle([x0, y0, x0 + scale - 1, y0 + scale - 1], fill=PALETTE[c])
    return img


def to_svg(grid, path, pixel=10, title="NZ Blob"):
    w, h = validate(grid)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w * pixel}" height="{h * pixel}" viewBox="0 0 {w} {h}" shape-rendering="crispEdges" role="img" aria-label="{title}">'
    ]
    for y, row in enumerate(grid):
        for x, c in enumerate(row):
            if c == ".":
                continue
            r, g, b, _ = PALETTE[c]
            parts.append(
                f'<rect x="{x}" y="{y}" width="1" height="1" fill="#{r:02x}{g:02x}{b:02x}"/>'
            )
    parts.append("</svg>")
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(parts))


def base_face():
    g = [list(r) for r in MASTER]
    for y in range(9, 17):
        for x in range(5, 22):
            if g[y][x] == "E":
                g[y][x] = "W"
    return g


def stamp(g, x, y, pat):
    for dy, line in enumerate(pat.split("/")):
        for dx, ch in enumerate(line):
            if ch != ".":
                g[y + dy][x + dx] = ch
    return g


def rows(g):
    return ["".join(r) for r in g]


def build_expressions():
    out = {"neutro": ["".join(r) for r in MASTER]}
    g = base_face()
    stamp(g, 8, 12, ".E./E.E")
    stamp(g, 17, 12, ".E./E.E")
    stamp(g, 12, 15, "E.E/.E.")
    out["feliz"] = rows(g)
    g = base_face()
    stamp(g, 8, 10, "EEE/EEE/EEE/EEE")
    stamp(g, 17, 12, "EE/EE")
    stamp(g, 13, 15, "E")
    out["curioso"] = rows(g)
    g = base_face()
    stamp(g, 8, 12, "EEE/EEE")
    stamp(g, 17, 12, "EEE/EEE")
    stamp(g, 12, 15, "EEE")
    stamp(g, 24, 4, ".S/S.")
    out["trabalhando"] = rows(g)
    g = base_face()
    stamp(g, 8, 10, "EEEE/EEEE/EEEE/EEEE")
    stamp(g, 16, 10, "EEEE/EEEE/EEEE/EEEE")
    stamp(g, 12, 14, "EEE/E.E/EEE")
    out["surpreso"] = rows(g)
    g = base_face()
    stamp(g, 8, 13, "EEE")
    stamp(g, 17, 13, "EEE")
    stamp(g, 13, 15, "E")
    out["dormindo"] = rows(g)
    for grid in out.values():
        validate(grid)
    return out


def resize_grid(grid, nw, nh):
    h, w = len(grid), len(grid[0])
    out = []
    for j in range(nh):
        row = []
        for i in range(nw):
            x0, x1 = int(i * w / nw), max(int(i * w / nw) + 1, int((i + 1) * w / nw))
            y0, y1 = int(j * h / nh), max(int(j * h / nh) + 1, int((j + 1) * h / nh))
            cells = [grid[yy][xx] for yy in range(y0, y1) for xx in range(x0, x1)]
            if "E" in cells:
                row.append("E")
            else:
                solid = [c for c in cells if c != "."]
                row.append(Counter(solid).most_common(1)[0][0] if solid else ".")
        out.append(row)
    return ["".join(r) for r in out]


CW, CH, BASE_Y = 32, 28, 26


def place(grid, dx=0, dy=0):
    h, w = len(grid), len(grid[0])
    x0, y0 = (CW - w) // 2 + dx, BASE_Y - h + 1 + dy
    canvas = [["."] * CW for _ in range(CH)]
    for j, row in enumerate(grid):
        for i, c in enumerate(row):
            if 0 <= y0 + j < CH and 0 <= x0 + i < CW:
                canvas[y0 + j][x0 + i] = c
    return ["".join(r) for r in canvas]


def blink_face():
    g = [list(r) for r in MASTER]
    for y in range(9, 17):
        for x in range(5, 22):
            if g[y][x] == "E":
                g[y][x] = "W"
    for x in (8, 17):
        for dx in range(3):
            g[13][x + dx] = "E"
    return ["".join(r) for r in g]


def build_animations():
    M = ["".join(r) for r in MASTER]
    BLINK = blink_face()
    frames = {"pulando": [], "flutuando": [], "piscando": []}
    for w, h, dy in [
        (28, 19, 0),
        (26, 17, 0),
        (26, 21, -2),
        (27, 20, -5),
        (28, 19, -7),
        (27, 20, -4),
        (26, 18, -1),
        (26, 17, 0),
    ]:
        frames["pulando"].append(place(resize_grid(M, w, h), dy=dy))
    for w, h, dy, dx in [
        (28, 19, 0, 0),
        (28, 20, -1, 0),
        (27, 20, -2, 0),
        (27, 20, -3, 1),
        (28, 20, -3, 1),
        (28, 20, -2, 0),
        (28, 19, -1, 0),
        (28, 19, 0, 0),
    ]:
        frames["flutuando"].append(place(resize_grid(M, w, h), dx=dx, dy=dy))
    for f in range(8):
        frames["piscando"].append(place(BLINK if f in (5, 6) else M))
    for flist in frames.values():
        for g in flist:
            validate(g)
    return frames


def to_gif(images):
    pal = [PALETTE["W"][:3], PALETTE["S"][:3], PALETTE["E"][:3], (0, 0, 0)]
    key = {c: i for i, c in enumerate(pal)}
    flat = [v for c in pal for v in c] + [0] * (768 - len(pal) * 3)
    out = []
    for im in images:
        p = Image.new("P", im.size)
        p.putpalette(flat)
        rgb = im.convert("RGB")
        p.putdata([key.get(c, 3) for c in rgb.getdata()])
        p.info["transparency"] = 3
        out.append(p)
    return out


def build_banner(w=1920, h=900):
    """Banner de fundo do hero: gradiente diagonal navy/periwinkle + grid + halo + sprite em screen."""
    img = Image.new("RGBA", (w, h), DEEP)
    d = ImageDraw.Draw(img)
    # gradiente diagonal 143deg (linear entre tres stops)
    stops = [(0.0, (16, 19, 40)), (0.52, (22, 28, 67)), (1.0, (10, 18, 44))]
    for y in range(h):
        for x in range(0, w, 4):
            t = min(1.0, max(0.0, (x / w) * 0.68 + (y / h) * 0.32))
            for i in range(len(stops) - 1):
                a, ca = stops[i]
                b, cb = stops[i + 1]
                if a <= t <= b:
                    k = (t - a) / (b - a)
                    col = tuple(
                        round(ca[j] + (cb[j] - ca[j]) * k) for j in range(3)
                    ) + (255,)
                    break
            d.rectangle([x, y, x + 3, y], fill=col)
    # halo radial no lado direito (onde fica o mascote)
    halo = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    cx, cy = int(w * 0.78), int(h * 0.42)
    for r in range(int(h * 0.92), 0, -6):
        k = 1 - r / (h * 0.92)
        hd.ellipse(
            [cx - r, cy - r, cx + r, cy + r], fill=(73, 89, 161, round(115 * k * k))
        )
    img = Image.alpha_composite(img, halo)
    # grid pixel 32px
    grid = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for p in range(0, w, 32):
        gd.line([(p, 0), (p, h)], fill=(191, 202, 235, 18))
    for p in range(0, h, 32):
        gd.line([(0, p), (w, p)], fill=(191, 202, 235, 18))
    img = Image.alpha_composite(img, grid)
    # sprite grande ao fundo (mesma matriz), em branco lavanda translucido
    art = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sp = render(MASTER, 10)
    art.alpha_composite(sp, (int(w * 0.70), int(h * 0.22)))
    # mask lateral: some na esquerda, some na direita
    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    for x in range(w):
        t = x / w
        a = 0 if t < 0.30 else min(1, (t - 0.30) / 0.22)
        b = 1 if t < 0.80 else max(0, 1 - (t - 0.80) / 0.18)
        md.line([(x, 0), (x, h)], fill=round(255 * a * b))
    art.putalpha(Image.composite(art.getchannel("A"), Image.new("L", (w, h), 0), mask))
    img = Image.alpha_composite(img, art)
    img.convert("RGB").save(os.path.join(OUT, "blob-banner.png"), quality=92)
    # versao clara (white-on-navy) pra usar com mix-blend-mode: screen no CSS
    art_only = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    art_only.alpha_composite(sp, (int(w * 0.70), int(h * 0.22)))
    art_only.putalpha(
        Image.composite(art_only.getchannel("A"), Image.new("L", (w, h), 0), mask)
    )
    art_only.save(os.path.join(OUT, "blob-banner-art.png"))


# ---- exports base (mantidos) ----
render(MASTER, 8).save(os.path.join(OUT, "blob.png"))
render(MASTER, 16).save(os.path.join(OUT, "blob-2x.png"))
render(MASTER, 24).save(os.path.join(OUT, "blob-hero.png"))
render(MASTER, 8, bg=NAVY, pad=2).save(os.path.join(OUT, "blob-navy.png"))
to_svg(MASTER, os.path.join(OUT, "blob.svg"))

icon = Image.new("RGBA", (32, 32), NAVY)
pet = render(MASTER, 1).resize((28, 19), Image.NEAREST)
icon.paste(pet, ((32 - 28) // 2, (32 - 19) // 2), pet)
icon.save(os.path.join(OUT, "favicon-32.png"))
icon.resize((16, 16), Image.NEAREST).save(os.path.join(OUT, "favicon-16.png"))
icon.convert("RGB").save(os.path.join(OUT, "favicon.ico"), sizes=[(16, 16), (32, 32)])

app = Image.new("RGBA", (512, 512), NAVY)
d = ImageDraw.Draw(app)
for p in range(0, 512, 32):
    d.line([(p, 0), (p, 512)], fill=(185, 202, 235, 18))
    d.line([(0, p), (512, p)], fill=(185, 202, 235, 18))
sprite = render(MASTER, 14)
app.paste(sprite, ((512 - sprite.width) // 2, (512 - sprite.height) // 2), sprite)
app.convert("RGB").save(os.path.join(OUT, "app-icon-512.png"))

soc = Image.new("RGBA", (1200, 630), NAVY)
d = ImageDraw.Draw(soc)
for p in range(0, 1200, 32):
    d.line([(p, 0), (p, 630)], fill=(185, 202, 235, 16))
    d.line([(0, p), (1200, p)], fill=(185, 202, 235, 16))
d.ellipse([-160, -160, 520, 520], fill=(115, 103, 166, 45))
d.ellipse([780, 260, 1420, 900], fill=(115, 103, 166, 35))
sp = render(MASTER, 14)
soc.paste(sp, (92, 180), sp)
font = None
for cand in [
    "C:/Windows/Fonts/consolab.ttf",
    "C:/Windows/Fonts/consola.ttf",
    "C:/Windows/Fonts/lucon.ttf",
]:
    if os.path.exists(cand):
        font = ImageFont.truetype(cand, 92)
        break
if font:
    d.text((560, 230), "nzstudios", font=font, fill=(253, 252, 252, 255))
    small = ImageFont.truetype(font.path, 30)
    d.text(
        (564, 350), "NZ Blob  -  codigo aberto", font=small, fill=(185, 202, 235, 255)
    )
soc.convert("RGB").save(os.path.join(ROOT, "assets", "social-preview.png"))

# ---- expressoes ----
EXPR = build_expressions()
for key, grid in EXPR.items():
    render(grid, 8).save(os.path.join(OUT, f"blob-{key}.png"))
    to_svg(grid, os.path.join(OUT, f"blob-{key}.svg"), pixel=8)

# spritesheet horizontal das 6 expressoes (scale 4) para CSS steps()
frames = [render(EXPR[k], 4) for k in EXPR]
fw, fh = frames[0].size
sheet = Image.new("RGBA", (fw * len(frames), fh))
for i, fr in enumerate(frames):
    sheet.alpha_composite(fr, (i * fw, 0))
sheet.save(os.path.join(OUT, "blob-expressoes-sheet.png"))

# ---- animacoes ----
ANIM = build_animations()
for name, flist in ANIM.items():
    imgs = [render(g, 8) for g in flist]
    for i, im in enumerate(imgs):
        im.save(os.path.join(OUT, f"blob-{name}-{i + 1:02d}.png"))
    imgs[0].save(
        os.path.join(OUT, f"blob-{name}.png"),
        save_all=True,
        append_images=imgs[1:],
        duration=130,
        loop=0,
        disposal=2,
    )
    gifs = to_gif(imgs)
    gifs[0].save(
        os.path.join(OUT, f"blob-{name}.gif"),
        save_all=True,
        append_images=gifs[1:],
        duration=130,
        loop=0,
        disposal=2,
        transparency=3,
        optimize=False,
    )
    small = [render(g, 4) for g in flist]
    sfw, sfh = small[0].size
    sh = Image.new("RGBA", (sfw * len(small), sfh))
    for i, im in enumerate(small):
        sh.alpha_composite(im, (i * sfw, 0))
    sh.save(os.path.join(OUT, f"blob-{name}-sheet.png"))

build_banner()
print("kit nzstudios OK:", len(os.listdir(OUT)), "arquivos")
