# Módulo 01 — Luta 16-bit Avançado (Precisão Biomecânica CPS2 / Neo Geo)

Prompts de **8 frames (`4x2`)** e **12 frames (`4x3`)** com engenharia biomecânica real de animação arcade: **trava anatômica de membro dianteiro vs traseiro**, **contato exato do pé na baseline**, **rotação de quadril/ombro**, **linha de ação** e **física de movimento secundário** (cabelo, faixa, capa).

> **Dica de Consistência entre Folhas (Referência Dupla PRO):** Ao gerar as folhas 1.2 em diante, suba **2 imagens**: (1) o Sprite Âncora (`character_anchor.png`) e (2) a folha de Idle já aprovada, adicionando no topo: *"Reference Image 1 = Character Identity; Reference Image 2 = Exact head-to-toe scale, pixel density, outline thickness and color palette."*

---

## 1.1 — Idle Fluido / Guarda Respirando (8 Frames — `4x2`)
- **Grade:** `4x2` (4 colunas × 2 linhas) | **Proporção:** `16:9` ou `2:1`
- **Objetivo:** Loop contínuo suave de respiração, flexão rítmica dos joelhos e movimento secundário com os pés 100% travados na baseline.

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 8-FRAME SEAMLESS IDLE STANCE SPRITE SHEET using the uploaded reference image as the ONLY source for the character's visual design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Strictly preserve identity, face, hairstyle, clothing, armor, colors, proportions, weapons and all accessories. Do not redesign, simplify or replace any feature.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 separate full-body sprites arranged in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape aspect ratio).
- Every sprite occupies an equal-sized invisible bounding cell with generous margin so no limbs, hair or weapons touch cell edges or neighboring sprites.
- All sprites facing strictly RIGHT in a fighting guard stance.
- Identical scale, head-to-toe height, pixel density and locked horizontal foot baseline across all 8 frames.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Lead (front) foot stays planted FLAT forward and rear (back) foot stays planted FLAT behind on the EXACT same horizontal ground baseline in all 8 frames—never slide feet or swap legs.
- Keep lead arm forward at chest height and rear arm guarding near jaw/ribs with clear negative space in the silhouette.
- Drive the idle rhythm through measurable vertical knee flexion, chest expansion, shoulder rise/drop, and delayed secondary motion on hair, headband, scarf and belt.
- Every single frame must show a clear progressive delta (NO duplicated identical frames).

**SEAMLESS 8-FRAME BREATHING IDLE CYCLE:**
Row 1 (left to right — inhale & rise):
1. Neutral martial arts guard facing RIGHT: lead foot flat forward, rear foot flat back on locked baseline, knees moderately bent, torso upright in 3/4 turn, lead fist forward and rear fist near chin, hair/cloth resting neutrally.
2. Early inhale & subtle rise: feet locked flat, knees straightening slightly, weight shifting subtly forward onto lead foot, chest starting to expand, both guard fists rising slightly, hair/cloth lagging slightly down.
3. Mid-inhale lift: feet locked flat, knees nearly extended (still athletic), torso lifted taller with upright line of action, shoulders rising, lead fist nudging forward-up, hair/scarf/belt beginning to lift upward.
4. Peak inhale (highest vertical posture of cycle): feet locked flat on baseline, chest fully expanded, shoulders and guard hands at highest point, chin tucked, hair/cloth floating at peak upward arc.

