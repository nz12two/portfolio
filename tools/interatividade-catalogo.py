"""Torna o catalogo truly interativo (refs 1/2/3/4) e integra o calendario do Blob."""

import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "catalogo", "index.html")
s = open(P, encoding="utf-8").read()

# 1) carrega CSS e JS do calendario do Blob (caminho relativo a catalogo/)
s = s.replace(
    '<link rel="stylesheet" href="../css/catalogo.css?v=14">',
    '<link rel="stylesheet" href="../css/catalogo.css?v=15">\n  <link rel="stylesheet" href="../css/blob-eventos.css?v=15">',
)
s = s.replace(
    '<script src="../js/catalogo.js?v=13" defer></script>',
    '<script src="../js/catalogo.js?v=15" defer></script>\n<script src="../js/blob-eventos.js?v=15" defer></script>',
)

# 2) hero: link "Ver o tour completo" (ref 1) + painel com ids para troca por trilha
s = s.replace(
    '<a class="cat-console__link" href="#planos">Ver planos ↗</a>',
    '<a class="cat-console__link" href="#por-dentro" id="verTour">Ver o tour completo →</a>',
)
s = s.replace(
    '<div class="cat-console__prompt"><b>qual é o estado real de cada produto?</b></div>',
    '<div class="cat-console__prompt" id="consolePrompt"><b>qual é o estado real de cada produto?</b></div>',
)
s = s.replace(
    '<div class="cat-console__steps">',
    '<div class="cat-console__steps" id="consoleSteps">',
)
s = s.replace(
    '<span class="cat-console__tag">medido</span>',
    '<span class="cat-console__tag" id="consoleTag">medido</span>',
)
s = s.replace(
    '<a class="btn-light" href="#resultado">▷ Explorar os 6',
    '<a class="btn-light" href="#resultado" id="consoleCta">▷ Explorar os 6',
)

# 3) "Por dentro": mockup interativo em vez de aria-hidden decorativo
s = s.replace(
    '<div class="inside__frame" aria-hidden="true">',
    '<div class="inside__frame" id="insideFrame">',
)
s = s.replace(
    """        <div class="inside__side">
          <b>prateleiras</b>
          <span class="on">todos · 6</span>
          <span>agentes · 2</span>
          <span>plugins · 1</span>
          <span>ferramentas · 2</span>
          <span>bibliotecas · 1</span>
        </div>
        <div class="inside__main">
          <div class="inside__chip">mostre só o que tem medição</div>
          <div class="inside__lines">
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>opencode-agent-memory · 1.512 downloads/semana</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>antixray · 19+ detectores em Paper 1.21.4</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>api-directory · 2.885 APIs sondadas</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>opendex · 372 repos e pacotes no índice</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>banzinho · 28 subsistemas / 38 verificadores</div>
            <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>empresas-mundo · simulação multi-agente</div>
          </div>
          <div class="inside__footer">fonte: catalogo/dados/catalogo.js · 6 itens · 0 inventados</div>
        </div>""",
    """        <div class="inside__side" id="insideSide" role="group" aria-label="Prateleiras do painel">
          <b>prateleiras</b>
        </div>
        <div class="inside__main">
          <button type="button" class="inside__chip" id="insideMedicao" aria-pressed="false">mostre só o que tem medição</button>
          <div class="inside__lines" id="insideLines"></div>
          <div class="inside__footer" id="insideFooter">fonte: catalogo/dados/catalogo.js · 6 itens · 0 inventados</div>
        </div>""",
)
s = s.replace(
    '<a class="cat-link" style="margin-top:8px" href="#resultado">Ir para o inventário completo →</a>',
    '<a class="cat-link" style="margin-top:8px" href="#resultado" id="insideAplicar">Aplicar ao inventário completo →</a>',
)

# 4) comparacao: toggle segmentado de produto (ref 4) ao lado do switch
s = s.replace(
    """  <div class="compare__bar">
    <label class="switch-lb">
      <input type="checkbox" id="soDif">
      <i aria-hidden="true"></i>
      Só diferenças
    </label>
  </div>""",
    """  <div class="compare__bar">
    <div class="segtoggle" id="compareProd" role="group" aria-label="Produto em foco"></div>
    <label class="switch-lb">
      <input type="checkbox" id="soDif">
      <i aria-hidden="true"></i>
      Só diferenças
    </label>
  </div>""",
)
s = s.replace(
    '<div class="chead__nome">Sob medida</div>',
    '<div class="chead__nome" id="proNome">Sob medida</div>',
)
s = s.replace(
    '<td class="val col-pro"><span class="sim">✓</span> <span class="row-note">threshold no seu hardware</span></td>',
    '<td class="val col-pro"><span class="sim">✓</span> <span class="row-note" id="proConfig">threshold no seu hardware</span></td>',
)
s = s.replace(
    '<td class="val col-pro"><span class="sim">✓</span> <span class="row-note">suporte e ajuste fino por Discord</span></td>',
    '<td class="val col-pro"><span class="sim">✓</span> <span class="row-note" id="proSuporte">suporte e ajuste fino por Discord</span></td>',
)

# 5) secao do calendario do Blob no fim do catalogo
s = s.replace(
    "</main>",
    """<!-- 06 · BLOB DE EVENTO -->
<section class="cat-sec" id="blob-eventos">
  <div class="cat-sec__head">
    <div>
      <p class="mono">05 / o mascote</p>
      <h2>O <em>Blob</em> de evento</h2>
    </div>
    <p>20 variações temáticas em três trilhas — papéis, materiais e datas reais. A do dia aparece sozinha; clique em qualquer uma para trocar o mascote da página.</p>
  </div>
  <div class="blob-ev" style="margin-top:0;padding-top:0;border-top:0">
    <div class="blob-ev__today" id="blobHoje">
      <div class="blob-ev__box"><img class="blob-ev__img px" src="../assets/nzstudios/blob-hero.png" alt="Blob"></div>
      <div class="blob-ev__txt">
        <span class="blob-ev__nome">Blob</span>
        <span class="blob-ev__nota">mascote base · 28×19</span>
        <span class="blob-ev__motivo">carregando calendário…</span>
      </div>
      <span class="blob-ev__prox"></span>
    </div>
    <div id="blobCalendario"></div>
  </div>
</section>

</main>""",
)

# 6) ajusta caminhos relativos dos assets do Blob no catalogo (blob-eventos.js usa 'assets/...')
#    -> o script detecta o prefixo ../ quando esta em /catalogo/
s = s.replace(
    '<script src="../js/blob-eventos.js?v=15" defer></script>',
    '<script>window.BLOB_PREFIX="../";</script>\n<script src="../js/blob-eventos.js?v=15" defer></script>',
)

open(P, "w", encoding="utf-8", newline="\n").write(s)
print("catalogo/index.html atualizado")
