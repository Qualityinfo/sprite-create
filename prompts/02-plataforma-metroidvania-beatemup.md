# Módulo 02 — Plataforma, Metroidvania & Beat 'em Up (Side-Scroller 16-bit)

Folhas otimizadas para jogos de ação lateral (estilo *Mega Man X*, *Castlevania: Symphony of the Night*, *Streets of Rage*, *Metal Slug*) com **trava biomecânica de corrida** (balanço oposto braço-perna, fase aérea real, física de capa/cabelo) e **combos encadeados com continuidade de arma**.

---

## 2.1 — Locomoção Side-Scroller Completa: Run 8f + Jump 4f (12 Frames — `4x3`)
- **Grade:** `4x3` (Linha 1–2: Run Cycle 8f ultra-fluido; Linha 3: Jump Rise / Apex / Fall / Land) | **Proporção:** `4:3`

### English (Recomendado)
```text
Generate a professional 16-bit side-scrolling action/platformer 12-FRAME LOCOMOTION SPRITE SHEET using the uploaded reference image as the ONLY source for the character's design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Strictly preserve identity, face, hair, clothing, armor, colors, proportions, weapons and accessories.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 12 full-body sprites in a clean 4-column by 3-row invisible grid (4:3 landscape aspect ratio).
- Equal-sized invisible cells with generous safe margin. All sprites facing strictly RIGHT.
- Identical character scale, pixel density and locked horizontal foot baseline on grounded frames.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- HIGH-SPEED RUN BIOMECHANICS: Row 1 (Frames 1–4) is strictly the RIGHT-leg contact half-cycle; Row 2 (Frames 5–8) is strictly the LEFT-leg contact half-cycle—NEVER swap legs mid-stride.
- OPPOSITE ARM-LEG SWING: Always swing the opposite arm forward with the leading leg (Right leg forward = Left arm forward).
- Steady 20–25° forward torso lean, clear vertical bounce (LOWEST on Down frames 2 & 6, HIGHEST airborne on Flight frames 4 & 8), cape/hair streaming horizontally LEFT.
- Row 3 Jump frames obey gravity: hair/cape pulled DOWNWARD on Jump Rising (9), floating at Apex (10), and billowing UPWARD on Jump Falling (11).

**12 FRAMES — 8-FRAME SEAMLESS RUN CYCLE + 4-FRAME JUMP ARC:**

Row 1 (Run Cycle frames 1–4 — RIGHT leg stride):
1. Run Contact (Right): Leaning 20° forward-RIGHT, right foot striking forward on baseline, left leg trailing back off ground, left arm bent forward / right arm back, cape/hair streaming LEFT.
2. Run Down (Right): Weight compressed onto bent right knee over FLAT right foot on baseline, LOWEST vertical height of run, left leg folding behind, arms crossing torso pumping hard, cape/hair dipping slightly.
3. Run Passing (Right): Right leg straightening powerfully pushing off ground, left knee driving fast FORWARD past right leg, torso rising forward-RIGHT, right arm swinging forward.
4. Run Flight / Push-off (Right): Explosive push off right toes into momentary AIRBORNE stride (both feet off baseline), HIGHEST point of run, left leg reaching forward / right leg stretched far back, cape/hair streaming horizontally LEFT.

Row 2 (Run Cycle frames 5–8 — LEFT leg stride):
5. Run Contact (Left): Leaning 20° forward-RIGHT, left foot striking forward on baseline, right leg trailing back off ground, right arm bent forward / left arm back (exact mirror of Frame 1), cape/hair streaming LEFT.
6. Run Down (Left): Weight compressed onto bent left knee over FLAT left foot on baseline, LOWEST vertical height of run, right leg folding behind, arms crossing torso pumping dynamically.
7. Run Passing (Left): Left leg straightening powerfully pushing off ground, right knee driving fast FORWARD past left leg, torso rising forward-RIGHT, left arm swinging forward.
8. Run Flight / Push-off (Left): Explosive push off left toes into momentary AIRBORNE stride, HIGHEST point of run, right leg reaching forward / left leg stretched far back looping seamlessly into Frame 1.

Row 3 (Platformer Jump Arc & Landing):
9. Jump Rising (Airborne): Dynamic upward leap off baseline, lead knee driven high, rear leg trailing straight downward, arms lifting for upward momentum, cape/hair pulled DOWNWARD.
10. Jump Apex: Compact mid-air peak tuck pose, both knees tucked tightly, torso coiled slightly forward, cape/hair floating outward at weightless peak.
11. Jump Falling: Descending airborne pose, legs extending downward reaching for ground, arms raised slightly out for balance, cape/hair billowing UPWARD.
12. Landing Absorb: Both feet planted FLAT on ground baseline, knees bent deeply absorbing shock, torso leaning forward, arms low for balance, cape/hair settling down.

**VISUAL STYLE:**
- Crisp 16-bit action platformer pixel art (Mega Man X / Castlevania SotN / GBA 32-bit aesthetic).
- Sharp pixel edges, clean dark outlines, bold readable silhouettes, zero anti-aliasing blur.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO cast shadows, NO floor, NO cropped limbs, NO duplicated frames.
```

