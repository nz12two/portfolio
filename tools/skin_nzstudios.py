"""Aplica a identidade nzstudios e o link do Discord nas paginas secundarias."""

import os, re, glob

ROOT = "C:/Users/Lucas/AppData/Local/Temp/opencode/nz-portfolio-work"
DISCORD = "https://discord.gg/nYD6A2mpVm"
pags = [os.path.join(ROOT, "conta.html")] + sorted(
    glob.glob(os.path.join(ROOT, "catalogo", "*.html"))
)
for p in pags:
    s = open(p, encoding="utf-8").read()
    orig = s
    for old, new in [
        ("https://discord.com/users/1223791822795575400", DISCORD),
        ("assets/brand/", "assets/nzstudios/"),
        ("../assets/brand/", "../assets/nzstudios/"),
        ('content="#0d0e13"', 'content="#040B27"'),
        ('content="#060E2C"', 'content="#040B27"'),
        ("studio.css?v=10", "studio.css?v=11"),
        ("catalogo.css?v=10", "catalogo.css?v=11"),
        ("conta.css?v=10", "conta.css?v=11"),
        ("produto.css?v=10", "produto.css?v=11"),
        (
            "family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500",
            "family=Geist:wght@400;500;600;700;800&family=Geist+Pixel+Square:wght@400;700&family=JetBrains+Mono:wght@400;500",
        ),
    ]:
        s = s.replace(old, new)
    prefix = "../" if os.path.dirname(p).endswith("catalogo") else ""
    s = re.sub(
        r'<svg viewBox="0 0 512 512" aria-hidden="true"><g fill="currentColor">.*?</g></svg>',
        f'<span class="brand-mark" aria-hidden="true"><img src="{prefix}assets/nzstudios/blob-navy.png" alt=""></span>',
        s,
        flags=re.S,
    )
    if s != orig:
        open(p, "w", encoding="utf-8", newline="").write(s)
        print("skin:", os.path.relpath(p, ROOT))

mp = os.path.join(ROOT, "site.webmanifest")
m = (
    open(mp, encoding="utf-8")
    .read()
    .replace("assets/brand/", "assets/nzstudios/")
    .replace("#060E2C", "#040B27")
    .replace("#0d0e13", "#040B27")
)
open(mp, "w", encoding="utf-8", newline="").write(m)
print("manifest ok")
