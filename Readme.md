# NZ — portfólio / nzstudios

Código aberto com números verificáveis: plugins para Minecraft, automações, web e agentes.

- Site: https://nz12two.github.io/portfolio/
- Catálogo: https://nz12two.github.io/portfolio/catalogo/
- GitHub: https://github.com/nz12two
- Discord: https://discord.gg/nYD6A2mpVm

## Medição atual (31/12/2026)

| Fato | Número |
|---|---|
| Repositórios públicos | 5 |
| Linhas de código | 13,76 MB |
| Linguagens | 6 |
| Endpoints de API mapeados | 2.085 |
| Detectores heurísticos (AntiXray) | 19+ |
| Downloads semanais de `@nz12two/opencode-agent-memory` | 1.512 (v0.9.5, MIT) |

## Projetos

- **opencode-agent-memory** — blocos de memória editáveis estilo Letta + journal append-only para OpenCode. `@nz12two/opencode-agent-memory` v0.9.5, MIT, 1.512 downloads semanais.
- **AntiXray** — detecção modular de x-ray para Paper 1.21.4+, 19+ detectores em 3 tiers e motor de risco temporal.
- **Banzinho** — agente de engenharia local: 28 subsistemas, 38 verificadores que quebram a build se uma regra da constitution sumir. Fechado, sob consulta.
- **OpenDex** — índice e busca sobre dados públicos, 2.085 endpoints mapeados.
- **API Directory** — catálogo de APIs públicas.
- **Portfolio** — este site, com catálogo filtrável e prova medida.

## Local

```bash
python -m http.server 8765
# http://127.0.0.1:8765/
```

Os dados do catálogo ficam em `catalogo/dados/produtos.json` + `vip.json`; `python tools/gerar-catalogo.py` achata em `catalogo/dados/catalogo.json` e `catalogo.js`.
