"""Equivalente a tools/gerar-catalogo.js (CommonJS bloqueado por package.json
type=module na raiz do usuario): achata produtos.json + vip.json em
catalogo/dados/catalogo.json e catalogo.js."""

import json, os, unicodedata
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(ROOT, "catalogo", "dados")


def ler(f):
    with open(os.path.join(DADOS, f), encoding="utf-8") as fp:
        return json.load(fp)


def chave(s):
    s = "".join(
        c
        for c in unicodedata.normalize("NFD", str(s))
        if unicodedata.category(c) != "Mn"
    )
    return s.lower().strip()


doc = ler("produtos.json")
produtos = doc.get("produtos", [])
TIPOS = doc.get("tipos", [])
vip = ler("vip.json").get("produtos", {})

itens = []
for i, p in enumerate(produtos, 1):
    v = vip.get(p["slug"], {"gratis": [], "vip": []})
    haystack = " ".join(
        [
            p["nome"],
            p["tagline"],
            p["categoria"],
            " ".join(p.get("stack", [])),
            " ".join(p.get("para_quem", [])),
        ]
    ).lower()
    preco = chave(p["preco"])
    itens.append(
        {
            "i": i,
            "slug": p["slug"],
            "nome": p["nome"],
            "tagline": p["tagline"],
            "categoria": p["categoria"],
            "tipo": p.get("tipo"),
            "tipoRotulo": next(
                (t["rotulo"] for t in TIPOS if t["slug"] == p.get("tipo")),
                p["categoria"],
            ),
            "categoriaMkt": p.get("categoria_mkt"),
            "desde": p.get("desde"),
            "dominio": p.get("dominio"),
            "status": p["status"],
            "statusTexto": {
                "estavel": "estável",
                "beta": "beta",
                "em-producao": "em produção",
                "privado": "fechado",
            }.get(p["status"], p["status"]),
            "privado": p["status"] == "privado",
            "distribuicao": p.get("distribuicao"),
            "statusExtra": p.get("status_extra"),
            "diferenca": p.get("diferenca"),
            "oQueFaz": p.get("o_que_faz", []),
            "licencaNota": p.get("licenca_nota"),
            "preco": p["preco"],
            "precoChave": "gratis"
            if preco.startswith("gratuit")
            else "consulta"
            if preco.startswith("sob")
            else "pago",
            "licenca": p["licenca"],
            "stack": p.get("stack", []),
            "stackChaves": [chave(s) for s in p.get("stack", [])],
            "repo": p.get("repo"),
            "site": p.get("site"),
            "inicial": (p["nome"][0] or "#").upper(),
            "imagem": p.get("imagem"),
            "imagemAlt": p.get("imagem_alt"),
            "capturadoEm": p.get("capturado_em"),
            "imagemMotivo": p.get("imagem_motivo"),
            "temGratis": bool(v.get("gratis")),
            "temVip": bool(v.get("vip")),
            "nGratis": len(v.get("gratis", [])),
            "nVip": len(v.get("vip", [])),
            "passos": len(p.get("instalacao", [])),
            "home": p.get(
                "home", {"descricao": p["tagline"], "tags": (p.get("stack") or [])[:2]}
            ),
            "prova": p.get("prova"),
            "busca": haystack,
        }
    )

saida = {
    "gerado_em": datetime.now(timezone.utc).isoformat(),
    "total": len(itens),
    "tipos": TIPOS,
    "categoriasMkt": doc.get("categorias_mkt", []),
    "dominios": sorted({i["dominio"] for i in itens if i["dominio"]}),
    "facetas": {
        "tipo": [t["slug"] for t in TIPOS],
        "categoria": sorted({i["categoria"] for i in itens}),
        "preco": list({i["precoChave"] for i in itens}),
        "status": list({i["status"] for i in itens}),
        "licenca": sorted({i["licenca"] for i in itens}),
        "dominio": sorted({i["dominio"] for i in itens if i["dominio"]}),
        "stack": sorted({s for i in itens for s in i["stack"]}),
    },
    "itens": itens,
    "vip": {"produtos": vip},
}

with open(
    os.path.join(DADOS, "catalogo.json"), "w", encoding="utf-8", newline="\n"
) as f:
    json.dump(saida, f, ensure_ascii=False, indent=2)
    f.write("\n")
with open(os.path.join(DADOS, "catalogo.js"), "w", encoding="utf-8", newline="\n") as f:
    f.write("/* Gerado por tools/gerar-catalogo.py — nao editar a mao. */\n")
    f.write(
        "window.CATALOGO = "
        + json.dumps(saida, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )

print(f"{len(itens)} itens -> catalogo.json + catalogo.js")
print("  slugs:", ", ".join(i["slug"] for i in itens))
