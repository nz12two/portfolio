/* Interacoes reais do catalogo (refs 1, 2, 4), ligadas a catalogo.js + vip.json. */
(function () {
  var C = window.CATALOGO;
  if (!C) return;
  var $ = function (s) { return document.querySelector(s); };
  var itens = C.itens || [];

  var VIP = {
    'antixray': ['config de produção calibrada para seu servidor (tuning de threshold com base no seu hardware e número de jogadores)', 'suporte direto por Discord para ajuste de falso positivo'],
    'api-directory': ['monitor próprio com alerta quando uma API que você usa cai', 'endpoint próprio com SLA e histórico de latência'],
    'opendex': ['seu próprio catálogo, espelhado e atualizado junto com o meu', 'alerta quando o ecossistema ganha plugin relevante'],
    'empresas-mundo': ['rodar a simulação na sua cidade e no seu grafo real', 'relatório de resultado e leitura do agente']
  };

  var TRILHAS = {
    '': { tag: 'medido', prompt: 'qual é o estado real de cada produto?', steps: [
      ['Fonte única', 'produtos.json + vip.json achatados em catalogo.js'],
      ['Evidência anexada', 'downloads, detectores, repos e verificadores com data'],
      ['Estado honesto', 'beta, estável e fechado escritos como são']
    ]},
    'plugin': { tag: '19+ detectores', prompt: 'como o AntiXray decide punir?', steps: [
      ['Coleta', 'block break, movimento e sessão alimentam 25+ features'],
      ['Detectores', '19+ detectores em 3 tiers — Fast, Medium, Heavy'],
      ['Risk Engine', 'risco temporal + replay dos últimos 5 minutos no flag']
    ]},
    'biblioteca': { tag: '1.512 / semana', prompt: 'como a memória sobrevive ao OpenCode?', steps: [
      ['Instalação', '@nz12two/opencode-agent-memory v0.9.5 · MIT'],
      ['Blocos', 'profile, human e project sob demanda, editáveis'],
      ['Journal', 'append-only com recibo entre sessões']
    ]},
    'agente': { tag: 'fechado', prompt: 'como o agente não alucina estado?', steps: [
      ['Claim', 'arquivos travados por sessão para não sobrescrever'],
      ['Verificação', '38 checagens leem a constitution e quebram a build'],
      ['Recibo', 'journal append-only do que foi feito e do que falhou']
    ]},
    'ferramenta': { tag: '2.885 APIs', prompt: 'como uma API pública é medida?', steps: [
      ['Sondagem', 'latência real medida fora do ar'],
      ['Filtro', 'separa servidor fora do ar de bloqueio de CORS'],
      ['Publicação', 'número com data e fonte, sem prateleira inventada']
    ]},
    'jogo': { tag: 'experimento', prompt: 'como a simulação multi-agente roda?', steps: [
      ['Grafo', 'cidades reais do OpenStreetMap'],
      ['Agentes', 'empresas de entrega competindo no mesmo grafo'],
      ['Leitura', 'resultado e decisão do agente registrados']
    ]}
  };

  /* ---------- REF 2: pills do hero trocam o painel e filtram o inventario ---------- */
  function atualizaConsole(tipo) {
    var t = TRILHAS[tipo] || TRILHAS[''];
    var tag = $('#consoleTag'), prompt = $('#consolePrompt'), steps = $('#consoleSteps'), cta = $('#consoleCta');
    if (tag) tag.textContent = t.tag;
    if (prompt) prompt.innerHTML = '<b>' + t.prompt + '</b>';
    if (steps) steps.innerHTML = t.steps.map(function (s, i) {
      return '<div class="cat-cstep"><span class="cat-cstep__n">' + (i + 1) + '</span><div><b>' + s[0] +
        '</b><p>' + s[1] + '</p></div></div>';
    }).join('');
    if (cta) cta.innerHTML = '▷ Explorar ' + (tipo ? t.steps.length + ' trilha' : itens.length) +
      ' <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  }
  ['#heroTipos', '#segTipo'].forEach(function (sel) {
    var box = $(sel);
    if (box) box.addEventListener('click', function (e) {
      var pill = e.target.closest('[data-tipo]');
      if (pill) atualizaConsole(pill.getAttribute('data-tipo') || '');
    });
  });

  /* ---------- REF 1: mockup "Por dentro" interativo ---------- */
  var CATS = [
    { k: '', nome: 'todos' },
    { k: 'agentes', nome: 'agentes' },
    { k: 'plugins', nome: 'plugins' },
    { k: 'ferramentas', nome: 'ferramentas' },
    { k: 'bibliotecas', nome: 'bibliotecas' },
    { k: 'jogos', nome: 'jogos & simulações' },
    { k: 'apis', nome: 'apis & dados' }
  ];
  var mockCat = '', mockMedicao = false;
  function renderMock() {
    var side = $('#insideSide'), lines = $('#insideLines'), foot = $('#insideFooter');
    if (side) {
      side.innerHTML = '<b>prateleiras</b>' + CATS.map(function (c) {
        var n = c.k ? itens.filter(function (i) { return i.categoriaMkt === c.k; }).length : itens.length;
        if (!n) return '';
        return '<button type="button" data-cat="' + c.k + '" class="' + (mockCat === c.k ? 'on' : '') +
          '" aria-pressed="' + (mockCat === c.k) + '">' + c.nome + ' · ' + n + '</button>';
      }).join('');
    }
    var lista = itens.filter(function (i) {
      return (!mockCat || i.categoriaMkt === mockCat) && (!mockMedicao || !!i.prova);
    });
    if (lines) lines.innerHTML = lista.length ? lista.map(function (i) {
      var txt = i.prova ? i.prova.num.toLocaleString('pt-BR') + ' ' + i.prova.unidade : (i.tagline || '').slice(0, 62);
      return '<button type="button" data-slug="' + i.slug + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>' +
        i.slug + ' · ' + txt + '</button>';
    }).join('') : '<div class="inside__vazio">nenhum item com essa combinação</div>';
    if (foot) foot.textContent = 'fonte: catalogo/dados/catalogo.js · ' + lista.length + ' de ' + itens.length + ' itens · 0 inventados';
  }
  var frame = $('#insideFrame');
  if (frame) {
    frame.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat], [data-slug], #insideMedicao');
      if (!b) return;
      if (b.id === 'insideMedicao') { mockMedicao = !mockMedicao; b.setAttribute('aria-pressed', String(mockMedicao)); b.classList.toggle('on', mockMedicao); renderMock(); return; }
      if (b.hasAttribute('data-cat')) { mockCat = b.getAttribute('data-cat'); renderMock(); return; }
      if (b.hasAttribute('data-slug')) { location.href = b.getAttribute('data-slug') + '.html'; }
    });
    renderMock();
  }
  var aplicar = $('#insideAplicar');
  if (aplicar) aplicar.addEventListener('click', function () {
    var alvo = document.querySelector('#cats [data-cat="' + mockCat + '"]');
    if (alvo) alvo.click();
  });

  /* "Ver o tour completo" (ref 1): destaca as 4 features em sequencia */
  var tour = $('#verTour');
  if (tour) tour.addEventListener('click', function (e) {
    e.preventDefault();
    var features = [].slice.call(document.querySelectorAll('.inside__f'));
    features.forEach(function (f, i) {
      setTimeout(function () {
        features.forEach(function (x) { x.classList.remove('tour-on'); });
        f.classList.add('tour-on');
      }, i * 650);
    });
    setTimeout(function () { features.forEach(function (x) { x.classList.remove('tour-on'); }); }, features.length * 650 + 900);
    var alvo = $('#por-dentro');
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- REF 4: toggle de produto muda o escopo "Sob medida" ---------- */
  var cp = $('#compareProd');
  if (cp) {
    var chaves = Object.keys(VIP);
    cp.innerHTML = chaves.map(function (k, i) {
      return '<button type="button" data-prod="' + k + '" class="' + (i === 0 ? 'on' : '') + '">' + k + '</button>';
    }).join('');
    function setProd(k) {
      var v = VIP[k];
      if (!v) return;
      cp.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-prod') === k); });
      var nome = $('#proNome'), cfg = $('#proConfig'), sup = $('#proSuporte');
      if (nome) nome.textContent = k + ' · Sob medida';
      if (cfg) cfg.textContent = v[0];
      if (sup) sup.textContent = v[1];
    }
    cp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-prod]');
      if (b) setProd(b.getAttribute('data-prod'));
    });
    setProd(chaves[0]);
  }

  /* ---------- nav do catalogo: o avatar troca com o Blob do dia ---------- */
  document.addEventListener('blob:variacao', function (e) {
    var mark = document.querySelector('.brand-mark img');
    if (mark && e.detail && e.detail.grupo !== 'base') mark.src = e.detail.src;
  });
})();