---

## 2.2 — Combo Corpo-a-Corpo / Arma 3-Hit Fluido (12 Frames — `4x3`)
- **Grade:** `4x3` (Combo de 3 golpes encadeados × 4 frames cada) | **Proporção:** `4:3`
- **Variável:** `[WEAPON_OR_STYLE]` (ex: *"Katana sword"*, *"Heavy claymore"*, *"Bare fists martial arts"*, *"Energy whip"*)

### English (Recomendado)
```text
Generate a professional 16-bit action/beat-'em-up 12-FRAME 3-HIT MELEE COMBO SPRITE SHEET using the uploaded reference image as the ONLY source for the character's design.

**COMBAT STYLE / WEAPON:** [WEAPON_OR_STYLE]

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Preserve identity, clothing, armor, hair, colors, proportions and weapon across all 12 frames.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 12 full-body sprites in a clean 4-column by 3-row invisible grid (4:3 landscape).
- Equal-sized invisible cells with wide safe margin so full weapon/limb reach stays completely inside each cell without overlapping neighbors.
- All sprites facing strictly RIGHT, attacking strictly to the RIGHT.
- Identical character scale, pixel density and locked ground baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Maintain the EXACT same weapon size, grip hand(s), and blade/fist orientation across all 12 frames.
- Each 4-frame hit must show unmistakable silhouette progression: Coiled Anticipation → Sweeping Active Arc → Peak Extended Impact → Follow-through leading directly into the next hit's wind-up.
- Keep feet anchored on the horizontal ground baseline with realistic forward lunges and hip rotation.

**12 FRAMES — FLUID 3-HIT COMBO (4 FRAMES PER HIT):**

Row 1 (Hit 1 — Fast Horizontal Slash / Strike):
1. Hit 1 Anticipation: Torso coiling back on planted feet, weapon/lead fist pulled behind rear shoulder, hips twisted away from target, clear negative space before strike.
2. Hit 1 Active Swing: Fast horizontal slash/strike sweeping across body toward RIGHT, hips snapping forward, weight shifting onto lead foot, crisp dynamic motion.
3. Hit 1 Impact Extension: Full forward peak reach toward RIGHT, striking arm/weapon straight ahead, lead knee bent forward, rear heel lifting on baseline, hair/cloth whipping RIGHT.
4. Hit 1 Follow-through: Momentum carrying weapon/arm across to far side of torso, body staying low and forward ready to chain directly into Hit 2.

Row 2 (Hit 2 — Reverse Upward / Cross Strike):
5. Hit 2 Anticipation: Stepping forward into low stance, dropping weapon/fist low near knee from Hit 1 follow-through, coiling upward power.
6. Hit 2 Active Swing: Rising diagonal/reverse uppercut strike cutting upward-RIGHT, torso uncoiling upward with dynamic hip twist, hair/cloth trailing downward-LEFT.
7. Hit 2 Impact Extension: Full diagonal upward-RIGHT peak extension, chest open, weight high on lead leg, rear foot pivoting on toes on baseline.
8. Hit 2 Follow-through: Weapon/arm sweeping high past shoulder, torso lifting smoothly setting up the dramatic overhead wind-up of Hit 3.

Row 3 (Hit 3 — Heavy Combo Finisher):
9. Hit 3 Heavy Wind-up: Dramatic full-body overhead wind-up, both hands/weapon raised high behind head, back arched in strong C-curve, lead knee lifting slightly to slam forward.
10. Hit 3 Active Finisher: Explosive overhead-to-forward cleave/smash crashing downward-RIGHT, aggressive forward diagonal line of action, dramatic hair/cape flare.
11. Hit 3 Impact Hold: Deep wide lunging power stance on baseline at maximum impact, weapon/fist driven low-forward RIGHT, lead knee bent deeply, rear leg stretched taut behind, cloth/hair whipping forward.
12. Combo Recovery: Pushing off lead foot back to upright balanced combat idle stance on baseline, weapon/fists returning cleanly to ready guard, hair/cloth settling.

**VISUAL STYLE:**
- Crisp 16-bit arcade beat-'em-up / Metroidvania pixel art (CPS2 / Castlevania SotN aesthetic), sharp pixel edges, clean dark outlines, zero blurry anti-aliasing.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO cast shadows, NO floor, NO cropped weapons or limbs.
```

