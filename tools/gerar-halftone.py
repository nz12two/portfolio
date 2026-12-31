"""Gera arte ASCII/halftone das duas cards de nivel (ref 3), sem dependencia externa."""

import math, json, os

CHARS = " .:-=+*#%@"
W, H = 52, 30


def temple(x, y):
    # x,y em [0,1]; templo classico: frontao, arquitrave, 4 colunas, base
    v = 0.0
    if 0.06 <= y <= 0.27:  # frontao triangular
        half = (y - 0.06) / 0.21 * 0.44
        if abs(x - 0.56) <= half:
            v = 0.55 + 0.35 * (1 - abs(x - 0.56) / max(half, 0.01))
    if 0.27 <= y <= 0.33 and 0.10 <= x <= 1.02:  # arquitrave
        v = max(v, 0.72 if y < 0.30 else 0.50)
    if 0.33 <= y <= 0.84:  # colunas
        for cx in (0.20, 0.42, 0.64, 0.86):
            if abs(x - cx) < 0.055:
                flute = 0.12 * math.sin((x - cx) / 0.055 * math.pi * 3)
                v = max(v, 0.52 + flute + 0.28 * (1 - abs(x - cx) / 0.055))
        if 0.08 <= x <= 0.98 and y < 0.36:
            v = max(v, 0.45)
    if 0.84 <= y <= 0.94 and 0.06 <= x <= 1.02:  # base
        v = max(v, 0.62 if y < 0.89 else 0.42)
    return v


def colosseum(x, y):
    # anfiteatro em 3 andares de arcos, recortado em arco na direita
    v = 0.0
    dx = (x - 0.62) / 0.44
    dy = (y - 0.50) / 0.50
    r = math.sqrt(dx * dx + dy * dy)
    if r <= 1.0 and y >= 0.06:
        v = 0.42 + 0.45 * max(0.0, 1 - r * 0.7)
        band = int((y - 0.06) / 0.29)
        if band < 3:
            local_y = ((y - 0.06) % 0.29) / 0.29
            col = (x - 0.10) / 0.105
            in_arch = (col - math.floor(col)) - 0.5
            arch_open = (
                abs(in_arch) < 0.29 and local_y > 0.24 and (local_y - 0.24) < 0.66
            )
            if arch_open:
                v *= 0.22
            elif abs(in_arch) < 0.38:
                v = min(1.0, v + 0.22)
        if 0.24 <= y <= 0.28 or 0.53 <= y <= 0.57 or 0.82 <= y <= 0.86:
            v = min(1.0, v + 0.20)
    return v


def render(fn, seed):
    rows = []
    for j in range(H):
        y = j / (H - 1)
        line = []
        for i in range(W):
            x = i / (W - 1)
            v = fn(x, y)
            # recorte diagonal suave + degradê para a esquerda e para baixo (como nas refs)
            fade = max(0.0, min(1.0, (x - 0.04) * 1.45)) * max(
                0.12, 1 - max(0.0, y - 0.62) * 1.6
            )
            dither = ((i * 37 + j * 17 + seed) % 11 - 5) / 55.0
            k = max(0.0, min(0.999, v * fade + dither))
            line.append(CHARS[int(k * len(CHARS))])
        rows.append("".join(line).rstrip())
    return "\n".join(rows)


arte = {
    "aberto": render(temple, 3),
    "medida": render(colosseum, 7),
}
out = os.path.join(os.path.dirname(__file__), "..", "js", "halftone.js")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write(
        "/* Arte ASCII/halftone gerada por tools/gerar-halftone.py - nao editar a mao. */\n"
    )
    f.write("window.NZ_ARTE = " + json.dumps(arte, ensure_ascii=False) + ";\n")
print(out, {k: len(v) for k, v in arte.items()})
