# Módulo 03 — RPG Top-Down 16-bit (Estilo SNES / Chrono Trigger / FF6)

Folhas projetadas para engines de RPG 2D (RPG Maker, Godot, Unity, Phaser), com perspectiva **3/4 Top-Down**, organização padrão de **4 direções** e **trava anatômica de alternância pé/braço opostos** sem inversão de acessórios assimétricos.

---

## 3.1 — Walk Cycle 4 Direções Completo (16 Frames — `4x4`)
- **Grade:** `4x4` (4 linhas = Baixo, Cima, Esquerda, Direita × 4 frames de caminhada por linha) | **Proporção:** `1:1`
- **Por que `4x4` funciona perfeitamente aqui?** Sprites de RPG Top-Down têm proporção compacta (SNES 16x24 ou 32x32), permitindo 16 frames super nítidos em `1:1`.

### English (Recomendado)
```text
Generate a classic 16-bit SNES top-down RPG 16-FRAME 4-DIRECTION WALK CYCLE SPRITE SHEET using the uploaded reference image as the ONLY source for the character's design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character shown in the uploaded reference image. Strictly preserve hairstyle, face, clothing, armor, colors, proportions, cloak/accessories and signature details in all 4 viewing angles.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 16 full-body sprites arranged in a clean 4-column by 4-row invisible grid (1:1 square aspect ratio).
- Every sprite occupies an equal-sized invisible square cell with generous margin around all sides.
- Identical character height, proportions, 3/4 top-down RPG camera perspective and locked foot baseline per row.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- STRICT 4-DIRECTION CADENCE: Every row follows Col 1 Neutral Idle → Col 2 Left-Foot Step (opposite Right arm forward) → Col 3 Neutral Passing → Col 4 Right-Foot Step (opposite Left arm forward).
- Keep asymmetrical gear (sword sheath, bag, hair part, cloak clasp) on the true anatomical side across all 4 rows.
- Add a subtle 1–2px vertical walk bounce on stepping frames (Cols 2 & 4) while keeping the row foot baseline locked.

**16 FRAMES — 4 DIRECTIONS × 4-FRAME WALK CYCLE:**

Row 1 — Facing DOWN (walking toward camera):
1. Down Idle: Neutral standing facing camera, both feet together flat on baseline, arms relaxed at sides.
2. Down Walk Left Step: Left foot stepping forward toward camera, right foot back, opposite right arm swinging forward, left arm back.
3. Down Idle Passing: Neutral passing stance with legs together and arms near sides transitioning smoothly between steps.
4. Down Walk Right Step: Right foot stepping forward toward camera, left foot back, opposite left arm swinging forward, right arm back.

Row 2 — Facing UP (walking away from camera, back view):
5. Up Idle: Back view neutral standing away from camera, feet together flat on baseline, showing back of hair/cloak/gear.
6. Up Walk Left Step: Back view, left foot stepping forward away from camera, right foot back, opposite right arm forward, cloak/hair swaying gently.
7. Up Idle Passing: Back view neutral passing stance with legs together transitioning between steps.
8. Up Walk Right Step: Back view, right foot stepping forward away from camera, left foot back, opposite left arm forward.

Row 3 — Facing LEFT (walking left, left side profile):
9. Left Idle: Side profile facing strictly LEFT, feet together on baseline, arms relaxed at sides.
10. Left Walk Stride A: Side profile walking LEFT, near (left) leg forward and far (right) leg back in clear stride gap, opposite arm swinging forward.
11. Left Idle Passing: Side profile facing LEFT, legs crossing/aligned vertically under torso over planted foot.
12. Left Walk Stride B: Side profile walking LEFT, far (right) leg forward and near (left) leg back (opposite of Frame 10), opposite arm swinging forward.

Row 4 — Facing RIGHT (walking right, right side profile):
13. Right Idle: Side profile facing strictly RIGHT, feet together on baseline, arms relaxed at sides.
14. Right Walk Stride A: Side profile walking RIGHT, near (right) leg forward and far (left) leg back in clear stride gap, opposite arm swinging forward.
15. Right Idle Passing: Side profile facing RIGHT, legs crossing/aligned vertically under torso over planted foot.
16. Right Walk Stride B: Side profile walking RIGHT, far (left) leg forward and near (right) leg back (opposite of Frame 14), opposite arm swinging forward.

**VISUAL STYLE:**
- Classic 16-bit SNES top-down RPG pixel art inspired by Chrono Trigger and Final Fantasy VI.
- Crisp hard pixel edges, dark colored outlines (sel-out), warm cohesive 16-bit palette, zero blurry anti-aliasing.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO cast shadows, NO floor tiles, NO cropped sprites.
```

---

## 3.2 — Combate, Magia & Estados de Batalha RPG (8 Frames — `4x2`)
- **Grade:** `4x2` | **Proporção:** `16:9` ou `2:1`

### English (Recomendado)
```text
Generate a classic 16-bit SNES RPG 8-FRAME BATTLE ACTIONS SPRITE SHEET using the uploaded reference image as the ONLY source for the character's design.

**CHARACTER REFERENCE LOCK:**
Reproduce the exact character from the uploaded reference image. Preserve all clothing, hair, colors, weapons and accessories consistently across all 8 frames.

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 full-body sprites in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape).
- Equal-sized invisible cells with generous margin. All sprites facing strictly RIGHT (classic side-view RPG battle stance) with identical scale and locked horizontal foot baseline.

**ANATOMICAL POSE & SILHOUETTE LOCK:**
- Every battle state must read instantaneously at classic 16-bit JRPG scale with crisp negative space around limbs and weapon.
- Keep the weapon grip hand consistent across Idle, Wind-up, Strike, Cast and Victory.
- Lock all feet onto the exact same horizontal ground baseline (with Fallen/K.O. resting along the baseline).

**8 FRAMES — RPG BATTLE STATES:**
Row 1 (Combat & Magic):
1. Battle Ready Idle: Alert 3/4 side-view RPG stance facing RIGHT, lead foot forward and rear foot back flat on baseline, weapon/hands raised ready.
2. Attack Wind-up: Stepping forward slightly on baseline while coiling torso and pulling weapon/striking arm high back behind shoulder.
3. Attack Strike: Crisp forward-lunging weapon swing or physical strike fully extended to the RIGHT, lead knee bent, hair/cape trailing LEFT.
4. Magic Cast / Skill Channel: Upright focused stance on baseline, both hands or staff raised high glowing with subtle magical spark at hands/tip, cloak/hair lifting gently.

Row 2 (Status, Damage, K.O. & Victory):
5. Defend / Guard: Braced low defensive stance on baseline, weapon/shield/forearms held tight vertically protecting face and chest from RIGHT.
6. Hit / Damage: Head and torso snapping backward-LEFT in pained recoil, arms jarred slightly open, feet staggered on baseline.
7. Fallen / K.O.: Kneeling collapsed forward or lying defeated flat along the ground baseline, head bowed, weapon resting on ground.
8. Battle Victory: Joyful classic JRPG celebratory pose facing slightly 3/4 toward viewer, raising weapon/fist triumphantly overhead, feet planted proudly on baseline.

**VISUAL STYLE:**
- Classic 16-bit SNES RPG pixel art (Chrono Trigger / Final Fantasy VI aesthetic), crisp pixel edges, clean dark outlines (sel-out), zero anti-aliasing blur.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO numbers, NO cast shadows, NO floor, NO cropped limbs.
```
