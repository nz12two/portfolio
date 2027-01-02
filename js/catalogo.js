/* Catálogo — comportamento derivado de window.CATALOGO.
   Busca texto, filtro por tipo/prateleira/domínio/status/preço, ordenação
   (catálogo, prova, nome), pills do hero e toggle da tabela de planos.
   Filtro sem resultado mostra o estado vazio honesto do catálogo. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* barra compacta ao rolar + classes de dock */
  var bar = $('bar');
  addEventListener('scroll', function () {
    bar.classList.toggle('lite', scrollY > 40);
    bar.classList.toggle('compacta', scrollY > 40);
  }, { passive: true });

  var C = window.CATALOGO;
  if (!C || !C.itens) {
    var grid0 = $('grid');
    if (grid0) grid0.innerHTML =
      '<p class="vazio__grande"><b>O catálogo não carregou.</b> A fonte é <b>catalogo/dados/catalogo.js</b> — sem ele esta página fica vazia de propósito.</p>';
    var cont0 = $('contagem');
    if (cont0) cont0.textContent = '0 produtos';
    return;
  }
  var itens = C.itens;
  requestAnimationFrame(function () { document.body.classList.add('aberto'); });

  /* dados auxiliares */
  var provas = {};
  var SO = (itens.find(function (i) { return i.slug === 'banzinho'; }) || {}).statusExtra || {};
  itens.forEach(function (i) {
    provas[i.slug] = i.prova && i.prova.num
      ? Number(i.prova.num).toLocaleString('pt-BR') + (i.slug === 'antixray' ? '+' : '') + ' ' + i.prova.unidade
      : (i.slug === 'banzinho' && SO.verificadores ? SO.verificadores + ' verificadores de regra' : '');
  });
  var nFila = function (s) {
    return String(s == null ? '' : s).replace(/SQLite\/MySQL\/MariaDB\/PostgreSQL/g, 'SQL');
  };

  /* prateleira do marketplace + data de entrada no ar */
  var rotsCat = {};
  ((C && C.categoriasMkt) || []).forEach(function (c) { rotsCat[c.slug] = c.rotulo; });
  var rotCat = function (slug) { return rotsCat[slug] || ''; };
  var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  var quando = function (iso) {
    var p = String(iso || '').split('-');
    if (p.length < 3) return '';
    return p[2] + ' ' + MESES[+p[1] - 1] + ' ' + p[0];
  };

  var grupos = [
    { chave: 'dominio', rotulo: 'domínio' },
    { chave: 'status',  rotulo: 'status' },
    { chave: 'preco',   rotulo: 'preço' }
  ];
  var valores = {
    dominio: (C.dominios || []).map(function (d) { return [d, d]; }),
    status:  [].concat(C.facetas.status || Object.keys(itens.reduce(function (a, i) { a[i.status] = 1; return a; }, {}))),
    preco:   [].concat(C.facetas.preco || ['gratis', 'consulta'])
  };
  var rotulos = { gratis: 'grátis', consulta: 'sob consulta', estavel: 'estável', 'em-producao': 'em produção', privado: 'privado', beta: 'beta' };

  /* deep-link compartilhável */
  var qs = null;
  try { qs = new URLSearchParams(location.search); } catch (e) { qs = { get: function () { return null; } }; }
  var estado = { texto: '', cat: '', tipo: '', dominio: '', status: '', preco: '', ordem: 'catálogo' };
  if (qs.get('q')) estado.texto = qs.get('q');
  if (qs.get('cat')) estado.cat = qs.get('cat');
  if (['tipo', 'dominio', 'status', 'preco'].indexOf(qs.get('f')) !== -1) estado[qs.get('f')] = qs.get('v') || '';
  if (['catálogo', 'prova', 'nome'].indexOf(qs.get('ordem')) !== -1) estado.ordem = qs.get('ordem');

  /* tipos em pills (hero e console, sincronizados) */
  var tiposAtivos = C.tipos.filter(function (t) { return itens.some(function (i) { return i.tipo === t.slug; }); });
  var segHTML = function () {
    return '<button type="button" class="pill-bt' + (estado.tipo ? '' : ' on') + '" data-tipo="">todos <em>' + itens.length + '</em></button>' +
      tiposAtivos.map(function (t) {
        var n = itens.filter(function (i) { return i.tipo === t.slug; }).length;
        return '<button type="button" class="pill-bt' + (estado.tipo === t.slug ? ' on' : '') + '" data-tipo="' + esc(t.slug) + '">' +
          esc(t.rotulo.toLowerCase()) + ' <em>' + n + '</em></button>';
      }).join('');
  };
  var heroTipos = $('heroTipos'), segTipo = $('segTipo');
  var pintaTipos = function () {
    var h = segHTML();
    if (heroTipos) heroTipos.innerHTML = h;
    if (segTipo) segTipo.innerHTML = h.replace(/pill-bt/g, 'seg__bt');
  };

  var chipsHTML = function () {
    return grupos.map(function (g) {
      return '<span class="chipgrupo mono">' + esc(g.rotulo) + '</span>' +
        valores[g.chave].map(function (par) {
          var k = Array.isArray(par) ? par[0] : par;
          var rot = Array.isArray(par) ? (rotulos[k] || par[1]) : (rotulos[k] || k);
          var n = itens.filter(function (i) {
            if (g.chave === 'preco') return (i.precoChave || '') === k;
            return i[g.chave] === k;
          }).length;
          return '<button type="button" class="filtro' + (estado[g.chave] === k ? ' on' : '') + '" data-g="' + g.chave + '" data-k="' + esc(k) + '">'
            + esc(rot) + (n ? '<i>' + n + '</i>' : '') + '</button>';
        }).join('');
    }).join('');
  };
  var painelChips = $('painelChips');
  var pintaFiltros = function () {
    pintaTipos();
    if (painelChips) painelChips.innerHTML = chipsHTML();
    var ativos = ['dominio', 'status', 'preco'].filter(function (k) { return estado[k]; }).length;
    var arc = $('maisCnt');
    if (arc) arc.textContent = ativos ? '(' + ativos + ')' : '';
  };
  pintaFiltros();
  $('ordem').value = estado.ordem;

  /* prateleiras: categoria sem produto continua marcada "chegando" */
  var ICONE_CAT = {
    plugins: 'paper', modpacks: 'box', otimizacoes: 'bolt', automacoes: 'gear',
    ferramentas: 'wrench', apis: 'plug', agentes: 'bot', jogos: 'pad', servicos: 'briefcase'
  };
  var catsBox = $('cats');
  var contaCat = {};
  itens.forEach(function (i) { if (i.categoriaMkt) contaCat[i.categoriaMkt] = (contaCat[i.categoriaMkt] || 0) + 1; });
  var listaCat = C.categoriasMkt || [];

  var pintaCats = function () {
    if (!catsBox) return;
    catsBox.innerHTML =
      '<button type="button" class="cat' + (estado.cat ? '' : ' on') + '" data-cat="">' +
      'todos <em>' + itens.length + '</em></button>' +
      listaCat.map(function (c) {
        var n = contaCat[c.slug] || 0;
        var ic = window.NZICONE ? window.NZICONE(ICONE_CAT[c.slug] || 'box', 15) : '';
        return '<button type="button" class="cat' + (n ? '' : ' cat--vindo') + (estado.cat === c.slug ? ' on' : '') +
          '" data-cat="' + esc(c.slug) + '" title="' + esc(c.desc || '') + '">' +
          (ic ? '<span class="ico">' + ic + '</span>' : '') + esc(c.rotulo) + ' <em>' + (n ? n : 'chegando') + '</em></button>';
      }).join('');
  };
  pintaCats();
  if (catsBox) {
    catsBox.addEventListener('click', function (e) {
      var b = e.target.closest('.cat');
      if (!b) return;
      estado.cat = (estado.cat === b.dataset.cat) ? '' : b.dataset.cat;
      pintaCats();
      aplica();
    });
    var seta = $('catsSeta');
    var noFim = function () { return catsBox.scrollLeft + catsBox.clientWidth >= catsBox.scrollWidth - 4; };
    var atualizaSeta = function () {
      if (!seta) return;
      seta.classList.toggle('volta', noFim());
      seta.setAttribute('aria-label', noFim() ? 'Voltar ao início das prateleiras' : 'Próximas prateleiras');
      seta.title = seta.getAttribute('aria-label');
    };
    if (seta) seta.addEventListener('click', function () {
      if (noFim()) catsBox.scrollTo({ left: 0, behavior: 'smooth' });
      else catsBox.scrollBy({ left: Math.max(260, catsBox.clientWidth * .7), behavior: 'smooth' });
    });
    catsBox.addEventListener('scroll', atualizaSeta, { passive: true });
    window.addEventListener('resize', atualizaSeta);
    atualizaSeta();
  }

  /* card editorial */
  var card = function (i) {
    var stack = (i.stack || []).slice(0, 4);
    var cat = rotCat(i.categoriaMkt);
    var statusCls = i.status === 'privado' ? 'sem--neg' : (i.status === 'beta' || i.status === 'em-producao') ? 'sem--warn' : 'sem--pos';
    var tipo = i.tipoRotulo || i.tipo;
    var lbl = cat ? (tipo && tipo.toLowerCase() === cat.toLowerCase() ? cat : cat + ' · ' + tipo) : tipo;
    return '<a class="proj" href="' + i.slug + '.html" data-slug="' + esc(i.slug) + '">' +
      '<span class="proj__tipo mono">' + esc(lbl) + '</span>' +
      '<h3>' + esc(i.nome) + '</h3>' +
      '<p class="proj__desc">' + esc((i.home && i.home.descricao) || i.tagline || '') + '</p>' +
      (provas[i.slug] ? '<span class="proj__prova">' + esc(provas[i.slug]) + ' — medido</span>' : '') +
      '<span class="proj__meta">status <span class="sem ' + statusCls + '">' + esc(rotulos[i.status] || i.statusTexto || i.status) + '</span>' +
      ' · licença <b>' + esc(i.licenca || '—') + '</b>' +
      ' · <span class="sem ' + (i.precoChave === 'gratis' ? 'sem--pos' : 'sem--vip') + '">' + esc(i.preco) + '</span>' +
      (i.desde ? ' · no ar <b>' + esc(quando(i.desde)) + '</b>' : '') +
      '</span>' +
      (stack.length ? '<span class="proj__p mono">stack <b>' + esc(nFila(stack.join(' · '))) + '</b></span>' : '') +
      '</a>';
  };

  var grid = $('grid');
  var contagem = $('contagem');
  var veredicto = $('veredicto');
  var limparBtn = $('limpar');

  var aplica = function () {
    var txt = estado.texto.trim().toLowerCase();
    var lista = itens.filter(function (i) {
      var chave = i.precoChave || '';
      if (estado.cat && i.categoriaMkt !== estado.cat) return false;
      if (estado.tipo && i.tipo !== estado.tipo) return false;
      if (estado.dominio && i.dominio !== estado.dominio) return false;
      if (estado.status && i.status !== estado.status) return false;
      if (estado.preco && chave !== estado.preco) return false;
      if (txt) {
        var campo = [i.nome, i.tagline, i.home && i.home.descricao, (i.stack || []).join(' '), i.tipoRotulo, provas[i.slug]]
          .join(' ').toLowerCase().replace(/sqlite\/mysql\/mariadb\/postgresql/g, 'sql');
        if (campo.indexOf(txt) === -1) return false;
      }
      return true;
    });
    if (estado.ordem === 'prova') {
      lista.sort(function (a, b) {
        var na = provas[a.slug] && a.prova && a.prova.num ? a.prova.num : 0;
        var nb = provas[b.slug] && b.prova && b.prova.num ? b.prova.num : 0;
        return nb - na;
      });
    } else if (estado.ordem === 'nome') {
      lista.sort(function (a, b) { return a.nome.localeCompare(b.nome); });
    }
    grid.innerHTML = lista.length
      ? lista.map(card).join('')
      : (estado.cat && !contaCat[estado.cat]
        ? '<p class="vazio__grande"><b>Prateleira vazia.</b> ' + esc(rotCat(estado.cat)) +
          ' ainda não tem produto publicado — a prateleira existe antes do item, de propósito. ' +
          'Entra no Discord se quiser que o primeiro seja o seu.</p>' +
          '<a class="cat-link" style="grid-column:1/-1;text-align:center" href="#" id="limpaVazio">ver o catálogo inteiro ↺</a>'
        : '<p class="vazio__grande"><b>Nada aqui.</b> Não é bug: não existe produto com esse conjunto de filtros. Limpa um e tenta de novo.</p>' +
          '<a class="cat-link" style="grid-column:1/-1;text-align:center" href="#" id="limpaVazio">limpar filtros ↺</a>');
    contagem.textContent = lista.length + (lista.length === 1 ? ' produto' : ' produtos');
    var filtrando = estado.texto || estado.cat || estado.tipo || estado.dominio || estado.status || estado.preco;
    veredicto.textContent = estado.cat
      ? (rotCat(estado.cat) + (contaCat[estado.cat] ? '' : ' — chegando'))
      : (filtrando ? 'Filtrando o catálogo' : 'Todos os produtos');
    limparBtn.hidden = !filtrando;
  };
  aplica();

  /* busca */
  var deb;
  $('q').addEventListener('input', function (e) {
    clearTimeout(deb);
    var v = e.target.value;
    deb = setTimeout(function () { estado.texto = v; aplica(); }, 140);
  });

  /* ordenação */
  $('ordem').addEventListener('change', function (e) { estado.ordem = e.target.value; aplica(); });

  /* pills de tipo (hero + console) */
  function tipoClick(e) {
    var b = e.target.closest('[data-tipo]');
    if (!b) return;
    estado.tipo = (estado.tipo === b.dataset.tipo) ? '' : b.dataset.tipo;
    pintaFiltros();
    aplica();
  }
  if (heroTipos) heroTipos.addEventListener('click', tipoClick);
  if (segTipo) segTipo.addEventListener('click', tipoClick);

  /* chips dos grupos raros */
  if (painelChips) {
    painelChips.addEventListener('click', function (e) {
      var b = e.target.closest('.filtro');
      if (!b) return;
      var g = b.dataset.g, k = b.dataset.k;
      estado[g] = (estado[g] === k) ? '' : k;
      pintaFiltros();
      aplica();
    });
  }

  /* tecla / foca a busca */
  addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.altKey) return;
    var alvo = document.activeElement;
    if (alvo && (alvo.tagName === 'INPUT' || alvo.tagName === 'SELECT' || alvo.tagName === 'TEXTAREA')) return;
    e.preventDefault();
    $('q').focus();
  });

  var zera = function () {
    estado.texto = ''; estado.cat = ''; estado.tipo = ''; estado.dominio = ''; estado.status = ''; estado.preco = '';
    $('q').value = '';
    pintaFiltros();
    pintaCats();
    aplica();
  };
  limparBtn.addEventListener('click', zera);
  grid.addEventListener('click', function (e) {
    if (e.target.id === 'limpaVazio') { e.preventDefault(); zera(); }
  });

  /* tour: o botão "Ver o tour completo" rola até Por dentro e dispara o destaque */
  ['verTour', 'verTour2'].forEach(function (id) {
    var b = $(id);
    if (b) b.addEventListener('click', function () {
      var sec = $('por-dentro');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* rodapé com a data de geração do catálogo */
  var r = $('rodapeDados');
  if (r && C.gerado_em) r.textContent = 'catálogo gerado em ' + new Date(C.gerado_em).toLocaleDateString('pt-BR') + ' — fonte única: catalogo.js';
})();
