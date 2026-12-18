// SpritePrompt Studio 16-bit — Modular Data & Biomechanical Prompt Templates
// Contract: window.SPRITE_DATA = { STYLES, BACKGROUNDS, CATEGORIES, TEMPLATES }

(function () {
  "use strict";

  const STYLES = {
    cps2: {
      name: "Capcom CPS2 Arcade (Street Fighter Alpha / Darkstalkers)",
      badge: "CPS2",
      en: "Crisp 16-bit arcade fighting game pixel art inspired by Capcom CPS2 (Street Fighter Alpha / Darkstalkers). Bold readable silhouettes with clear limb separation, vibrant high-contrast cel-like pixel shading, clean 1px dark pixel outlines, sharp hard pixel edges, zero anti-aliasing blur.",
      pt: "Pixel art arcade 16-bit nítida inspirada na Capcom CPS2 (Street Fighter Alpha / Darkstalkers). Silhuetas marcantes com separação clara dos membros, sombreamento vibrante de alto contraste, contornos escuros limpos de 1px, bordas de pixel secas e zero borrão de anti-aliasing."
    },
    neogeo: {
      name: "SNK Neo Geo (King of Fighters / Metal Slug)",
      badge: "NEO GEO",
      en: "Detailed 16-bit arcade pixel art inspired by SNK Neo Geo (King of Fighters / Metal Slug). Realistic martial arts proportions, deliberate hand-placed dithering, expressive dynamic cloth folds, crisp 1px dark outlines, sharp hard pixel clusters, zero blur.",
      pt: "Pixel art arcade 16-bit detalhada inspirada na SNK Neo Geo (King of Fighters / Metal Slug). Proporções marciais realistas, dithering artesanal, dobras de tecido dinâmicas e expressivas, contornos escuros nítidos de 1px e zero borrão."
    },
    snes: {
      name: "SNES 16-bit Clássico (Chrono Trigger / Mega Man X)",
      badge: "SNES",
      en: "Classic 16-bit Super Nintendo pixel art inspired by Chrono Trigger and Mega Man X. Clean iconic shapes, warm saturated 16-color palette per sprite, crisp readable pixel clusters, selective dark colored outlines (sel-out), zero anti-aliasing blur.",
      pt: "Pixel art clássica de Super Nintendo 16-bit inspirada em Chrono Trigger e Mega Man X. Formas limpas e icônicas, paleta quente e saturada de 16 cores por sprite, agrupamentos nítidos de pixels, contornos escuros coloridos (sel-out) e zero borrão."
    },
    gba: {
      name: "GBA / 32-bit Fluido (Castlevania SotN / SF III)",
      badge: "GBA/32-BIT",
      en: "Vibrant high-detail 2D pixel art inspired by GBA / 32-bit era (Castlevania: Symphony of the Night / Street Fighter III). Fluid multi-tone pixel shading, rich cloth and cape inertia, clean anatomical silhouettes, ultra-crisp hard pixel edges.",
      pt: "Pixel art 2D vibrante de alto detalhe inspirada na era GBA / 32-bit (Castlevania: Symphony of the Night / Street Fighter III). Sombreamento multi-tons fluido, inércia rica em capas e tecidos, silhuetas anatômicas limpas e bordas de pixel secas."
    },
    dark: {
      name: "Dark Fantasy Pixel Art (Blasphemous / Castlevania)",
      badge: "DARK",
      en: "Atmospheric 16-bit dark fantasy pixel art inspired by Castlevania and Blasphemous. Moody high-contrast palette with sharp directional rim-lighting, intricate armor and tattered cloth detail, crisp dark pixel outlines, zero painterly blur.",
      pt: "Pixel art dark fantasy 16-bit atmosférica inspirada em Castlevania e Blasphemous. Paleta sombria de alto contraste com luz de recorte afiada, detalhes marcantes de armadura e tecidos rasgados, contornos escuros nítidos e zero borrão."
    }
  };

  const BACKGROUNDS = {
    magenta: {
      label: "Magenta Chroma",
      hex: "#FF00FF",
      desc: "Padrão universal para sprites 16-bit",
      en: "100% solid uniform flat bright magenta (#FF00FF) background. Zero gradients, zero cast shadows, zero floor plane, zero magenta color spill or fringe on character outlines.",
      pt: "Fundo 100% sólido, plano e uniforme em magenta brilhante (#FF00FF). Zero degradês, zero sombras projetadas, zero chão, zero vazamento ou halo de magenta nos contornos do personagem."
    },
    green: {
      label: "Verde Chroma",
      hex: "#00FF00",
      desc: "Ideal para roupas rosa, roxo ou magenta",
      en: "100% solid uniform flat pure chroma green (#00FF00) background. Zero gradients, zero cast shadows, zero floor plane, zero green color spill or fringe on character outlines.",
      pt: "Fundo 100% sólido, plano e uniforme em verde chroma puro (#00FF00). Zero degradês, zero sombras projetadas, zero chão, zero vazamento ou halo de verde nos contornos do personagem."
    },
    black: {
      label: "Preto VFX",
      hex: "#000000",
      desc: "Additive / Screen blending para efeitos",
      en: "100% solid uniform pure black (#000000) background for clean additive/screen blending. Zero gradients, zero floor, zero grey haze or vignette.",
      pt: "Fundo 100% sólido, plano e uniforme em preto puro (#000000) para mesclagem aditiva/screen limpa. Zero degradês, zero chão, zero névoa cinza ou vinheta."
    }
  };

  const CATEGORIES = [
    { id: "mod0", label: "Módulo 0: Âncora", icon: "⚓" },
    { id: "fighting", label: "Luta 16-bit", icon: "🥊" },
    { id: "platform", label: "Plataforma / Beat'em Up", icon: "🏃" },
    { id: "rpg", label: "RPG Top-Down", icon: "🗡️" },
    { id: "vfx", label: "VFX & Projéteis", icon: "⚡" },
    { id: "stage", label: "Cenários & Tiles", icon: "🏯" }
  ];

  const TEMPLATES = [
    // =========================================================================
    // MÓDULO 0 — ÂNCORA & TURNAROUND (3 templates)
    // =========================================================================
    {
      id: "m0_new",
      cat: "mod0",
      name: "Criar Personagem / Inimigo do Zero (1x1 Âncora)",
      cols: 1, rows: 1, aspect: "1:1", defaultRef: "none", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Conceito do Personagem / Inimigo",
      dynamicPlaceholder: "Ex: Cybernetic martial artist in torn sleeveless navy jacket, glowing cyan gauntlets, spiky black hair, red headband",
      tip: "Salve o resultado aprovado como 'character_anchor.png' e use-o como referência em todas as folhas de animação.",
      titleEn: "SINGLE MASTER REFERENCE CHARACTER SPRITE",
      titlePt: "SPRITE MESTRE DE REFERÊNCIA DE PERSONAGEM",
      anatomyLockEn: "Clear 3/4 side-view silhouette facing RIGHT with unmistakable separation between lead (front) and rear (back) arms and legs. Both feet planted flat on an invisible horizontal ground baseline, balanced center of gravity, readable negative space between torso and arms.",
      anatomyLockPt: "Silhueta limpa em vista lateral 3/4 voltada à DIREITA com separação inequívoca entre braço/perna dianteiros (frontais) e traseiros. Ambos os pés plantados planos na linha horizontal do chão, centro de gravidade equilibrado e espaço negativo claro entre tronco e braços.",
      extraRulesEn: "Design clarity: Iconic silhouette, cohesive 16-24 color palette easy to reproduce across animation frames, no tiny noisy micro-details that break at 16-bit sprite scale.",
      extraRulesPt: "Clareza de design: Silhueta icônica, paleta coesa de 16-24 cores fácil de reproduzir em animações, sem micro-detalhes poluídos que se perdem na escala 16-bit.",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Sprite Âncora 3/4 (Guarda)",
          shortEn: "Master 3/4 Anchor Stance",
          en: "Master 3/4 combat idle anchor facing strictly RIGHT: lead (front) foot planted flat forward, rear (back) foot planted flat behind at shoulder width, knees slightly bent, torso angled 3/4 toward viewer with upright spine, lead arm raised forward in guard and rear arm cocked near chest with clear gap between limbs, hair/cloth resting naturally",
          pt: "Sprite âncora em guarda 3/4 virado estritamente à DIREITA: pé dianteiro plantado plano à frente, pé traseiro plantado plano atrás na largura dos ombros, joelhos levemente flexionados, tronco em 3/4 com coluna ereta, braço dianteiro erguido à frente e braço traseiro próximo ao peito com separação clara na silhueta, cabelo/roupa em repouso natural"
        }
      ]
    },
    {
      id: "m0_convert",
      cat: "mod0",
      name: "Converter Foto / Arte 2D/3D em Sprite Âncora 16-bit (1x1)",
      cols: 1, rows: 1, aspect: "1:1", defaultRef: "single", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Ajustes de Conversão (opcional)",
      dynamicPlaceholder: "Ex: Keep exact jacket logo and hairstyle, translate into martial arts fighting stance",
      tip: "Ideal para transformar fotos, ilustrações de anime ou modelos 3D em um sprite base 16-bit limpo antes de animar.",
      titleEn: "16-BIT PIXEL ART MASTER REFERENCE CONVERSION",
      titlePt: "CONVERSÃO PARA SPRITE MESTRE DE PIXEL ART 16-BIT",
      anatomyLockEn: "Re-pose the uploaded subject into a clean 3/4 arcade fighting/action stance facing RIGHT with full head-to-toe visibility. Clearly separate lead and rear limbs in the silhouette, keep both feet firmly planted flat on a single horizontal baseline, and establish consistent martial/heroic proportions.",
      anatomyLockPt: "Reposicione o sujeito enviado em postura limpa 3/4 de arcade virado à DIREITA com corpo inteiro visível. Separe claramente membros dianteiros e traseiros na silhueta, mantenha ambos os pés plantados planos na mesma linha do chão e estabeleça proporções consistentes.",
      extraRulesEn: "Strictly preserve identity, face, hair, clothing, colors and weapons from the uploaded image while translating all painterly/3D shading into crisp 16-bit pixel clusters.",
      extraRulesPt: "Preserve rigorosamente identidade, rosto, cabelo, roupas, cores e armas da imagem enviada traduzindo todo sombreamento para agrupamentos autênticos de pixel art 16-bit.",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Conversão 16-bit Âncora",
          shortEn: "16-bit Anchor Translation",
          en: "Faithful 16-bit pixel art full-body translation facing strictly RIGHT: balanced 3/4 stance, lead leg forward and rear leg back both planted flat on ground baseline, hips and shoulders clearly readable, lead and rear arms separated cleanly from torso silhouette, hair/outfit accessories faithfully adapted into crisp pixel clusters",
          pt: "Tradução fiel em pixel art 16-bit de corpo inteiro virado à DIREITA: postura 3/4 equilibrada, perna dianteira à frente e traseira atrás com ambos pés planos no chão, quadril e ombros legíveis, braços dianteiro e traseiro separados da silhueta do tronco, cabelo/acessórios adaptados em clusters de pixel limpos"
        }
      ]
    },
    {
      id: "m0_turnaround",
      cat: "mod0",
      name: "Turnaround 4 Direções para RPG Top-Down (4x1)",
      cols: 4, rows: 1, aspect: "16:9", defaultRef: "single", defaultBg: "magenta", defaultStyle: "snes",
      dynamicLabel: "Conceito / Notas do Personagem RPG (opcional)",
      dynamicPlaceholder: "Ex: Young mage with blue cloak, wooden staff on back",
      tip: "Use este turnaround como referência antes de gerar a folha 4x4 (16 frames) de caminhada em 4 direções.",
      titleEn: "4-DIRECTION TOP-DOWN RPG TURNAROUND SHEET",
      titlePt: "FOLHA TURNAROUND 4 DIREÇÕES DE RPG TOP-DOWN",
      anatomyLockEn: "Maintain exact head-to-body ratio, identical vertical height, consistent 3/4 top-down camera tilt, and locked foot baseline across all 4 cardinal angles. Keep left/right asymmetrical accessories (bag, sword sheath, cape clasp, hair part) anatomically mirrored correctly when turning between Down, Up, Left and Right.",
      anatomyLockPt: "Mantenha proporção cabeça-corpo idêntica, altura vertical exata, inclinação de câmera 3/4 top-down constante e linha dos pés travada nos 4 ângulos. Preserve acessórios assimétricos (bolsa, bainha, broche, franja) no lado anatômico correto ao girar entre Baixo, Cima, Esquerda e Direita.",
      extraRulesEn: "3/4 top-down SNES RPG perspective with consistent height and foot baseline across all 4 angles. Neutral standing idle pose in each direction.",
      extraRulesPt: "Perspectiva 3/4 top-down estilo RPG de SNES com altura e linha dos pés idênticas nos 4 ângulos. Postura neutra parada em cada direção.",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Frente (Baixo)",
          shortEn: "Facing DOWN (Front)",
          en: "Facing DOWN (front 3/4 top-down view toward camera): neutral upright standing pose, both feet planted flat side-by-side on ground baseline, arms relaxed at sides with clear gap from torso, face and front outfit details fully readable",
          pt: "Virado para BAIXO (vista frontal 3/4 top-down): postura neutra ereta, ambos os pés planos lado a lado no chão, braços relaxados ao lado do corpo com separação clara, rosto e detalhes frontais legíveis"
        },
        {
          phase: "IDLE",
          shortPt: "Costas (Cima)",
          shortEn: "Facing UP (Back)",
          en: "Facing UP (back 3/4 top-down view away from camera): neutral upright standing pose at identical height, both feet planted flat on baseline, showing back of hair, cloak/backpack and rear outfit details consistently",
          pt: "Virado para CIMA (vista traseira 3/4 top-down): postura neutra ereta na mesma altura, ambos os pés planos na linha base, mostrando costas do cabelo, capa/mochila e detalhes traseiros com fidelidade"
        },
        {
          phase: "IDLE",
          shortPt: "Perfil Esquerdo",
          shortEn: "Facing LEFT (Profile)",
          en: "Facing LEFT (left side 3/4 profile): neutral upright standing pose facing strictly LEFT, near-side arm and leg cleanly readable in front of far-side limbs, both feet planted flat on baseline, nose/hair/cloak facing LEFT",
          pt: "Virado para ESQUERDA (perfil esquerdo 3/4): postura neutra ereta olhando estritamente à ESQUERDA, braço e perna do lado próximo legíveis à frente dos membros do fundo, pés planos no chão"
        },
        {
          phase: "IDLE",
          shortPt: "Perfil Direito",
          shortEn: "Facing RIGHT (Profile)",
          en: "Facing RIGHT (right side 3/4 profile): exact horizontal mirror of Frame 3 facing strictly RIGHT, near-side arm and leg cleanly separated from far-side limbs, both feet planted flat on baseline, consistent asymmetrical accessories",
          pt: "Virado para DIREITA (perfil direito 3/4): espelho horizontal exato do Frame 3 virado estritamente à DIREITA, membros próximos separados dos membros do fundo, pés planos na linha base"
        }
      ]
    },

    // =========================================================================
    // LUTA 16-BIT AVANÇADO (7 templates)
    // =========================================================================
    {
      id: "f_idle8",
      cat: "fighting",
      name: "Idle Fluido / Guarda Respirando (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "single", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Estilo da Guarda / Personalidade (opcional)",
      dynamicPlaceholder: "Ex: Confident kickboxing bounce, fists high, scarf swaying gently",
      tip: "Os pés ficam travados no chão em todos os 8 frames. Excelente para usar como Folha-Âncora nas gerações seguintes!",
      titleEn: "8-FRAME SEAMLESS FIGHTING IDLE SPRITE SHEET",
      titlePt: "SPRITE SHEET DE IDLE DE LUTA EM 8 FRAMES (LOOP CONTÍNUO)",
      anatomyLockEn: "LOCKED FOOTWORK & STANCE: Lead (front) foot stays planted forward and rear (back) foot stays planted behind on the EXACT same horizontal ground baseline in all 8 frames—never slide feet or swap legs. Keep lead arm forward and rear arm guarding near jaw/ribs with clear negative space in the silhouette. Drive the idle rhythm through measurable vertical knee flexion, chest expansion, shoulder rise/drop, and delayed secondary motion (hair, headband, scarf, belt).",
      anatomyLockPt: "BASE E PÉS TRAVADOS: Pé dianteiro permanece plantado à frente e pé traseiro atrás exatamente na mesma linha horizontal do chão em todos os 8 frames — nunca deslize os pés nem troque as pernas. Mantenha braço dianteiro avançado e braço traseiro protegendo o rosto/costelas com espaço negativo claro. Gere o ritmo pela flexão mensurável dos joelhos, expansão torácica, subida/descida de ombros e movimento secundário atrasado (cabelo, faixa, capa, cinto).",
      extraRulesEn: "Feet remain planted flat on the exact same horizontal floor baseline across all 8 frames. Frame 8 must smoothly bridge back into Frame 1 for a seamless arcade loop. Every frame must show a visible vertical torso/guard delta (zero duplicated frames).",
      extraRulesPt: "Os pés permanecem plantados na mesma linha horizontal do chão nos 8 frames. O Frame 8 fecha suavemente no Frame 1 para loop contínuo. Cada frame deve mostrar variação vertical visível de tronco e guarda (zero frames duplicados).",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Guarda Neutra (Início)",
          shortEn: "Neutral Guard (Start)",
          en: "Neutral martial arts guard facing RIGHT: lead foot flat forward, rear foot flat back on locked baseline, knees moderately bent, torso upright with slight 3/4 turn, lead fist forward at chest height and rear fist near chin, hair/cloth resting neutrally",
          pt: "Guarda marcial neutra virada à DIREITA: pé dianteiro plano à frente, traseiro plano atrás na linha base, joelhos moderadamente dobrados, tronco ereto em 3/4, punho dianteiro à frente na altura do peito e traseiro perto do queixo, cabelo/tecido em repouso"
        },
        {
          phase: "UP",
          shortPt: "Início Inspiração",
          shortEn: "Inhale Rise Start",
          en: "Early inhale & subtle rise: feet locked flat, knees straightening slightly, center of gravity shifting subtly forward onto lead foot, chest starting to expand, both guard fists rising slightly, hair/cloth lagging slightly down",
          pt: "Início da inspiração e elevação: pés travados planos, joelhos estendendo levemente, centro de gravidade avançando sutilmente para o pé dianteiro, peito expandindo, ambos punhos subindo leve, cabelo/tecido atrasando embaixo"
        },
        {
          phase: "UP",
          shortPt: "Meio da Inspiração",
          shortEn: "Mid-Inhale Lift",
          en: "Mid-inhale lift: feet locked flat, knees nearly extended (still athletic), torso lifted taller with upright line of action, shoulders rising, lead fist nudging forward-up, rear elbow tight, hair/scarf/belt beginning to lift upward",
          pt: "Meio da inspiração: pés travados planos, joelhos quase estendidos (postura atlética), tronco mais alto com coluna ereta, ombros subindo, punho dianteiro avançando para cima, cabelo/faixa/cinto começando a subir"
        },
        {
          phase: "APEX",
          shortPt: "Pico da Inspiração",
          shortEn: "Peak Inhale Apex",
          en: "Peak inhale (highest vertical posture of cycle): feet locked flat on baseline, chest fully expanded, shoulders and guard hands at their highest point, chin tucked, hair/cloth floating at peak upward arc",
          pt: "Pico da inspiração (postura mais alta do ciclo): pés travados planos no chão, peito totalmente expandido, ombros e mãos de guarda no ponto mais alto, queixo protegido, cabelo/tecido flutuando no ápice superior"
        },
        {
          phase: "DOWN",
          shortPt: "Início Expiração",
          shortEn: "Exhale Drop Start",
          en: "Early exhale & downward settle: feet locked flat, knees bending deeper again, torso beginning to lower, shoulders relaxing down, guard fists dipping slightly downward, hair/cloth lingering high then starting to drop",
          pt: "Início da expiração e descida: pés travados planos, joelhos flexionando mais novamente, tronco começando a baixar, ombros relaxando, punhos descendo leve, cabelo/tecido começando a cair"
        },
        {
          phase: "DOWN",
          shortPt: "Meio da Expiração",
          shortEn: "Mid-Exhale Bounce",
          en: "Mid-exhale combat bounce: feet locked flat, weight settling lower between both legs, torso leaning slightly forward (5–8°) in aggressive readiness, lead fist dipping slightly forward, cloth/hair sweeping downward",
          pt: "Meio da expiração no balanço de combate: pés travados planos, peso descendo entre as pernas, tronco inclinando levemente à frente (5–8°) em alerta, punho dianteiro baixando à frente, tecido/cabelo descendo"
        },
        {
          phase: "DOWN",
          shortPt: "Ponto Mais Baixo",
          shortEn: "Lowest Bounce Crouched",
          en: "Lowest rhythm bounce (lowest vertical posture of cycle): feet locked flat, knees bent deepest, hips dropped low, torso compact and coiled forward, fists held tight and low-ready, hair/cloth settled at lowest trailing curve",
          pt: "Ponto mais baixo do balanço rítmico (altura mínima do ciclo): pés travados planos, joelhos mais flexionados, quadril baixo, tronco compacto e pronto, punhos firmes e mais baixos, cabelo/tecido assentados no ponto inferior"
        },
        {
          phase: "RECOVERY",
          shortPt: "Retorno ao Loop",
          shortEn: "Rebound to Frame 1",
          en: "Smooth upward rebound transitioning back into Frame 1: feet locked flat, knees extending halfway from lowest bounce, torso rising smoothly back toward neutral height, guard fists lifting back to neutral position, hair/cloth trailing slightly behind upward rise",
          pt: "Retorno ascendente suave fechando no Frame 1: pés travados planos, joelhos subindo metade do caminho, tronco retornando à altura neutra, punhos voltando à posição inicial, cabelo/tecido atrasando leve na subida"
        }
      ]
    },
    {
      id: "f_walk8",
      cat: "fighting",
      name: "Walk Cycle Ultra-Fluido (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Estilo da Caminhada (opcional)",
      dynamicPlaceholder: "Ex: Heavy grounded martial arts walk, fists up",
      tip: "Padrão clássico Richard Williams / Capcom de 8 frames (Contact → Down → Passing → Up para perna direita e perna esquerda) sem troca de pernas!",
      titleEn: "8-FRAME SEAMLESS FIGHTING WALK CYCLE SPRITE SHEET",
      titlePt: "SPRITE SHEET DE CAMINHADA DE LUTA EM 8 FRAMES",
      anatomyLockEn: "STRICT LEFT/RIGHT LEG CONTINUITY: Row 1 is strictly the RIGHT-leg-leading half-cycle (Frames 1–4); Row 2 is strictly the LEFT-leg-leading half-cycle (Frames 5–8). Never swap which leg is in front mid-stride. Visually distinguish the near leg (brighter shading) from the far leg (slightly darker shading) for unmistakable readability. Maintain clear vertical head-bob (LOWEST on Down frames 2 & 6, HIGHEST on Up frames 4 & 8) while the planted foot touches the exact same horizontal floor baseline.",
      anatomyLockPt: "CONTINUIDADE ESTRITA PERNA DIREITA/ESQUERDA: Linha 1 é estritamente o meio-ciclo com perna DIREITA à frente (Frames 1–4); Linha 2 é estritamente com perna ESQUERDA à frente (Frames 5–8). Nunca troque a perna no meio do passo. Diferencie visualmente a perna próxima (iluminação normal) da perna traseira (levemente mais sombreada). Mantenha variação vertical clara da cabeça (MAIS BAIXA nos frames 2 e 6, MAIS ALTA nos frames 4 e 8) sobre a mesma linha horizontal do chão.",
      extraRulesEn: "All sprites facing strictly RIGHT with fists raised in martial arts guard. Counter-rotate shoulders subtly opposite to hip stride. Hair, belts and cloth trail slightly backward with rhythmic bobbing.",
      extraRulesPt: "Todos os sprites virados à DIREITA com punhos em guarda marcial. Contra-rotação sutil de ombros oposta ao quadril. Cabelo, faixas e roupas balançam ritmicamente acompanhando o passo.",
      frames: [
        {
          phase: "CONTACT",
          shortPt: "Contato (Dir)",
          shortEn: "Contact (Right)",
          en: "Contact (Right leg forward): right leg extended forward with HEEL-DOWN on baseline, left leg extended far back pushing off TOES, widest leg scissor gap in silhouette, torso upright with slight forward lean, guard fists balanced",
          pt: "Contato (Perna Direita à frente): perna direita estendida à frente tocando o CALCANHAR na linha base, perna esquerda estendida atrás na PONTA DO PÉ, maior abertura das pernas na silhueta, tronco ereto levemente inclinado, punhos em guarda"
        },
        {
          phase: "DOWN",
          shortPt: "Apoio Baixo (Dir)",
          shortEn: "Down / Absorb (Right)",
          en: "Down / Weight Absorb (Right): right foot planted FLAT on baseline with right knee bent absorbing weight, LOWEST head/torso height of cycle, left foot lifting off ground behind with knee bending, guard hands dipping slightly, hair/cloth settling down",
          pt: "Apoio / Absorção (Direita): pé direito plantado PLANO no chão com joelho direito dobrado absorvendo peso, ALTURA MAIS BAIXA do ciclo, pé esquerdo saindo do chão atrás com joelho dobrando, mãos baixando leve, cabelo/tecido assentando"
        },
        {
          phase: "PASSING",
          shortPt: "Passagem (Dir)",
          shortEn: "Passing (Right)",
          en: "Passing (Right): right leg straight supporting upright body vertically over flat right foot, left knee bent swinging FORWARD past right leg (foot off ground), torso rising to mid-height, slight hip/shoulder counter-twist",
          pt: "Passagem (Direita): perna direita reta sustentando o corpo verticalmente sobre o pé direito plano, joelho esquerdo dobrado passando à FRENTE da perna direita (pé no ar), tronco subindo à altura média"
        },
        {
          phase: "UP",
          shortPt: "Impulso Alto (Dir)",
          shortEn: "Up / Push-off (Right)",
          en: "Up / Push-off (Right): right leg extending behind pushing off BALL OF FOOT/TOES on baseline, HIGHEST head/torso height of cycle, left leg swinging forward reaching toward ground, hair/cloth trailing upward-back",
          pt: "Impulso (Direita): perna direita estendendo atrás empurrando com a PONTA DO PÉ na linha base, ALTURA MAIS ALTA do ciclo, perna esquerda avançando estendida em direção ao chão, cabelo/tecido subindo atrás"
        },
        {
          phase: "CONTACT",
          shortPt: "Contato (Esq)",
          shortEn: "Contact (Left)",
          en: "Contact (Left leg forward): left leg extended forward with HEEL-DOWN on baseline, right leg extended far back pushing off TOES, widest scissor stride (exact opposite legs of Frame 1), torso steady in guard",
          pt: "Contato (Perna Esquerda à frente): perna esquerda estendida à frente tocando o CALCANHAR no chão, perna direita estendida atrás na PONTA DO PÉ, abertura máxima oposta ao Frame 1, tronco firme em guarda"
        },
        {
          phase: "DOWN",
          shortPt: "Apoio Baixo (Esq)",
          shortEn: "Down / Absorb (Left)",
          en: "Down / Weight Absorb (Left): left foot planted FLAT on baseline with left knee bent absorbing weight, LOWEST head/torso height of cycle, right foot lifting off ground behind, guard dipping slightly, hair/cloth settling down",
          pt: "Apoio / Absorção (Esquerda): pé esquerdo plantado PLANO no chão com joelho esquerdo dobrado absorvendo peso, ALTURA MAIS BAIXA do ciclo, pé direito saindo do chão atrás, guarda baixando leve, cabelo/tecido assentando"
        },
        {
          phase: "PASSING",
          shortPt: "Passagem (Esq)",
          shortEn: "Passing (Left)",
          en: "Passing (Left): left leg straight supporting upright body vertically over flat left foot, right knee bent swinging FORWARD past left leg (foot off ground), torso rising to mid-height, clean limb separation",
          pt: "Passagem (Esquerda): perna esquerda reta sustentando o corpo verticalmente sobre o pé esquerdo plano, joelho direito dobrado passando à FRENTE da perna esquerda (pé no ar), tronco na altura média"
        },
        {
          phase: "UP",
          shortPt: "Impulso Alto (Esq)",
          shortEn: "Up / Push-off (Left)",
          en: "Up / Push-off (Left): left leg extending behind pushing off BALL OF FOOT/TOES on baseline, HIGHEST head/torso height of cycle, right leg reaching forward to seamlessly loop into Frame 1 Contact (Right)",
          pt: "Impulso (Esquerda): perna esquerda estendendo atrás empurrando na PONTA DO PÉ, ALTURA MAIS ALTA do ciclo, perna direita avançando para fechar o loop contínuo no Frame 1"
        }
      ]
    },
    {
      id: "f_dash8",
      cat: "fighting",
      name: "Corrida / Forward Dash & Backdash (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Estilo de Mobilidade (opcional)",
      dynamicPlaceholder: "Ex: Aggressive low ninja sprint and quick acrobatic back-hop",
      tip: "Linha 1 = Corrida/Dash para frente (loop 4f). Linha 2 = Backdash evasivo para trás mantendo olhar à direita.",
      titleEn: "8-FRAME FORWARD DASH & BACKDASH SPRITE SHEET",
      titlePt: "SPRITE SHEET DE DASH FRONTAL E BACKDASH EM 8 FRAMES",
      anatomyLockEn: "STRONG LINE OF ACTION & SPEED PHYSICS: Row 1 (Forward Dash) uses an aggressive 25–35° forward diagonal line of action with hair/scarves/capes streaming horizontally LEFT behind the runner. Row 2 (Backdash) keeps the head/eyes locked strictly RIGHT while the torso leans backward 15–20° with hair/cloth whipping forward-RIGHT due to backward inertia. Maintain clear lead/rear limb contrast.",
      anatomyLockPt: "LINHA DE AÇÃO FORTE E FÍSICA DE VELOCIDADE: Linha 1 (Dash Frontal) usa inclinação agressiva de 25–35° à frente com cabelo/faixas/capas esticados horizontalmente para a ESQUERDA. Linha 2 (Backdash) mantém olhar travado à DIREITA com tronco inclinado 15–20° para trás e cabelo/tecido puxados para a DIREITA pela inércia do recuo.",
      extraRulesEn: "All sprites facing strictly RIGHT. Expressive speed-driven motion on hair/capes/belts. NO floating speed lines, NO motion blur smears in the background.",
      extraRulesPt: "Todos os sprites virados à DIREITA. Movimento dinâmico de velocidade em cabelo/capas/faixas. SEM linhas de velocidade flutuando ou borrões no fundo.",
      frames: [
        {
          phase: "STARTUP",
          shortPt: "Arrancada Dash",
          shortEn: "Dash Launch",
          en: "Forward Dash Launch: torso angled sharply 30° forward-RIGHT, rear foot pushing explosively off TOES on baseline, lead knee driving hard forward, lead arm pumping forward and rear arm pulled back, hair/cloth starting to stream LEFT",
          pt: "Arrancada Dash: tronco inclinado 30° à DIREITA, pé traseiro empurrando explosivamente na ponta dos dedos no chão, joelho dianteiro avançando forte, braço dianteiro à frente e traseiro atrás, cabelo/tecido esticando à ESQUERDA"
        },
        {
          phase: "ACTIVE",
          shortPt: "Passada A (Dir)",
          shortEn: "Sprint Stride A (Right)",
          en: "Full Sprint Stride A: right leg reaching far forward (foot about to strike), left leg stretched far back off ground, low 30° forward line of action, left arm forward / right arm back (opposite arm-leg pump), hair/cloth streaming flat LEFT",
          pt: "Passada A: perna direita estendida longe à frente, perna esquerda esticada longe atrás no ar, linha de ação baixa de 30° à frente, braço esquerdo à frente e direito atrás, cabelo/tecido esticados à ESQUERDA"
        },
        {
          phase: "PASSING",
          shortPt: "Passagem Rápida",
          shortEn: "Sprint Passing",
          en: "Fast Sprint Passing: low compressed torso hovering near ground, knees crossing tightly mid-stride (right foot pushing under hips, left knee driving through), elbows tucked pumping fast, hair/cloth streaming horizontally LEFT",
          pt: "Passagem Rápida: tronco baixo e compacto, joelhos cruzando apertados no meio da passada (pé direito sob o quadril, joelho esquerdo passando), cotovelos fechados, cabelo/tecido esticados horizontalmente à ESQUERDA"
        },
        {
          phase: "ACTIVE",
          shortPt: "Passada B (Esq)",
          shortEn: "Sprint Stride B (Left)",
          en: "Full Sprint Stride B (opposite of Frame 2): left leg reaching far forward, right leg stretched far back off ground, right arm forward / left arm back, dynamic forward momentum looping into Frame 2, hair/cloth streaming flat LEFT",
          pt: "Passada B (oposta ao Frame 2): perna esquerda estendida longe à frente, perna direita esticada longe atrás no ar, braço direito à frente e esquerdo atrás, impulso contínuo fechando loop, cabelo/tecido à ESQUERDA"
        },
        {
          phase: "STARTUP",
          shortPt: "Início Backdash",
          shortEn: "Backdash Startup",
          en: "Backdash Launch: facing strictly RIGHT, weight shifting rapidly backward, lead (front) foot pushing forcefully off ground toward LEFT, torso leaning 15° back, fists tucked tight to chest, hair/cloth whipping slightly RIGHT",
          pt: "Início Backdash: olhando à DIREITA, peso jogado rapidamente para trás, pé dianteiro empurrando o chão com força, tronco inclinado 15° para trás, punhos fechados no peito, cabelo/tecido puxados à DIREITA"
        },
        {
          phase: "APEX",
          shortPt: "Salto Backdash",
          shortEn: "Backdash Mid-Air Hop",
          en: "Backdash Mid-Air Hop: both feet clearly AIRBORNE off baseline, knees tucked compactly toward chest, torso angled 20° back while head/eyes stay locked RIGHT, tight defensive arms, hair/cloth streaming forward-RIGHT",
          pt: "Salto Backdash: ambos os pés claramente NO AR fora da linha base, joelhos recolhidos ao peito, tronco inclinado 20° para trás mantendo olhar à DIREITA, guarda fechada, cabelo/tecido esticados à DIREITA"
        },
        {
          phase: "FALL",
          shortPt: "Pico do Recuo",
          shortEn: "Backdash Retreat Drop",
          en: "Backdash Descent: still facing RIGHT, rear leg extending downward reaching for the ground baseline, lead leg tucked slightly higher, torso straightening upright to stabilize, hair/cloth trailing upward-RIGHT",
          pt: "Descida do Backdash: mantendo olhar à DIREITA, perna traseira estendendo para baixo buscando o chão, perna dianteira levemente mais alta, tronco endireitando, cabelo/tecido subindo à DIREITA"
        },
        {
          phase: "RECOVERY",
          shortPt: "Aterrissagem",
          shortEn: "Backdash Landing",
          en: "Backdash Landing Recovery: both feet planted FLAT on ground baseline at wide combat stance, knees bent deeply absorbing backward slide impact, torso upright in tight fighting guard, hair/cloth settling downward",
          pt: "Aterrissagem Backdash: ambos os pés plantados PLANOS no chão em base larga, joelhos dobrados absorvendo o impacto do recuo, tronco ereto em guarda de luta, cabelo/tecido assentando"
        }
      ]
    },
    {
      id: "f_attacks12",
      cat: "fighting",
      name: "Golpes em Pé Completos — 3f por Golpe (4x3 — 12 frames)",
      cols: 4, rows: 3, aspect: "4:3", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Estilo de Luta / Arma (opcional)",
      dynamicPlaceholder: "Ex: Muay Thai / Karate / Boxing strikes",
      tip: "4 golpes completos (Soco Fraco, Soco Forte, Chute Fraco, Chute Forte) com Antecipação → Ativo → Recuperação e mecânica real de quadril!",
      titleEn: "12-FRAME STANDING ATTACKS (STARTUP / ACTIVE / RECOVERY)",
      titlePt: "SPRITE SHEET DE GOLPES EM PÉ EM 12 FRAMES (ANTECIPAÇÃO / ATIVO / RECUPERAÇÃO)",
      anatomyLockEn: "AUTHENTIC MARTIAL ARTS BIOMECHANICS: Every attack MUST show a dramatic silhouette delta between Startup (coiled/chambered), Active (full hip-shoulder extension with clear line of action RIGHT), and Recovery (retracting to guard). Keep the supporting/planted foot firmly anchored on the horizontal ground baseline (pivoting on ball of foot during kicks/heavy crosses). Never merge striking limb into torso—keep clear negative space around extended fists and kicks.",
      anatomyLockPt: "BIOMECÂNICA MARCIAL AUTÊNTICA: Todo golpe DEVE mostrar diferença drástica de silhueta entre Antecipação (recolhido/armado), Ativo (extensão total de quadril/ombro com linha de ação clara à DIREITA) e Recuperação (retornando à guarda). Mantenha o pé de apoio ancorado na linha do chão (pivotando na ponta do pé em chutes e socos fortes). Nunca funda o membro atacante ao tronco.",
      extraRulesEn: "All attacks directed strictly to the RIGHT. Wide safe margin inside every cell so extended fists/feet never touch cell boundaries. NO hit sparks, NO motion blur smears.",
      extraRulesPt: "Todos os golpes direcionados à DIREITA. Margem generosa em cada célula para punhos/pés estendidos nunca tocarem as bordas. SEM faíscas de impacto ou borrões.",
      frames: [
        {
          phase: "STARTUP",
          shortPt: "Soco Fraco: Startup",
          shortEn: "Light Punch: Startup",
          en: "Light Punch – Startup: both feet planted on baseline, front (lead) shoulder coiling slightly back, lead fist cocked tight near chin, rear fist guarding jaw, eyes locked RIGHT",
          pt: "Soco Fraco – Antecipação: ambos pés firmes na linha base, ombro dianteiro recolhendo leve atrás, punho dianteiro armado junto ao queixo, punho traseiro na guarda, olhar à DIREITA"
        },
        {
          phase: "ACTIVE",
          shortPt: "Soco Fraco: Ativo",
          shortEn: "Light Punch: Active",
          en: "Light Punch – Active Impact: fast crisp lead straight jab fully extended horizontally to the RIGHT, lead shoulder thrust forward, rear hand pulled tight to cheek, weight shifted onto flat lead foot, hair/cloth snapping slightly back",
          pt: "Soco Fraco – Ativo: jab reto dianteiro totalmente estendido na horizontal à DIREITA, ombro dianteiro projetado à frente, mão traseira protegendo o rosto, peso no pé dianteiro plano"
        },
        {
          phase: "RECOVERY",
          shortPt: "Soco Fraco: Recup.",
          shortEn: "Light Punch: Recovery",
          en: "Light Punch – Recovery: lead elbow bending halfway back toward chest, shoulders squaring back to neutral 3/4 guard, weight centering evenly over both planted feet",
          pt: "Soco Fraco – Recuperação: cotovelo dianteiro recolhendo metade do caminho ao peito, ombros voltando à guarda neutra 3/4, peso centralizado nos dois pés"
        },
        {
          phase: "STARTUP",
          shortPt: "Soco Forte: Startup",
          shortEn: "Heavy Punch: Startup",
          en: "Heavy Punch – Startup: deep torso counter-twist away from target, rear shoulder and rear fist coiled far back behind hip, lead arm extended slightly as counter-balance, knees bent low loading power on planted feet",
          pt: "Soco Forte – Antecipação: torção profunda do tronco para trás, ombro e punho traseiros carregados atrás do quadril, braço dianteiro equilibrando à frente, joelhos dobrados acumulando força"
        },
        {
          phase: "ACTIVE",
          shortPt: "Soco Forte: Ativo",
          shortEn: "Heavy Punch: Active",
          en: "Heavy Punch – Active Impact: explosive lunging rear cross punch fully extended RIGHT, full hip and shoulder rotation, lead knee deeply bent over flat lead foot, rear foot pivoting on toes, forward diagonal line of action, hair/cloth whipping forward-RIGHT",
          pt: "Soco Forte – Ativo: soco direto traseiro explosivo avançando totalmente estendido à DIREITA, rotação total de quadril e ombro, joelho dianteiro dobrado sobre pé plano, pé traseiro pivotando na ponta, cabelo/tecido chicoteando à DIREITA"
        },
        {
          phase: "RECOVERY",
          shortPt: "Soco Forte: Recup.",
          shortEn: "Heavy Punch: Recovery",
          en: "Heavy Punch – Recovery: weight shifting back off lead foot, rear arm retracting across torso, hips un-twisting back toward neutral 3/4 guard, hair/cloth settling from follow-through",
          pt: "Soco Forte – Recuperação: peso retornando do avanço, braço traseiro recolhendo junto ao tronco, quadril desfazendo a torção para guarda 3/4, cabelo/tecido assentando"
        },
        {
          phase: "STARTUP",
          shortPt: "Chute Fraco: Startup",
          shortEn: "Light Kick: Startup",
          en: "Light Kick – Startup: weight fully shifted onto planted flat rear foot on baseline, lead knee chambered high to waist height with shin tucked, torso leaning slightly back for balance, fists tight in guard",
          pt: "Chute Fraco – Antecipação: peso total sobre o pé traseiro plano no chão, joelho dianteiro elevado e armado na altura da cintura com canela recolhida, tronco inclinando leve atrás para equilíbrio, punhos na guarda"
        },
        {
          phase: "ACTIVE",
          shortPt: "Chute Fraco: Ativo",
          shortEn: "Light Kick: Active",
          en: "Light Kick – Active Impact: crisp front snap kick with lead leg fully extended horizontally to the RIGHT at waist height (foot flexed/ball of foot striking), rear foot planted flat on baseline, torso angled slightly back counter-balancing",
          pt: "Chute Fraco – Ativo: chute frontal rápido com a perna dianteira totalmente estendida na horizontal à DIREITA na altura da cintura, pé traseiro firme plano no chão, tronco inclinado leve atrás equilibrando"
        },
        {
          phase: "RECOVERY",
          shortPt: "Chute Fraco: Recup.",
          shortEn: "Light Kick: Recovery",
          en: "Light Kick – Recovery: lead knee re-bending and lowering foot back toward ground baseline, rear leg steady, torso returning upright into fighting guard",
          pt: "Chute Fraco – Recuperação: joelho dianteiro dobrando e descendo o pé de volta à linha do chão, perna traseira firme, tronco voltando à vertical em guarda"
        },
        {
          phase: "STARTUP",
          shortPt: "Chute Forte: Startup",
          shortEn: "Heavy Kick: Startup",
          en: "Heavy Kick – Startup: lead foot planted flat and pivoting on baseline, hips turning sideways, torso leaning 20° back, rear leg chambered high with knee bent preparing a powerful roundhouse/side kick",
          pt: "Chute Forte – Antecipação: pé dianteiro plantado e pivotando no chão, quadril girando de lado, tronco inclinando 20° atrás, perna traseira armada alta preparando chute lateral/giratório forte"
        },
        {
          phase: "ACTIVE",
          shortPt: "Chute Forte: Ativo",
          shortEn: "Heavy Kick: Active",
          en: "Heavy Kick – Active Impact: dramatic high roundhouse/side kick with rear leg fully extended high to the RIGHT, dynamic diagonal line of action from planted lead foot through kicking heel, torso leaning back 25°, arms counter-balancing cleanly, hair/cloth whipping dynamically",
          pt: "Chute Forte – Ativo: chute alto lateral/giratório potente com a perna traseira estendida alta à DIREITA, linha de ação diagonal forte do pé de apoio ao calcanhar atacante, tronco inclinado 25° atrás, braços equilibrando, cabelo/tecido chicoteando"
        },
        {
          phase: "RECOVERY",
          shortPt: "Chute Forte: Recup.",
          shortEn: "Heavy Kick: Recovery",
          en: "Heavy Kick – Recovery: kicking rear leg descending cleanly back toward baseline behind lead leg, hips rotating back to 3/4 guard, torso straightening upright, cloth/hair settling",
          pt: "Chute Forte – Recuperação: perna traseira descendo limpa de volta à linha base atrás da dianteira, quadril voltando à guarda 3/4, tronco endireitando, tecido/cabelo assentando"
        }
      ]
    },
    {
      id: "f_crouchjump12",
      cat: "fighting",
      name: "Agachado & Aéreo Fluido (4x3 — 12 frames)",
      cols: 4, rows: 3, aspect: "4:3", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Estilo Aéreo / Acrobático (opcional)",
      dynamicPlaceholder: "Ex: Classic arcade tucked jump and diving kick",
      tip: "Evolução completa em 12 frames: Agachado + Golpes baixos, Arco físico do pulo (Take-off → Rise → Apex → Fall) e Golpes aéreos + Aterrissagem.",
      titleEn: "12-FRAME CROUCH & AERIAL COMBAT SPRITE SHEET",
      titlePt: "SPRITE SHEET AGACHADO E AÉREO EM 12 FRAMES",
      anatomyLockEn: "CROUCH & AIRBORNE GRAVITY PHYSICS: Row 1 (Crouch) keeps feet/toes locked on the ground baseline with deeply compressed hips (~60% standing height). Row 2–3 airborne frames (6–11) clearly lift BOTH feet off the baseline with authentic gravity on secondary motion: hair/cloth pulled DOWNWARD during Jump Rising (6), floating neutrally at Apex (7), and billowing UPWARD during Jump Falling (8). Keep identical head/limb proportions across crouch, air and standing.",
      anatomyLockPt: "FÍSICA DE AGACHAMENTO E GRAVIDADE AÉREA: Linha 1 (Agachado) mantém pés/pontas na linha do chão com quadril comprimido (~60% da altura em pé). Frames aéreos (6–11) tiram AMBOS os pés do chão com gravidade real no movimento secundário: cabelo/tecido puxados para BAIXO na Subida (6), flutuando no Ápice (7) e subindo para CIMA na Queda (8). Mantenha proporções idênticas.",
      extraRulesEn: "All poses facing strictly RIGHT. Maintain identical character scale and head size across crouching, airborne and landing poses.",
      extraRulesPt: "Todas as poses viradas à DIREITA. Mantenha escala e tamanho da cabeça idênticos entre poses agachadas, aéreas e de aterrissagem.",
      frames: [
        {
          phase: "GUARD",
          shortPt: "Agachado Guarda",
          shortEn: "Crouch Idle / Guard",
          en: "Crouch Guard / Idle: low compact crouching stance on baseline, lead foot flat and rear foot on toes with knees bent deeply, hips low, torso slightly forward, both fists raised guarding chest and chin",
          pt: "Agachado Guarda: postura baixa compacta na linha do chão, pé dianteiro plano e traseiro na ponta dos dedos com joelhos dobrados, quadril baixo, punhos erguidos protegendo peito e queixo"
        },
        {
          phase: "STARTUP",
          shortPt: "Soco Agachado: Start",
          shortEn: "Crouch Punch: Startup",
          en: "Crouch Punch – Startup: low crouching posture anchored on baseline, lead shoulder and fist pulled back near chest, torso coiling slightly back, eyes locked RIGHT",
          pt: "Soco Agachado – Antecipação: agachado firme no chão, ombro e punho dianteiros recuados junto ao peito, tronco recolhendo leve, olhar à DIREITA"
        },
        {
          phase: "ACTIVE",
          shortPt: "Soco Agachado: Ativo",
          shortEn: "Crouch Punch: Active",
          en: "Crouch Punch – Active: sharp low crouching straight punch fully extended horizontally to the RIGHT, lead shoulder thrust forward, rear hand tucked near jaw, low stable base on ground baseline",
          pt: "Soco Agachado – Ativo: soco reto horizontal agachado totalmente estendido à DIREITA, ombro dianteiro avançado, mão traseira no rosto, base baixa firme no chão"
        },
        {
          phase: "ACTIVE",
          shortPt: "Rasteira: Ativo",
          shortEn: "Crouch Sweep: Active",
          en: "Crouch Sweep Kick – Active: low spinning sweep kick extending lead leg fully straight along the ground baseline to the RIGHT, hips dropped low over bent rear leg, rear hand bracing near floor for balance, hair/cloth trailing LEFT",
          pt: "Rasteira – Ativo: chute baixo estendendo a perna dianteira reta rente à linha do chão à DIREITA, quadril baixo sobre a perna traseira dobrada, mão traseira equilibrando perto do chão, cabelo/tecido à ESQUERDA"
        },
        {
          phase: "STARTUP",
          shortPt: "Impulso do Pulo",
          shortEn: "Jump Take-off",
          en: "Jump Take-off (Anticipation): deep athletic knee bend on baseline, hips coiled low, torso leaning slightly forward, arms swung back-down ready to explode upward",
          pt: "Impulso do Pulo (Antecipação): flexão profunda dos joelhos no chão, quadril baixo comprimido, tronco levemente à frente, braços recolhidos atrás prontos para saltar para cima"
        },
        {
          phase: "UP",
          shortPt: "Subida do Pulo",
          shortEn: "Jump Rising",
          en: "Jump Rising (Airborne): launching upward with both feet off baseline, lead knee driven high toward chest, rear leg trailing straight downward, elongated vertical line of action, hair/cloth pulled DOWNWARD by upward acceleration",
          pt: "Subida do Pulo (No ar): subindo com ambos os pés fora do chão, joelho dianteiro erguido alto ao peito, perna traseira estendida abaixo, linha de ação vertical alongada, cabelo/tecido puxados para BAIXO"
        },
        {
          phase: "APEX",
          shortPt: "Ápice do Pulo",
          shortEn: "Jump Apex",
          en: "Jump Apex (Weightless Peak): highest mid-air tuck, BOTH knees tucked tightly toward chest, torso compact and angled slightly forward, fists ready in air guard, hair/cloth floating neutrally outward",
          pt: "Ápice do Pulo (Ponto mais alto): pose compacta no ar, AMBOS os joelhos recolhidos ao peito, tronco compacto levemente à frente, punhos prontos na guarda aérea, cabelo/tecido flutuando neutros"
        },
        {
          phase: "FALL",
          shortPt: "Queda do Pulo",
          shortEn: "Jump Falling",
          en: "Jump Falling (Descending): airborne descent, both legs extending downward with toes reaching toward ground, arms raised slightly out for balance, hair/cloth billowing UPWARD against falling airflow",
          pt: "Queda do Pulo (Descendo): descendo no ar, ambas as pernas estendendo abaixo buscando o chão, braços levemente abertos equilibrando, cabelo/tecido subindo para CIMA contra o vento"
        },
        {
          phase: "STARTUP",
          shortPt: "Soco Aéreo: Startup",
          shortEn: "Air Punch: Startup",
          en: "Air Punch – Startup: mid-air wind-up with knees tucked tightly, torso twisted back, rear fist coiled high behind shoulder aiming downward-RIGHT",
          pt: "Soco Aéreo – Antecipação: preparando golpe no ar com joelhos recolhidos, tronco torcido atrás, punho traseiro armado alto mirando diagonal abaixo-DIREITA"
        },
        {
          phase: "ACTIVE",
          shortPt: "Soco Aéreo: Ativo",
          shortEn: "Air Punch: Active",
          en: "Air Punch – Active: powerful mid-air downward-angled heavy punch fully extended diagonally downward-RIGHT, opposite arm pulled back, knees tucked compactly in mid-air, clear striking silhouette",
          pt: "Soco Aéreo – Ativo: soco aéreo potente totalmente estendido em diagonal abaixo-DIREITA, braço oposto recolhido atrás, joelhos compactos no ar, silhueta de golpe nítida"
        },
        {
          phase: "ACTIVE",
          shortPt: "Voadora: Ativo",
          shortEn: "Air Flying Kick: Active",
          en: "Air Flying Kick – Active: iconic arcade mid-air jump kick extending lead leg straight diagonally downward-RIGHT (heel/sole striking), rear knee tucked tightly to chest, torso angled back counter-balancing, hair/cloth streaming back-upward",
          pt: "Voadora – Ativo: chute aéreo clássico de arcade estendendo a perna dianteira reta em diagonal abaixo-DIREITA, joelho traseiro recolhido ao peito, tronco inclinado atrás equilibrando, cabelo/tecido esticados atrás"
        },
        {
          phase: "RECOVERY",
          shortPt: "Aterrissagem",
          shortEn: "Jump Landing",
          en: "Jump Landing Recovery: both feet planted FLAT on ground baseline at shoulder width, knees bent deeply absorbing impact shock, torso leaning slightly forward, guard arms low-ready, hair/cloth slapping downward",
          pt: "Aterrissagem: ambos os pés plantados PLANOS na linha base, joelhos dobrados absorvendo o impacto, tronco levemente à frente, braços prontos, cabelo/tecido baixando com a inércia"
        }
      ]
    },
    {
      id: "f_defko8",
      cat: "fighting",
      name: "Defesa, Hit-Stun, Queda & Levantar (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Observações de Expressão / Reação (opcional)",
      dynamicPlaceholder: "Ex: Expressive pain recoil and heroic push-up recovery",
      tip: "Completa o ciclo de reação a dano: Defesa em pé, Agachada, Dano Leve/Pesado, Lançamento no Ar, Quique, K.O. e Levantar.",
      titleEn: "8-FRAME DEFENSE, HIT-STUN & KNOCKDOWN SPRITE SHEET",
      titlePt: "SPRITE SHEET DE DEFESA, DANO E QUEDA EM 8 FRAMES",
      anatomyLockEn: "WEIGHT & IMPACT LINE OF ACTION: Every hit/knockdown pose must clearly read the force coming from the RIGHT pushing the character LEFT. Guard frames (1–2) brace forward-resistant; Hit-Stun frames (3–4) arch backward in C-curve recoil with feet still on baseline; Knockback (5) is fully airborne horizontal; Bounce & K.O. (6–7) rest strictly along the horizontal ground baseline; Wake-up (8) pushes up convincingly from the baseline.",
      anatomyLockPt: "PESO E LINHA DE AÇÃO DO IMPACTO: Toda reação a dano deve mostrar claramente a força vinda da DIREITA empurrando o personagem à ESQUERDA. Defesas (1–2) resistem firmes; Hit-Stun (3–4) arqueiam para trás em curva C com pés no chão; Arremesso (5) é totalmente aéreo horizontal; Quique e K.O. (6–7) ficam sobre a linha do chão; Wake-up (8) levanta apoiado na linha base.",
      extraRulesEn: "All sprites facing strictly RIGHT (receiving attacks from the RIGHT). Expressive impact poses without adding floating hit-sparks, blood or floor shadows.",
      extraRulesPt: "Todos os sprites virados à DIREITA (recebendo ataques da DIREITA). Poses expressivas de impacto sem faíscas flutuantes, sangue ou sombras no chão.",
      frames: [
        {
          phase: "GUARD",
          shortPt: "Defesa em Pé",
          shortEn: "Standing Guard",
          en: "Standing Guard: facing RIGHT, both forearms raised tightly vertically in front of face and chest, chin tucked behind gloves, torso leaning slightly back bracing pressure, feet planted wide and flat on ground baseline",
          pt: "Defesa em Pé: virado à DIREITA, ambos antebraços erguidos firmes protegendo rosto e peito, queixo escondido atrás dos punhos, tronco levemente recuado resistindo pressão, pés firmes planos na linha base"
        },
        {
          phase: "GUARD",
          shortPt: "Defesa Agachada",
          shortEn: "Crouching Guard",
          en: "Crouching Guard: low compact defensive block on baseline, knees bent deeply, forearms crossed/tight shielding head and chest from RIGHT, shoulders hunched defensively",
          pt: "Defesa Agachada: bloqueio defensivo baixo compacto na linha base, joelhos dobrados, antebraços fechados protegendo cabeça e peito da DIREITA, ombros recolhidos"
        },
        {
          phase: "HIT",
          shortPt: "Dano Leve",
          shortEn: "Light Hit-Stun",
          en: "Light Hit-Stun: head snapping sharply backward-LEFT from a hit to the face, upper torso recoiling slightly back, guard arms jarring slightly open, feet still planted on baseline, hair/cloth snapping LEFT",
          pt: "Dano Leve: cabeça jogada bruscamente para trás-ESQUERDA, tronco recuando leve, guarda abrindo um pouco, pés ainda plantados no chão, cabelo/tecido chicoteando à ESQUERDA"
        },
        {
          phase: "HIT",
          shortPt: "Dano Pesado",
          shortEn: "Heavy Hit-Stun",
          en: "Heavy Hit-Stun: dramatic C-curve backward stagger, chest pushed back-LEFT, head thrown back in pain, arms flung wide open losing guard, lead foot lifting onto heel while rear knee buckles on baseline, hair/cloth flying LEFT",
          pt: "Dano Pesado: cambaleio dramático em curva C para trás, peito empurrado à ESQUERDA, cabeça jogada atrás com dor, braços abertos perdendo guarda, pé dianteiro levantando enquanto joelho traseiro cede, cabelo/tecido à ESQUERDA"
        },
        {
          phase: "FALL",
          shortPt: "Arremesso no Ar",
          shortEn: "Knockback Mid-Air",
          en: "Knockback Mid-Air Launch: body blasted horizontally backward-LEFT completely AIRBORNE off baseline, back arched toward ground, legs angled up-RIGHT and arms flailing upward, hair/cloth trailing behind toward RIGHT",
          pt: "Arremesso no Ar: corpo lançado horizontalmente para trás-ESQUERDA totalmente NO AR, costas voltadas para baixo, pernas elevadas à DIREITA e braços abertos para cima, cabelo/tecido arrastando à DIREITA"
        },
        {
          phase: "HIT",
          shortPt: "Quique no Chão",
          shortEn: "Ground Bounce",
          en: "Ground Bounce Impact: back and hips slamming flat onto the horizontal ground baseline, head, arms and bent legs rebounding slightly upward off impact, hair/cloth flaring outward",
          pt: "Quique no Chão: costas e quadril batendo planos na linha horizontal do chão, cabeça, braços e pernas dobradas quicando levemente para cima com o impacto, cabelo/tecido espalhando"
        },
        {
          phase: "KO",
          shortPt: "Nocaute (K.O.)",
          shortEn: "Grounded K.O.",
          en: "Grounded K.O.: lying completely flat and motionless horizontally along the ground baseline (head to the LEFT, feet to the RIGHT), eyes closed, limbs limp on the ground, hair/cloth flat",
          pt: "Nocaute (K.O.): deitado totalmente plano e imóvel na horizontal sobre a linha do chão (cabeça à ESQUERDA, pés à DIREITA), olhos fechados, membros soltos no chão"
        },
        {
          phase: "RECOVERY",
          shortPt: "Levantando (Wake-up)",
          shortEn: "Wake-up Recovery",
          en: "Wake-up Recovery: pushing up determinedly from ground baseline, one knee and one palm braced on floor while lead foot plants flat lifting hips upward, eyes locked RIGHT returning to fight",
          pt: "Levantando (Wake-up): erguendo-se com determinação da linha do chão, um joelho e uma mão apoiados enquanto o pé dianteiro firma plano levantando o quadril, olhar travado à DIREITA"
        }
      ]
    },
    {
      id: "f_powers12",
      cat: "fighting",
      name: "Poderes Dinâmicos, Especial, K.O. & Vitória (4x3 — 12 frames)",
      cols: 4, rows: 3, aspect: "4:3", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Título do Poder / Habilidade Especial (OBRIGATÓRIO)",
      dynamicPlaceholder: "Ex: Solar Fireball & Flame Uppercut / Lightning Blade Slash / Cryo Ice Blast",
      tip: "3 frames de carga progressiva, 1 golpe pesado elemental, 4 frames de disparo/recuperação, K.O. e Vitória animada em 3 frames!",
      titleEn: "12-FRAME DYNAMIC SPECIAL POWERS, K.O. & VICTORY SPRITE SHEET",
      titlePt: "SPRITE SHEET DE PODERES DINÂMICOS, K.O. E VITÓRIA EM 12 FRAMES",
      anatomyLockEn: "ESCALATING ENERGY & DRAMATIC SILHOUETTE: Charge frames (1–3) progressively lower the center of gravity and compress posture as energy intensifies and hair/cloth blow outward. Release frames (5–7) drive weight explosively forward-RIGHT with clear separation of both hands/weapon and strong diagonal line of action. Keep all energy bursts strictly contained inside each cell so nothing clips neighboring frames.",
      anatomyLockPt: "ESCALADA DE ENERGIA E SILHUETA DRAMÁTICA: Frames de carga (1–3) baixam progressivamente o centro de gravidade e comprimem a postura enquanto a energia cresce e cabelo/roupa sopram para fora. Frames de disparo (5–7) projetam o peso explosivamente à DIREITA com separação clara das mãos/arma e forte linha de ação. Mantenha todos os efeitos contidos dentro de cada célula.",
      extraRulesEn: "DYNAMIC POWER ADAPTATION: Automatically interpret the Requested Power Title and adapt all special poses, colors and energy effects strictly to that power. Do NOT draw long detached beams crossing cell boundaries.",
      extraRulesPt: "ADAPTAÇÃO DINÂMICA DE PODER: Interprete automaticamente o Título do Poder solicitado e adapte poses, cores e efeitos elementais estritamente a ele. NÃO desenhe raios longos invadindo outras células.",
      frames: [
        {
          phase: "CHARGE",
          shortPt: "Carga Especial 1",
          shortEn: "Special Charge 1",
          en: "Special Charge 1 (Startup): wide grounded stance on baseline, hands/weapon pulling back near rear hip, knees bending slightly, faint initial spark of requested power forming between hands/weapon",
          pt: "Carga Especial 1 (Início): base larga firme no chão, mãos/arma recolhendo junto ao quadril traseiro, joelhos dobrando leve, faísca inicial do poder surgindo nas mãos/arma"
        },
        {
          phase: "CHARGE",
          shortPt: "Carga Especial 2",
          shortEn: "Special Charge 2",
          en: "Special Charge 2 (Building): deeper braced stance, torso coiled tightly back, brighter concentrated energy sphere/aura swelling around hands/weapon, hair and clothing blowing outward from power pressure",
          pt: "Carga Especial 2 (Acumulando): base mais baixa e firme, tronco recolhido, esfera/aura de energia mais brilhante crescendo nas mãos/arma, cabelo e roupas soprando para fora"
        },
        {
          phase: "CHARGE",
          shortPt: "Carga Especial 3",
          shortEn: "Special Charge 3 (Peak)",
          en: "Special Charge 3 (Peak Condensation): lowest coiled power stance right before launch, intense condensed core of energy lighting up character's face and outfit rims, dramatic hair/cloth lift",
          pt: "Carga Especial 3 (Pico): postura mais comprimida no limite antes do disparo, núcleo intenso de energia iluminando o rosto e bordas da roupa, cabelo/tecido erguidos pela energia"
        },
        {
          phase: "ACTIVE",
          shortPt: "Golpe Assinatura",
          shortEn: "Signature Heavy Strike",
          en: "Signature Heavy Power Attack: explosive lunging physical or weapon strike infused with the requested power directed strictly RIGHT, full hip-shoulder extension, lead knee deeply bent over flat foot, dramatic elemental trail contained in cell",
          pt: "Golpe Pesado Assinatura: ataque físico ou com arma explosivo infundido com o poder à DIREITA, extensão total de quadril e ombro, joelho dianteiro dobrado sobre pé plano, rastro elemental contido na célula"
        },
        {
          phase: "RELEASE",
          shortPt: "Disparo Especial 1",
          shortEn: "Special Release 1",
          en: "Special Release 1 (Launch): stepping forward onto lead foot, thrusting both palms or weapon rapidly forward-RIGHT from hip toward target, energy streaking forward cleanly",
          pt: "Disparo Especial 1 (Lançamento): avançando sobre o pé dianteiro, projetando ambas as palmas ou arma rapidamente à DIREITA a partir do quadril, energia disparando"
        },
        {
          phase: "RELEASE",
          shortPt: "Disparo Especial 2",
          shortEn: "Special Release 2 (Peak)",
          en: "Special Release 2 (Full Unleashing): maximum forward-lunging release pose facing RIGHT, arms/weapon fully extended straight ahead, bright burst flash strictly at hands/weapon tip (NO long detached beam leaving cell), hair/cloth streaming LEFT from recoil",
          pt: "Disparo Especial 2 (Máximo): postura máxima de avanço à DIREITA, braços/arma totalmente estendidos à frente, clarão explosivo apenas nas mãos/ponta da arma (SEM raio longo saindo da célula), cabelo/tecido jogados à ESQUERDA"
        },
        {
          phase: "RELEASE",
          shortPt: "Disparo Especial 3",
          shortEn: "Special Release 3 (Recoil)",
          en: "Special Release 3 (Follow-through): holding extended dramatic stance as body absorbs backward recoil slightly, fingers/weapon still pointed RIGHT with small residual sparks dissipating",
          pt: "Disparo Especial 3 (Follow-through): mantendo postura intensa enquanto o corpo absorve leve recuo, mãos/arma ainda apontadas à DIREITA com faíscas residuais dissipando"
        },
        {
          phase: "RECOVERY",
          shortPt: "Recuperação Especial",
          shortEn: "Special Recovery",
          en: "Special Recovery: weight shifting back upright onto balanced stance on baseline, lowering hands/weapon smoothly back toward combat guard, hair/cloth settling naturally",
          pt: "Recuperação Especial: peso retornando à postura ereta equilibrada na linha base, baixando mãos/arma suavemente de volta à guarda, cabelo/tecido assentando"
        },
        {
          phase: "KO",
          shortPt: "Derrota / K.O.",
          shortEn: "Defeat / K.O.",
          en: "Defeat / K.O.: knocked out lying flat horizontally motionless along the ground baseline (head LEFT, feet RIGHT), eyes closed, limbs limp",
          pt: "Derrota / K.O.: nocauteado deitado horizontalmente imóvel sobre a linha do chão (cabeça à ESQUERDA, pés à DIREITA), olhos fechados, membros soltos"
        },
        {
          phase: "VICTORY",
          shortPt: "Vitória 1 (Início)",
          shortEn: "Victory 1 (Start)",
          en: "Victory 1 (Start): standing tall upright on baseline, relaxing out of combat guard, turning torso slightly 3/4 toward viewer beginning signature victory gesture",
          pt: "Vitória 1 (Início): ficando ereto na linha base, relaxando da guarda de combate, girando tronco leve em 3/4 iniciando o gesto de vitória"
        },
        {
          phase: "VICTORY",
          shortPt: "Vitória 2 (Gesto)",
          shortEn: "Victory 2 (Flourish)",
          en: "Victory 2 (Flourish): dynamic mid-motion celebratory flourish (raising fist high, spinning/sheathing weapon, or igniting a small celebratory spark of the requested power), confident expression, hair/cloth flowing",
          pt: "Vitória 2 (Movimento): gesto dinâmico de comemoração em movimento (erguendo punho, girando/embainhando arma ou acendendo pequena faísca do poder), expressão confiante, cabelo/tecido fluindo"
        },
        {
          phase: "VICTORY",
          shortPt: "Vitória 3 (Final)",
          shortEn: "Victory 3 (Final Pose)",
          en: "Victory 3 (Final Iconic Pose): charismatic heroic final victory pose held still with strong readable silhouette, weight balanced firmly on baseline, confident expression",
          pt: "Vitória 3 (Pose Final): pose final icônica e carismática mantida firme com silhueta legível, peso equilibrado na linha do chão, expressão confiante"
        }
      ]
    },

    // =========================================================================
    // PLATAFORMA / METROIDVANIA / BEAT 'EM UP (3 templates)
    // =========================================================================
    {
      id: "p_loco12",
      cat: "platform",
      name: "Locomoção Side-Scroller: Run 8f + Jump 4f (4x3 — 12 frames)",
      cols: 4, rows: 3, aspect: "4:3", defaultRef: "single", defaultBg: "magenta", defaultStyle: "gba",
      dynamicLabel: "Estilo de Corrida / Personagem (opcional)",
      dynamicPlaceholder: "Ex: Fast agile Metroidvania hunter with flowing cape",
      tip: "Corrida de 8 frames super fluida nas 2 primeiras fileiras (com fase aérea real) + arco de pulo completo na 3ª fileira.",
      titleEn: "12-FRAME SIDE-SCROLLER LOCOMOTION SPRITE SHEET",
      titlePt: "SPRITE SHEET DE LOCOMOÇÃO SIDE-SCROLLER EM 12 FRAMES",
      anatomyLockEn: "HIGH-SPEED RUN BIOMECHANICS & OPPOSITE ARM-LEG SWING: Row 1 (Frames 1–4) is strictly the RIGHT-leg contact half-cycle; Row 2 (Frames 5–8) is strictly the LEFT-leg contact half-cycle—never swap legs mid-stride. Always swing the opposite arm forward with the leading leg (Right leg forward = Left arm forward). Maintain a steady 20–25° forward torso lean, clear vertical bounce (lowest on Down frames 2 & 6, highest airborne on Flight frames 4 & 8), and cape/hair streaming horizontally LEFT. Row 3 Jump frames obey gravity (hair down on Rise, up on Fall).",
      anatomyLockPt: "BIOMECÂNICA DE CORRIDA E BALANÇO OPOSTO BRAÇO-PERNA: Linha 1 (Frames 1–4) é estritamente o meio-ciclo da perna DIREITA; Linha 2 (Frames 5–8) é o da perna ESQUERDA — nunca troque pernas no meio. Sempre balance o braço oposto à perna dianteira (perna direita à frente = braço esquerdo à frente). Mantenha inclinação de tronco de 20–25° à frente, rebote vertical nítido (mais baixo em 2 e 6, aéreo mais alto em 4 e 8) e capa/cabelo esticados à ESQUERDA.",
      extraRulesEn: "All sprites facing strictly RIGHT. Strong forward run lean and dynamic trailing motion on capes, hair and scarves. Locked horizontal ground baseline on all grounded frames.",
      extraRulesPt: "Todos os sprites virados à DIREITA. Inclinação dinâmica de corrida e movimento expressivo de capas, cabelo e faixas. Linha horizontal do chão travada em todos os frames no solo.",
      frames: [
        {
          phase: "CONTACT",
          shortPt: "Run Contato (Dir)",
          shortEn: "Run Contact (Right)",
          en: "Run Contact (Right): leaning 20° forward-RIGHT, right foot striking forward on baseline, left leg trailing back off ground, left arm bent forward / right arm back, cape/hair streaming LEFT",
          pt: "Corrida Contato (Dir): inclinado 20° à DIREITA, pé direito tocando o chão à frente, perna esquerda atrás no ar, braço esquerdo dobrado à frente e direito atrás, capa/cabelo à ESQUERDA"
        },
        {
          phase: "DOWN",
          shortPt: "Run Apoio (Dir)",
          shortEn: "Run Down (Right)",
          en: "Run Down (Right): weight compressed onto bent right knee over FLAT right foot on baseline, LOWEST vertical height of run, left leg folding behind, arms crossing torso pumping hard, cape/hair dipping slightly",
          pt: "Corrida Apoio (Dir): peso comprimido no joelho direito dobrado sobre pé direito PLANO no chão, ALTURA MAIS BAIXA da corrida, perna esquerda dobrando atrás, braços cruzando o tronco"
        },
        {
          phase: "PASSING",
          shortPt: "Run Passagem (Dir)",
          shortEn: "Run Passing (Right)",
          en: "Run Passing (Right): right leg straightening powerfully pushing off ground, left knee driving fast FORWARD past right leg, torso rising forward-RIGHT, right arm swinging forward",
          pt: "Corrida Passagem (Dir): perna direita estendendo com força impulsionando o corpo, joelho esquerdo avançando rápido à FRENTE, tronco subindo à DIREITA, braço direito avançando"
        },
        {
          phase: "UP",
          shortPt: "Run Voo (Dir)",
          shortEn: "Run Flight (Right)",
          en: "Run Flight / Push-off (Right): explosive push off right toes into momentary AIRBORNE stride (both feet off baseline), HIGHEST point of run, left leg reaching forward / right leg stretched far back, cape/hair streaming horizontally LEFT",
          pt: "Corrida Voo (Dir): impulso explosivo na ponta do pé direito entrando em fase AÉREA (ambos pés fora do chão), PONTO MAIS ALTO da corrida, perna esquerda à frente e direita esticada atrás, capa/cabelo à ESQUERDA"
        },
        {
          phase: "CONTACT",
          shortPt: "Run Contato (Esq)",
          shortEn: "Run Contact (Left)",
          en: "Run Contact (Left): leaning 20° forward-RIGHT, left foot striking forward on baseline, right leg trailing back off ground, right arm bent forward / left arm back (exact mirror of Frame 1), cape/hair streaming LEFT",
          pt: "Corrida Contato (Esq): inclinado 20° à DIREITA, pé esquerdo tocando o chão à frente, perna direita atrás no ar, braço direito à frente e esquerdo atrás (oposto exato do Frame 1), capa/cabelo à ESQUERDA"
        },
        {
          phase: "DOWN",
          shortPt: "Run Apoio (Esq)",
          shortEn: "Run Down (Left)",
          en: "Run Down (Left): weight compressed onto bent left knee over FLAT left foot on baseline, LOWEST vertical height of run, right leg folding behind, arms crossing torso pumping dynamically",
          pt: "Corrida Apoio (Esq): peso comprimido no joelho esquerdo dobrado sobre pé esquerdo PLANO no chão, ALTURA MAIS BAIXA da corrida, perna direita dobrando atrás, braços bombeando"
        },
        {
          phase: "PASSING",
          shortPt: "Run Passagem (Esq)",
          shortEn: "Run Passing (Left)",
          en: "Run Passing (Left): left leg straightening powerfully pushing off ground, right knee driving fast FORWARD past left leg, torso rising forward-RIGHT, left arm swinging forward",
          pt: "Corrida Passagem (Esq): perna esquerda estendendo com força impulsionando o corpo, joelho direito avançando rápido à FRENTE, tronco subindo à DIREITA, braço esquerdo avançando"
        },
        {
          phase: "UP",
          shortPt: "Run Voo (Esq)",
          shortEn: "Run Flight (Left)",
          en: "Run Flight / Push-off (Left): explosive push off left toes into momentary AIRBORNE stride, HIGHEST point of run, right leg reaching forward / left leg stretched far back looping seamlessly into Frame 1",
          pt: "Corrida Voo (Esq): impulso explosivo na ponta do pé esquerdo em fase AÉREA, PONTO MAIS ALTO da corrida, perna direita à frente e esquerda esticada atrás fechando loop no Frame 1"
        },
        {
          phase: "UP",
          shortPt: "Pulo Subida",
          shortEn: "Jump Rising",
          en: "Jump Rising (Airborne): dynamic upward leap off baseline, lead knee driven high, rear leg trailing straight downward, arms lifting for upward momentum, cape/hair pulled DOWNWARD",
          pt: "Pulo Subida (No ar): salto dinâmico para cima, joelho dianteiro alto, perna traseira estendida abaixo, braços elevando o impulso, capa/cabelo puxados para BAIXO"
        },
        {
          phase: "APEX",
          shortPt: "Pulo Ápice",
          shortEn: "Jump Apex",
          en: "Jump Apex: compact mid-air peak tuck pose, both knees tucked tightly, torso coiled slightly forward, cape/hair floating outward at weightless peak",
          pt: "Pulo Ápice: pose compacta no ponto mais alto do salto, ambos joelhos recolhidos, tronco levemente à frente, capa/cabelo flutuando no ápice"
        },
        {
          phase: "FALL",
          shortPt: "Pulo Queda",
          shortEn: "Jump Falling",
          en: "Jump Falling: descending airborne pose, legs extending downward reaching for ground, arms raised slightly out for balance, cape/hair billowing UPWARD",
          pt: "Pulo Queda: descendo no ar, pernas estendendo abaixo buscando o chão, braços levemente abertos, capa/cabelo subindo para CIMA"
        },
        {
          phase: "RECOVERY",
          shortPt: "Aterrissagem",
          shortEn: "Landing Absorb",
          en: "Landing Absorb: both feet planted FLAT on ground baseline, knees bent deeply absorbing shock, torso leaning forward, arms low for balance, cape/hair settling down",
          pt: "Aterrissagem: ambos os pés plantados PLANOS no chão, joelhos dobrados absorvendo impacto, tronco inclinado à frente, capa/cabelo assentando"
        }
      ]
    },
    {
      id: "p_combo12",
      cat: "platform",
      name: "Combo Corpo-a-Corpo / Arma 3-Hit (4x3 — 12 frames)",
      cols: 4, rows: 3, aspect: "4:3", defaultRef: "dual", defaultBg: "magenta", defaultStyle: "gba",
      dynamicLabel: "Arma ou Estilo de Combate",
      dynamicPlaceholder: "Ex: Katana sword / Heavy claymore / Bare fists street brawler",
      tip: "Ideal para Metroidvania e Beat 'em Up: 3 golpes encadeados com 4 frames cada (Antecipação → Corte → Extensão → Follow-through).",
      titleEn: "12-FRAME 3-HIT MELEE COMBO SPRITE SHEET",
      titlePt: "SPRITE SHEET DE COMBO 3-HIT EM 12 FRAMES",
      anatomyLockEn: "PROGRESSIVE COMBO MOMENTUM & WEAPON CONTINUITY: Maintain the EXACT same weapon size, grip hand(s), and blade/fist orientation across all 12 frames. Each 4-frame hit must show unmistakable silhouette progression: Coiled Anticipation → Sweeping Active Arc → Peak Extended Impact → Follow-through leading directly into the next hit's wind-up. Keep feet anchored on the horizontal ground baseline with realistic forward lunges.",
      anatomyLockPt: "INÉRCIA PROGRESSIVA DE COMBO E CONTINUIDADE DA ARMA: Mantenha exatamente o mesmo tamanho da arma, mão(s) de empunhadura e orientação nos 12 frames. Cada golpe de 4 frames deve mostrar silhuetas distintas: Antecipação Recolhida → Arco Ativo → Extensão Máxima → Follow-through já armando o golpe seguinte. Pés ancorados na linha do chão com avanços realistas.",
      extraRulesEn: "Wide safe margin inside every cell so full weapon reach never touches cell boundaries or neighboring sprites. All strikes directed strictly RIGHT. Crisp pixel slash arcs only on Active frames if using a blade.",
      extraRulesPt: "Margem larga em cada célula para o alcance total da arma nunca tocar as bordas ou sprites vizinhos. Todos os ataques voltados à DIREITA. Arcos de corte nítidos apenas nos frames Ativos se usar lâmina.",
      frames: [
        {
          phase: "STARTUP",
          shortPt: "Hit 1: Antecipação",
          shortEn: "Hit 1: Anticipation",
          en: "Hit 1 Anticipation: torso coiling back on planted feet, weapon/lead fist pulled behind rear shoulder, hips twisted away from target, clear negative space before strike",
          pt: "Golpe 1 Antecipação: tronco recolhendo sobre pés firmes, arma/punho puxados atrás do ombro traseiro, quadril torcido para trás"
        },
        {
          phase: "ACTIVE",
          shortPt: "Hit 1: Corte Ativo",
          shortEn: "Hit 1: Active Swing",
          en: "Hit 1 Active Swing: fast horizontal slash/strike sweeping across body toward RIGHT, hips snapping forward, weight shifting onto lead foot, crisp dynamic motion",
          pt: "Golpe 1 Corte Ativo: ataque horizontal rápido varrendo à DIREITA, quadril girando à frente, peso avançando para o pé dianteiro"
        },
        {
          phase: "ACTIVE",
          shortPt: "Hit 1: Extensão",
          shortEn: "Hit 1: Peak Reach",
          en: "Hit 1 Impact Extension: full forward peak reach toward RIGHT, striking arm/weapon straight ahead, lead knee bent forward, rear heel lifting on baseline, hair/cloth whipping RIGHT",
          pt: "Golpe 1 Extensão: alcance máximo frontal à DIREITA, braço/arma estendidos, joelho dianteiro dobrado, calcanhar traseiro subindo, cabelo/tecido à DIREITA"
        },
        {
          phase: "RECOVERY",
          shortPt: "Hit 1: Continuação",
          shortEn: "Hit 1: Follow-through",
          en: "Hit 1 Follow-through: momentum carrying weapon/arm across to the far side of torso, body staying low and forward ready to chain directly into Hit 2",
          pt: "Golpe 1 Continuação: inércia levando arma/braço ao lado oposto do tronco, corpo baixo e avançado pronto para encadear o Golpe 2"
        },
        {
          phase: "STARTUP",
          shortPt: "Hit 2: Antecipação",
          shortEn: "Hit 2: Anticipation",
          en: "Hit 2 Anticipation: stepping forward into low stance, dropping weapon/fist low near knee from Hit 1 follow-through, coiling upward power",
          pt: "Golpe 2 Antecipação: avançando em base baixa, descendo arma/punho perto do joelho a partir do Golpe 1, acumulando força ascendente"
        },
        {
          phase: "ACTIVE",
          shortPt: "Hit 2: Corte Reverso",
          shortEn: "Hit 2: Rising Strike",
          en: "Hit 2 Active Swing: rising diagonal/reverse uppercut strike cutting upward-RIGHT, torso uncoiling upward with dynamic hip twist, hair/cloth trailing downward-LEFT",
          pt: "Golpe 2 Corte Ativo: ataque ascendente/reverso cortando em diagonal acima-DIREITA, tronco desenrolando para cima com torção de quadril"
        },
        {
          phase: "ACTIVE",
          shortPt: "Hit 2: Extensão Alta",
          shortEn: "Hit 2: High Extension",
          en: "Hit 2 Impact Extension: full diagonal upward-RIGHT peak extension, chest open, weight high on lead leg, rear foot pivoting on toes on baseline",
          pt: "Golpe 2 Extensão: extensão máxima diagonal acima-DIREITA, peito aberto, peso alto na perna dianteira, pé traseiro pivotando na ponta"
        },
        {
          phase: "RECOVERY",
          shortPt: "Hit 2: Continuação",
          shortEn: "Hit 2: Follow-through",
          en: "Hit 2 Follow-through: weapon/arm sweeping high past shoulder, torso lifting smoothly setting up the dramatic overhead wind-up of Hit 3",
          pt: "Golpe 2 Continuação: arma/braço passando alto pelo ombro, tronco subindo preparando a carga dramática do Golpe 3"
        },
        {
          phase: "STARTUP",
          shortPt: "Hit 3: Carga Pesada",
          shortEn: "Hit 3: Heavy Wind-up",
          en: "Hit 3 Heavy Wind-up: dramatic full-body overhead wind-up, both hands/weapon raised high behind head, back arched in strong C-curve, lead knee lifting slightly to slam forward",
          pt: "Golpe 3 Carga Pesada: preparação dramática acima da cabeça, mãos/arma erguidas altas atrás da cabeça, costas arqueadas em curva C, joelho dianteiro subindo para avançar"
        },
        {
          phase: "ACTIVE",
          shortPt: "Hit 3: Finalizador",
          shortEn: "Hit 3: Active Finisher",
          en: "Hit 3 Active Finisher: explosive overhead-to-forward cleave/smash crashing downward-RIGHT, aggressive forward diagonal line of action, dramatic hair/cape flare",
          pt: "Golpe 3 Finalizador Ativo: golpe pesado explosivo descendo de cima para a DIREITA, linha de ação diagonal agressiva, cabelo/capa esvoaçando"
        },
        {
          phase: "ACTIVE",
          shortPt: "Hit 3: Impacto Máx.",
          shortEn: "Hit 3: Impact Hold",
          en: "Hit 3 Impact Hold: deep wide lunging power stance on baseline at maximum impact, weapon/fist driven low-forward RIGHT, lead knee bent deeply, rear leg stretched taut behind, cloth/hair whipping forward",
          pt: "Golpe 3 Impacto: postura de avanço profundo na linha base no impacto máximo, arma/punho cravados à frente-DIREITA, joelho dianteiro dobrado, perna traseira esticada"
        },
        {
          phase: "RECOVERY",
          shortPt: "Recup. do Combo",
          shortEn: "Combo Recovery",
          en: "Combo Recovery: pushing off lead foot back to upright balanced combat idle stance on baseline, weapon/fists returning cleanly to ready guard, hair/cloth settling",
          pt: "Recuperação do Combo: retornando à postura ereta de guarda equilibrada na linha base, arma/punhos voltando à posição pronta, cabelo/tecido assentando"
        }
      ]
    },
    {
      id: "p_enemy8",
      cat: "platform",
      name: "Pack Completo de Inimigo / Monstro (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "single", defaultBg: "magenta", defaultStyle: "cps2",
      dynamicLabel: "Tipo de Ataque do Inimigo (opcional)",
      dynamicPlaceholder: "Ex: Lunging claw swipe / Heavy mace slam / Acid spit",
      tip: "Tudo que um inimigo comum precisa em 1 única folha: Idle, Patrulha 2f, Aviso de Ataque, Impacto, Recuperação, Dano e Morte.",
      titleEn: "8-FRAME SIDE-SCROLLER ENEMY SPRITE SHEET",
      titlePt: "SPRITE SHEET COMPLETA DE INIMIGO EM 8 FRAMES",
      anatomyLockEn: "READABLE GAMEPLAY SILHOUETTES: Preserve the enemy's exact anatomy, horns/tails/weapons and proportions across all 8 frames. Patrol frames (2–3) MUST alternate opposite legs clearly on the locked ground baseline. Attack Telegraph (4) must be an exaggerated readable wind-up pose so players can react, contrasting sharply with the forward-lunging Active Impact (5).",
      anatomyLockPt: "SILHUETAS LEGÍVEIS PARA GAMEPLAY: Preserve a anatomia exata, chifres/caudas/armas e proporções do inimigo nos 8 frames. Frames de patrulha (2–3) DEVEM alternar pernas opostas na linha do chão. O Aviso de Ataque (4) deve ser uma preparação exagerada e legível contrastando com o Impacto Ativo avançando à frente (5).",
      extraRulesEn: "All sprites facing strictly RIGHT with locked horizontal ground baseline and consistent monster/enemy proportions.",
      extraRulesPt: "Todos os sprites virados à DIREITA com linha horizontal do chão travada e proporções consistentes.",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Idle / Alerta",
          shortEn: "Idle / Patrol Alert",
          en: "Idle / Patrol Alert: menacing enemy ready stance facing RIGHT, feet/limbs planted flat on baseline, weapon/claws clearly separated in silhouette",
          pt: "Idle / Alerta: postura alerta e ameaçadora virada à DIREITA, pés/patas planos na linha base, arma/garras separados na silhueta"
        },
        {
          phase: "CONTACT",
          shortPt: "Patrulha A (Dir)",
          shortEn: "Walk / Patrol A",
          en: "Walk / Patrol Stride A: stepping aggressively forward with RIGHT/lead leg forward on baseline and left/rear leg back, torso leaning slightly forward-RIGHT",
          pt: "Patrulha A: passo agressivo à frente com perna DIREITA/dianteira à frente na linha base e traseira atrás, tronco inclinando à DIREITA"
        },
        {
          phase: "CONTACT",
          shortPt: "Patrulha B (Esq)",
          shortEn: "Walk / Patrol B",
          en: "Walk / Patrol Stride B: alternating stride with LEFT/rear leg forward on baseline and right leg back, slight vertical head bob for clean patrol loop",
          pt: "Patrulha B: passo alternado com perna ESQUERDA à frente na linha base e direita atrás, leve balanço vertical fechando loop de patrulha"
        },
        {
          phase: "STARTUP",
          shortPt: "Aviso de Ataque",
          shortEn: "Attack Telegraph",
          en: "Attack Telegraph (Startup): exaggerated wind-up warning pose coiling backward-LEFT, weapon/claws/jaws raised high or pulled far back, unmistakably signaling incoming strike",
          pt: "Aviso de Ataque (Antecipação): preparação exagerada recolhendo para trás-ESQUERDA, arma/garras/mandíbula erguidos ou recuados sinalizando golpe iminente"
        },
        {
          phase: "ACTIVE",
          shortPt: "Ataque Ativo",
          shortEn: "Attack Active",
          en: "Attack Active Impact: explosive forward lunge extending strike/bite/claw/weapon fully to the RIGHT, strong forward diagonal line of action, rear foot pushing off baseline",
          pt: "Ataque Ativo: avanço explosivo estendendo golpe/mordida/garra/arma totalmente à DIREITA, forte linha de ação diagonal à frente, pé traseiro impulsionando"
        },
        {
          phase: "RECOVERY",
          shortPt: "Recuperação",
          shortEn: "Attack Recovery",
          en: "Attack Recovery: brief vulnerable follow-through pulling weight and weapon/limbs back toward upright stance on baseline",
          pt: "Recuperação: breve follow-through vulnerável puxando peso e arma/membros de volta à postura ereta na linha base"
        },
        {
          phase: "HIT",
          shortPt: "Dano / Hurt",
          shortEn: "Hit-Stun / Hurt",
          en: "Hit-Stun / Hurt: head and torso snapping backward-LEFT in pain recoil, arms/weapon jarred open, feet staggered on baseline",
          pt: "Dano / Hurt: cabeça e tronco jogados para trás-ESQUERDA com dor, braços/arma abertos, pés desequilibrados na linha base"
        },
        {
          phase: "KO",
          shortPt: "Derrota / Morte",
          shortEn: "Defeat / Death",
          en: "Defeat / Death: collapsed completely defeated flat horizontally along the ground baseline, limbs limp and weapon dropped/resting",
          pt: "Derrota / Morte: caído derrotado horizontalmente plano sobre a linha do chão, membros soltos e arma caída"
        }
      ]
    },

    // =========================================================================
    // RPG TOP-DOWN 16-BIT (2 templates)
    // =========================================================================
    {
      id: "r_walk16",
      cat: "rpg",
      name: "Walk Cycle 4 Direções Completo (4x4 — 16 frames)",
      cols: 4, rows: 4, aspect: "1:1", defaultRef: "single", defaultBg: "magenta", defaultStyle: "snes",
      dynamicLabel: "Notas do Personagem RPG (opcional)",
      dynamicPlaceholder: "Ex: Classic SNES 3/4 top-down proportions, blue tunic and boots",
      tip: "Formato clássico 4x4 (Baixo, Cima, Esquerda, Direita) compatível direto com Godot, RPG Maker, Unity e Phaser.",
      titleEn: "16-FRAME 4-DIRECTION TOP-DOWN RPG WALK CYCLE",
      titlePt: "SPRITE SHEET DE CAMINHADA 4 DIREÇÕES RPG TOP-DOWN (16 FRAMES)",
      anatomyLockEn: "STRICT 4-DIRECTION TOP-DOWN CONTINUITY: Each row follows the exact 4-frame RPG cadence: Col 1 Neutral Idle → Col 2 Left-Foot Step (opposite Right arm forward) → Col 3 Passing Neutral → Col 4 Right-Foot Step (opposite Left arm forward). Maintain identical character height, 3/4 top-down head-to-body ratio, and locked foot baseline per row. Keep asymmetrical gear on the true anatomical side across all 4 rows.",
      anatomyLockPt: "CONTINUIDADE ESTRITA 4 DIREÇÕES TOP-DOWN: Cada linha segue a cadência exata de 4 frames: Col 1 Neutro → Col 2 Passo Pé Esquerdo (braço direito à frente) → Col 3 Passagem Neutra → Col 4 Passo Pé Direito (braço esquerdo à frente). Mantenha altura idêntica, proporção 3/4 top-down e linha dos pés travada por fileira.",
      extraRulesEn: "Classic 3/4 top-down SNES RPG camera perspective. Identical character height and foot baseline in every row. Subtle 1–2px upward bounce on stepping frames (Cols 2 & 4).",
      extraRulesPt: "Perspectiva clássica 3/4 top-down de RPG de SNES. Altura do personagem e linha dos pés idênticas em cada fileira. Leve balanço vertical de 1–2px nos frames de passo (Cols 2 e 4).",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Baixo: Neutro",
          shortEn: "Down: Idle",
          en: "Facing DOWN (front view): neutral standing idle, both feet together flat on baseline, arms relaxed at sides, face fully visible",
          pt: "Virado BAIXO (frente): parado neutro, ambos pés juntos planos no chão, braços relaxados ao lado, rosto visível"
        },
        {
          phase: "CONTACT",
          shortPt: "Baixo: Passo Esq",
          shortEn: "Down: Left Step",
          en: "Facing DOWN (Left step): left foot stepping forward toward camera, right foot back, opposite right arm swinging forward, left arm back, slight 1px bounce",
          pt: "Virado BAIXO (Passo Esq): pé esquerdo avançando para a câmera, pé direito atrás, braço direito oposto à frente, leve balanço"
        },
        {
          phase: "PASSING",
          shortPt: "Baixo: Passagem",
          shortEn: "Down: Passing",
          en: "Facing DOWN (Passing): neutral passing stance with legs together and arms near sides transitioning smoothly between steps",
          pt: "Virado BAIXO (Passagem): postura neutra de passagem com pernas juntas e braços junto ao corpo entre os passos"
        },
        {
          phase: "CONTACT",
          shortPt: "Baixo: Passo Dir",
          shortEn: "Down: Right Step",
          en: "Facing DOWN (Right step): right foot stepping forward toward camera, left foot back, opposite left arm swinging forward, right arm back",
          pt: "Virado BAIXO (Passo Dir): pé direito avançando para a câmera, pé esquerdo atrás, braço esquerdo oposto à frente"
        },
        {
          phase: "IDLE",
          shortPt: "Cima: Neutro",
          shortEn: "Up: Idle",
          en: "Facing UP (back view): neutral standing idle away from camera, both feet together flat on baseline, showing back of hair/cloak/gear",
          pt: "Virado CIMA (costas): parado neutro de costas, pés juntos planos no chão, mostrando costas do cabelo/capa/equipamento"
        },
        {
          phase: "CONTACT",
          shortPt: "Cima: Passo Esq",
          shortEn: "Up: Left Step",
          en: "Facing UP (Left step): back view, left foot stepping forward away from camera, right foot back, opposite right arm forward, cape/hair swaying gently",
          pt: "Virado CIMA (Passo Esq): vista de costas, pé esquerdo avançando, pé direito atrás, braço direito oposto à frente, capa/cabelo balançando"
        },
        {
          phase: "PASSING",
          shortPt: "Cima: Passagem",
          shortEn: "Up: Passing",
          en: "Facing UP (Passing): back view neutral passing stance with legs together transitioning between steps",
          pt: "Virado CIMA (Passagem): vista de costas neutra de passagem com pernas juntas entre os passos"
        },
        {
          phase: "CONTACT",
          shortPt: "Cima: Passo Dir",
          shortEn: "Up: Right Step",
          en: "Facing UP (Right step): back view, right foot stepping forward away from camera, left foot back, opposite left arm forward",
          pt: "Virado CIMA (Passo Dir): vista de costas, pé direito avançando, pé esquerdo atrás, braço esquerdo oposto à frente"
        },
        {
          phase: "IDLE",
          shortPt: "Esq: Neutro",
          shortEn: "Left: Idle",
          en: "Facing LEFT (left side profile): neutral standing idle facing strictly LEFT, feet together on baseline, arms relaxed at sides",
          pt: "Virado ESQUERDA (perfil): parado neutro olhando estritamente à ESQUERDA, pés juntos na linha base, braços relaxados"
        },
        {
          phase: "CONTACT",
          shortPt: "Esq: Passada A",
          shortEn: "Left: Stride A",
          en: "Facing LEFT (Stride A): side profile walking LEFT, near (left) leg forward and far (right) leg back in clear stride gap, opposite arm swinging forward",
          pt: "Virado ESQUERDA (Passada A): perfil andando à ESQUERDA, perna próxima à frente e traseira atrás com abertura clara, braço oposto à frente"
        },
        {
          phase: "PASSING",
          shortPt: "Esq: Passagem",
          shortEn: "Left: Passing",
          en: "Facing LEFT (Passing): side profile facing LEFT, legs crossing/aligned vertically under torso as body passes over planted foot",
          pt: "Virado ESQUERDA (Passagem): perfil à ESQUERDA, pernas cruzando verticalmente sob o tronco"
        },
        {
          phase: "CONTACT",
          shortPt: "Esq: Passada B",
          shortEn: "Left: Stride B",
          en: "Facing LEFT (Stride B): side profile walking LEFT, far (right) leg forward and near (left) leg back (opposite of Frame 10), opposite arm swinging forward",
          pt: "Virado ESQUERDA (Passada B): perfil andando à ESQUERDA, perna traseira à frente e próxima atrás (oposto do Frame 10), braço oposto à frente"
        },
        {
          phase: "IDLE",
          shortPt: "Dir: Neutro",
          shortEn: "Right: Idle",
          en: "Facing RIGHT (right side profile): neutral standing idle facing strictly RIGHT, feet together on baseline, arms relaxed at sides",
          pt: "Virado DIREITA (perfil): parado neutro olhando estritamente à DIREITA, pés juntos na linha base, braços relaxados"
        },
        {
          phase: "CONTACT",
          shortPt: "Dir: Passada A",
          shortEn: "Right: Stride A",
          en: "Facing RIGHT (Stride A): side profile walking RIGHT, near (right) leg forward and far (left) leg back in clear stride gap, opposite arm swinging forward",
          pt: "Virado DIREITA (Passada A): perfil andando à DIREITA, perna próxima à frente e traseira atrás com abertura clara, braço oposto à frente"
        },
        {
          phase: "PASSING",
          shortPt: "Dir: Passagem",
          shortEn: "Right: Passing",
          en: "Facing RIGHT (Passing): side profile facing RIGHT, legs crossing/aligned vertically under torso as body passes over planted foot",
          pt: "Virado DIREITA (Passagem): perfil à DIREITA, pernas cruzando verticalmente sob o tronco"
        },
        {
          phase: "CONTACT",
          shortPt: "Dir: Passada B",
          shortEn: "Right: Stride B",
          en: "Facing RIGHT (Stride B): side profile walking RIGHT, far (left) leg forward and near (right) leg back (opposite of Frame 14), opposite arm swinging forward",
          pt: "Virado DIREITA (Passada B): perfil andando à DIREITA, perna traseira à frente e próxima atrás (oposto do Frame 14), braço oposto à frente"
        }
      ]
    },
    {
      id: "r_battle8",
      cat: "rpg",
      name: "Batalha RPG: Ataque, Magia, Dano & Vitória (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "single", defaultBg: "magenta", defaultStyle: "snes",
      dynamicLabel: "Classe / Arma / Magia (opcional)",
      dynamicPlaceholder: "Ex: Knight with broadsword and holy light spell",
      tip: "Ideal para batalhas laterais estilo Final Fantasy VI e Chrono Trigger.",
      titleEn: "8-FRAME RPG BATTLE ACTIONS SPRITE SHEET",
      titlePt: "SPRITE SHEET DE AÇÕES DE BATALHA RPG EM 8 FRAMES",
      anatomyLockEn: "CLASSIC 16-BIT JRPG BATTLE READABILITY: Every state must read instantaneously at small SNES sprite scale. Keep weapon hand consistent across Idle, Wind-up, Strike, Cast and Victory. Lock all feet onto the exact same horizontal ground baseline (except Fallen/K.O. resting along the baseline).",
      anatomyLockPt: "LEGIBILIDADE CLÁSSICA DE BATALHA JRPG 16-BIT: Cada estado deve ser reconhecível instantaneamente em escala SNES. Mantenha a mesma mão segurando a arma em Guarda, Preparação, Golpe, Magia e Vitória. Trave todos os pés na mesma linha do chão.",
      extraRulesEn: "All sprites facing strictly RIGHT in classic side-view 16-bit RPG battle perspective. Expressive compact poses with crisp silhouettes.",
      extraRulesPt: "Todos os sprites virados à DIREITA na perspectiva clássica lateral de batalha RPG 16-bit. Poses expressivas compactas com silhuetas nítidas.",
      frames: [
        {
          phase: "IDLE",
          shortPt: "Guarda Batalha",
          shortEn: "Battle Ready Idle",
          en: "Battle Ready Idle: alert 3/4 side-view RPG stance facing RIGHT, lead foot forward and rear foot back flat on baseline, weapon/hands raised ready with clear silhouette",
          pt: "Guarda de Batalha: postura alerta lateral 3/4 à DIREITA, pé dianteiro à frente e traseiro atrás no chão, arma/mãos prontos com silhueta limpa"
        },
        {
          phase: "STARTUP",
          shortPt: "Preparo Ataque",
          shortEn: "Attack Wind-up",
          en: "Attack Wind-up: stepping forward slightly on baseline while coiling torso and pulling weapon/striking arm high back behind shoulder",
          pt: "Preparação de Ataque: avançando leve na linha base enquanto torce o tronco e puxa arma/braço atacante atrás do ombro"
        },
        {
          phase: "ACTIVE",
          shortPt: "Golpe Ativo",
          shortEn: "Attack Strike",
          en: "Attack Strike: crisp forward-lunging weapon swing or physical strike fully extended to the RIGHT, lead knee bent, hair/cape trailing LEFT",
          pt: "Golpe Ativo: corte de arma ou golpe físico avançando totalmente estendido à DIREITA, joelho dianteiro dobrado, cabelo/capa à ESQUERDA"
        },
        {
          phase: "CHARGE",
          shortPt: "Conjurar Magia",
          shortEn: "Magic Cast / Channel",
          en: "Magic Cast / Skill Channel: upright focused stance on baseline, both hands or staff raised high with subtle glowing magical spark at hands/tip, cloak/hair lifting gently",
          pt: "Conjurar Magia: postura focada ereta na linha base, mãos ou cajado erguidos com leve brilho mágico na ponta, capa/cabelo subindo sutilmente"
        },
        {
          phase: "GUARD",
          shortPt: "Defesa / Guard",
          shortEn: "Defend / Guard",
          en: "Defend / Guard: braced low defensive stance on baseline, weapon/shield/forearms held tight vertically protecting face and chest from RIGHT",
          pt: "Defesa: postura defensiva baixa firme no chão, arma/escudo/antebraços protegendo rosto e peito da DIREITA"
        },
        {
          phase: "HIT",
          shortPt: "Dano / Hit",
          shortEn: "Hit / Damage",
          en: "Hit / Damage: head and torso snapping backward-LEFT in pained recoil, arms jarred slightly open, feet staggered on baseline",
          pt: "Dano: cabeça e tronco recuando para trás-ESQUERDA com expressão de dor, braços abrindo leve, pés na linha base"
        },
        {
          phase: "KO",
          shortPt: "Nocaute / K.O.",
          shortEn: "Fallen / K.O.",
          en: "Fallen / K.O.: kneeling collapsed forward or lying defeated flat along the ground baseline, head bowed, weapon resting on ground",
          pt: "Nocauteado / K.O.: ajoelhado caído ou deitado derrotado na linha do chão, cabeça baixa, arma caída"
        },
        {
          phase: "VICTORY",
          shortPt: "Vitória RPG",
          shortEn: "Battle Victory",
          en: "Battle Victory: joyful classic JRPG celebratory pose facing slightly 3/4 toward viewer, raising weapon/fist triumphantly overhead, feet planted proudly on baseline",
          pt: "Vitória: pose clássica alegre de vitória JRPG, erguendo arma/punho triunfantemente acima da cabeça, pés firmes na linha base"
        }
      ]
    },

    // =========================================================================
    // VFX & PROJÉTEIS (2 templates)
    // =========================================================================
    {
      id: "v_proj16",
      cat: "vfx",
      name: "Projétil Elemental Completo: Spawn → Voo → Explosão (4x4 — 16 frames)",
      cols: 4, rows: 4, aspect: "1:1", defaultRef: "none", defaultBg: "black", defaultStyle: "cps2",
      dynamicLabel: "Tipo de Projétil / Elemento (OBRIGATÓRIO)",
      dynamicPlaceholder: "Ex: Fiery Hadouken fireball / Crackling cyan lightning orb / Razor ice lance",
      tip: "Use fundo #000000 (Preto Puro) para aplicar Additive/Screen Blending na engine sem bordas sujas!",
      titleEn: "16-FRAME ELEMENTAL PROJECTILE & EXPLOSION VFX SHEET",
      titlePt: "SPRITE SHEET DE PROJÉTIL ELEMENTAL E EXPLOSÃO EM 16 FRAMES",
      anatomyLockEn: "VFX COHESION & CENTER-AXIS LOCK: Center every projectile and impact burst on the exact horizontal and vertical center of its invisible cell so sprites play smoothly without jitter. Maintain a consistent 3-to-5 tone hot-to-cool elemental palette (white-hot core → bright midtone → saturated outer rim) across all 16 frames with clear shape evolution between every consecutive frame.",
      anatomyLockPt: "COESÃO DE VFX E EIXO CENTRAL TRAVADO: Centralize cada projétil e explosão exatamente no centro horizontal e vertical da célula invisível para evitar trepidação na engine. Mantenha paleta elemental consistente de 3 a 5 tons (núcleo branco-quente → meio-tom brilhante → borda saturada) com evolução clara entre frames consecutivos.",
      extraRulesEn: "Pure VFX only — NO characters, NO hands, NO weapons. All projectile travel directed strictly LEFT to RIGHT. Crisp hard pixel clusters with hot bright core, zero soft airbrush blur.",
      extraRulesPt: "Apenas VFX puro — SEM personagens, SEM mãos, SEM armas. Movimento da ESQUERDA para a DIREITA. Agrupamentos de pixel nítidos com núcleo brilhante, zero borrão suave.",
      frames: [
        { phase: "VFX", shortPt: "Spawn 1 (Núcleo)", shortEn: "Spawn 1 (Core)", en: "Spawn 1: tiny condensed white-hot energy core sparking at cell center", pt: "Spawn 1: pequeno núcleo condensado branco-quente surgindo no centro" },
        { phase: "VFX", shortPt: "Spawn 2 (Expandir)", shortEn: "Spawn 2 (Expand)", en: "Spawn 2: core expanding outward with swirling elemental wisps", pt: "Spawn 2: núcleo expandindo com rastros elementais girando" },
        { phase: "VFX", shortPt: "Spawn 3 (Forma)", shortEn: "Spawn 3 (Forming)", en: "Spawn 3: stretching horizontally forming bright projectile head on RIGHT and tail on LEFT", pt: "Spawn 3: alongando na horizontal formando ponta brilhante à DIREITA e cauda à ESQUERDA" },
        { phase: "VFX", shortPt: "Spawn 4 (Ignição)", shortEn: "Spawn 4 (Ignited)", en: "Spawn 4: full projectile ignited at peak brightness launching RIGHT", pt: "Spawn 4: projétil completo aceso em brilho máximo disparando à DIREITA" },
        { phase: "VFX", shortPt: "Voo Loop 1", shortEn: "Flight Loop 1", en: "Flight Loop 1: full projectile traveling cleanly RIGHT with crisp trailing tail", pt: "Voo Loop 1: projétil completo viajando à DIREITA com cauda nítida" },
        { phase: "VFX", shortPt: "Voo Loop 2", shortEn: "Flight Loop 2", en: "Flight Loop 2: pulsing inner core brightness and shifting outer flame/energy licks", pt: "Voo Loop 2: núcleo pulsando e chamas/energia externas alternando forma" },
        { phase: "VFX", shortPt: "Voo Loop 3", shortEn: "Flight Loop 3", en: "Flight Loop 3: rippling energy wake with small trailing pixel sparks", pt: "Voo Loop 3: rastro ondulante com pequenas fagulhas de pixel atrás" },
        { phase: "VFX", shortPt: "Voo Loop 4", shortEn: "Flight Loop 4", en: "Flight Loop 4: seamless wave return cycling smoothly back into Flight Loop 1", pt: "Voo Loop 4: fechando onda de movimento suavemente para o Voo Loop 1" },
        { phase: "VFX", shortPt: "Impacto 1 (Flash)", shortEn: "Impact 1 (Flash)", en: "Impact 1: intense sharp white-hot starburst flash on contact at cell center", pt: "Impacto 1: clarão branco-quente pontiagudo de contato no centro" },
        { phase: "VFX", shortPt: "Impacto 2 (Anel)", shortEn: "Impact 2 (Blast Ring)", en: "Impact 2: rapid radial shockwave blast ring expanding outward from hot core", pt: "Impacto 2: anel radial de explosão expandindo rápido do núcleo quente" },
        { phase: "VFX", shortPt: "Impacto 3 (Pico)", shortEn: "Impact 3 (Peak Burst)", en: "Impact 3: peak dramatic elemental explosion filling safe inner area with layered pixel bursts", pt: "Impacto 3: explosão elemental máxima em camadas nítidas dentro da margem" },
        { phase: "VFX", shortPt: "Impacto 4 (Onda)", shortEn: "Impact 4 (Shockwave)", en: "Impact 4: outer shockwave ring expanding wider as center begins hollowing out", pt: "Impacto 4: onda de choque externa expandindo enquanto o centro começa a abrir" },
        { phase: "VFX", shortPt: "Dissipar 1", shortEn: "Fade 1 (Wisps)", en: "Fade 1: explosion breaking into swirling elemental wisps, smoke puffs and bright embers", pt: "Dissipação 1: explosão quebrando em rastros, nuvens de fumaça e brasas" },
        { phase: "VFX", shortPt: "Dissipar 2", shortEn: "Fade 2 (Sparks)", en: "Fade 2: fragmented pixel sparks and small smoke clusters drifting outward", pt: "Dissipação 2: faíscas fragmentadas e pequenos agrupamentos de fumaça afastando" },
        { phase: "VFX", shortPt: "Dissipar 3", shortEn: "Fade 3 (Embers)", en: "Fade 3: faint shrinking final embers and sparse dark-tinted smoke pixels", pt: "Dissipação 3: últimas brasas diminuindo e poucos pixels de fumaça" },
        { phase: "VFX", shortPt: "Dissipar 4", shortEn: "Fade 4 (Vanish)", en: "Fade 4: nearly vanished final 3–5 tiny pixel sparks fading into pure black", pt: "Dissipação 4: últimas 3–5 faíscas minúsculas sumindo no preto puro" }
      ]
    },
    {
      id: "v_combat12",
      cat: "vfx",
      name: "Hit-Sparks, Cortes de Espada & Aura de Carga (4x3 — 12 frames)",
      cols: 4, rows: 3, aspect: "4:3", defaultRef: "none", defaultBg: "black", defaultStyle: "cps2",
      dynamicLabel: "Tema de Cores do VFX",
      dynamicPlaceholder: "Ex: Golden-orange fire & white core / Electric cyan & deep blue",
      tip: "3 efeitos essenciais de combate em 1 folha: Row 1 = Hit-Spark, Row 2 = Slash Arc, Row 3 = Aura de Carga.",
      titleEn: "12-FRAME COMBAT VFX PACK (HIT-SPARK / SLASH / AURA)",
      titlePt: "PACK VFX DE COMBATE EM 12 FRAMES (HIT-SPARK / CORTE / AURA)",
      anatomyLockEn: "VFX ALIGNMENT & OVERLAY READABILITY: Center every Hit-Spark (Row 1) and Slash Arc (Row 2) identically inside its cell. Keep the vertical center of Row 3 (Charge Aura) open/hollowed slightly so a fighting character sprite can be layered cleanly inside it. Use razor-sharp hard pixel edges with zero soft Gaussian glow.",
      anatomyLockPt: "ALINHAMENTO DE VFX E SOBREPOSIÇÃO: Centralize cada Hit-Spark (Linha 1) e Arco de Corte (Linha 2) igualmente em sua célula. Mantenha o centro da Linha 3 (Aura de Carga) levemente vazado para sobrepor ao sprite do personagem. Use bordas de pixel secas sem brilho borrado.",
      extraRulesEn: "Pure VFX only — NO characters or weapons. Keep center of Row 3 aura open for character overlay. Distinct progression across all 4 frames of each effect.",
      extraRulesPt: "Apenas VFX puro — SEM personagens ou armas. Mantenha o centro da Aura (Linha 3) livre para sobrepor ao personagem. Progressão clara nos 4 frames de cada efeito.",
      frames: [
        { phase: "VFX", shortPt: "Hit-Spark 1", shortEn: "Hit-Spark 1 (Pinpoint)", en: "Hit-Spark 1: sharp white-hot pinpoint cross flash at cell center", pt: "Hit-Spark 1: clarão em cruz branco-quente concentrado no centro" },
        { phase: "VFX", shortPt: "Hit-Spark 2", shortEn: "Hit-Spark 2 (Star)", en: "Hit-Spark 2: spiky CPS2 arcade star impact burst radiating outward", pt: "Hit-Spark 2: explosão em estrela pontiaguda estilo arcade CPS2" },
        { phase: "VFX", shortPt: "Hit-Spark 3", shortEn: "Hit-Spark 3 (Ring)", en: "Hit-Spark 3: hollowing center with expanding ring of jagged impact sparks", pt: "Hit-Spark 3: centro abrindo com anel expandindo de faíscas de impacto" },
        { phase: "VFX", shortPt: "Hit-Spark 4", shortEn: "Hit-Spark 4 (Fade)", en: "Hit-Spark 4: tiny fading outer spark fragments dissipating cleanly", pt: "Hit-Spark 4: pequenos fragmentos externos de faísca sumindo" },
        { phase: "VFX", shortPt: "Corte 1 (Início)", shortEn: "Slash Arc 1 (Start)", en: "Slash Arc 1: thin razor-sharp curved crescent trail initiating sweep RIGHT", pt: "Corte 1: arco crescente fino e afiado iniciando varredura à DIREITA" },
        { phase: "VFX", shortPt: "Corte 2 (Pico)", shortEn: "Slash Arc 2 (Peak)", en: "Slash Arc 2: bold wide razor-bright crescent slash at maximum arc thickness", pt: "Corte 2: arco crescente largo e brilhante na espessura máxima" },
        { phase: "VFX", shortPt: "Corte 3 (Rastros)", shortEn: "Slash Arc 3 (Streaks)", en: "Slash Arc 3: crescent breaking into sharp trailing pixel speed streaks", pt: "Corte 3: arco quebrando em rastros afiados de velocidade" },
        { phase: "VFX", shortPt: "Corte 4 (Sumindo)", shortEn: "Slash Arc 4 (Fade)", en: "Slash Arc 4: delicate dissipating slash tip wisps vanishing", pt: "Corte 4: últimos rastros finos da ponta do corte dissipando" },
        { phase: "VFX", shortPt: "Aura 1 (Base)", shortEn: "Charge Aura 1 (Rise)", en: "Charge Aura 1: rising vertical flame/energy tongues anchored at bottom baseline with open center", pt: "Aura 1: línguas verticais de energia/chama subindo da base com centro aberto" },
        { phase: "VFX", shortPt: "Aura 2 (Subindo)", shortEn: "Charge Aura 2 (Surge)", en: "Charge Aura 2: surging higher with bright inner vertical energy streaks flanking center", pt: "Aura 2: subindo mais alto com faixas brilhantes verticais ladeando o centro" },
        { phase: "VFX", shortPt: "Aura 3 (Pico)", shortEn: "Charge Aura 3 (Peak)", en: "Charge Aura 3: peak upward flare with rising pixel sparks detaching at top", pt: "Aura 3: pico ascendente com faíscas de pixel soltando no topo" },
        { phase: "VFX", shortPt: "Aura 4 (Loop)", shortEn: "Charge Aura 4 (Loop)", en: "Charge Aura 4: cycling energy tongues smoothly looping back into Charge Aura 1", pt: "Aura 4: energia ciclando suavemente de volta para a Aura 1" }
      ]
    },

    // =========================================================================
    // CENÁRIOS, TILESETS & PROPS (3 templates)
    // =========================================================================
    {
      id: "s_stage169",
      cat: "stage",
      name: "Cenário de Luta / Fase Side-Scroller (16:9 Parallax)",
      cols: 1, rows: 1, aspect: "16:9", defaultRef: "none", defaultBg: "none", defaultStyle: "cps2",
      dynamicLabel: "Tema do Cenário / Fase (OBRIGATÓRIO)",
      dynamicPlaceholder: "Ex: Sunset rooftop dojo in neo-Tokyo with glowing lanterns and city skyline",
      tip: "Gera um cenário widescreen com chão plano nos 25% inferiores e zona central limpa para destacar os lutadores.",
      titleEn: "16-BIT ARCADE STAGE BACKGROUND ENVIRONMENT",
      titlePt: "CENÁRIO DE FUNDO ARCADE 16-BIT",
      anatomyLockEn: "GAMEPLAY STAGE COMPOSITION: Strictly separate 3 depth planes (far sky/horizon, atmospheric midground landmarks, and a flat readable 2D fighting floor occupying the bottom 25% with subtle perspective lines). Keep value contrast calmer in the central fighter zone so foreground character sprites pop with 100% readability.",
      anatomyLockPt: "COMPOSIÇÃO DE CENÁRIO PARA GAMEPLAY: Separe estritamente 3 planos de profundidade (céu/horizonte distante, plano médio atmosférico e chão plano de luta 2D ocupando os 25% inferiores com linhas sutis de perspectiva). Mantenha contraste mais calmo na zona central para destacar 100% os sprites dos lutadores.",
      extraRulesEn: "Flat readable horizontal fighting floor across bottom 25%. Distinct parallax depth layers. Lower contrast in central combat zone so characters pop clearly. NO characters, NO HUD, NO health bars, NO text.",
      extraRulesPt: "Chão horizontal plano nos 25% inferiores. Camadas claras de profundidade para parallax. Contraste moderado na zona central de combate para destacar sprites. SEM personagens, SEM HUD, SEM barras de vida ou texto.",
      frames: [
        {
          phase: "STAGE",
          shortPt: "Cenário Arcade 16:9",
          shortEn: "Full 16:9 Arcade Stage",
          en: "Full 16:9 16-bit arcade fighting stage: distant parallax sky/horizon + atmospheric midground architecture/landmarks + flat level 2D fighting floor across bottom 25% with clean central combat zone",
          pt: "Cenário arcade 16:9 completo: céu/horizonte distante + arquitetura/elementos de plano médio + chão plano de luta 2D nos 25% inferiores com zona central limpa"
        }
      ]
    },
    {
      id: "s_tiles16",
      cat: "stage",
      name: "Tileset Modular 16 Peças Sem Emendas (4x4)",
      cols: 4, rows: 4, aspect: "1:1", defaultRef: "none", defaultBg: "none", defaultStyle: "snes",
      dynamicLabel: "Bioma / Material do Tileset (OBRIGATÓRIO)",
      dynamicPlaceholder: "Ex: Mossy ancient stone temple ruins / Sci-fi metal corridor / Forest cliffside",
      tip: "Tileset completo de 16 peças encaixáveis (bordas, cantos, preenchimento, teto e plataformas flutuantes).",
      titleEn: "16-TILE SEAMLESS MODULAR PIXEL ART TILESET",
      titlePt: "TILESET MODULAR DE 16 PEÇAS EM PIXEL ART",
      anatomyLockEn: "ORTHOGRAPHIC TILE SEAMLESSNESS: Every tile must be strictly flat 2D orthographic (no 3D perspective distortion) with consistent top-left directional lighting and matching edge pixel patterns so adjacent tiles connect seamlessly in Godot/Unity/Tiled.",
      anatomyLockPt: "ENCAIXE ORTOGRÁFICO SEM EMENDAS: Cada tile deve ser estritamente 2D ortográfico plano (sem distorção 3D) com iluminação consistente do canto superior esquerdo e bordas compatíveis para encaixe perfeito em Godot/Unity/Tiled.",
      extraRulesEn: "Orthographic 2D game tiles connecting seamlessly edge-to-edge with consistent top-left lighting. NO drawn black grid lines separating tiles, NO text, NO characters.",
      extraRulesPt: "Tiles 2D ortográficos que se encaixam sem emendas com iluminação consistente do canto superior esquerdo. SEM linhas pretas desenhadas separando os tiles, SEM texto, SEM personagens.",
      frames: [
        { phase: "TILE", shortPt: "Canto Sup-Esq", shortEn: "Top-Left Corner", en: "Top-Left Outer Corner tile with grass/trim bevel on top and left edges", pt: "Tile Canto Superior-Esquerdo com acabamento no topo e borda esquerda" },
        { phase: "TILE", shortPt: "Topo A", shortEn: "Top Surface A", en: "Top Surface A tile (flat walkable top edge connecting horizontally)", pt: "Tile Superfície Topo A (borda superior plana conectável)" },
        { phase: "TILE", shortPt: "Topo B", shortEn: "Top Surface B", en: "Top Surface B variation tile (subtle surface detail matching Topo A)", pt: "Tile Superfície Topo B (variação sutil compatível com Topo A)" },
        { phase: "TILE", shortPt: "Canto Sup-Dir", shortEn: "Top-Right Corner", en: "Top-Right Outer Corner tile with trim bevel on top and right edges", pt: "Tile Canto Superior-Direito com acabamento no topo e borda direita" },
        { phase: "TILE", shortPt: "Parede Esq", shortEn: "Left Wall Edge", en: "Left Vertical Wall Edge tile connecting seamlessly top-to-bottom", pt: "Tile Parede Vertical Esquerda conectável de cima a baixo" },
        { phase: "TILE", shortPt: "Preench. A", shortEn: "Solid Fill A", en: "Solid Interior Fill A tile (repeating seamless stone/earth/metal texture)", pt: "Tile Preenchimento Interno A (textura contínua repetível)" },
        { phase: "TILE", shortPt: "Preench. B", shortEn: "Solid Fill B", en: "Solid Interior Fill B tile (subtle crack/rivet/moss accent variation)", pt: "Tile Preenchimento Interno B (variação sutil de rachadura/musgo)" },
        { phase: "TILE", shortPt: "Parede Dir", shortEn: "Right Wall Edge", en: "Right Vertical Wall Edge tile connecting seamlessly top-to-bottom", pt: "Tile Parede Vertical Direita conectável de cima a baixo" },
        { phase: "TILE", shortPt: "Canto Inf-Esq", shortEn: "Bottom-Left Corner", en: "Bottom-Left Outer Corner tile with shadowed underside bevel", pt: "Tile Canto Inferior-Esquerdo com chanfro sombreado embaixo" },
        { phase: "TILE", shortPt: "Teto / Base A", shortEn: "Ceiling Edge A", en: "Bottom / Ceiling Edge A tile with shadowed underside connecting horizontally", pt: "Tile Teto / Base Inferior A com sombra inferior conectável" },
        { phase: "TILE", shortPt: "Teto / Base B", shortEn: "Ceiling Edge B", en: "Bottom / Ceiling Edge B variation tile matching Ceiling Edge A", pt: "Tile Teto / Base Inferior B variação compatível" },
        { phase: "TILE", shortPt: "Canto Inf-Dir", shortEn: "Bottom-Right Corner", en: "Bottom-Right Outer Corner tile with shadowed underside bevel", pt: "Tile Canto Inferior-Direito com chanfro sombreado embaixo" },
        { phase: "TILE", shortPt: "Plat. Esq", shortEn: "Platform Left", en: "Floating Thin Platform Left Endcap tile", pt: "Tile Ponta Esquerda de Plataforma Flutuante" },
        { phase: "TILE", shortPt: "Plat. Meio", shortEn: "Platform Middle", en: "Floating Thin Platform Repeating Middle tile", pt: "Tile Meio Repetível de Plataforma Flutuante" },
        { phase: "TILE", shortPt: "Plat. Dir", shortEn: "Platform Right", en: "Floating Thin Platform Right Endcap tile", pt: "Tile Ponta Direita de Plataforma Flutuante" },
        { phase: "TILE", shortPt: "Bloco 1x1", shortEn: "1x1 Accent Block", en: "Standalone 1x1 Decorative/Cracked Accent Block tile", pt: "Tile Bloco Isolado 1x1 Decorativo / Detalhe" }
      ]
    },
    {
      id: "s_prop8",
      cat: "stage",
      name: "Prop Animado ou Objeto Destrutível (4x2 — 8 frames)",
      cols: 4, rows: 2, aspect: "16:9 / 2:1", defaultRef: "none", defaultBg: "magenta", defaultStyle: "neogeo",
      dynamicLabel: "Objeto e Animação (OBRIGATÓRIO)",
      dynamicPlaceholder: "Ex: Wooden arcade crate smashing into splinters / Treasure chest opening with golden glow",
      tip: "Perfeito para caixas, barris, baús, tochas, portas e itens coletáveis animados.",
      titleEn: "8-FRAME ANIMATED PROP SPRITE SHEET",
      titlePt: "SPRITE SHEET DE PROP ANIMADO EM 8 FRAMES",
      anatomyLockEn: "VOLUME CONSERVATION & SQUASH-AND-STRETCH: Keep the prop's exact base footprint anchored on the horizontal ground baseline across all 8 frames. Apply crisp 16-bit squash on impact, clear progressive debris/lid arcs, and consistent top-left lighting on every piece.",
      anatomyLockPt: "CONSERVAÇÃO DE VOLUME E SQUASH-AND-STRETCH: Mantenha a base do objeto ancorada na mesma linha horizontal do chão nos 8 frames. Aplique compressão (squash) nítida no impacto, arcos progressivos claros de estilhaços/tampa e iluminação consistente em todas as peças.",
      extraRulesEn: "Locked ground baseline and identical perspective/scale across all 8 frames. Generous safe margin for flying debris, lid swing or flames.",
      extraRulesPt: "Linha do chão travada e perspectiva/escala idênticas em todos os 8 frames. Margem generosa para estilhaços, abertura de tampa ou chamas.",
      frames: [
        { phase: "IDLE", shortPt: "Intacto / Base", shortEn: "Intact Resting", en: "Intact initial resting state seated firmly on locked ground baseline", pt: "Estado intacto inicial apoiado firme na linha do chão" },
        { phase: "STARTUP", shortPt: "Impacto / Squash", shortEn: "Impact Squash", en: "First impact squash / animation start compressing slightly downward with tension", pt: "Primeiro impacto com leve compressão (squash) / início do ciclo" },
        { phase: "ACTIVE", shortPt: "Meio Movimento", shortEn: "Mid-Motion", en: "Mid-motion cracking open, lid swinging upward, or flame swelling dynamically", pt: "Meio do movimento rachando, tampa abrindo ou chama crescendo" },
        { phase: "APEX", shortPt: "Pico da Ação", shortEn: "Peak Action", en: "Peak action: bursting outward into splinters, fully open with glow, or peak flame height", pt: "Pico da ação: estourando em estilhaços, totalmente aberto ou chama máxima" },
        { phase: "FALL", shortPt: "Espalhando", shortEn: "Debris Arc", en: "Debris arcing outward-downward, lid rebounding slightly, or cycle shifting", pt: "Estilhaços em arco descendente, tampa assentando ou ciclo alternando" },
        { phase: "RECOVERY", shortPt: "Rebote", shortEn: "Secondary Bounce", en: "Secondary bounce as pieces touch baseline or glow stabilizes", pt: "Rebote secundário com peças tocando o chão ou brilho estabilizando" },
        { phase: "RECOVERY", shortPt: "Assentando", shortEn: "Settling", en: "Pieces settling flat along ground baseline or smoothly returning toward Frame 1", pt: "Peças assentando planas no chão ou retornando ao Frame 1" },
        { phase: "IDLE", shortPt: "Estado Final", shortEn: "Final State", en: "Final resting state (clean rubble on baseline, fully open prop, or seamless loop close)", pt: "Estado final (escombros no chão, objeto aberto ou fechamento de loop)" }
      ]
    }
  ];

  window.SPRITE_DATA = {
    STYLES,
    BACKGROUNDS,
    CATEGORIES,
    TEMPLATES
  };
})();
