# Arquitetura Modular e Engenharia de Prompts Anti-Falha (v2 — Precisão Biomecânica)

Todo prompt deste sistema é montado a partir de **8 blocos padronizados** projetados para garantir **poses corretas de animação 2D** no **Gemini / Imagen** e **ChatGPT / GPT Image**, eliminando os erros clássicos de IA (troca de perna/braço no meio do ciclo, frames quase idênticos, silhueta embolada, falta de linha de ação e pés flutuando fora da baseline).

---

## Os 8 Blocos do Sistema

### Bloco 1 — `ROLE & REFERENCE LOCK` (Trava de Identidade)
- Define o objetivo exato (quantidade de frames, gênero e tipo de folha).
- Trava a identidade na imagem de referência ou ativa o modo **Referência Dupla PRO**:
  - **Imagem 1 (Âncora do Personagem):** identidade, rosto, cabelo, roupas, armadura, cores, armas e acessórios.
  - **Imagem 2 (Âncora de Escala e Estilo):** altura cabeça-pés, densidade de pixels, espessura de contorno e paleta da folha anterior.
- Proíbe explicitamente redesenhar roupas, mudar paleta, inventar armas ou simplificar detalhes.

### Bloco 2 — `GRID & SPATIAL GEOMETRY` (Geometria e Alinhamento)
Resolve desalinhamento e variação de escala entre frames:
- Especifica **número exato de colunas × linhas** e **proporção da imagem (aspect ratio)** (`16:9` / `2:1` para `4x2`, `4:3` para `4x3`, `1:1` para `4x4`).
- Exige **células virtuais invisíveis de tamanho idêntico** (*equal-sized invisible bounding cells*).
- Exige **margem de respiro interna** (*generous safe margin inside every cell so limbs/weapons never touch cell boundaries or neighboring sprites*).
- Trava o **Foot Baseline** (todos os pés no chão tocam a mesma linha horizontal invisível em cada fileira) e **Consistent Head-to-Toe Height** (altura idêntica da cabeça aos pés).

### Bloco 3 — `ANATOMICAL POSE & SILHOUETTE LOCK` (Trava Biomecânica — NOVO!)
O bloco mais importante para eliminar poses quebradas ou confusas:
1. **Membro Dianteiro vs Traseiro (*Lead/Front vs Rear/Back*):** Sempre nomeia qual perna e qual braço estão à frente ou atrás e diferencia levemente a luminosidade do membro traseiro para evitar que a IA troque esquerda/direita no meio de um Walk ou Run Cycle.
2. **Contato Exato do Pé (*Foot Contact*):** Especifica `heel-down` (calcanhar no chão), `flat planted` (pé plano), `pushing off toes / ball of foot` (impulso na ponta), `pivoting` (pivô de chute/soco) ou `airborne` (no ar).
3. **Linha de Ação & Centro de Gravidade (*Line of Action & Weight Shift*):** Define inclinação do tronco (ex: `20–30° forward lean` em corrida, `C-curve recoil` em hit-stun), rotação de quadril/ombro em golpes e variação vertical clara da cabeça (`LOWEST on Down`, `HIGHEST on Up/Flight`).
4. **Separação de Silhueta (*Clear Negative Space*):** Exige espaço negativo legível entre tronco, braços e pernas para que cada pose funcione mesmo em silhueta pura (padrão Capcom CPS2 / SNK).
5. **Delta Visual Progressivo (*Anti-Duplication*):** Proíbe frames quase iguais — cada quadro consecutivo precisa ter mudança anatômica claramente mensurável.

### Bloco 4 — `ANIMATION FLOW & FRAME MAP` (Mapa Quadro a Quadro)
Em vez de rótulos genéricos ("soco", "chute", "andando"), cada frame descreve a **fase mecânica exata**:
- **Ciclos de Locomoção (8 frames):** `Contact → Down → Passing → Up/Push-off` (Perna Direita na Linha 1, Perna Esquerda na Linha 2), com balanço oposto braço-perna.
- **Golpes (3–4 frames):** `Startup (Anticipation)` → `Active (Peak Extension / Impact)` → `Follow-through` → `Recovery`.
- **Física de Pulo:** `Take-off (compressão)` → `Rising (joelho alto, cabelo/capa puxados para BAIXO)` → `Apex (flutuando compacto)` → `Falling (pernas estendendo, cabelo/capa subindo para CIMA)` → `Landing (amortecimento na baseline)`.

