const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* nav theme swap */
const bar=$('#bar');
function syncBar(){ bar.classList.toggle('lite', window.scrollY > window.innerHeight * 0.55); }
syncBar(); addEventListener('scroll', syncBar, {passive:true});

/* reveal */
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{threshold:.12});
$$('.rv,.rv-l,.rv-r,.stagger').forEach(el=>io.observe(el));

/* evidence bars */
const BARRAS=[['JavaScript',38],['Python',22],['Java',18],['HTML/CSS',12],['TypeScript',6],['Shell',4]];
const barsEl=$('#bars');
BARRAS.forEach(([name,pct])=>{
  const row=document.createElement('div'); row.className='barow';
  row.innerHTML=`<div class="top"><b>${name}</b><span class="pct">${pct}%</span></div><div class="trilho"><div class="fill" data-w="${pct}%"></div></div>`;
  barsEl.appendChild(row);
});
const barObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.fill').forEach((f,i)=>{f.style.width=f.dataset.w; setTimeout(()=>f.classList.add('lit'), 900+i*120);});barObs.unobserve(e.target)}})},{threshold:.25});
barObs.observe(barsEl);

/* KPI count up */
function countUp(el){
  const target=parseFloat(el.dataset.count), suf=el.dataset.suf||'', decimals=String(el.dataset.count).includes('.')?2:0;
  if(reduced){ el.textContent=(decimals?target.toFixed(decimals):Math.round(target).toLocaleString('pt-BR'))+suf; return; }
  const dur=1200, t0=performance.now();
  function tick(now){ const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3), v=target*e;
    el.textContent=(decimals?v.toFixed(decimals):Math.round(v).toLocaleString('pt-BR'))+suf;
    if(p<1) requestAnimationFrame(tick); else el.textContent=(decimals?target.toFixed(decimals):Math.round(target).toLocaleString('pt-BR'))+suf;
  }
  requestAnimationFrame(tick);
}
const kpiObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('[data-count]').forEach(countUp);kpiObs.unobserve(e.target)}})},{threshold:.3});
const kpis=$('#kpis'); if(kpis) kpiObs.observe(kpis);