Row 2 (left to right — exhale & settle):
5. Early exhale & downward settle: feet locked flat, knees bending deeper again, torso beginning to lower, shoulders relaxing down, guard fists dipping slightly downward, hair/cloth starting to drop.
6. Mid-exhale combat bounce: feet locked flat, weight settling lower between both legs, torso leaning slightly forward (5-8°) in aggressive readiness, lead fist dipping slightly forward, cloth/hair sweeping downward.
7. Lowest rhythm bounce (lowest vertical posture of cycle): feet locked flat, knees bent deepest, hips dropped low, torso compact and coiled forward, fists tight and low-ready, hair/cloth settled at lowest trailing curve.
8. Smooth upward rebound transitioning back into Frame 1: feet locked flat, knees extending halfway from lowest bounce, torso rising smoothly back toward neutral height, guard fists lifting back to neutral position, hair/cloth trailing slightly behind upward rise.

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art inspired by Capcom CPS2 (Street Fighter Alpha / Darkstalkers).
- Bold readable silhouettes, clean 1px dark pixel outlines, sharp pixel edges, vibrant high-contrast shading, zero blurry anti-aliasing.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO cast shadows, NO floor plane, NO cropped limbs, NO limb-side swapping, NO extra characters.
```

---

## 1.2 — Caminhada Ultra-Fluida / Walk Cycle (8 Frames — `4x2`)
- **Grade:** `4x2` (Linha 1: perna DIREITA à frente; Linha 2: perna ESQUERDA à frente) | **Proporção:** `16:9` ou `2:1`

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 8-FRAME SEAMLESS WALK CYCLE SPRITE SHEET using the uploaded reference image as the ONLY source for the character's visual design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Preserve identity, face, hair, clothing, armor, colors, proportions, weapons and all accessories. Do not redesign or alter any feature.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 separate full-body sprites in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape aspect ratio).
- Equal-sized invisible cells with generous safe margin around every sprite.
- All sprites facing strictly RIGHT with fists raised in a martial arts guard stance.
- Identical scale, proportions, pixel density and locked horizontal foot baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- STRICT LEFT/RIGHT LEG CONTINUITY: Row 1 is strictly the RIGHT-leg-leading half-cycle (Frames 1–4); Row 2 is strictly the LEFT-leg-leading half-cycle (Frames 5–8). NEVER swap which leg is in front mid-stride.
- Visually distinguish the near leg (standard lighting) from the far leg (slightly darker shading) for unmistakable silhouette readability.
- Clear vertical head-bob: LOWEST vertical height on Down frames (2 & 6), HIGHEST vertical height on Up/Push-off frames (4 & 8), while planted feet stay locked on the exact horizontal baseline.
- Subtle counter-rotation of shoulders opposite to hips; hair, belts and cloth bobbing naturally.

**8-FRAME ARCADE WALK CYCLE (CONTACT → DOWN → PASSING → UP):**
Row 1 (left to right — RIGHT leg stride):
1. Contact (Right): Right leg extended forward with HEEL-DOWN on baseline, left leg extended far back pushing off TOES, widest leg scissor gap in silhouette, torso upright with slight forward lean, guard fists balanced.
2. Down / Absorb (Right): Weight absorbed onto FLAT right foot on baseline with right knee bent, LOWEST head/torso height of cycle, left foot lifting off ground behind with knee bending, guard hands dipping slightly, hair/cloth settling down.
3. Passing (Right): Right leg straight supporting upright body vertically over flat right foot, left knee bent swinging FORWARD past right leg (foot off ground), torso rising to mid-height.
4. Up / Push-off (Right): Right leg extending behind pushing off BALL OF FOOT/TOES on baseline, HIGHEST head/torso height of cycle, left leg swinging forward reaching toward ground, hair/cloth trailing upward-back.

Row 2 (left to right — LEFT leg stride):
5. Contact (Left): Left leg extended forward with HEEL-DOWN on baseline, right leg extended far back pushing off TOES, widest scissor stride (exact opposite legs of Frame 1), torso steady in guard.
6. Down / Absorb (Left): Weight absorbed onto FLAT left foot on baseline with left knee bent, LOWEST head/torso height of cycle, right foot lifting off ground behind, guard dipping slightly, hair/cloth settling down.
7. Passing (Left): Left leg straight supporting upright body vertically over flat left foot, right knee bent swinging FORWARD past left leg (foot off ground), torso rising to mid-height.
8. Up / Push-off (Left): Left leg extending behind pushing off BALL OF FOOT/TOES on baseline, HIGHEST head/torso height of cycle, right leg reaching forward to seamlessly loop into Frame 1 Contact (Right).

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art (Capcom CPS2 aesthetic), clean 1px dark pixel outlines, sharp pixel edges, zero anti-aliasing blur.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO cast shadows, NO floor plane, NO cropped limbs, NO duplicated frames.
```

---

## 1.3 — Corrida / Forward Dash & Backdash (8 Frames — `4x2`)
- **Grade:** `4x2` (Linha 1: Forward Dash 4f; Linha 2: Evasive Backdash 4f) | **Proporção:** `16:9` ou `2:1`

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 8-FRAME FORWARD DASH & BACKDASH SPRITE SHEET using the uploaded reference image as the ONLY source for the character's design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Preserve all original clothing, armor, hair, colors, proportions, weapons and accessories without any redesign.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 full-body sprites in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape).
- Equal-sized invisible cells with generous safe margin; all sprites facing strictly RIGHT.
- Identical scale, pixel density and locked horizontal foot baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Row 1 (Forward Dash): Aggressive 25–35° forward diagonal line of action, opposite arm-leg pump, hair/scarves/capes streaming horizontally LEFT behind the runner.
- Row 2 (Backdash): Head and eyes stay locked strictly RIGHT while torso leans backward 15–20° and hair/cloth whip forward-RIGHT due to backward inertia.