### Bloco 5 — `SECONDARY MOTION & PHYSICS` (Inércia de Cabelo, Capa e Faixas)
- Cabelo, capas, faixas, cintos e roupas soltas **sempre reagem na direção oposta à aceleração**:
  - Correndo/avançando à direita → arrastam horizontalmente à **ESQUERDA**.
  - Backdash/recuo → chicoteiam à **DIREITA**.
  - Subindo no pulo → puxados para **BAIXO**.
  - Caindo no pulo → sobem para **CIMA**.
  - Aterrissagem / Down → assentam para baixo com atraso (overlap).

### Bloco 6 — `STYLE PRESETS` (Estilos Visuais 16-bit)

| Preset | Badge | Descrição Técnica (EN) | Ideal Para |
| :--- | :--- | :--- | :--- |
| **CPS2 Arcade** | `CPS2` | `Crisp 16-bit arcade fighting game pixel art inspired by Capcom CPS2 (Street Fighter Alpha / Darkstalkers). Bold readable silhouettes with clear limb separation, vibrant high-contrast cel-like pixel shading, clean 1px dark pixel outlines, zero anti-aliasing blur.` | Jogos de luta, Beat 'em Up arcade |
| **Neo Geo / SNK** | `NEO GEO` | `Detailed 16-bit arcade pixel art inspired by SNK Neo Geo (King of Fighters / Metal Slug). Realistic martial arts proportions, deliberate hand-placed dithering, expressive dynamic cloth folds, crisp 1px dark outlines.` | Luta técnico, Run & Gun, Ação |
| **SNES 16-bit** | `SNES` | `Classic 16-bit Super Nintendo pixel art inspired by Chrono Trigger and Mega Man X. Clean iconic shapes, warm saturated 16-color palette per sprite, crisp readable pixel clusters, selective dark colored outlines (sel-out).` | RPG Top-Down, Plataforma |
| **GBA / 32-bit** | `GBA/32-BIT` | `Vibrant high-detail 2D pixel art inspired by GBA / 32-bit era (Castlevania: Symphony of the Night / Street Fighter III). Fluid multi-tone pixel shading, rich cloth and cape inertia, clean anatomical silhouettes.` | Metroidvania, Luta fluido |
| **Dark Fantasy** | `DARK` | `Atmospheric 16-bit dark fantasy pixel art inspired by Castlevania and Blasphemous. Moody high-contrast palette with sharp directional rim-lighting, intricate armor and tattered cloth detail, crisp dark pixel outlines.` | Metroidvania sombrio, Bosses |

### Bloco 7 — `BACKGROUND & CHROMA KEY`
- **Magenta (`#FF00FF`):** `100% solid uniform flat bright magenta (#FF00FF) background. Zero gradients, zero cast shadows, zero floor plane, zero magenta color spill or fringe on character outlines.`
- **Chroma Green (`#00FF00`):** Mesma regra com verde puro para personagens com rosa, roxo ou magenta.
- **Solid Black (`#000000`):** Para VFX brilhantes/elementais com mesclagem *Additive* ou *Screen*.

### Bloco 8 — `STRICT NEGATIVE CONSTRAINTS`
Lista curta e direta que bloqueia artefatos recorrentes:
- Sem linhas de grade visíveis (`NO grid lines, NO boxes, NO borders`)
- Sem texto, números ou rótulos (`NO text, NO numbers, NO labels`)
- Sem sombras projetadas no chão (`NO cast shadows, NO floor plane`)
- Sem cortes ou invasão de células (`NO cropped limbs, NO overlapping sprites`)
- Sem borrão ou aspecto 3D (`NO blurry anti-aliasing, NO painterly brush strokes, NO 3D render look`)
- Sem troca de perna/braço ou frames duplicados (`NO limb-side swapping, NO duplicated identical frames`)

---

## Checklist Anti-Erro por Modelo

### Gemini / Imagen (Nano Banana)
- Responde muito bem a **layouts descritos por fileira** (`Row 1 (left to right): 1... 2... 3... 4...`).
- Sempre informe o **Aspect Ratio** compatível com a grade (`16:9` ou `2:1` para `4x2`, `4:3` para `4x3`, `1:1` para `4x4`).
- Se 7 frames ficaram perfeitos e 1 errou a perna, faça **edição cirúrgica**: *"Keep frames 1–7 100% identical and fix ONLY Frame 8 (bottom-right) so the left foot pushes off toes behind and the right leg reaches forward."*

### ChatGPT / GPT Image (`gpt-image-1`)
- Muito forte em seguir listas estruturadas, manter acessórios complexos e respeitar o bloco `ANATOMICAL POSE & SILHOUETTE LOCK`.
- Tende a adicionar sombras sutis no chão ou anti-aliasing suave se você não reforçar `NO cast shadows, NO soft anti-aliasing, crisp hard pixel edges`.
- Em grades `4x3` (12 frames), especificar `4:3 landscape orientation` evita compressão horizontal dos sprites.