/* terminal */
const termBody=$('#termBody'), termInput=$('#termInput'), termEl=$('#term');
const inicioSessao=Date.now();
const PROJ=[{n:'banzinho',dataFmt:'mar 2026',d:'Agente local que executa tarefa inteira de engenharia nesta máquina.',stack:'Python · TypeScript · Shell',link:'https://github.com/nz12two/banzinho'},
{n:'antixray',dataFmt:'jan 2025',d:'Plugin anti-xray para Paper com 19+ detectores heurísticos.',stack:'Java · Paper 1.21',link:'https://github.com/nz12two/AntiXray-Heuristic-Plugin'},
{n:'api-directory',dataFmt:'jan 2025',d:'Catálogo de 2.085 APIs gratuitas, sondadas toda semana.',stack:'JavaScript · Python',link:'https://github.com/nz12two/API-Directory'},
{n:'opendex',dataFmt:'jun 2024',d:'Pokédex aberta com dados estruturados.',stack:'JavaScript · HTML · CSS',link:'https://github.com/nz12two/opendex'},
{n:'portfolio',dataFmt:'jan 2024',d:'Este site. Portfólio com números medidos.',stack:'HTML · CSS · JS',link:'https://github.com/nz12two/portfolio'}];
const PROMPT='<span class="t-g"><b>nz@linux</b></span>:<span class="t-b">~</span>$';
function tLine(html){const p=document.createElement('p');p.innerHTML=html;termBody.appendChild(p);termBody.scrollTop=termBody.scrollHeight}
function tCmd(txt){tLine(PROMPT+' '+txt.replace(/</g,'&lt;'))}
function porNome(q){return PROJ.find(p=>p.n===q||p.n.startsWith(q))}
function uptime(){const s=((Date.now()-inicioSessao)/1000)|0; return s<60?s+' seg':((s/60)|0)+' min';}
const COMANDOS={
  help(){tLine('<span class="t-o">comandos</span>');[['ls','lista projetos'],['cat <projeto>','ficha'],['neofetch','resumo'],['contato','links'],['limpar','limpa tela']].forEach(c=>tLine('  <span class="t-g">'+c[0].padEnd(16,' ')+'</span><span class="t-d">'+c[1]+'</span>'))},
  ls(){PROJ.forEach(p=>tLine('<span class="t-b">'+p.n+'/</span>  <span class="t-d">'+p.dataFmt+' · '+p.stack+'</span>'))},
  cat(arg){if(!arg){tLine('uso: cat <projeto>');return;}const p=porNome(arg.toLowerCase());if(!p){tLine('<span class="t-o">cat:</span> '+arg+': não achei');return;}tLine('<span class="t-g">'+p.n+'</span> <span class="t-d">'+p.dataFmt+'</span>');tLine(p.d);tLine('<span class="t-d">stack:</span> '+p.stack); if(p.link)tLine('<span class="t-d">código:</span> <a href="'+p.link+'" target="_blank" rel="noopener">'+p.link+'</a>');},
  neofetch(){[['nz@linux',''],['projetos: ',PROJ.length],['APIs/semana: ','2.085'],['sessão: ',uptime()]].forEach(l=>tLine('<span class="t-o">'+l[0]+'</span> <span class="t-d">'+l[1]+'</span>'))},
  contato(){tLine('<span class="t-d">discord:</span> <a href="https://discord.com/users/1223791822795575400" target="_blank" rel="noopener">@nz12two</a>');tLine('<span class="t-d">github:</span>  <a href="https://github.com/nz12two" target="_blank" rel="noopener">github.com/nz12two</a>')},
  limpar(){termBody.innerHTML=''}, clear(){termBody.innerHTML=''},
};
const TODOS_CMD=Object.keys(COMANDOS); let historico=[], histIdx=-1;
function executar(bruto){const txt=bruto.trim(); if(!txt)return; tCmd(txt); historico.push(txt); histIdx=historico.length; const [cmd,...resto]=txt.split(/\s+/); const fn=COMANDOS[cmd.toLowerCase()]; if(fn)fn(resto.join(' ').toLowerCase()); else tLine('<span class="t-o">zsh:</span> comando não encontrado: '+cmd.replace(/</g,'&lt;')+' — tenta <span class="t-g">help</span>');}
$('#termForm').addEventListener('submit',e=>{e.preventDefault();executar(termInput.value);termInput.value=''});
termInput.addEventListener('keydown',e=>{
  if(e.key==='ArrowUp'){e.preventDefault();if(histIdx>0){histIdx--;termInput.value=historico[histIdx]||''}}
  else if(e.key==='ArrowDown'){e.preventDefault();if(histIdx<historico.length-1){histIdx++;termInput.value=historico[histIdx]||''}else{histIdx=historico.length;termInput.value=''}}
  else if(e.key==='l'&&(e.ctrlKey||e.metaKey)){e.preventDefault();termBody.innerHTML=''}
  else if(e.key==='Tab'){e.preventDefault();const v=termInput.value,partes=v.split(/\s+/),ultimo=partes[partes.length-1]||'';const pool=partes.length>1?PROJ.map(p=>p.n):TODOS_CMD;const hits=pool.filter(c=>c.startsWith(ultimo.toLowerCase()));if(hits.length===1){termInput.value=partes.slice(0,-1).concat(hits[0]).join(' ') +(partes.length>1?'':' ')} else if(hits.length>1){tCmd(v);tLine('<span class="t-d">'+hits.join('  ')+'</span>')}}
});
termEl.addEventListener('click',e=>{if(e.target.closest('a'))return; termInput.focus();});
['Bem-vindo ao terminal do NZ.','<span class="t-d">digita</span> <span class="t-g">help</span> <span class="t-d">ou</span> <span class="t-g">ls</span>'].forEach((l,i)=>setTimeout(()=>tLine(l),reduced?0:220*i+150));
