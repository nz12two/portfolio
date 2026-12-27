# Design System — NZ / Base Kore-Inspired

Base extraída do mockup aprovado (v3) para o portfólio do NZ. Objetivo: reaproveitar em outros sites mantendo o mesmo estilo, trocando conteúdo e acentos quando necessário.

## Direção
- Premium dev, direto, sem hype.
- Dark dominante em camadas de preto (não preto chapado).
- Um acento forte (lime) usado com disciplina.
- Muito respiro, tipografia grande/confiante, UI limpa.
- Prova/número antes de promessa.

## Paleta (tokens)
### Base (pretos em camadas)
- `--bg`: `#0A0A0B` (fundo principal)
- `--bg2`: `#111113` (faixa/seção alternativa)
- `--bg3`: `#161618` (profundidade)
- `--paper`: `#18181B` (cards/painéis)
- `--line`: `#242528` (borda padrão)
- `--line2`: `#33353A` (borda forte/hover)

### Texto
- `--ink`: `#F2F2EE` (primário)
- `--ink2`: `#B6B7B3` (secundário)
- `--ink3`: `#7E807C` (meta/apoio)

### Acento (jogada de cor)
- `--accent`: `#B9F06A` (lime principal)
- `--accent2`: `#D6FF8A` (realce)
- `--accentInk`: `#11140D` (texto sobre accent, se usar bloco sólido)
- `--accentGlow`: `rgba(185,240,106,.18)`

Uso do acento: pontos, índices de seção, KPI principal, barras/dados, hover/borda ativa, pequenos glows. Não pintar blocos grandes.

## Tipografia
- Sans: `Inter` (400/500/600/700/800)
- Mono: `JetBrains Mono` (labels, meta, números técnicos, terminal)

### Escala sugerida
- Hero H1: `clamp(4rem, 9vw, 7.4rem)`, peso 800, tracking `-0.055em`, linha `.9`
- H2 seção: `clamp(2.1rem, 4.8vw, 3.6rem)`, peso 750, tracking `-0.04em`
- Lead: 17px, linha 1.75-1.85, cor `--ink2`
- Body: 15-16px, linha 1.7-1.8
- Meta/label: mono 11-12px, uppercase, tracking `.06-.08em`

## Layout
- Container: `max-width: 1160px`
- Gutters: `clamp(20px, 5vw, 72px)`
- Seções: padding vertical ~92px desktop / 64px mobile, separadas por borda `--line`
- Raio: cards 16-20px, pills 999px
- Grid padrão: 2 colunas no desktop; colapsa por breakpoint com composição diferente

## Componentes
### Nav
- Fixa, blur no desktop, sólida no mobile (perf).
- Marca à esquerda, links à direita, CTA em pílula clara.
- No dark: fundo `rgba(10,10,11,.78)`, borda branca baixa.

### Botões (pílula)
- Primário: fundo `#F2F2EE`, texto `#111`, hover branco + shine sutil.
- Ghost: borda `#3A3C40`, texto claro, hover borda `#777` + fundo branco 5%.

### Eyebrow / label de seção
- Mono uppercase + dot/índice em `--accent`.
- Formato: `01 / projetos`, `02 / evidência` etc.

### Hero (dark em camadas)
- Fundo com gradiente vertical de pretos + radiais sutis + grid discreta.
- 2 colunas: copy + janela/visual.
- Faixa de stats no pé do hero com fundo próprio (camada diferente).
- Glow de acento sutil (blur), animado leve.

### Cards de projeto
- Card padrão: `--paper`, borda `--line`, hover levanta + borda clareia.
- Card destaque: mais escuro (`#0F0F10`), borda/glow sutil, scanline de acento opcional.
- Meta em pill mono.

### Painel de dados (evidência)
- KPIs em grid (1 destaque com accent).
- Barras com trilho escuro e fill gradiente lime.
- Shine da barra roda 1x ao entrar (não infinito).
- Contadores sobem ao entrar (ease-out).

### Serviços / blocos de capacidade
- Cards numerados (`01/02/03` em accent).
- Texto amplo (não nichar demais).

### Contato / fechamento
- Bloco dark com headline grande + CTA.

## Motion
- Entradas: fade+translateY, stagger.
- Hero: entrada escalonada no load.
- Hover: translateY leve (-2/-3px), borda acende.
- Dados: contador e barras animam ao entrar no viewport.
- Glow: float lento (transform only).
- Tudo em `transform/opacity`; sem animar layout.
- Respeitar `prefers-reduced-motion: reduce` (desliga animações/transições).

## Responsividade (composição diferente)
- **>980px (desktop):** 2 colunas (hero, projetos destaque+lista, dashboard, sobre).
- **<=980px (tablet):** hero empilha; projetos/dashboard/sobre em 1 coluna; KPIs mantêm 2x2.
- **<=720px (mobile):** CTAs full-width; terminal menor; nav sem blur (sólida); stats 2x2 compactas; reveals laterais viram vertical; glow menor.
- **<=480px (celular pequeno):** stats 1 coluna; KPIs 1 coluna; meta/rodapé empilham.

## Regras de uso
- Não usar branco como fundo principal nesta variante; usar pretos em camadas.
- Acento só pontua (máx. ~10-15% da UI).
- Texto sempre legível (contraste alto no dark).
- Números/provas reais > adjetivos.
- Animação dá vida, não trava: nada infinito pesado, nada que cause layout shift.
- Ao portar para outro site: manter tokens e componentes; trocar conteúdo, hero visual e (se quiser) a cor de `--accent`.