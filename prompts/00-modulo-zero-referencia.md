# Módulo 0 — Criação de Personagem & Sprite Âncora (Reference Lock)

Use este módulo **antes** de gerar qualquer folha de animação quando:
1. Você quer criar um personagem/inimigo **do zero** por texto; ou
2. Você tem uma foto, desenho, render 3D ou conceito e precisa convertê-lo em um **Sprite Âncora 16-bit limpo** para usar como referência fixa em todas as folhas seguintes.

> **Dica de Ouro:** Salve a imagem aprovada deste módulo como `character_anchor.png`. Ela será sua fonte única de verdade para todas as folhas de animação.

---

## 0.1 — Criar Personagem / Inimigo do Zero (Text-to-Sprite Anchor)
- **Grade:** `1x1` (1 sprite completo centralizado) | **Proporção:** `1:1`
- **Variáveis:** `[CHARACTER_DESCRIPTION]`, `[STYLE_PRESET]`, `[BACKGROUND_HEX]` (padrão `#FF00FF`)

### English (Recomendado para Gemini / GPT Image)
```text
Generate a single master reference character sprite for a 16-bit arcade video game. This image will serve as the permanent visual design anchor for future animation sprite sheets.

**CHARACTER CONCEPT:**
[CHARACTER_DESCRIPTION]

**POSE & FRAMING:**
- Exactly 1 full-body character sprite, centered in the frame with generous safe margin around all sides.
- Facing strictly RIGHT in a balanced, readable fighting/action idle stance (three-quarter side profile so both arms, legs, torso details, weapons and accessories are clearly visible).
- Both feet planted firmly on an invisible horizontal baseline.
- Do not crop any part of the character, weapons, cape or hair.

**DESIGN CLARITY (FOR ANIMATION CONSISTENCY):**
- Clear, distinct silhouette that reads instantly at game resolution.
- Well-defined color blocks and a cohesive, limited 16-bit color palette (16–24 colors) that is easy to reproduce across multiple animation frames.
- Avoid overly tiny noisy micro-details that would break during multi-frame animation.
- Every clothing piece, belt, armor plate, hair strand, weapon and accessory must be clearly drawn and unambiguous.

**VISUAL STYLE:**
- Crisp 16-bit arcade pixel art ([STYLE_PRESET: e.g., Capcom CPS2 fighting game style]).
- Sharp pixel edges, deliberate pixel clusters, high-contrast shading, clean dark pixel outlines.
- Zero blurry anti-aliasing, zero painterly strokes, zero 3D rendering look.

**BACKGROUND:**
- 100% solid uniform flat bright magenta (#FF00FF) [or #00FF00 if character wears pink/purple].
- Zero gradients, zero cast shadows, zero floor, zero lighting falloff, zero color spill on outlines.

**STRICTLY FORBIDDEN:**
- NO multiple sprites, NO turnarounds, NO text, NO color palette swatches, NO borders, NO floor, NO cast shadows, NO decorative elements.
```

### Português
```text
Gere um único sprite mestre de referência de personagem para um jogo de videogame arcade 16-bit. Esta imagem servirá como âncora visual permanente para futuras folhas de animação (sprite sheets).

**CONCEITO DO PERSONAGEM:**
[DESCRICAO_DO_PERSONAGEM]

**POSE E ENQUADRAMENTO:**
- Exatamente 1 sprite de corpo inteiro do personagem, centralizado no quadro com margem de respiro generosa em todos os lados.
- Virado estritamente para a DIREITA em uma pose de guarda/idle equilibrada e legível (perfil três-quartos para que ambos os braços, pernas, detalhes do tronco, armas e acessórios fiquem claramente visíveis).
- Ambos os pés firmemente apoiados em uma linha horizontal invisível.
- Não corte nenhuma parte do personagem, armas, capa ou cabelo.

**CLAREZA DE DESIGN (PARA CONSISTÊNCIA EM ANIMAÇÕES):**
- Silhueta clara e marcante com leitura imediata em resolução de jogo.
- Blocos de cor bem definidos e paleta 16-bit coesa e controlada (16 a 24 cores), fácil de reproduzir fielmente em vários quadros de animação.
- Evite micro-detalhes minúsculos e poluídos que se perdem em animações.
- Cada peça de roupa, cinto, armadura, mecha de cabelo, arma e acessório deve estar nítido e sem ambiguidade.

**ESTILO VISUAL:**
- Pixel art arcade 16-bit nítida ([ESTILO: ex. estilo Capcom CPS2 de jogo de luta]).
- Bordas de pixel afiadas, agrupamentos de pixels bem definidos, sombreamento de alto contraste e contornos escuros limpos.
- Zero borrão de anti-aliasing, zero pincelada pictórica, zero aspecto 3D.

**FUNDO:**
- 100% sólido, plano e uniforme em magenta brilhante (#FF00FF) [ou #00FF00 se o personagem usar rosa/roxo].
- Zero degradês, zero sombras projetadas, zero chão, zero vazamento de cor nos contornos.

**ESTRITAMENTE PROIBIDO:**
- SEM múltiplos sprites, SEM texto, SEM paleta de cores desenhada na imagem, SEM bordas, SEM chão, SEM sombras, SEM elementos decorativos.
```

