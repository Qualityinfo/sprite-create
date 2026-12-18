# Módulo 05 — Cenários Parallax, Tilesets & Props Animados (16-bit)

---

## 5.1 — Cenário de Luta / Fase Side-Scroller (Estilo Arcade 16:9)
- **Grade:** `1x1` (Cenário completo sem personagens) | **Proporção:** `16:9`
- **Variável:** `[STAGE_THEME]` (ex: *"Sunset rooftop dojo in neo-Tokyo"*, *"Ancient volcanic temple ruins at night"*, *"Cyberpunk rainy back-alley arcade street"*)

### English (Recomendado)
```text
Generate a rich, authentic 16-bit arcade fighting game / side-scroller STAGE BACKGROUND environment.

**STAGE THEME:** [STAGE_THEME]

**COMPOSITION & GAMEPLAY READABILITY:**
- Widescreen 16:9 horizontal arcade stage composition with clear 2D side-view fighting plane.
- Flat, clearly readable horizontal fighting floor across the bottom 25% of the image (straight perspective suitable for 2D character sprites to stand and fight on).
- Distinct depth layers designed for parallax scrolling:
  1. Distant sky / horizon / massive background landmarks.
  2. Midground architectural structures, trees, signs or atmospheric details.
  3. Foreground fighting floor and subtle framing elements at far edges.
- Keep the center combat zone clean and visually lower-contrast than foreground sprites so fighting characters pop clearly against the stage.

**VISUAL STYLE:**
- Masterpiece 16-bit arcade pixel art inspired by Capcom CPS2 (Street Fighter Alpha / Darkstalkers) and SNK Neo Geo (King of Fighters / Garou).
- Rich atmospheric lighting, authentic pixel dithering, crisp architectural pixel clusters, cohesive vibrant palette, zero modern 3D blur or painterly softness.

**STRICTLY FORBIDDEN:**
- NO foreground fighting characters, NO HUD, NO health bars, NO timers, NO text overlays, NO watermarks, NO borders.
```

---

## 5.2 — Tileset Modular 16 Peças (Plataforma ou Top-Down — `4x4`)
- **Grade:** `4x4` (16 tiles modulares encaixáveis) | **Proporção:** `1:1`
- **Variável:** `[BIOME_THEME]` (ex: *"Mossy ancient stone temple"*, *"Industrial sci-fi metal base"*, *"Lush green forest cliffside"*)

### English (Recomendado)
```text
Generate a clean, game-ready 16-bit pixel art MODULAR TILESET SHEET containing 16 seamless square terrain tiles.

**BIOME / MATERIAL THEME:** [BIOME_THEME]

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 16 equal-sized square tiles arranged in a tight 4-column by 4-row grid (1:1 square aspect ratio).
- Orthographic 2D game view (straight-on side-scroller platformer or 3/4 top-down RPG perspective) with consistent top-left lighting across every tile.
- Tiles must be designed to connect seamlessly edge-to-edge in a game engine.

**16 TILES MAP (4×4):**
Row 1 (Top Surface Edges):
1. Top-left outer corner edge.
2. Top flat walkable surface (variation A).
3. Top flat walkable surface (variation B).
4. Top-right outer corner edge.

Row 2 (Mid-Wall & Solid Fill):
5. Left vertical wall edge.
6. Solid interior fill block (variation A).
7. Solid interior fill block (variation B with subtle crack/detail).
8. Right vertical wall edge.

Row 3 (Bottom Ceiling & Overhangs):
9. Bottom-left underside corner.
10. Bottom ceiling/underside flat edge (A).
11. Bottom ceiling/underside flat edge (B).
12. Bottom-right underside corner.

Row 4 (One-Way Platforms & Decorative Accents):
13. Thin floating platform left end.
14. Thin floating platform middle repeatable tile.
15. Thin floating platform right end.
16. Standalone 1×1 pillar/crate/accent block matching the biome.

**VISUAL STYLE:**
- Crisp 16-bit SNES / Mega Drive / GBA pixel art, sharp hard pixel edges, readable texture tiling, cohesive limited palette, zero blurry anti-aliasing.

**STRICTLY FORBIDDEN:**
- NO text, NO numbers, NO visible drawn black grid lines separating tiles, NO perspective distortion, NO characters.
```

---

## 5.3 — Prop Animado ou Objeto Destrutível (8 Frames — `4x2`)
- **Grade:** `4x2` | **Proporção:** `16:9` ou `2:1`
- **Variável:** `[PROP_DESCRIPTION]` (ex: *"Wooden arcade crate smashing into splinters"*, *"Treasure chest opening with golden glow"*, *"Wall torch flickering fire loop"*)

### English (Recomendado)
```text
Generate a professional 16-bit arcade game 8-FRAME ANIMATED PROP SPRITE SHEET.

**PROP & ANIMATION:** [PROP_DESCRIPTION]

**LAYOUT & SPATIAL GEOMETRY:**
- Exactly 8 separate prop sprites arranged in a clean 4-column by 2-row invisible grid (2:1 / 16:9 landscape).
- Equal-sized invisible cells with generous safe margin so flying debris, lid motion or flames never touch cell borders.
- Identical scale, perspective, pixel density and locked ground baseline across all 8 frames.

**8-FRAME PROGRESSIVE ANIMATION:**
Row 1 (Frames 1–4):
1. Intact / initial resting state.
2. First frame of interaction, impact squash, or animation cycle start.
3. Mid-motion deformation / opening / cracking / flickering shift.
4. Peak action (bursting apart, fully open, or peak flame sway).

Row 2 (Frames 5–8):
5. Debris expanding / lid settling / flame shifting smoothly.
6. Secondary bounce / glow settling / cycle continuation.
7. Final pieces settling on the ground / fading embers / cycle return.
8. Final resting state (rubble / open empty prop / seamless loop back to Frame 1).

**VISUAL STYLE:**
- Crisp 16-bit arcade pixel art (CPS2 / Metal Slug / SNES aesthetic), sharp pixel edges, clean dark outlines, cohesive 16-bit palette, zero blurry anti-aliasing.

**BACKGROUND & STRICT PROHIBITIONS:**
- 100% solid uniform flat bright magenta (#FF00FF).
- NO grid lines, NO borders, NO text, NO cast shadows, NO floor, NO characters.
```