**8 FRAMES — FORWARD DASH/RUN & BACKDASH:**
Row 1 (left to right — Forward Sprint / Dash Loop):
1. Dash Launch: Torso angled sharply 30° forward-RIGHT, rear foot pushing explosively off TOES on baseline, lead knee driving hard forward, lead arm pumping forward and rear arm pulled back, hair/cloth starting to stream LEFT.
2. Sprint Stride A (Right): Right leg reaching far forward, left leg stretched far back off ground, low 30° forward line of action, left arm forward / right arm back, hair/cloth streaming flat LEFT.
3. Sprint Passing: Low compressed torso hovering near ground, knees crossing tightly mid-stride (right foot under hips, left knee driving through), elbows tucked pumping fast, hair/cloth streaming horizontally LEFT.
4. Sprint Stride B (Left): Opposite of Frame 2 — left leg reaching far forward, right leg stretched far back off ground, right arm forward / left arm back, dynamic forward momentum looping into Frame 2, hair/cloth streaming flat LEFT.

Row 2 (left to right — Evasive Backdash):
5. Backdash Startup: Facing strictly RIGHT, weight shifting rapidly backward, lead (front) foot pushing forcefully off ground toward LEFT, torso leaning 15° back, fists tucked tight to chest, hair/cloth whipping slightly RIGHT.
6. Backdash Mid-Air Hop: Both feet clearly AIRBORNE off baseline, knees tucked compactly toward chest, torso angled 20° back while eyes stay locked RIGHT, tight defensive guard, hair/cloth streaming forward-RIGHT.
7. Backdash Retreat Drop: Still facing RIGHT, rear leg extending downward reaching for ground baseline, lead leg tucked slightly higher, torso straightening upright to stabilize, hair/cloth trailing upward-RIGHT.
8. Backdash Landing Recovery: Both feet planted FLAT on ground baseline at wide combat stance, knees bent deeply absorbing backward impact, torso upright in tight fighting guard, hair/cloth settling downward.

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art (CPS2 aesthetic), sharp pixel edges, clean dark outlines, expressive speed-driven cloth/hair physics.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO floating speed lines in background, NO motion blur smears, NO cast shadows, NO floor, NO cropped limbs.
```

---

## 1.4 — Golpes em Pé Completos (12 Frames — `4x3`)
- **Grade:** `4x3` (4 golpes × 3 frames: Startup → Active → Recovery) | **Proporção:** `4:3`

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 12-FRAME STANDING ATTACKS SPRITE SHEET using the uploaded reference image as the ONLY source for the character's visual design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Preserve identity, face, hair, clothing, armor, colors, proportions, weapons and accessories in every single frame.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 12 separate full-body sprites in a clean 4-column by 3-row invisible grid (4:3 landscape aspect ratio).
- Equal-sized invisible cells with wide safe margin so extended fists, feet and weapons never touch cell edges or overlap neighboring sprites.
- All sprites facing strictly RIGHT, attacking strictly toward the RIGHT.
- Identical scale, head-to-toe height, pixel density and locked horizontal foot baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Every attack MUST show a dramatic silhouette delta between Startup (coiled/chambered), Active (full hip-shoulder extension with clear line of action RIGHT), and Recovery (retracting to guard).
- Keep the supporting/planted foot firmly anchored on the horizontal ground baseline (pivoting on ball of foot during kicks and heavy crosses).
- Keep clear negative space around extended fists and kicking legs—never merge limbs into the torso.

**12 FRAMES — 4 COMPLETE ATTACKS (3-FRAME ARCADE SEQUENCE EACH):**

Row 1 (Light Punch 3f + Heavy Punch Startup):
1. Light Punch – Startup: Both feet planted on baseline, front (lead) shoulder coiling slightly back, lead fist cocked tight near chin, rear fist guarding jaw.
2. Light Punch – Active: Fast crisp lead straight jab fully extended horizontally RIGHT, lead shoulder thrust forward, rear hand pulled tight to cheek, weight shifted onto flat lead foot.
3. Light Punch – Recovery: Lead elbow bending halfway back toward chest, shoulders squaring back to neutral 3/4 guard, weight centering over both planted feet.
4. Heavy Punch – Startup: Deep torso counter-twist away from target, rear shoulder and rear fist coiled far back behind hip, lead arm extended slightly as counter-balance, knees bent low loading power.

Row 2 (Heavy Punch Active/Recovery + Light Kick 2f):
5. Heavy Punch – Active: Explosive lunging rear cross punch fully extended RIGHT, full hip and shoulder rotation, lead knee deeply bent over flat lead foot, rear foot pivoting on toes, forward diagonal line of action, hair/cloth whipping forward-RIGHT.
6. Heavy Punch – Recovery: Weight shifting back off lead foot, rear arm retracting across torso, hips un-twisting back toward neutral 3/4 guard, hair/cloth settling.
7. Light Kick – Startup: Weight shifted onto planted flat rear foot on baseline, lead knee chambered high to waist height with shin tucked, torso leaning slightly back for balance, fists tight in guard.
8. Light Kick – Active: Crisp front snap kick with lead leg fully extended horizontally RIGHT at waist height, rear foot planted flat on baseline, torso angled slightly back counter-balancing.

Row 3 (Light Kick Recovery + Heavy Kick 3f):
9. Light Kick – Recovery: Lead knee re-bending and lowering foot back toward ground baseline, rear leg steady, torso returning upright into guard.
10. Heavy Kick – Startup: Lead foot planted flat and pivoting on baseline, hips turning sideways, torso leaning 20° back, rear leg chambered high preparing a powerful roundhouse/side kick.
11. Heavy Kick – Active: Dramatic high roundhouse/side kick with rear leg fully extended high RIGHT, strong diagonal line of action from planted lead foot through kicking heel, torso leaning back 25°, arms counter-balancing cleanly, hair/cloth whipping dynamically.
12. Heavy Kick – Recovery: Kicking rear leg descending cleanly back toward baseline behind lead leg, hips rotating back to 3/4 guard, torso straightening upright, cloth/hair settling.

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art (Capcom CPS2 aesthetic), sharp pixel edges, clean dark outlines, bold readable silhouettes, zero blurry anti-aliasing.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO hit sparks, NO motion blur smears, NO cast shadows, NO floor, NO cropped limbs.
```

