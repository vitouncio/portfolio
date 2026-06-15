# Portfólio Vitor Pereira — Contexto para IAs

> Documento de contexto para qualquer IA que for continuar este projeto. Resume
> a stack, as decisões de design, os componentes criados, os dados reais do Vitor
> e as armadilhas já encontradas. **Leia antes de editar.**

---

## 1. Visão geral

Portfólio pessoal de desenvolvedor (PT-BR), single-page, dark/cinematográfico.

- **Stack:** React 19 + Vite 7 + **Tailwind CSS v4** (`@tailwindcss/vite`) + **Motion** (`motion/react`, ex-Framer Motion). TypeScript nos componentes `ui/` (`.tsx`); seções em `.jsx`.
- **Alias:** `@/` → `src/`.
- **Tema:** dark forçado (App adiciona `.dark` em `html`/`body`). Página inteira é dark — não inverter seções.
- **Base do Vite:** `/portfolio/` (deploy via `gh-pages`).

### Comandos
```bash
npm run dev      # Vite dev server (porta 5173/5174, base /portfolio/)
npm run build    # build de produção (valida imports/sintaxe)
npm run lint     # eslint
npm run deploy   # gh-pages -d dist (predeploy = build)
```
Sempre rodar `npm run build` e `npm run lint` após mudanças.

---

## 2. Origem do design