---

## 2.3 — Pack de Inimigo / Monstro Side-Scroller (8 Frames — `4x2`)
- **Grade:** `4x2` (Idle + Patrulha 2f + Telegraph + Active + Recovery + Hurt + Death) | **Proporção:** `16:9` ou `2:1`

### English (Recomendado)
```text
Generate a professional 16-bit side-scrolling game 8-FRAME ENEMY SPRITE SHEET using the uploaded reference image as the ONLY source for the enemy's design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact enemy/monster shown in the uploaded reference image. Preserve all anatomy, horns/tails/armor, weapons, colors and proportions consistently across all 8 frames.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 full-body sprites in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape).
- Equal-sized invisible cells with generous margin. All sprites facing strictly RIGHT.
- Identical scale, pixel density and locked ground baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Patrol frames (2–3) MUST alternate opposite legs clearly on the locked ground baseline without swapping anatomy.
- Attack Telegraph (4) must be an exaggerated readable wind-up coiling backward-LEFT so players can react, contrasting sharply with the forward-lunging Active Impact (5).

**8 FRAMES — COMPLETE ENEMY BEHAVIOR:**
Row 1 (Movement & Attack Startup):
1. Idle / Patrol Alert: Menacing enemy ready stance facing RIGHT, feet/limbs planted flat on baseline, weapon/claws clearly separated in silhouette.
2. Walk / Patrol Stride A: Stepping aggressively forward with RIGHT/lead leg forward on baseline and left/rear leg back, torso leaning slightly forward-RIGHT.
3. Walk / Patrol Stride B: Alternating stride with LEFT/rear leg forward on baseline and right leg back, slight vertical head bob for clean patrol loop.
4. Attack Telegraph (Startup): Exaggerated wind-up warning pose coiling backward-LEFT, weapon/claws/jaws raised high or pulled far back signaling incoming strike.

Row 2 (Attack Impact, Recovery, Hurt & Defeat):
5. Attack Active Impact: Explosive forward lunge extending strike/bite/claw/weapon fully to the RIGHT, strong forward diagonal line of action, rear foot pushing off baseline.
6. Attack Recovery: Brief vulnerable follow-through pulling weight and weapon/limbs back toward upright stance on baseline.
7. Hit-Stun / Hurt: Head and torso snapping backward-LEFT in pain recoil, arms/weapon jarred open, feet staggered on baseline.
8. Defeat / Death: Collapsed completely defeated flat horizontally along ground baseline, limbs limp and weapon resting on ground.

**VISUAL STYLE:**
- Crisp 16-bit arcade pixel art (CPS2 / Metal Slug / Castlevania aesthetic), sharp pixel edges, clean dark outlines, zero blurry anti-aliasing.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO cast shadows, NO floor, NO cropped limbs.
```