---

## 1.5 — Agachado & Aéreo Fluido (12 Frames — `4x3`)
- **Grade:** `4x3` | **Proporção:** `4:3`

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 12-FRAME CROUCH & AERIAL COMBAT SPRITE SHEET using the uploaded reference image as the ONLY source for the character's design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Strictly preserve all original clothing, armor, hair, colors, proportions, weapons and accessories.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 12 separate full-body sprites in a clean 4-column by 3-row invisible grid (4:3 landscape aspect ratio).
- Equal-sized invisible cells with generous safe margin. All sprites facing strictly RIGHT.
- Identical character scale and head/limb proportions across crouching, airborne and landing poses.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Row 1 (Crouch): Feet/toes locked on horizontal ground baseline with deeply compressed hips (~60% standing height).
- Airborne frames (6–11): BOTH feet clearly airborne off baseline with authentic gravity on secondary motion—hair/cloth pulled DOWNWARD during Jump Rising (6), floating neutrally at Apex (7), and billowing UPWARD during Jump Falling (8).

**12 FRAMES — CROUCHING & AERIAL COMBAT:**

Row 1 (Crouching Stance & Crouching Attacks):
1. Crouch Guard / Idle: Low compact crouching stance on baseline, lead foot flat and rear foot on toes with knees bent deeply, hips low, both fists raised guarding chest and chin.
2. Crouch Punch – Startup: Low crouching posture anchored on baseline, lead shoulder and fist pulled back near chest, torso coiling slightly back.
3. Crouch Punch – Active: Sharp low crouching straight punch fully extended horizontally RIGHT, lead shoulder thrust forward, rear hand tucked near jaw, low stable base.
4. Crouch Sweep Kick – Active: Low spinning sweep kick extending lead leg fully straight along ground baseline RIGHT, hips dropped low over bent rear leg, rear hand bracing near floor, hair/cloth trailing LEFT.

Row 2 (Jump Physics Arc — Take-off, Rise, Apex, Fall):
5. Jump Take-off: Deep athletic knee bend on baseline, hips coiled low, torso leaning slightly forward, arms swung back-down ready to explode upward.
6. Jump Rising: Launching upward airborne with both feet off baseline, lead knee driven high toward chest, rear leg trailing straight downward, elongated vertical line of action, hair/cloth pulled DOWNWARD.
7. Jump Apex: Highest mid-air tuck, BOTH knees tucked tightly toward chest, torso compact and angled slightly forward, fists ready in air guard, hair/cloth floating neutrally outward.
8. Jump Falling: Descending airborne pose, both legs extending downward reaching for ground, arms raised slightly out for balance, hair/cloth billowing UPWARD against falling airflow.