---

## 0.2 — Converter Imagem / Foto / Arte 2D/3D em Sprite Âncora 16-bit
- **Entrada:** Suba a imagem original (foto, ilustração, anime, 3D).
- **Grade:** `1x1` | **Proporção:** `1:1`

### English (Recomendado)
```text
Convert the character from the uploaded reference image into a single master 16-bit arcade pixel art sprite that will serve as the permanent visual anchor for future game sprite sheets.

**FAITHFUL TRANSLATION TO 16-BIT PIXEL ART:**
- Strictly preserve the character's identity, face, hairstyle, clothing, armor, colors, proportions, weapons and signature accessories from the uploaded image.
- Translate all textures, shading and details into authentic, crisp 16-bit pixel art clusters without redesigning or replacing any feature.

**POSE & FRAMING:**
- Exactly 1 full-body character sprite, centered with generous margin on all sides.
- Facing strictly RIGHT in a classic fighting/action idle stance (three-quarter side view).
- Both feet planted on an invisible horizontal baseline.
- Entire body, hair, clothing and weapons fully visible (no cropping).

**VISUAL STYLE:**
- Crisp 16-bit arcade pixel art inspired by Capcom CPS2 / SNK Neo Geo.
- Sharp hard pixel edges, clean dark pixel outlines, bold readable silhouette, cohesive 16-bit color palette.
- Zero blurry anti-aliasing, zero painterly softness.

**BACKGROUND:**
- 100% solid uniform flat bright magenta (#FF00FF) [or #00FF00 if pink/purple outfits].
- NO gradients, NO cast shadows, NO floor, NO text, NO borders, NO additional characters.
```

### Português
```text
Converta o personagem da imagem de referência enviada em um único sprite mestre de pixel art arcade 16-bit que servirá como âncora visual permanente para futuras sprite sheets.

**TRADUÇÃO FIEL PARA PIXEL ART 16-BIT:**
- Preserve rigorosamente a identidade, rosto, cabelo, roupas, armadura, cores, proporções, armas e acessórios marcantes do personagem da imagem enviada.
- Traduza todas as texturas e sombreamentos para agrupamentos autênticos de pixel art 16-bit sem redesenhar ou substituir nenhum elemento.

**POSE E ENQUADRAMENTO:**
- Exatamente 1 sprite de corpo inteiro, centralizado com margem generosa em todos os lados.
- Virado estritamente para a DIREITA em pose clássica de guarda/idle (visão lateral três-quartos).
- Ambos os pés apoiados em uma linha horizontal invisível.
- Corpo inteiro, cabelo, roupas e armas totalmente visíveis (sem cortes).

**ESTILO VISUAL:**
- Pixel art arcade 16-bit nítida inspirada em Capcom CPS2 / SNK Neo Geo.
- Bordas de pixel secas e definidas, contornos escuros limpos, silhueta legível e paleta 16-bit coesa.
- Zero anti-aliasing borrado, zero suavização pictórica.

**FUNDO:**
- 100% sólido, plano e uniforme em magenta brilhante (#FF00FF) [ou #00FF00 se usar rosa/roxo].
- SEM degradês, SEM sombras no chão, SEM piso, SEM texto, SEM bordas, SEM personagens extras.
```

---

## 0.3 — Turnaround 4 Direções (Âncora para RPG Top-Down 16-bit)
- **Grade:** `4x1` (4 sprites em 1 fileira horizontal) | **Proporção:** `16:9` ou `4:1`

### English (Recomendado)
```text
Generate a 4-direction 16-bit top-down RPG character turnaround reference sheet using the uploaded reference image [or: based on the character description below] as the ONLY source for the character's design.

**LAYOUT:**
- Exactly 4 full-body sprites arranged in a single clean horizontal row (4 columns × 1 row) with equal spacing and identical head-to-toe height.
- Same foot baseline across all 4 sprites.

**4 DIRECTIONS (LEFT TO RIGHT):**
1. Facing DOWN (front view toward camera, neutral standing idle).
2. Facing UP (back view away from camera, showing back of hair, cape/outfit and gear).
3. Facing LEFT (left side profile standing idle).
4. Facing RIGHT (right side profile standing idle).

**VISUAL STYLE:**
- Classic 16-bit SNES top-down RPG pixel art inspired by Chrono Trigger / Final Fantasy VI (3/4 top-down perspective, readable chibi/heroic 16-bit proportions).
- Crisp pixel edges, clean dark colored outlines, vibrant 16-bit palette, zero blur.

**BACKGROUND:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO cast shadows, NO floor, NO decorative elements.
```
