# Módulo 04 — VFX, Projéteis & Efeitos de Impacto (16-bit Arcade)

> **ATENÇÃO À COR DE FUNDO:** Para efeitos brilhantes (fogo, raio, energia, plasma, luz, cortes luminosos), **use fundo PRETO SÓLIDO (`#000000`)**. Isso evita halo magenta nas bordas semitransparentes e permite usar `Additive Blending` / `Screen` diretamente no Godot, Unity, Construct ou Phaser! Use `#FF00FF` apenas para efeitos 100% opacos (como fumaça sólida, rochas ou gelo sem brilho externo).

---

## 4.1 — Projétil Elemental Completo: Spawn → Voo → Explosão (16 Frames — `4x4`)
- **Grade:** `4x4` (16 frames completos de ciclo de vida do projétil) | **Proporção:** `1:1`
- **Variável:** `[ELEMENT_AND_VFX]` (ex: *"Fiery Hadouken fireball"*, *"Crackling cyan lightning orb"*, *"Razor-sharp ice lance"*, *"Dark purple shadow crescent wave"*)

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 16-FRAME PROJECTILE & IMPACT VFX SPRITE SHEET.

**VFX CONCEPT:** [ELEMENT_AND_VFX]

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 16 separate VFX sprites arranged in a clean 4-column by 4-row invisible grid (1:1 square aspect ratio).
- Every frame occupies an equal-sized invisible square cell with generous margin so sparks, flames and shockwaves never touch cell edges or neighboring frames.
- All projectile motion directed strictly from LEFT to RIGHT.
- Consistent pixel size, color palette and bright hot core across all 16 frames.

**16 FRAMES — FULL PROJECTILE LIFECYCLE:**

Row 1 (Spawn / Ignition — 4 frames):
1. Tiny condensed energy core sparking to life.
2. Core expanding rapidly with small swirling elemental wisps.
3. Forming distinct projectile head and budding tail pointing RIGHT.
4. Full projectile shape ignited and launching forward to the RIGHT.

Row 2 (Seamless Flight Loop — 4 frames):
5. Flight Loop 1: full projectile traveling RIGHT with roaring energy core and trailing wake.
6. Flight Loop 2: pulsing brightness and shifting outer flames/sparks.
7. Flight Loop 3: rippling energy trail with secondary pixel embers detaching behind.
8. Flight Loop 4: cycling smoothly back into Flight Loop 1 for seamless horizontal travel.

Row 3 (Impact & Peak Explosion — 4 frames):
9. Initial contact flash: intense white-hot starburst compression on impact.
10. Rapid radial expansion: bright elemental blast ring exploding outward.
11. Peak explosion: largest dramatic billowing elemental burst with flying pixel debris/sparks.
12. Secondary shockwave: core cooling slightly while outer ring expands wider.

Row 4 (Dissipation — 4 frames):
13. Breaking apart into swirling elemental wisps and embers.
14. Fading fragmented sparks drifting outward.
15. Faint final embers and dissipating smoke pixels.
16. Nearly vanished final tiny sparks clearing out completely.

**VISUAL STYLE:**
- Authentic 16-bit Capcom CPS2 / SNK Neo Geo arcade pixel art VFX.
- Crisp pixelated energy shapes, vibrant white-hot core transitioning to rich elemental midtones and deep outer hues.
- Hard pixel edges, deliberate pixel dithering, zero blurry airbrush glow.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform pure black (#000000) background for clean additive blending.
- NO characters, NO hands, NO grid lines, NO borders, NO text, NO numbers, NO floor, NO scenery.
```

---

## 4.2 — Hit-Sparks, Cortes de Espada (Slash Arcs) & Aura de Carga (12 Frames — `4x3`)
- **Grade:** `4x3` (Row 1: Hit-Spark 4f; Row 2: Slash Arc 4f; Row 3: Power Charge Aura 4f) | **Proporção:** `4:3`
- **Variável:** `[COLOR_THEME]` (ex: *"Golden-orange fire & white core"*, *"Electric cyan & blue"*, *"Crimson & dark violet"*)

### English (Recomendado)
```text
Generate a professional 16-bit arcade fighting game 12-FRAME COMBAT VFX PACK SPRITE SHEET.

**VFX COLOR THEME:** [COLOR_THEME]

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 12 separate VFX sprites arranged in a clean 4-column by 3-row invisible grid (4:3 landscape aspect ratio).
- Equal-sized invisible cells with generous safe margin; zero overlapping between cells.
- Consistent pixel art scale and cohesive 16-bit palette across all 12 frames.

**12 FRAMES — 3 ESSENTIAL COMBAT EFFECTS (4 FRAMES EACH):**

Row 1 (Hit-Spark Impact Burst — 4 frames):
1. Sharp white-hot pinpoint impact flash.
2. Spiky star-shaped arcade hit-spark exploding outward with crisp pixel rays.
3. Expanding ring of impact sparks breaking outward.
4. Fading tiny hit-spark fragments dissipating cleanly.

Row 2 (Weapon / Claw Slash Arc — 4 frames, swinging to the RIGHT):
5. Thin razor-sharp curved slash trail initiating.
6. Wide bold crescent slash arc at peak thickness and brightness.
7. Trailing edge of the crescent slash breaking into sharp speed-pixel streaks.
8. Dissipating wisps of the slash arc fading out.

Row 3 (Vertical Power Charge Aura Loop — 4 frames, empty center for character overlay):
9. Rising elemental aura flames/energy columns curling upward from bottom (loop frame 1).
10. Surging higher with flickering bright inner streaks (loop frame 2).
11. Peak upward energy flare with rising pixel sparks (loop frame 3).
12. Cycling energy tendrils looping seamlessly back into frame 9 (loop frame 4).

**VISUAL STYLE:**
- Crisp 16-bit Capcom CPS2 / Neo Geo arcade VFX pixel art, bold pixel shapes, zero blurry soft brushes.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform pure black (#000000) background.
- NO characters, NO weapons, NO grid lines, NO borders, NO text, NO numbers, NO floor.
```