Row 3 (Aerial Attacks & Landing):
9. Air Punch – Startup: Mid-air wind-up with knees tucked tightly, torso twisted back, rear fist coiled high behind shoulder aiming downward-RIGHT.
10. Air Punch – Active: Powerful mid-air downward-angled heavy punch fully extended diagonally downward-RIGHT, opposite arm pulled back, knees tucked compactly.
11. Air Flying Kick – Active: Iconic arcade mid-air flying jump kick extending lead leg straight diagonally downward-RIGHT, rear knee tucked tightly to chest, torso angled back counter-balancing, hair/cloth streaming back-upward.
12. Jump Landing Recovery: Both feet planted FLAT on ground baseline at shoulder width, knees bent deeply absorbing impact shock, torso leaning slightly forward, guard arms low-ready, hair/cloth slapping downward.

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art (CPS2 aesthetic), sharp pixel edges, clean dark outlines, zero anti-aliasing blur.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO cast shadows, NO floor, NO cropped limbs, NO extra characters.
```

---

## 1.6 — Defesa, Dano, Queda e Levantar / Knockdown & Wake-up (8 Frames — `4x2`)
- **Grade:** `4x2` | **Proporção:** `16:9` ou `2:1`

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 8-FRAME DEFENSE, HIT-STUN & KNOCKDOWN SPRITE SHEET using the uploaded reference image as the ONLY source for the character's visual design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Preserve identity, face, hair, clothing, armor, colors, proportions, weapons and all accessories.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 full-body sprites in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape).
- Equal-sized invisible cells with generous safe margin. All sprites facing strictly RIGHT (receiving attacks from the RIGHT).
- Identical scale, pixel density and consistent horizontal ground baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Every hit/knockdown pose must clearly read the force coming from the RIGHT pushing the character LEFT.
- Guard frames (1–2) brace forward-resistant; Hit-Stun (3–4) arch backward in C-curve recoil with feet on baseline; Knockback (5) is fully airborne horizontal; Bounce & K.O. (6–7) rest strictly along the ground baseline; Wake-up (8) pushes up convincingly from baseline.

**8 FRAMES — GUARD, HIT-STUN, KNOCKDOWN & WAKE-UP:**
Row 1 (Defense & Hit Reactions):
1. Standing Guard: Both forearms raised tightly vertically in front of face and chest, chin tucked behind gloves, torso leaning slightly back bracing pressure, feet planted wide and flat on baseline.
2. Crouching Guard: Low compact defensive block on baseline, knees bent deeply, forearms tight shielding head and chest from RIGHT, shoulders hunched defensively.
3. Light Hit-Stun: Head snapping sharply backward-LEFT from a hit to the face, upper torso recoiling slightly back, guard arms jarring open, feet still planted on baseline, hair/cloth snapping LEFT.
4. Heavy Hit-Stun: Dramatic C-curve backward stagger, chest pushed back-LEFT, head thrown back in pain, arms flung wide open losing guard, lead foot lifting onto heel while rear knee buckles on baseline, hair/cloth flying LEFT.

Row 2 (Knockdown Sequence & Wake-up):
5. Knockback Mid-Air Launch: Body blasted horizontally backward-LEFT completely AIRBORNE off baseline, back arched toward ground, legs angled up-RIGHT and arms flailing upward, hair/cloth trailing behind toward RIGHT.
6. Ground Bounce Impact: Back and hips slamming flat onto horizontal ground baseline, head, arms and bent legs rebounding slightly upward off impact, hair/cloth flaring outward.
7. Grounded K.O.: Lying completely flat and motionless horizontally along ground baseline (head LEFT, feet RIGHT), eyes closed, limbs limp on ground.
8. Wake-up Recovery: Pushing up determinedly from ground baseline, one knee and one palm braced on floor while lead foot plants flat lifting hips upward, eyes locked RIGHT returning to fight.

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art (CPS2 aesthetic), expressive pain/impact poses, clean dark pixel outlines, sharp edges.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO hit sparks, NO blood splatter, NO cast shadows, NO floor, NO cropped limbs.
```

---

