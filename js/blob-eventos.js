/* Blob — variacoes tematicas e calendario de eventos.
   Fonte: assets/nzstudios/variacoes/ (21 variacoes + neutro). */
(function () {
  var PRE = window.BLOB_PREFIX || '';
  var P = PRE + 'assets/nzstudios/';
  var V = PRE + 'assets/nzstudios/variacoes/';

  var VARIACOES = [
    { id: 'neutro', grupo: 'base', nome: 'Blob', nota: 'mascote base · 28x19', src: P + 'blob-hero.png' },
    // A · papeis (contexto do site)
    { id: 'a-vip', grupo: 'papel', nome: 'VIP', nota: 'coroa dourada com joias magenta', src: V + 'blob-a-vip.png', contexto: 'entrar / plano pago' },
    { id: 'a-dev', grupo: 'papel', nome: 'dev', nota: 'oculos de dev com brilho nas lentes', src: V + 'blob-a-dev.png', contexto: 'codigo / stack' },
    { id: 'a-mod', grupo: 'papel', nome: 'mod', nota: 'visor de moderacao com LEDs', src: V + 'blob-a-mod.png', contexto: 'catalogo / moderacao' },
    { id: 'a-bot', grupo: 'papel', nome: 'bot', nota: 'antena, LEDs nos olhos e display de boca', src: V + 'blob-a-bot.png', contexto: 'terminal / automacao' },
    { id: 'a-suporte', grupo: 'papel', nome: 'suporte', nota: 'headset com arco, conchas e microfone', src: V + 'blob-a-suporte.png', contexto: 'discord / suporte' },
    // B · materiais / estados
    { id: 'b-gelo', grupo: 'material', nome: 'gelo', nota: 'material gelado', src: V + 'blob-b-gelo.png' },
    { id: 'b-fogo', grupo: 'material', nome: 'fogo', nota: 'material quente', src: V + 'blob-b-fogo.png' },
    { id: 'b-toxica', grupo: 'material', nome: 'toxica', nota: 'material toxico', src: V + 'blob-b-toxica.png' },
    { id: 'b-cosmica', grupo: 'material', nome: 'cosmica', nota: 'material cosmico', src: V + 'blob-b-cosmica.png' },
    { id: 'b-mono', grupo: 'material', nome: 'mono', nota: 'quase monocromatica', src: V + 'blob-b-mono.png' },
    { id: 'b-marca-magenta', grupo: 'material', nome: 'magenta', nota: 'sombra rosa #FF157A', src: V + 'blob-b-marca-magenta.png' },
    // C · eventos / datas
    { id: 'c-ano-novo', grupo: 'evento', nome: 'Ano-novo', nota: 'fogos de artificio, confetes e sorriso', src: V + 'blob-c-ano-novo.png', data: '01-01', rotulo: '1 de janeiro' },
    { id: 'c-namorados', grupo: 'evento', nome: 'Namorados', nota: 'olhos de coracao, bochechas e flecha', src: V + 'blob-c-namorados.png', data: '14-02', rotulo: '14 de fevereiro' },
    { id: 'c-carnaval', grupo: 'evento', nome: 'Carnaval', nota: 'mascara de baile com leque, plumas e confete', src: V + 'blob-c-carnaval.png', calculo: 'carnaval', rotulo: 'terca de Carnaval' },
    { id: 'c-pascoa', grupo: 'evento', nome: 'Pascoa', nota: 'orelhas de coelho, interior rosa e ovo decorado', src: V + 'blob-c-pascoa.png', calculo: 'pascoa', rotulo: 'Domingo de Pascoa' },
    { id: 'c-sexta-13', grupo: 'evento', nome: 'Sexta 13', nota: 'mascara de hockey com 13 na testa', src: V + 'blob-c-sexta-13.png', calculo: 'sexta13', rotulo: 'sexta-feira 13' },
    { id: 'c-aniversario', grupo: 'evento', nome: 'Aniversario', nota: 'chapéu com listras, sorriso e confetes', src: V + 'blob-c-aniversario.png', rotulo: 'ocasiao especial' },
    { id: 'c-halloween-abobora', grupo: 'evento', nome: 'Halloween · abobora', nota: 'corpo-abobora com gomos, cabim, vela e boca', src: V + 'blob-c-halloween-abobora.png', data: '31-10', rotulo: '31 de outubro' },
    { id: 'c-halloween-fantasma', grupo: 'evento', nome: 'Halloween · fantasma', nota: 'lencol com cepa-tufo, olhos na barra e olhos', src: V + 'blob-c-halloween-fantasma.png', data: '31-10', rotulo: '31 de outubro' },
    { id: 'c-fantasma-classico', grupo: 'evento', nome: 'Fantasma classico', nota: 'variante fantasma clássica', src: V + 'blob-c-fantasma-classico.png', data: '31-10', rotulo: '31 de outubro' },
    { id: 'c-halloween', grupo: 'evento', nome: 'Halloween', nota: 'variacao de halloween', src: V + 'blob-c-halloween.png', data: '31-10', rotulo: '31 de outubro' },
    { id: 'c-natal', grupo: 'evento', nome: 'Natal', nota: 'gorro caido com dobra, felpudo, estrelinha e neve', src: V + 'blob-c-natal.png', data: '25-12', rotulo: '25 de dezembro' }
  ];

  var POR_ID = {};
  VARIACOES.forEach(function (v) { POR_ID[v.id] = v; });

  function mmdd(d) {
    return String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function pascoa(ano) {
    var a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var mes = Math.floor((h + l - 7 * m + 114) / 31);
    var dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(ano, mes - 1, dia);
  }
  function carnaval(ano) {
    var d = pascoa(ano);
    d.setDate(d.getDate() - 47); // terca antes da Quarta-feira de Cinzas
    return d;
  }
  function proximaSexta13(ano, mes) {
    for (var m = mes; m < mes + 14; m++) {
      var d = new Date(ano, m, 13);
      if (d.getDay() === 5) return d;
    }
    return null;
  }
  function eventosDoAno(ano) {
    var lista = [];
    VARIACOES.forEach(function (v) {
      if (v.data) {
        var p = v.data.split('-');
        lista.push({ v: v, d: new Date(ano, +p[0] - 1, +p[1]) });
      } else if (v.calculo === 'pascoa') {
        lista.push({ v: v, d: pascoa(ano) });
      } else if (v.calculo === 'carnaval') {
        lista.push({ v: v, d: carnaval(ano) });
      } else if (v.calculo === 'sexta13') {
        var s = proximaSexta13(ano, 0);
        if (s) lista.push({ v: v, d: s });
      }
    });
    return lista.sort(function (a, b) { return a.d - b.d; });
  }
  function blobDoDia(agora) {
    var hoje = agora || new Date();
    var ano = hoje.getFullYear(), chave = mmdd(hoje);
    var lista = eventosDoAno(ano);
    var ativos = lista.filter(function (x) { return mmdd(x.d) === chave; });
    // Halloween tem 4 variacoes: rotaciona por ano
    var halloween = ativos.filter(function (x) { return x.v.id.indexOf('c-halloween') === 0 || x.v.id === 'c-fantasma-classico'; });
    if (halloween.length) {
      var h = halloween[hoje.getFullYear() % halloween.length];
      return { v: h.v, motivo: h.v.rotulo + ' · ' + formatar(h.d), proximo: proximo(lista, hoje) };
    }
    if (ativos.length) {
      return { v: ativos[0].v, motivo: ativos[0].v.rotulo + ' · ' + formatar(ativos[0].d), proximo: proximo(lista, hoje) };
    }
    return { v: POR_ID.neutro, motivo: 'nenhum evento hoje · Blob base', proximo: proximo(lista, hoje) };
  }
  function formatar(d) {
    return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
  }
  function proximo(lista, hoje) {
    var h = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].d > h) {
        var dias = Math.round((lista[i].d - h) / 86400000);
        return { v: lista[i].v, d: lista[i].d, dias: dias };
      }
    }
    var prox = eventosDoAno(hoje.getFullYear() + 1)[0];
    return { v: prox.v, d: prox.d, dias: Math.round((prox.d - h) / 86400000) };
  }

  var atual = 'neutro';
  function selecionar(id, origem) {
    var v = POR_ID[id];
    if (!v) return;
    atual = id;
    var sprite = document.getElementById('blobSprite');
    if (sprite) { sprite.src = v.src; sprite.alt = v.nome + ' — ' + v.nota; }
    document.querySelectorAll('[data-blob-id]').forEach(function (el) {
      var on = el.getAttribute('data-blob-id') === id;
      el.classList.toggle('on', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var card = document.getElementById('blobHoje');
    if (card) {
      var img = card.querySelector('.blob-ev__img'), ttl = card.querySelector('.blob-ev__nome');
      var note = card.querySelector('.blob-ev__nota'), stamp = card.querySelector('.blob-ev__motivo');
      if (img) { img.src = v.src; img.alt = v.nome; }
      if (ttl) ttl.textContent = v.nome;
      if (note) note.textContent = v.nota + (v.contexto ? ' · ' + v.contexto : '');
      if (stamp) stamp.textContent = origem || (v.rotulo || 'selecionado no calendário');
    }
    document.dispatchEvent(new CustomEvent('blob:variacao', { detail: v }));
  }

  function montarCalendario() {
    var root = document.getElementById('blobCalendario');
    if (!root) return;
    var grupos = [
      { k: 'papel', titulo: 'Papéis', sub: 'o Blob muda conforme o contexto do site' },
      { k: 'material', titulo: 'Materiais', sub: 'estados e acabamentos' },
      { k: 'evento', titulo: 'Eventos', sub: 'datas reais — o Blob do dia é escolhido automaticamente' }
    ];
    var html = grupos.map(function (g) {
      var itens = VARIACOES.filter(function (v) { return v.grupo === g.k; });
      return '<div class="blob-ev__grupo"><div class="blob-ev__gh"><h3>' + g.titulo + '</h3><p>' + g.sub + '</p></div>' +
        '<div class="blob-ev__grid">' + itens.map(function (v) {
          return '<button type="button" class="blob-ev__item" data-blob-id="' + v.id + '" aria-pressed="false">' +
            '<span class="blob-ev__thumb"><img class="px" src="' + v.src + '" alt="" loading="lazy"></span>' +
            '<span class="blob-ev__info"><b>' + v.nome + '</b><small>' + (v.rotulo || v.nota) + '</small></span>' +
            '</button>';
        }).join('') + '</div></div>';
    }).join('');
    root.innerHTML = html;
    root.addEventListener('click', function (e) {
      var bt = e.target.closest('[data-blob-id]');
      if (bt) selecionar(bt.getAttribute('data-blob-id'), 'pré-visualização');
    });
  }

  function init() {
    montarCalendario();
    var hoje = blobDoDia();
    var card = document.getElementById('blobHoje');
    if (card && hoje.proximo) {
      var p = card.querySelector('.blob-ev__prox');
      if (p) p.textContent = 'próximo: ' + hoje.proximo.v.nome + ' em ' + formatar(hoje.proximo.d) + ' (' + hoje.proximo.dias + 'd)';
    }
    selecionar(hoje.v.id, hoje.motivo);
  }
  window.BLOB_EVENTOS = { variacoes: VARIACOES, porId: POR_ID, blobDoDia: blobDoDia, selecionar: selecionar, eventosDoAno: eventosDoAno };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