1. **taste-skill** (https://github.com/Leonxlnx/taste-skill): conjunto de "Agent Skills"
   anti-slop para frontend. As regras usadas aqui vêm principalmente da
   `redesign-skill` e da `taste-skill` v2 (paleta única, sem AI-purple, tipografia
   com presença, layout assimétrico, estados de hover, motion motivado, honestidade
   ao usar libs, **não inventar dados**).
2. **Template "Prisma"** (landing de estúdio criativo): definiu a estética —
   Almarai + Instrument Serif, paleta preto/creme, tipografia cinética (WordsPullUp),
   scroll reveals, noise overlays. Foi adaptado para o conteúdo do Vitor.

---

## 3. Identidade visual

- **Fundo:** preto `#000000`. Cards Prisma usam `#101010` / `#212121`.
- **Texto/accent creme:** `#E1E0CC` (foreground) e `#DEDBC8` (primary).
- **Fontes:** `Almarai` (300/400/700/800) global; `Instrument Serif` (itálico) para
  ênfase. Carregadas via `<link>` no `index.html`.
- **Dials taste-skill (referência):** Portfólio dev → VARIANCE ~6, MOTION ~6, DENSITY ~3.

---

## 4. Fundação CSS — `src/index.css`

Tailwind v4 com `@theme` (não há `tailwind.config.js`). Define:

- **Tokens de cor** mapeados para a paleta Prisma: `--color-background`, `--color-foreground`,
  `--color-primary`, `--color-card`, `--color-muted-foreground`, `--color-border`, etc.
  → fazem as classes `bg-background`, `text-foreground`, `text-muted-foreground` funcionarem.
- **Fontes:** `--font-sans`, `--font-display` (= Almarai), `--font-serif` (= Instrument Serif).
- **Keyframes/utilitários de animação:** `--animate-orbit`, `--animate-meteor`,
  `--animate-rippling` (para componentes legados).
- **`.liquid-glass`** — vidro fosco real: `backdrop-filter: blur+saturate`, borda creme
  translúcida, sombra interna. Tem fallback sólido em `prefers-reduced-transparency`.
- **`.animate-fade-rise` / `-delay` / `-delay-2`** — entrada do hero (fade + translateY).
- **`.terminal-cursor`** — cursor de bloco piscando (`@keyframes terminal-blink`).
- **`.dither-overlay`** — meio-tom/dithering (radial-gradient pontilhado, mix-blend multiply).
- **`.noise-overlay` / `.bg-noise`** — texturas de ruído (SVG feTurbulence inline) do template Prisma.

> ⚠️ Histórico: o `index.css` chegou a ser **esvaziado** num WIP, quebrando todos os
> tokens + `liquid-glass` (que **nunca existiu** antes). Foi reconstruído. Se algo
> aparecer "sem cor/sem vidro", confira se o token existe aqui.

---

## 5. Estrutura da página — `src/App.jsx`

```
<div #top dark>
  <SexyScroll />                      ← smooth scroll global
  <main>
    <PrismaHero />                    ← hero cinético (vídeo ping-pong + nav própria)
    <div bg-background>
      <div max-w-7xl gap-32 py-32>
        <AboutSection highlights={aboutHighlights} />
        <StackSection items={stackItems} />
        <ProjectsSection projects={featuredProjects} />
        <ContactSection />
      </div>
      <SiteFooter />
    </div>
  </main>
  <Dock />                            ← dock flutuante (Home/GitHub/LinkedIn/Mail)
</div>
```

O hero antigo (`HeroSection`) e o `SiteHeader` foram **removidos do fluxo** (a nav vive
no PrismaHero + no Dock).

---

## 6. Componentes criados/alterados nesta fase

Todos em `src/components/ui/` salvo indicado. **Todas as animações respeitam `prefers-reduced-motion`.**

### `PingPongVideo.tsx`
Vídeo de fundo que toca pra frente e **rebobina via rAF antes de chegar ao fim**
(nunca entra no estado `ended`, que congelaria o último frame). Loop "ping-pong" sem
corte. Usado no PrismaHero. Em reduced-motion vira loop nativo.

### `src/sections/PrismaHero.tsx`
Hero do template Prisma adaptado: vídeo `PingPongVideo` em container inset arredondado,
nav suspensa (Sobre/Stack/Projetos/GitHub/LinkedIn/Contato), título gigante **"Vitor"**
(`WordsPullUp`), parágrafo, CTA "Vamos conversar" (→ `#contact`) e `CvDropdownButton`.

### `src/components/PrismaText.tsx`
`WordsPullUp`, `WordsPullUpMultiStyle` (tipografia que sobe palavra a palavra com stagger)
e `ScrollRevealText` (opacidade letra a letra ligada ao scroll). Usados pelos componentes Prisma.

### `ScrollOrbit.tsx`
Órbita **dirigida pelo scroll** (modelo do `ScrollOrbitX` do Framer, reimplementado com
`useScroll`/`useTransform`): os logos partem do centro, expandem em anel e rotacionam 360°
conforme a seção entra na viewport. **Substituiu** o `OrbitingCircles` (CSS) na StackSection.

### `TerminalResume.tsx`  → usado na AboutSection
Réplica do componente Framer **"Retro Resume"**: janela de borda creme/sharp, barra de
título `>_ /RETRO RESUME` + controles `– □ ✕`, foto de perfil (`eu.jpeg`) com **dithering**,
campos (Name/Role/Local/Foco), tabela **WORK EXPERIENCE** e rodapé com CTA.
Animações: **scramble/decode** (caractere aleatório → revela esq→dir) nos campos e
linhas de experiência em cascata, depois **typewriter** no rodapé, com **cursor de bloco █**.
Dados reais nos arrays `FIELDS` / `EXPERIENCE` / `FOOTER_TEXT` no topo do arquivo.

### `SexyScroll.tsx`  → montado no App
Smooth scroll global (porta do componente Framer "SexyScroll", preset **Portfolio**):
intercepta wheel/teclado, anima `window.scrollTo` com **SmoothDamp** (mola criticamente
amortecida). `touch` desativado por padrão (mobile usa scroll nativo). Sem badge. Sem dep do Framer.

### `BrushReveal.tsx`  → usado na AboutSection (fundo)  ⚠️ ver §8
**Estado atual em disco:** versão **`<img>` + máscara radial CSS** (`EDGE_MASK`) com
reveal de scroll por `opacity`/`scale` (Motion). Renderiza sempre. Props: `src`, `alt`,
`flip` (espelho horizontal), `className`, `objectPosition`.

### `CvDropDownButton.tsx` (alterado)
Dropdown de CV. PDFs importados via `?url` (`@/assets/cv/*.pdf?url`) — **não** usar caminhos
`/assets/...` (dariam 404 no Vite). Abre no hover **e** no clique (mobile).

### `src/sections/AboutSection.jsx` (reformulada)
Removido o `PhotoCard`. Layout: grid 2-col — texto + highlights (esq) / `TerminalResume` (dir).
Fundo = `BrushReveal` com a foto **`yo.jpeg`**. Há scrims (gradientes) e um gradiente extra
para esconder a borda direita da foto. As transforms da foto (`-scale-x-100`, posição
`left-0`/`right-0`, largura) foram ajustadas várias vezes pelo usuário — **confira o estado atual**.

### Assets gerados
- `src/assets/brush-mask.png` — máscara de pincel com **alfa real** (gerada a partir da
  textura "Oil" do Framer, que só tinha luminância). Usada por versões com máscara de pincel.
- `src/assets/about/yo.jpeg` — foto do Vitor na bancada (fundo do About).
- `src/assets/about/eu.jpeg` — retrato (foto do terminal).
- `src/vite-env.d.ts` — `/// <reference types="vite/client" />` (tipos de import de assets `.png/.jpeg/?url`).

---

## 7. Dados profissionais reais do Vitor (do CV — usar para conteúdo)

- **Nome:** Vitor Pereira de Oliveira
- **Cargo:** Engenheiro de Software Full Stack · Fintech & Agtech
- **Local:** Viçosa, MG · **Tel/WhatsApp:** (31) 97101-2450
- **E-mail (CV):** vitorpereiroli@gmail.com  ⚠️ *(o site usa `vpereira.dev@gmail.com` — divergência a confirmar com o Vitor)*
- **GitHub:** vitouncio · **LinkedIn:** vitor-pereira-3222a9122
- **Experiência (3+ anos):**
  - **Bioma Investimentos** — Eng. Software Full Stack — Jan 2025–Atual. Fintech "Antecipe"
    (antecipação de recebíveis) e Agtech "ProLeite" (gestão de laticínios). Node/NestJS/Spring
    Boot, AWS (RDS/EC2/ECS/S3/IAM), CI/CD, RabbitMQ, ETL (Python), otimização de BD.
  - **Sollo Investimentos** — Full Stack & Líder de Projeto (estágio) — Jun 2024–Jan 2025.
    Liderou a API SST; segurança JWT/RBAC/Helmet/CORS/Rate-Limit; Node/Express, Zod, Drizzle/MySQL.
  - **Monitor Escolar** — EM Pró-Infância — 2021–2022.
- **Skills:** TypeScript, JavaScript, Java, Python, SQL · Node.js, NestJS, Express, Spring Boot,
  RabbitMQ · React, Next.js, Three.js, React Three Fiber/Drei, TailwindCSS, Framer Motion ·
  MySQL, PostgreSQL, MongoDB, Redis, SQLite, Prisma, Drizzle, Hibernate/JPA, Flyway ·
  AWS, Docker, Git/GitFlow, CI/CD, Maven, Vite, Jira · JWT, SSO, RBAC, Zod, bcrypt/Argon2 · ETL, SAST, JUnit.
- **Projetos:** ConnectSphere (Next/Prisma/Better Auth/RBAC), TeraMusique (Java/Hibernate/Flyway/JUnit),
  HotelPet (Java/Hibernate/MySQL/Jakarta Mail).
- **Formação:** Bacharelado em Ciência da Computação — IF Sudeste MG (Rio Pomba), 2019–2025.
- **Idiomas:** Inglês avançado · Português nativo.

> O CV (PT/EN) está em `src/assets/cv/`.

---

## 8. Decisões e armadilhas conhecidas

- **BrushReveal — 3 implementações tentadas:**
  1. **WebGL (shader noise-threshold)** — visual ideal (dissolução orgânica no scroll),
     **mas não renderiza no navegador do usuário** (contexto WebGL/aceleração indisponível →
     canvas em branco). Não usar como única opção.
  2. **Canvas2D (noise-threshold em JS)** — anima o "paint-in" e renderiza sem WebGL;
     custo de CPU por frame (mitigado com buffer reduzido `MAX_W`).
  3. **`<img>` + máscara CSS** — renderiza sempre, mas a forma é estática (só fade/scale no scroll).
  - **Estado atual = opção 3.** Se o objetivo for o efeito orgânico animado e confiável,
    a opção **Canvas2D** é o melhor caminho. **Nunca** voltar para WebGL como única opção.
- **Reverts frequentes:** o usuário às vezes reverte arquivos (git/undo) entre mensagens,
  o que trouxe de volta versões antigas (ex.: BrushReveal WebGL). **Sempre verifique o
  conteúdo real em disco** antes de assumir o estado de um arquivo.
- **Componentes Framer (`framer.com/m/...`)** dependem do runtime do Framer (`framer`,
  módulos remotos) → **não importáveis** num app Vite puro. A abordagem aqui é **reimplementar**
  a lógica localmente (foi feito com ScrollOrbit, TerminalResume, SexyScroll, Brush).
- **Não inventar dados** (regra da taste-skill): textos/empresas/anos devem vir do CV.

---

## 9. Pendências / próximos passos sugeridos

- [ ] **Propagar os dados reais do CV** para `src/data/portfolio.js` (stack desatualizada:
  faltam TypeScript/NestJS/Spring/RabbitMQ/Redis/Mongo), cópia do hero/about ("Engenheiro de
  Software", fintech & agtech, 3+ anos), e descrições dos projetos.
- [ ] Resolver a **divergência de e-mail** (CV vs site) e o WhatsApp.
- [ ] Decidir a implementação final do **BrushReveal** (recomendado: Canvas2D animado).
- [ ] Revisar **eyebrows repetidos** (taste-skill: máx. ~1 a cada 3 seções) — hoje quase toda
  seção tem eyebrow ("Sobre mim", "Stack & Competências", "Projetos", "Contato").
- [ ] Limpar **arquivos órfãos** (ver §10).

---

## 10. Arquivos órfãos (não importados) — candidatos a remoção

- `src/sections/PrismaAbout.tsx` (a About usa `AboutSection.jsx`, não esta).
- `src/sections/HeroSection.jsx`, `src/sections/Header.jsx` (substituídos pelo PrismaHero).
- `src/components/ui/PhotoCard.tsx` (removido do About).
- `src/components/ui/OrbitingCircles.tsx` (substituído por ScrollOrbit).
- `src/components/ui/{meteors,CyberCard,RippleButton,AnimatedThemeToggler}.tsx` (sem uso).
- `src/assets/brush-mask.png` é usado só por versões com máscara de pincel — se o BrushReveal
  final não usar, remover.

> Confirme com `grep -rl NomeDoComponente src` antes de apagar.

---

## 11. Convenções

- Importar Motion de `motion/react` (não `framer-motion`).
- Ícones: `lucide-react` (já no projeto). A taste-skill prefere Phosphor, mas manter consistência.
- Não migrar framework/styling. Tailwind v4 via `@theme` (sem config JS).
- Referências de arquivo em respostas: usar links markdown relativos.
- Tudo que tiver animação: tratar `prefers-reduced-motion`.
