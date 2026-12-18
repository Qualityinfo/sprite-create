# SpritePrompt Studio 16-bit — Sistema Modular de Prompts para Pixel Art & Animação

Sistema modular de engenharia de prompts projetado especificamente para **Gemini / Imagen (Nano Banana)** e **ChatGPT / GPT Image (`gpt-image-1`)**, focado em gerar folhas de sprites (sprite sheets) com **animação fluida estilo arcade clássico**, alta fidelidade ao personagem de referência e alinhamento consistente para uso em jogos.

---

## Estrutura do Projeto

```text
sprite-prompt-studio/
├── index.html                                  # Montador interativo local (abra no navegador)
├── README.md                                   # Este guia principal
├── docs/
│   └── 00-arquitetura-e-blocos.md              # Anatomia dos prompts, grade adaptativa e anti-falhas
└── prompts/
    ├── 00-modulo-zero-referencia.md            # Criação de personagem do zero + conversão para âncora 16-bit
    ├── 01-luta-16bit-avancado.md               # Luta 16-bit fluido (8 e 12 frames: idle, walk, run, golpes, poderes)
    ├── 02-plataforma-metroidvania-beatemup.md  # Side-scrollers, combos de espada/corpo-a-corpo e inimigos
    ├── 03-rpg-topdown-16bit.md                 # RPG Top-Down 4 direções (4x4 = 16 frames), combate e NPCs
    ├── 04-vfx-projeteis-impactos.md            # Projéteis elementais, explosões, hit-sparks e auras
    └── 05-cenarios-tilesets-props.md           # Backgrounds parallax, tilesets modulares e props animados
```

---

## Fluxo de Trabalho Recomendado (Método da Folha-Âncora)

O segredo para manter **escala, paleta, rosto e proporções idênticas** entre várias folhas de animação é nunca pular a etapa da âncora:

1. **Passo 1 — Módulo 0 (Sprite Âncora):**
   - Se você ainda não tem o personagem em 16-bit (ou só tem um desenho/foto/ideia em texto), gere primeiro o **Sprite Âncora** (`prompts/00-modulo-zero-referencia.md`).
   - Ele gera 1 único sprite grande, limpo, em pose neutra de guarda/idle, com paleta definida e fundo chroma key sólido.
2. **Passo 2 — Primeira Folha (Idle ou Walk):**
   - Suba o **Sprite Âncora** como imagem de referência e gere a folha de **Idle (4x2)** ou **Walk Cycle (4x2)**.
3. **Passo 3 — Demais Folhas (Referência Dupla — Dica Pro):**
   - Ao gerar folhas seguintes (golpes, pulo, poderes, queda), suba **duas imagens** quando o modelo permitir:
     - **Imagem 1:** O Sprite Âncora (para fidelidade de rosto, roupa e detalhes).
     - **Imagem 2:** A folha de Idle ou Walk já aprovada (para travar a **altura exata**, **densidade de pixels** e **espessura de contorno**).

---

## Tabela de Grade Adaptativa (Fluidez vs. Nitidez)

Modelos como Gemini e GPT Image perdem nitidez se você espremer personagens muito detalhados em grades pequenas demais. Use esta matriz:

| Grade | Frames | Proporção (Aspect Ratio) | Melhor Uso |
| :--- | :---: | :---: | :--- |
| **1x1** | 1 | `1:1` | Módulo 0 (Sprite Âncora / Design de Personagem) |
| **3x2** | 6 | `3:2` | Poses muito largas/complexas (golpes com armas grandes, especiais dramáticos) |
| **4x2** | 8 | `2:1` ou `16:9` | Ciclos fluidos de luta (Idle 8f, Walk 8f, Run/Dash 8f, Defesa/Queda/Levantar) |
| **4x3** | 12 | `4:3` | Packs de golpes completos (3 frames por golpe: antecipação → ativo → recuperação), Poderes 12f, Combos |
| **4x4** | 16 | `1:1` | RPG Top-Down (4 direções × 4 frames), VFX/Projéteis completos, Tilesets 16 peças |
| **16:9** | 1 | `16:9` | Cenários de luta e camadas Parallax |

---

## Regra do Fundo Inteligente (Chroma Key)

- **`#FF00FF` (Bright Magenta):** Padrão para personagens sem rosa/roxo/magenta.
- **`#00FF00` (Chroma Green):** Use se o personagem tiver roupas, cabelo ou poderes rosa/roxo/magenta (evita apagar partes do personagem no recorte).
- **`#000000` (Solid Pure Black):** Obrigatório para **VFX brilhantes** (fogo, raios, energia, explosões, auras). Permite usar modo de mesclagem `Additive / Screen` direto na engine sem halo feio nas bordas.

---

## Como Usar o Montador Interativo

Abra o arquivo `index.html` diretamente no navegador (Chrome, Edge ou Firefox). Ele funciona 100% offline, permite alternar o prompt gerado entre **Inglês (recomendado)** e **Português**, mostra o mapa visual de cada célula da grade e copia o prompt pronto com 1 clique.
