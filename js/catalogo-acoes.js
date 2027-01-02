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
    '': { tag: 'medido', card: ['6', 'produtos'], prompt: 'qual é o estado real de cada produto?', steps: [
      ['Fonte única', 'produtos.json + vip.json'],
      ['Número com origem', 'npm, GitHub ou medição direta'],
      ['Estado declarado', 'estável, beta ou privado']
    ]},
    'plugin': { tag: '19+ detectores', card: ['19+', 'detectores'], prompt: 'o que o AntiXray detecta?', steps: [
      ['Coleta', 'block break, movimento e sessão'],
      ['Detectores', '19+ em três tiers: Fast, Medium, Heavy'],
      ['Calibração', 'threshold ajustado ao seu servidor no Sob medida']
    ]},
    'biblioteca': { tag: '1.512 / semana', card: ['1.512', 'por semana'], prompt: 'como a memória sobrevive ao OpenCode?', steps: [
      ['Pacote', '@nz12two/opencode-agent-memory v0.9.5 · MIT'],
      ['Blocos', 'profile, human e project editáveis'],
      ['Journal', 'append-only com recibo entre sessões']
    ]},
    'agente': { tag: '38 verificadores', card: ['38', 'verificadores'], prompt: 'como o agente não alucina estado?', steps: [
      ['Claim', 'arquivos travados por sessão'],
      ['Verificação', '38 checagens leem a constitution'],
      ['Recibo', 'journal do que foi feito e do que falhou']
    ]},
    'ferramenta': { tag: '2.085 APIs', card: ['2.085', 'APIs'], prompt: 'como uma API pública é medida?', steps: [
      ['Sondagem', 'latência real medida pelo CI'],
      ['Filtro', 'separa fora do ar de bloqueio de CORS'],
      ['Publicação', 'número com data e fonte']
    ]},
    'jogo': { tag: 'experimento', card: ['1', 'simulação'], prompt: 'como a simulação multi-agente roda?', steps: [
      ['Grafo', 'cidades reais do OpenStreetMap'],
      ['Agentes', 'empresas competindo no mesmo grafo'],
      ['Leitura', 'resultado e decisão registrados']
    ]}
  };

  /* REF 2 · pills e nos do fluxo trocam o console (catalogo.js já filtra o inventário) */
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
    var val = $('#flowValor'), rot = $('#flowRotulo');
    if (val) val.textContent = t.card[0];
    if (rot) rot.textContent = t.card[1];
    document.querySelectorAll('.cat-flow__node, .cat-flow__path, .cat-flow__hit').forEach(function (n) {
      n.classList.toggle('on', n.getAttribute('data-flow') === tipo);
    });
  }
  ['#heroTipos', '#segTipo'].forEach(function (sel) {
    var box = $(sel);
    if (box) box.addEventListener('click', function (e) {
      var pill = e.target.closest('[data-tipo]');
      if (pill) atualizaConsole(pill.getAttribute('data-tipo') || '');
    });
  });
  document.querySelectorAll('.cat-flow__hit').forEach(function (bt) {
    bt.addEventListener('click', function () {
      var tipo = bt.getAttribute('data-flow');
      var pill = document.querySelector('#heroTipos [data-tipo="' + tipo + '"]');
      if (pill) pill.click(); else atualizaConsole(tipo);
    });
  });
  atualizaConsole('');

  /* REF 1 · simulação de sessão OpenCode com @nz12two/opencode-agent-memory */
  var CENARIOS = [
    { k: 'sessao', ic: 'grid', nome: 'Abrir sessão', prompt: 'onde deixei a decisão sobre o calendário do Blob?', linhas: [
      { quem: 'plugin', texto: '@nz12two/opencode-agent-memory v0.9.5 · carregando profile, human, project', medida: true },
      { quem: 'plugin', texto: 'journal: 4 entradas append-only · última 2027-01-01', medida: true },
      { quem: 'opencode', texto: 'A decisão vale: 20 variações em 3 trilhas; o Blob do dia troca sozinho nas datas reais (Carnaval 09/02, Páscoa 28/03).' },
      { quem: 'opencode', texto: 'Nada foi reescrito no histórico — só um recibo novo no journal.' }
    ]},
    { k: 'blocos', ic: 'box', nome: 'Blocos', prompt: 'quais blocos estão carregados agora?', linhas: [
      { quem: 'plugin', texto: 'profile · 1 bloco · parceiro de bancada, voz seca', medida: true },
      { quem: 'plugin', texto: 'human · 1 bloco · preferências de UI e canais', medida: true },
      { quem: 'plugin', texto: 'project · 1 bloco · nz12two/portfolio, estado corrente', medida: true },
      { quem: 'opencode', texto: '3 blocos editáveis, carregados sob demanda — você decide o que entra no contexto.' }
    ]},
    { k: 'journal', ic: 'paper', nome: 'Journal', prompt: 'registra o que acabou de ser corrigido', linhas: [
      { quem: 'plugin', texto: 'append-only · grava 1 entrada, sem sobrescrever a anterior', medida: true },
      { quem: 'opencode', texto: 'FEITO: datas 14-02, 31-10 e 25-12 corrigidas para MM-DD; órfãos removidos.' },
      { quem: 'opencode', texto: 'FALHOU: nada — 20 assets verificados, 0 arquivos faltando.', medida: true },
      { quem: 'opencode', texto: 'VALE AMANHÃ: próximo evento do Blob é Carnaval em 09/02/2027.' }
    ]},
    { k: 'medicao', ic: 'plug', nome: 'Medir no npm', prompt: 'qual é a prova real desse plugin?', linhas: [
      { quem: 'voce', texto: '$ npm install @nz12two/opencode-agent-memory' },
      { quem: 'plugin', texto: 'v0.9.5 · MIT · sem serviço externo nem conta', medida: true },
      { quem: 'opencode', texto: '1.512 downloads semanais no npm, medidos em 31/12/2026.', medida: true },
      { quem: 'opencode', texto: 'Fonte: npmjs.com/package/@nz12two/opencode-agent-memory' }
    ]}
  ];
  var POR_CEN = {};
  CENARIOS.forEach(function (c) { POR_CEN[c.k] = c; });
  var cenAtual = 'sessao', soMedida = false;
  var side = $('#insideSide'), chat = $('#insideChat'), cenBox = $('#insideCenarios'), foot = $('#insideFooter');
  function renderInside() {
    var c = POR_CEN[cenAtual];
    if (side) side.innerHTML = CENARIOS.map(function (x) {
      return '<button type="button" data-cen="' + x.k + '" title="' + x.nome +
        '" class="' + (cenAtual === x.k ? 'on' : '') + '" aria-pressed="' + (cenAtual === x.k) + '">' +
        (window.NZICONE ? window.NZICONE(x.ic, 15) : '') + '</button>';
    }).join('');
    if (cenBox) cenBox.innerHTML = CENARIOS.map(function (x) {
      return '<button type="button" data-cen="' + x.k + '" class="inside__cen' + (cenAtual === x.k ? ' on' : '') +
        '" aria-pressed="' + (cenAtual === x.k) + '">' + x.nome + '</button>';
    }).join('');
    var vis = c.linhas.filter(function (l) { return !soMedida || l.medida; });
    if (chat) chat.innerHTML = '<p class="inside__prompt">' + c.prompt + '</p>' + vis.map(function (l) {
      return '<div class="inside__msg inside__msg--' + l.quem + '">' +
        '<span class="inside__who">' + (l.quem === 'voce' ? 'você' : l.quem === 'plugin' ? 'memory' : 'opencode') + '</span>' +
        '<span class="inside__txt">' + l.texto + '</span></div>';
    }).join('');
    if (foot) foot.textContent = vis.length + ' de ' + c.linhas.length + ' linhas · 0 inventadas';
  }
  var frame = $('#insideFrame');
  if (frame) {
    frame.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cen], #insideMedicao');
      if (!b) return;
      if (b.id === 'insideMedicao') {
        soMedida = !soMedida;
        b.setAttribute('aria-pressed', String(soMedida));
        b.classList.toggle('on', soMedida);
        renderInside();
      } else if (b.hasAttribute('data-cen')) {
        cenAtual = b.getAttribute('data-cen');
        renderInside();
      }
    });
    renderInside();
  }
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
  var IC_LINHA = { codigo: 'paper', gratis: 'box', config: 'gear', suporte: 'plug', builds: 'bolt', escopo: 'briefcase', contrato: 'paper' };
  function renderCompare() {
    var hi = $('#compareHi'), cnt = $('#compareCount');
    var vipLinhas = (VIP[prod] && VIP[prod].vip) || [];
    if (hi) hi.innerHTML = '<b>Sob medida · ' + prod + '</b><span>' + (vipLinhas[0] || '') + '</span>';
    if (cnt) cnt.textContent = soDif && soDif.checked
      ? LINHAS.length - LINHAS.filter(function (l) { return l.mes; }).length + ' diferenças'
      : LINHAS.length + ' recursos';
    if (!body) return;
    var lista = LINHAS.filter(function (l, idx) { return todos || idx < 5; });
    body.innerHTML = lista.map(function (l, idx) {
      var c = cells(l), detalhe = l.nota || vipLinhas.slice(0, 4).join(' · ');
      var ic = window.NZICONE ? window.NZICONE(IC_LINHA[l.k] || 'box', 14) : '';
      return '<tr class="' + (l.mes ? 'mes' : '') + '">' +
        '<td><button type="button" class="cmp-feat" data-row="' + idx + '" aria-expanded="false">' +
        '<span class="cmp-ic" aria-hidden="true">' + ic + '</span><span>' + l.nome + '</span>' + chev + '</button></td>' + c[0] + c[1] + '</tr>' +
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
    renderCompare();
  });
  if (mais) mais.addEventListener('click', function () { todos = !todos; renderCompare(); });
  renderCompare();

  /* nav: o avatar acompanha o Blob do dia */
  document.addEventListener('blob:variacao', function (e) {
    var mark = document.querySelector('.brand-mark img');
    if (mark && e.detail && e.detail.grupo !== 'base') mark.src = e.detail.src;
  });
})();