## 1.7 — Poderes Dinâmicos, Especial, K.O. & Vitória Animada (12 Frames — `4x3`)
- **Grade:** `4x3` | **Proporção:** `4:3`
- **Variável:** `[POWER_TITLE]` (ex: *"Solar Fireball & Flame Uppercut"*, *"Lightning Blade Slash"*, *"Cryo Ice Blast"*)

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 12-FRAME DYNAMIC SPECIAL POWERS, K.O. & VICTORY SPRITE SHEET using the uploaded reference image as the ONLY source for the character's visual design.

**DYNAMIC POWER ADAPTATION:**
Requested Special Power / Ability Title: "[POWER_TITLE]"
Automatically interpret the requested power title and adapt all special attack poses, colors and matching elemental/energy visual effects strictly to that ability. Preserve the character's original visual identity and never add unrelated powers.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Preserve identity, face, hair, clothing, armor, colors, proportions, weapons and accessories across all 12 frames.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 12 separate full-body sprites in a clean 4-column by 3-row invisible grid (4:3 landscape aspect ratio).
- Equal-sized invisible cells with generous safe margin so energy effects, limbs and weapons never touch cell boundaries or neighboring sprites.
- All sprites facing strictly RIGHT. Identical scale, pixel density and locked ground baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Charge frames (1–3) progressively lower the center of gravity and compress posture as energy intensifies and hair/cloth blow outward.
- Release frames (5–7) drive weight explosively forward-RIGHT with clear separation of hands/weapon and strong diagonal line of action.
- Keep all energy bursts strictly contained inside each cell (NO detached beams crossing cell boundaries).

**12 FRAMES — SPECIAL CHARGE, RELEASE, K.O. & VICTORY:**

Row 1 (Special Charge 3f + Signature Heavy Attack):
1. Special Charge 1 (Startup): Wide grounded stance on baseline, hands/weapon pulling back near rear hip, knees bending slightly, faint initial spark of "[POWER_TITLE]" forming between hands/weapon.
2. Special Charge 2 (Building): Deeper braced stance, torso coiled tightly back, brighter concentrated energy aura swelling around hands/weapon, hair and clothing blowing outward.
3. Special Charge 3 (Peak Condensation): Lowest coiled power stance right before launch, intense condensed energy core lighting character's face and outfit rims, dramatic hair/cloth lift.
4. Signature Heavy Power Attack: Explosive lunging physical or weapon strike infused with "[POWER_TITLE]" directed strictly RIGHT, full hip-shoulder extension, lead knee deeply bent over flat foot.

Row 2 (Special Release 3f + Recovery):
5. Special Release 1 (Launch): Stepping forward onto lead foot, thrusting both palms or weapon rapidly forward-RIGHT from hip toward target, energy streaking forward cleanly.
6. Special Release 2 (Full Unleashing): Maximum forward-lunging release pose facing RIGHT, arms/weapon fully extended straight ahead, bright burst flash strictly at hands/weapon tip (NO long detached beam leaving cell), hair/cloth streaming LEFT from recoil.
7. Special Release 3 (Recoil/Follow-through): Holding extended dramatic stance absorbing slight backward recoil as residual sparks dissipate.
8. Special Recovery: Weight shifting back upright onto balanced stance on baseline, lowering hands/weapon smoothly back toward combat guard, hair/cloth settling.

Row 3 (K.O. Defeat + 3-Frame Animated Victory Pose):
9. Defeat / K.O.: Knocked out lying flat horizontally motionless along ground baseline (head LEFT, feet RIGHT), eyes closed, limbs limp.
10. Victory 1 (Start): Standing tall upright on baseline, relaxing out of combat guard, turning torso slightly 3/4 toward viewer beginning signature victory gesture.
11. Victory 2 (Flourish): Dynamic mid-motion victory flourish (raising fist high, spinning/sheathing weapon, or igniting a small celebratory spark of "[POWER_TITLE]"), confident expression, hair/cloth flowing.
12. Victory 3 (Final Iconic Pose): Charismatic heroic final victory pose held still with strong readable silhouette, weight balanced firmly on baseline.

**VISUAL STYLE:**
- Crisp 16-bit arcade fighting game pixel art (Capcom CPS2 aesthetic), vibrant elemental pixel effects, clean dark outlines, sharp pixel edges.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF) [or #00FF00 if character/power uses pink/purple/magenta].
- NO grid lines, NO borders, NO text, NO numbers, NO floor, NO cast shadows, NO cropped limbs, NO extra characters.
```
