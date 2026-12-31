/* Interações das 4 refs, ligadas a catalogo.js + vip.json. */
(function () {
  var C = window.CATALOGO, VIP = (C && C.vip && C.vip.produtos) || {};
  if (!C) return;
  var $ = function (s) { return document.querySelector(s); };
  var itens = C.itens || [];
  var fmt = function (n) { return Number(n).toLocaleString('pt-BR'); };

  /* arte halftone das cards de nível (ref 3) */
  if (window.NZ_ARTE) {
    [['#arteAberto', 'aberto'], ['#arteMedida', 'medida']].forEach(function (par) {
      var el = $(par[0]);
      if (el && window.NZ_ARTE[par[1]]) {
        var pre = document.createElement('pre');
        pre.textContent = window.NZ_ARTE[par[1]];
        el.appendChild(pre);
      }
    });
  }

  var TRILHAS = {
    '': { tag: 'medido', prompt: 'qual é o estado real de cada produto?', steps: [
      ['Fonte única', 'produtos.json + vip.json'],
      ['Número com origem', 'npm, GitHub ou medição direta'],
      ['Estado declarado', 'estável, beta ou privado']
    ]},
    'plugin': { tag: '19+ detectores', prompt: 'o que o AntiXray detecta?', steps: [
      ['Coleta', 'block break, movimento e sessão'],
      ['Detectores', '19+ em três tiers: Fast, Medium, Heavy'],
      ['Calibração', 'threshold ajustado ao seu servidor no Sob medida']
    ]},
    'biblioteca': { tag: '1.512 / semana', prompt: 'como a memória sobrevive ao OpenCode?', steps: [
      ['Pacote', '@nz12two/opencode-agent-memory v0.9.5 · MIT'],
      ['Blocos', 'profile, human e project editáveis'],
      ['Journal', 'append-only com recibo entre sessões']
    ]},
    'agente': { tag: '38 verificadores', prompt: 'como o agente não alucina estado?', steps: [
      ['Claim', 'arquivos travados por sessão'],
      ['Verificação', '38 checagens leem a constitution'],
      ['Recibo', 'journal do que foi feito e do que falhou']
    ]},
    'ferramenta': { tag: '2.085 APIs', prompt: 'como uma API pública é medida?', steps: [
      ['Sondagem', 'latência real medida pelo CI'],
      ['Filtro', 'separa fora do ar de bloqueio de CORS'],
      ['Publicação', 'número com data e fonte']
    ]},
    'jogo': { tag: 'experimento', prompt: 'como a simulação multi-agente roda?', steps: [
      ['Grafo', 'cidades reais do OpenStreetMap'],
      ['Agentes', 'empresas competindo no mesmo grafo'],
      ['Leitura', 'resultado e decisão registrados']
    ]}
  };

  /* REF 2 · pills do hero trocam o console (catalogo.js já filtra o inventário) */
  function atualizaConsole(tipo) {
    var t = TRILHAS[tipo] || TRILHAS[''];
    var tag = $('#consoleTag'), prompt = $('#consolePrompt'), steps = $('#consoleSteps'), cta = $('#consoleCta');
    if (tag) tag.textContent = t.tag;
    if (prompt) prompt.innerHTML = '<b>' + t.prompt + '</b>';
    if (steps) steps.innerHTML = t.steps.map(function (s, i) {
      return '<div class="cat-cstep"><span class="cat-cstep__n">' + (i + 1) + '</span><div><b>' + s[0] + '</b><span>' + s[1] + '</span></div></div>';
    }).join('');
    if (cta) cta.innerHTML = '▷ Explorar os ' + (tipo ? itens.filter(function (i) { return i.tipo === tipo; }).length : itens.length) +
      ' <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  }
  ['#heroTipos', '#segTipo'].forEach(function (sel) {
    var box = $(sel);
    if (box) box.addEventListener('click', function (e) {
      var pill = e.target.closest('[data-tipo]');
      if (pill) atualizaConsole(pill.getAttribute('data-tipo') || '');
    });
  });

  /* REF 1 · janela "Por dentro" interativa */
  var RAIL = [
    { k: '', ic: 'grid', nome: 'todos' },
    { k: 'plugins', ic: 'paper', nome: 'plugins' },
    { k: 'ferramentas', ic: 'wrench', nome: 'ferramentas' },
    { k: 'agentes', ic: 'bot', nome: 'agentes' },
    { k: 'jogos', ic: 'pad', nome: 'jogos' },
    { k: 'apis', ic: 'plug', nome: 'apis' },
    { k: 'bibliotecas', ic: 'box', nome: 'bibliotecas' }
  ];
  var mockCat = '', mockMed = false, mockQ = '';
  var side = $('#insideSide'), lines = $('#insideLines'), foot = $('#insideFooter'), search = $('#insideQ');
  function renderMock() {
    if (side) side.innerHTML = RAIL.filter(function (r) {
      return !r.k || itens.some(function (i) { return i.categoriaMkt === r.k; });
    }).map(function (r) {
      return '<button type="button" data-cat="' + r.k + '" title="' + r.nome +
        '" class="' + (mockCat === r.k ? 'on' : '') + '" aria-pressed="' + (mockCat === r.k) + '">' +
        (window.NZICONE ? window.NZICONE(r.ic, 15) : '') + '</button>';
    }).join('');
    var q = mockQ.trim().toLowerCase();
    var lista = itens.filter(function (i) {
      if (mockCat && i.categoriaMkt !== mockCat) return false;
      if (mockMed && !i.prova) return false;
      if (q && [i.nome, i.slug, i.tagline, (i.stack || []).join(' ')].join(' ').toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (lines) lines.innerHTML = lista.length ? lista.map(function (i) {
      var txt = i.prova ? fmt(i.prova.num) + (i.slug === 'antixray' ? '+' : '') + ' ' + i.prova.unidade : (i.statusTexto || i.status || '');
      return '<button type="button" data-slug="' + i.slug + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>' +
        '<span>' + i.slug + '</span><em>' + txt + '</em></button>';
    }).join('') : '<div class="inside__vazio">nenhum produto com essa combinação</div>';
    if (foot) foot.textContent = lista.length + ' de ' + itens.length + ' itens · 0 inventados';
  }
  var frame = $('#insideFrame');
  if (frame) {
    frame.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat], [data-slug], #insideMedicao');
      if (!b) return;
      if (b.id === 'insideMedicao') {
        mockMed = !mockMed;
        b.setAttribute('aria-pressed', String(mockMed));
        b.classList.toggle('on', mockMed);
        renderMock();
      } else if (b.hasAttribute('data-cat')) {
        mockCat = b.getAttribute('data-cat');
        renderMock();
      } else if (b.hasAttribute('data-slug')) {
        location.href = b.getAttribute('data-slug') + '.html';
      }
    });
    if (search) search.addEventListener('input', function (e) { mockQ = e.target.value; renderMock(); });
    renderMock();
  }
  var aplicar = $('#insideAplicar');
  if (aplicar) aplicar.addEventListener('click', function () {
    var alvo = document.querySelector('#cats [data-cat="' + mockCat + '"]');
    if (alvo) alvo.click();
  });
  function tour() {
    var features = [].slice.call(document.querySelectorAll('.inside__f'));
    features.forEach(function (f, i) {
      setTimeout(function () {
        features.forEach(function (x) { x.classList.remove('tour-on'); });
        f.classList.add('tour-on');
      }, i * 650);
    });
    setTimeout(function () { features.forEach(function (x) { x.classList.remove('tour-on'); }); }, features.length * 650 + 900);
  }
  ['#verTour', '#verTour2'].forEach(function (sel) {
    var b = $(sel);
    if (b) b.addEventListener('click', tour);
  });

  /* REF 4 · tabela de comparação alimentada por vip.json */
  var chaves = ['antixray', 'api-directory', 'opendex', 'empresas-mundo'];
  var cp = $('#compareProd'), body = $('#compareBody'), soDif = $('#soDif'), table = $('#compareTable'), mais = $('#compareMais');
  var prod = 'antixray', expandido = false, todos = false;
  var chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';
  var LINHAS = [
    { k: 'codigo', nome: 'Código-fonte e licença', mes: true,
      free: 'Aberto no GitHub', pro: 'O mesmo código',
      nota: 'Nada é trancado: o que muda é calibração, suporte e serviço combinado antes.' },
    { k: 'gratis', nome: 'O que entra no nível aberto', freeL: true, proL: true },
    { k: 'config', nome: 'Configuração calibrada', free: '—', pro: '✓', proNota: 'vip[0]' },
    { k: 'suporte', nome: 'Suporte direto no Discord', free: '—', pro: '✓', proNota: 'vip[1]' },
    { k: 'builds', nome: 'Builds antecipadas', free: '—', pro: '✓', proNota: 'vip[2]' },
    { k: 'escopo', nome: 'Escopo por escrito', mes: true, free: 'Sem contrato', pro: 'Combinado antes de começar',
      nota: 'Mão de obra R$ 7,00 fixa; volume, urgência e integração são combinados por escrito.' },
    { k: 'contrato', nome: 'Contrato e pagamento', mes: true, free: 'Não se aplica', pro: 'Pelo Discord',
      nota: 'Nada é cobrado sem combinado antes.' }
  ];
  function cells(l) {
    if (l.freeL) {
      var g = (VIP[prod] && VIP[prod].gratis) || [];
      var v = (VIP[prod] && VIP[prod].vip) || [];
      return [
        '<td class="val">' + (g[0] || '—') + '</td>',
        '<td class="val col-pro">' + (v[0] || '—') + '</td>'
      ];
    }
    var pn = l.proNota && l.proNota.indexOf('vip[') === 0
      ? ((VIP[prod] && VIP[prod].vip) || [])[+l.proNota.slice(4)] : null;
    return [
      '<td class="val">' + (l.free === '—' ? '<span class="nao">—</span>' : l.free) + '</td>',
      '<td class="val col-pro">' + (l.pro === '✓' ? '<span class="sim">✓</span>' : l.pro) +
        (pn ? '<span class="cmp-nota">' + pn + '</span>' : '') + '</td>'
    ];
  }
  function renderCompare() {
    if (!body) return;
    var lista = LINHAS.filter(function (l, idx) { return todos || idx < 5; });
    body.innerHTML = lista.map(function (l, idx) {
      var c = cells(l), detalhe = l.nota || ((VIP[prod] && VIP[prod].vip) || []).slice(0, 4).join(' · ');
      return '<tr class="' + (l.mes ? 'mes' : '') + '">' +
        '<td><button type="button" class="cmp-feat" data-row="' + idx + '" aria-expanded="false">' +
        '<span>' + l.nome + '</span>' + chev + '</button></td>' + c[0] + c[1] + '</tr>' +
        '<tr class="cmp-detalhe" data-det="' + idx + '" hidden><td colspan="3">' + detalhe + '</td></tr>';
    }).join('');
    if (mais) mais.textContent = todos ? 'Mostrar menos ∧' : 'Ver todos os ' + LINHAS.length + ' recursos ∨';
  }
  if (cp) {
    cp.innerHTML = chaves.map(function (k) {
      return '<button type="button" data-prod="' + k + '" class="' + (k === prod ? 'on' : '') + '">' + k + '</button>';
    }).join('');
    cp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-prod]');
      if (!b) return;
      prod = b.getAttribute('data-prod');
      cp.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var scope = $('#compareScope'); if (scope) scope.textContent = prod;
      renderCompare();
    });
  }
  if (body) body.addEventListener('click', function (e) {
    var b = e.target.closest('.cmp-feat');
    if (!b) return;
    var on = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!on));
    var det = body.querySelector('[data-det="' + b.getAttribute('data-row') + '"]');
    if (det) det.hidden = on;
  });
  if (soDif) soDif.addEventListener('change', function () {
    if (table) table.classList.toggle('dif', soDif.checked);
  });
  if (mais) mais.addEventListener('click', function () { todos = !todos; renderCompare(); });
  renderCompare();

  /* nav: o avatar acompanha o Blob do dia */
  document.addEventListener('blob:variacao', function (e) {
    var mark = document.querySelector('.brand-mark img');
    if (mark && e.detail && e.detail.grupo !== 'base') mark.src = e.detail.src;
  });
})();
