(function () {
  "use strict";

  const STORAGE_KEY = "spritePromptStudio_profiles_v1";

  const $ = (id) => document.getElementById(id);

  // Guard against missing templates.js
  if (!window.SPRITE_DATA) {
    const out = $("promptOutput");
    if (out) {
      out.value = "Erro: templates.js não foi carregado. Verifique se o arquivo templates.js está na mesma pasta que index.html.";
    }
    return;
  }

  const { STYLES, BACKGROUNDS, CATEGORIES, TEMPLATES } = window.SPRITE_DATA;

  const CHROMA_META = {
    magenta: { hex: "#FF00FF", label: "Chroma Key: #FF00FF (Magenta)" },
    green: { hex: "#00FF00", label: "Chroma Key: #00FF00 (Verde Puro)" },
    black: { hex: "#000000", label: "Chroma Key: #000000 (Preto VFX)" },
    none: { hex: "#38bdf8", label: "Cenário Completo (Sem Chroma Key)" }
  };

  const state = {
    cat: CATEGORIES[0] ? CATEGORIES[0].id : "fighting",
    templateId: "",
    searchQuery: "",
    styleId: Object.keys(STYLES)[0] || "cps2",
    refMode: "single",
    model: "universal",
    bg: "magenta",
    dynamicVal: "",
    extraNotes: "",
    lang: "en",
    rigidity: {
      anatomy: true,
      baseline: true,
      secondary: true,
      antiDup: true
    },
    frameOverrides: {}, // { [tplId]: { [idx]: { en?: string, pt?: string } } }
    editingFrameIdx: null,
    profiles: [],
    activeProfileId: ""
  };

  let toastTimer = null;
  let copyBtnTimer = null;

  // Pick a great default category ("fighting" if present)
  if (CATEGORIES.some((c) => c.id === "fighting")) {
    state.cat = "fighting";
  }

  /* =========================================================
     UTILITIES
     ========================================================= */

  function getCurrentTemplate() {
    return TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
  }

  function getCategoryLabel(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function getPhaseClass(phase) {
    const p = String(phase || "").toUpperCase().trim();
    if (!p) return "phase-cyan";

    if (/STARTUP|ANTICIP|CHARGE|WINDUP|TAKE|LAUNCH|PREP|COIL/.test(p)) return "phase-amber";
    if (/ACTIVE|RELEASE|STRIKE|IMPACT|ATTACK|BURST|APEX|PEAK|SWEEP|SLASH|FIRE|BLAST/.test(p)) return "phase-rose";
    if (/RECOVER|RETURN|LAND|FOLLOW|REBOUND|COOLDOWN|SETTLE|END/.test(p)) return "phase-cyan";
    if (/CONTACT|DOWN|IDLE|STANCE|NEUTRAL|ANCHOR|FRONT|VICTORY|TILE/.test(p)) return "phase-green";
    if (/PASSING|UP|FLIGHT|RISE|FALL|AIR|HOP|STRIDE|LOOP|BACK|LEFT|RIGHT|TURN|LAYER|PARALLAX/.test(p)) return "phase-purple";
    if (/GUARD|BLOCK|HIT|STUN|HURT|RECOIL|KNOCK|BOUNCE|WAKE/.test(p)) return "phase-orange";
    if (/KO|K\.O|DEFEAT|DEAD|GROUNDED/.test(p)) return "phase-gray";

    return "phase-cyan";
  }

  function getFrameText(tpl, idx, lang) {
    const custom = state.frameOverrides[tpl.id]?.[idx]?.[lang];
    if (typeof custom === "string") return custom;
    const f = tpl.frames[idx];
    if (!f) return "";
    return lang === "en" ? (f.en || "") : (f.pt || f.en || "");
  }

  function getFrameShort(tpl, idx, lang) {
    const custom = state.frameOverrides[tpl.id]?.[idx]?.[lang];
    if (typeof custom === "string" && custom.trim()) {
      return custom.trim();
    }
    const f = tpl.frames[idx];
    if (!f) return "";
    if (lang === "en") return f.shortEn || f.en || "";
    return f.shortPt || f.pt || f.en || "";
  }

  function isFrameCustomized(tplId, idx) {
    const ov = state.frameOverrides[tplId]?.[idx];
    return Boolean(ov && (typeof ov.en === "string" || typeof ov.pt === "string"));
  }

  function hasAnyTemplateOverrides(tplId) {
    const map = state.frameOverrides[tplId];
    return Boolean(map && Object.keys(map).length > 0);
  }

  function showToast(msg, isWarn = false) {
    const t = $("toast");
    t.textContent = msg;
    t.style.background = isWarn ? "#f59e0b" : "#22c55e";
    t.style.color = isWarn ? "#1c1202" : "#052e16";
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* =========================================================
     CHARACTER PROFILES (localStorage)
     ========================================================= */

  function loadProfilesFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveProfilesToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profiles));
    } catch {
      showToast("Não foi possível salvar no navegador (localStorage indisponível).", true);
    }
  }

  function renderProfileSelect() {
    const sel = $("profileSelect");
    const countEl = $("profileCount");
    const delBtn = $("deleteProfileBtn");

    sel.innerHTML = `<option value="">— Carregar perfil salvo —</option>`;
    state.profiles.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      sel.appendChild(opt);
    });

    sel.value = state.activeProfileId;
    countEl.textContent = `${state.profiles.length} ${state.profiles.length === 1 ? "salvo" : "salvos"}`;
    delBtn.disabled = !state.activeProfileId;
  }

  function handleSaveProfile() {
    const nameInput = $("profileNameInput");
    const rawName = nameInput.value.trim();

    if (!rawName) {
      showToast("Digite um nome para o perfil antes de salvar.", true);
      nameInput.focus();
      return;
    }

    const existing = state.profiles.find((p) => p.name.toLowerCase() === rawName.toLowerCase());
    const payload = {
      id: existing ? existing.id : "prof_" + Date.now(),
      name: rawName,
      dynamicVal: state.dynamicVal,
      styleId: state.styleId,
      bg: state.bg,
      extraNotes: state.extraNotes
    };

    if (existing) {
      Object.assign(existing, payload);
      state.activeProfileId = existing.id;
      showToast(`Perfil "${rawName}" atualizado!`);
    } else {
      state.profiles.push(payload);
      state.activeProfileId = payload.id;
      showToast(`Perfil "${rawName}" salvo!`);
    }

    saveProfilesToStorage();
    renderProfileSelect();
  }

  function handleSelectProfile(profileId) {
    state.activeProfileId = profileId;
    const delBtn = $("deleteProfileBtn");
    delBtn.disabled = !profileId;

    if (!profileId) return;

    const prof = state.profiles.find((p) => p.id === profileId);
    if (!prof) return;

    state.dynamicVal = prof.dynamicVal || "";
    if (prof.styleId && STYLES[prof.styleId]) state.styleId = prof.styleId;
    if (prof.bg && BACKGROUNDS[prof.bg]) state.bg = prof.bg;
    state.extraNotes = prof.extraNotes || "";

    $("profileNameInput").value = prof.name;
    $("dynamicInput").value = state.dynamicVal;
    $("extraNotes").value = state.extraNotes;
    $("styleSelect").value = state.styleId;
    updateBgChips();
    renderAll();
    showToast(`Perfil "${prof.name}" carregado!`);
  }

  function handleDeleteProfile() {
    if (!state.activeProfileId) return;
    const idx = state.profiles.findIndex((p) => p.id === state.activeProfileId);
    if (idx === -1) return;
    const removed = state.profiles.splice(idx, 1)[0];
    state.activeProfileId = "";
    $("profileNameInput").value = "";
    saveProfilesToStorage();
    renderProfileSelect();
    showToast(`Perfil "${removed.name}" excluído.`);
  }

  /* =========================================================
     INITIALIZATION & EVENTS
     ========================================================= */

  function init() {
    // Load profiles
    state.profiles = loadProfilesFromStorage();
    renderProfileSelect();

    // Populate styles
    const styleSelect = $("styleSelect");
    Object.entries(STYLES).forEach(([id, s]) => {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = s.name;
      styleSelect.appendChild(opt);
    });

    // Category pills
    const pills = $("categoryPills");
    CATEGORIES.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (c.id === state.cat ? " active" : "");
      btn.textContent = c.label;
      btn.dataset.cat = c.id;
      btn.onclick = () => {
        // Clicking a category clears quick search if active
        if (state.searchQuery) {
          state.searchQuery = "";
          $("templateSearch").value = "";
          $("clearSearchBtn").hidden = true;
          $("searchStatus").hidden = true;
        }
        state.cat = c.id;
        updateCategoryPills();
        populateTemplates(true);
      };
      pills.appendChild(btn);
    });

    // Quick search
    const searchInput = $("templateSearch");
    const clearSearchBtn = $("clearSearchBtn");
    searchInput.oninput = (e) => {
      state.searchQuery = e.target.value.trim();
      clearSearchBtn.hidden = !state.searchQuery;
      populateTemplates(false);
    };
    clearSearchBtn.onclick = () => {
      state.searchQuery = "";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      $("searchStatus").hidden = true;
      populateTemplates(false);
      searchInput.focus();
    };

    // Language toggle
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.onclick = () => {
        state.lang = btn.dataset.lang;
        document.querySelectorAll(".lang-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.lang === state.lang)
        );
        renderAll();
        if (state.editingFrameIdx !== null) {
          openFrameEditor(state.editingFrameIdx, false);
        }
      };
    });

    // BG chips
    document.querySelectorAll(".bg-chip").forEach((chip) => {
      chip.onclick = () => {
        state.bg = chip.dataset.bg;
        updateBgChips();
        renderAll();
      };
    });

    // Selects & Inputs
    $("templateSelect").onchange = (e) => {
      state.templateId = e.target.value;
      const tpl = getCurrentTemplate();
      if (tpl && tpl.cat !== state.cat) {
        state.cat = tpl.cat;
        updateCategoryPills();
      }
      closeFrameEditor();
      applyTemplateDefaults();
      renderAll();
    };

    $("styleSelect").onchange = (e) => {
      state.styleId = e.target.value;
      renderPrompt();
    };
    $("refModeSelect").onchange = (e) => {
      state.refMode = e.target.value;
      renderPrompt();
    };
    $("modelSelect").onchange = (e) => {
      state.model = e.target.value;
      renderPrompt();
    };
    $("dynamicInput").oninput = (e) => {
      state.dynamicVal = e.target.value;
      renderPrompt();
    };
    $("extraNotes").oninput = (e) => {
      state.extraNotes = e.target.value;
      renderPrompt();
    };

    // Rigidity toggles
    $("toggleAnatomy").onchange = (e) => {
      state.rigidity.anatomy = e.target.checked;
      renderPrompt();
    };
    $("toggleBaseline").onchange = (e) => {
      state.rigidity.baseline = e.target.checked;
      renderGridPreview();
      renderPrompt();
    };
    $("toggleSecondary").onchange = (e) => {
      state.rigidity.secondary = e.target.checked;
      renderPrompt();
    };
    $("toggleAntiDup").onchange = (e) => {
      state.rigidity.antiDup = e.target.checked;
      renderPrompt();
    };

    // Profiles events
    $("saveProfileBtn").onclick = handleSaveProfile;
    $("profileNameInput").onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSaveProfile();
      }
    };
    $("profileSelect").onchange = (e) => handleSelectProfile(e.target.value);
    $("deleteProfileBtn").onclick = handleDeleteProfile;

    // Frame Editor events
    $("frameEditInput").oninput = (e) => {
      if (state.editingFrameIdx === null) return;
      const tpl = getCurrentTemplate();
      const idx = state.editingFrameIdx;
      if (!state.frameOverrides[tpl.id]) state.frameOverrides[tpl.id] = {};
      if (!state.frameOverrides[tpl.id][idx]) state.frameOverrides[tpl.id][idx] = {};
      state.frameOverrides[tpl.id][idx][state.lang] = e.target.value;
      renderGridPreview();
      renderPrompt();
    };

    $("resetFrameBtn").onclick = () => {
      if (state.editingFrameIdx === null) return;
      const tpl = getCurrentTemplate();
      const idx = state.editingFrameIdx;
      if (state.frameOverrides[tpl.id]?.[idx]) {
        delete state.frameOverrides[tpl.id][idx][state.lang];
        if (Object.keys(state.frameOverrides[tpl.id][idx]).length === 0) {
          delete state.frameOverrides[tpl.id][idx];
        }
        if (Object.keys(state.frameOverrides[tpl.id]).length === 0) {
          delete state.frameOverrides[tpl.id];
        }
      }
      openFrameEditor(idx, false);
      renderAll();
      showToast(`Frame #${String(idx + 1).padStart(2, "0")} restaurado ao padrão.`);
    };

    $("closeEditorBtn").onclick = closeFrameEditor;

    $("resetAllFramesBtn").onclick = () => {
      const tpl = getCurrentTemplate();
      delete state.frameOverrides[tpl.id];
      if (state.editingFrameIdx !== null) {
        openFrameEditor(state.editingFrameIdx, false);
      }
      renderAll();
      showToast("Todos os frames deste template foram restaurados!");
    };

    // Copy & Download
    $("copyBtn").onclick = () => {
      const text = $("promptOutput").value;
      navigator.clipboard.writeText(text).then(() => {
        const btn = $("copyBtn");
        btn.classList.add("copied");
        btn.textContent = "✓ Copiado!";
        clearTimeout(copyBtnTimer);
        copyBtnTimer = setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = "📋 Copiar Prompt";
        }, 1800);
        showToast("Prompt copiado para a área de transferência!");
      }).catch(() => {
        $("promptOutput").select();
        document.execCommand("copy");
        showToast("Prompt copiado!");
      });
    };

    $("downloadBtn").onclick = () => {
      const tpl = getCurrentTemplate();
      const blob = new Blob([$("promptOutput").value], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = `${tpl.id}_${state.lang}.txt`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`Arquivo ${tpl.id}_${state.lang}.txt baixado!`);
    };

    populateTemplates(true);
  }

  function updateCategoryPills() {
    document.querySelectorAll(".cat-pill").forEach((p) => {
      p.classList.toggle("active", !state.searchQuery && p.dataset.cat === state.cat);
    });
  }

  function populateTemplates(selectFirst) {
    const sel = $("templateSelect");
    const statusEl = $("searchStatus");
    const q = state.searchQuery.toLowerCase();
    let list;

    if (q) {
      list = TEMPLATES.filter((t) => {
        const catName = getCategoryLabel(t.cat).toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          (t.titleEn && t.titleEn.toLowerCase().includes(q)) ||
          (t.titlePt && t.titlePt.toLowerCase().includes(q)) ||
          catName.includes(q)
        );
      });
      statusEl.hidden = false;
      statusEl.textContent =
        list.length > 0
          ? `${list.length} ${list.length === 1 ? "template encontrado" : "templates encontrados"} em todas as categorias`
          : "Nenhum template encontrado com esse termo.";
    } else {
      list = TEMPLATES.filter((t) => t.cat === state.cat);
      statusEl.hidden = true;
    }

    updateCategoryPills();
    sel.innerHTML = "";

    if (list.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Nenhum template correspondente";
      sel.appendChild(opt);
      return;
    }

    list.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = q ? `[${getCategoryLabel(t.cat)}] ${t.name}` : t.name;
      sel.appendChild(opt);
    });

    if (selectFirst || !list.some((t) => t.id === state.templateId)) {
      state.templateId = list[0].id;
      closeFrameEditor();
      applyTemplateDefaults();
    }

    sel.value = state.templateId;
    renderAll();
  }

  function applyTemplateDefaults() {
    const tpl = getCurrentTemplate();
    if (!tpl) return;

    // If no character profile is active, apply the template's suggested style & bg
    if (!state.activeProfileId) {
      if (tpl.defaultStyle && STYLES[tpl.defaultStyle]) {
        state.styleId = tpl.defaultStyle;
      }
      if (tpl.defaultBg && tpl.defaultBg !== "none" && BACKGROUNDS[tpl.defaultBg]) {
        state.bg = tpl.defaultBg;
      }
    } else if (tpl.defaultBg === "black") {
      // VFX templates strongly prefer black additive bg
      state.bg = "black";
    }

    state.refMode = tpl.defaultRef || "single";

    $("styleSelect").value = state.styleId;
    $("refModeSelect").value = state.refMode;
    $("bgField").style.display = tpl.defaultBg === "none" ? "none" : "block";
    $("dynamicLabel").textContent = tpl.dynamicLabel || "Variável Dinâmica (Poder / Conceito / Tema)";
    $("dynamicInput").placeholder = tpl.dynamicPlaceholder || "";
    updateBgChips();
  }

  function updateBgChips() {
    document.querySelectorAll(".bg-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.bg === state.bg);
    });
  }

  /* =========================================================
     FRAME EDITOR
     ========================================================= */

  function openFrameEditor(idx, shouldFocus = true) {
    const tpl = getCurrentTemplate();
    const f = tpl.frames[idx];
    if (!f) return;

    state.editingFrameIdx = idx;
    const editor = $("frameEditor");
    editor.hidden = false;

    const phase = f.phase || "POSE";
    $("editorFrameNum").textContent = `#${String(idx + 1).padStart(2, "0")}`;

    const badge = $("editorPhaseBadge");
    badge.textContent = phase;
    badge.className = "phase-badge " + getPhaseClass(phase);

    $("editorFrameShort").textContent =
      state.lang === "en" ? (f.shortEn || "") : (f.shortPt || "");
    $("editorInputLabel").textContent =
      state.lang === "en"
        ? "Descrição da pose em English (atualiza o prompt em tempo real):"
        : "Descrição da pose em Português (atualiza o prompt em tempo real):";

    const input = $("frameEditInput");
    input.value = getFrameText(tpl, idx, state.lang);

    renderGridPreview();
    if (shouldFocus) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  function closeFrameEditor() {
    state.editingFrameIdx = null;
    $("frameEditor").hidden = true;
    renderGridPreview();
  }

  /* =========================================================
     RENDERING: VISUAL GRID & PROMPT
     ========================================================= */

  function renderAll() {
    renderGridPreview();
    renderPrompt();
  }

  function renderGridPreview() {
    const tpl = getCurrentTemplate();
    if (!tpl) return;

    const total = tpl.cols * tpl.rows;
    $("gridBadge").textContent = `${tpl.cols}×${tpl.rows} (${total} ${total > 1 ? "frames" : "frame"})`;

    const activeChromaKey = tpl.defaultBg === "none" ? "none" : state.bg;
    const chromaInfo = CHROMA_META[activeChromaKey] || CHROMA_META.magenta;

    $("metaBar").innerHTML = `
      <span class="badge">Grade: <strong>${tpl.cols} col × ${tpl.rows} lin</strong></span>
      <span class="badge">Aspect Ratio: <strong>${tpl.aspect}</strong></span>
      <span class="badge">Fundo: <strong>${tpl.defaultBg === "none" ? "Cenário Completo" : state.bg.toUpperCase()}</strong></span>
    `;

    // Chroma stage indicator & baseline legend
    const stage = $("gridStage");
    stage.dataset.chroma = activeChromaKey;
    $("chromaDot").style.background = chromaInfo.hex;
    $("chromaLabel").textContent = chromaInfo.label;

    const baselineLegend = $("baselineLegend");
    baselineLegend.classList.toggle("disabled", !state.rigidity.baseline);

    // Reset All button visibility
    $("resetAllFramesBtn").hidden = !hasAnyTemplateOverrides(tpl.id);

    const grid = $("gridPreview");
    grid.style.gridTemplateColumns = `repeat(${tpl.cols}, minmax(0, 1fr))`;
    grid.classList.toggle("no-baseline", !state.rigidity.baseline);
    grid.innerHTML = "";

    tpl.frames.forEach((f, idx) => {
      const cell = document.createElement("button");
      cell.type = "button";
      const customized = isFrameCustomized(tpl.id, idx);
      const isEditing = state.editingFrameIdx === idx;
      cell.className =
        "grid-cell" +
        (isEditing ? " editing" : "") +
        (customized ? " customized" : "");

      const fullDesc = getFrameText(tpl, idx, state.lang);
      const shortDesc = getFrameShort(tpl, idx, state.lang);
      const phase = f.phase || "FRAME";
      const phaseClass = getPhaseClass(phase);

      cell.title = `${fullDesc}\n(Clique para editar este frame)`;
      cell.onclick = () => openFrameEditor(idx, true);

      const topRow = document.createElement("div");
      topRow.className = "cell-top";

      const numWrap = document.createElement("span");
      numWrap.className = "cell-num-wrap";
      const numSpan = document.createElement("span");
      numSpan.className = "cell-num";
      numSpan.textContent = `#${String(idx + 1).padStart(2, "0")}`;
      numWrap.appendChild(numSpan);

      if (customized) {
        const dot = document.createElement("span");
        dot.className = "edited-dot";
        dot.title = "Frame personalizado";
        numWrap.appendChild(dot);
      }

      const phaseBadge = document.createElement("span");
      phaseBadge.className = `phase-badge ${phaseClass}`;
      phaseBadge.textContent = phase;

      topRow.appendChild(numWrap);
      topRow.appendChild(phaseBadge);

      const labelDiv = document.createElement("div");
      labelDiv.className = "cell-label";
      labelDiv.textContent = shortDesc;

      cell.appendChild(topRow);
      cell.appendChild(labelDiv);
      grid.appendChild(cell);
    });

    $("tipBox").textContent = "💡 Dica: " + (tpl.tip || "");
  }

  function buildModelTip(isEn) {
    if (state.model === "gemini") {
      return isEn
        ? "\n**MODEL GUIDANCE (GEMINI / IMAGEN):**\nStrictly respect the row-by-row cell sequence and exact frame count. Keep every sprite cleanly isolated inside its invisible cell with crisp pixel clusters."
        : "\n**DIRETRIZ DO MODELO (GEMINI / IMAGEN):**\nRespeite rigorosamente a sequência linha por linha e o número exato de frames. Mantenha cada sprite isolado dentro de sua célula invisível com agrupamentos de pixels nítidos.";
    }
    if (state.model === "gpt") {
      return isEn
        ? "\n**MODEL GUIDANCE (CHATGPT / GPT IMAGE):**\nRender with crisp hard pixel edges and zero soft anti-aliasing or subtle floor shading. Preserve exact proportions and limb orientation across all rows."
        : "\n**DIRETRIZ DO MODELO (CHATGPT / GPT IMAGE):**\nRenderize com bordas de pixel secas e zero anti-aliasing suave ou sombra sutil no chão. Preserve proporções exatas e orientação de membros em todas as fileiras.";
    }
    return "";
  }

  function renderPrompt() {
    const tpl = getCurrentTemplate();
    if (!tpl) return;

    const style = STYLES[state.styleId] || Object.values(STYLES)[0];
    const isEn = state.lang === "en";
    const total = tpl.cols * tpl.rows;
    const dyn = state.dynamicVal.trim();
    const extra = state.extraNotes.trim();
    const rig = state.rigidity;

    const lines = [];

    // 1. HEADER & REFERENCE LOCK
    if (isEn) {
      if (state.refMode === "single") {
        lines.push(`Generate a professional 16-bit arcade ${tpl.titleEn} using the uploaded reference image as the ONLY source for the character's visual design.`);
        lines.push(`\n**CHARACTER REFERENCE LOCK:**\nReproduce the exact character shown in the uploaded reference image. Strictly preserve identity, face, hairstyle, clothing, armor, colors, proportions, weapons and all accessories. Do not redesign, simplify or replace any feature.`);
      } else if (state.refMode === "dual") {
        lines.push(`Generate a professional 16-bit arcade ${tpl.titleEn} using the uploaded reference images.`);
        lines.push(`\n**DUAL REFERENCE LOCK:**\n- Reference Image 1 (Character Anchor): Reproduce the exact character identity, face, hair, clothing, armor, colors, weapons and accessories without any redesign.\n- Reference Image 2 (Scale & Style Anchor): Match the exact head-to-toe character height, pixel density, outline thickness and color palette of the second reference sheet so all sheets integrate seamlessly.`);
      } else {
        lines.push(`Generate a professional 16-bit arcade ${tpl.titleEn}.`);
      }
    } else {
      if (state.refMode === "single") {
        lines.push(`Gere uma ${tpl.titlePt} profissional em pixel art arcade 16-bit usando a imagem de referência enviada como ÚNICA fonte para o design visual do personagem.`);
        lines.push(`\n**TRAVA DE REFERÊNCIA DO PERSONAGEM:**\nReproduza exatamente o personagem da imagem de referência enviada. Preserve rigorosamente identidade, rosto, cabelo, roupas, armadura, cores, proporções, armas e todos os acessórios. Não redesenhe, simplifique ou substitua nenhum detalhe.`);
      } else if (state.refMode === "dual") {
        lines.push(`Gere uma ${tpl.titlePt} profissional em pixel art arcade 16-bit usando as imagens de referência enviadas.`);
        lines.push(`\n**TRAVA DE REFERÊNCIA DUPLA:**\n- Imagem de Referência 1 (Âncora do Personagem): Reproduza exatamente identidade, rosto, cabelo, roupas, armadura, cores, armas e acessórios sem redesenhar nada.\n- Imagem de Referência 2 (Âncora de Escala e Estilo): Mantenha exatamente a mesma altura cabeça-pés, densidade de pixels, espessura de contorno e paleta de cores da segunda folha de referência para encaixe perfeito.`);
      } else {
        lines.push(`Gere uma ${tpl.titlePt} profissional em pixel art arcade 16-bit.`);
      }
    }

    // 2. DYNAMIC CONCEPT / POWER
    if (dyn) {
      lines.push(
        isEn
          ? `\n**SPECIFIC CONCEPT / POWER / THEME:**\n${dyn}`
          : `\n**CONCEITO / PODER / TEMA ESPECÍFICO:**\n${dyn}`
      );
    }

    // 3. LAYOUT & SPATIAL GEOMETRY
    if (total > 1) {
      const baselineLine = rig.baseline
        ? isEn
          ? `\n- Identical scale, pixel density, and a strictly LOCKED horizontal foot/ground baseline across every row so the character never floats or sinks.`
          : `\n- Escala, densidade de pixels e linha horizontal do chão (foot baseline) estritamente TRAVADOS em todas as fileiras para o personagem nunca flutuar ou afundar.`
        : isEn
          ? `\n- Identical character scale and pixel density across every cell.`
          : `\n- Escala do personagem e densidade de pixels idênticas em todas as células.`;

      lines.push(
        isEn
          ? `\n**LAYOUT & SPATIAL GEOMETRY:**\n- Exactly ${total} separate sprites arranged in a clean ${tpl.cols}-column by ${tpl.rows}-row invisible grid (${tpl.aspect} aspect ratio).\n- Every sprite occupies an equal-sized invisible bounding cell with generous safe margin so limbs, weapons or effects never touch cell boundaries or neighboring sprites.${baselineLine}`
          : `\n**LAYOUT E GEOMETRIA ESPACIAL:**\n- Exatamente ${total} sprites separados organizados em uma grade invisível limpa de ${tpl.cols} colunas por ${tpl.rows} linhas (proporção ${tpl.aspect}).\n- Cada sprite ocupa uma célula invisível de tamanho idêntico com margem de respiro generosa para que membros, armas ou efeitos nunca encostem nas bordas ou nos sprites vizinhos.${baselineLine}`
      );
    } else {
      lines.push(
        isEn
          ? `\n**COMPOSITION & FRAMING:**\n- Aspect ratio: ${tpl.aspect}.\n- Clean, centered composition with generous safe margin and zero cropped elements.`
          : `\n**COMPOSIÇÃO E ENQUADRAMENTO:**\n- Proporção: ${tpl.aspect}.\n- Composição limpa e bem enquadrada com margem de respiro e zero elementos cortados.`
      );
    }

    // 4. FRAME-BY-FRAME MAP
    lines.push(
      isEn
        ? `\n**FRAME-BY-FRAME ANIMATION MAP (${total} ${total > 1 ? "FRAMES" : "FRAME"}):**`
        : `\n**MAPA QUADRO A QUADRO (${total} ${total > 1 ? "FRAMES" : "FRAME"}):**`
    );

    for (let r = 0; r < tpl.rows; r++) {
      if (tpl.rows > 1) {
        lines.push(isEn ? `\nRow ${r + 1} (left to right):` : `\nLinha ${r + 1} (esquerda para direita):`);
      }
      for (let c = 0; c < tpl.cols; c++) {
        const i = r * tpl.cols + c;
        if (tpl.frames[i]) {
          const desc = getFrameText(tpl, i, state.lang).trim().replace(/\.$/, "");
          const phaseTag = tpl.frames[i].phase ? `[${tpl.frames[i].phase}] ` : "";
          lines.push(`${i + 1}. ${phaseTag}${desc}.`);
        }
      }
    }

    // 5. ANIMATION, ANATOMY & CONSISTENCY RULES
    const ruleLines = [];
    if (isEn) {
      if (tpl.extraRulesEn) ruleLines.push(`- ${tpl.extraRulesEn}`);
      if (rig.anatomy) {
        if (tpl.anatomyLockEn) {
          ruleLines.push(`- ANATOMY & SILHOUETTE LOCK: ${tpl.anatomyLockEn}`);
        }
        ruleLines.push(`- Clearly distinguish foreground (near-side) vs background (far-side) limbs with subtle shading contrast; never accidentally flip facing direction or swap left/right limbs mid-cycle.`);
      }
      if (rig.baseline && total > 1) {
        ruleLines.push(`- FOOT BASELINE LOCK: Grounded feet must align on the exact same horizontal Y-axis across cells (only airborne frames lift above the baseline).`);
      }
      if (rig.secondary) {
        ruleLines.push(`- SECONDARY MOTION PHYSICS: Hair, capes, scarves, belts and loose fabric must react naturally with drag, follow-through and inertia opposite to body velocity.`);
      }
      if (rig.antiDup && total > 1) {
        ruleLines.push(`- ANTI-DUPLICATION: Every consecutive frame MUST show a clear, measurable progressive pose delta (zero duplicated or near-identical frames).`);
      }
      if (extra) ruleLines.push(`- Additional notes: ${extra}`);
    } else {
      if (tpl.extraRulesPt) ruleLines.push(`- ${tpl.extraRulesPt}`);
      if (rig.anatomy) {
        if (tpl.anatomyLockPt) {
          ruleLines.push(`- TRAVA ANATÔMICA E SILHUETA: ${tpl.anatomyLockPt}`);
        }
        ruleLines.push(`- Distinga claramente os membros frontais (mais próximos) dos membros traseiros (mais distantes) usando contraste sutil de sombra; nunca inverta o lado ou troque esquerda/direita no meio do ciclo.`);
      }
      if (rig.baseline && total > 1) {
        ruleLines.push(`- LINHA DO CHÃO TRAVADA: Os pés apoiados devem alinhar exatamente no mesmo eixo Y horizontal entre as células (apenas frames aéreos sobem acima da linha base).`);
      }
      if (rig.secondary) {
        ruleLines.push(`- MOVIMENTO SECUNDÁRIO FÍSICO: Cabelo, capas, faixas, cintos e tecidos soltos devem reagir naturalmente com arrasto, inércia e follow-through opostos à velocidade do corpo.`);
      }
      if (rig.antiDup && total > 1) {
        ruleLines.push(`- ANTI-DUPLICAÇÃO: Cada frame consecutivo DEVE mostrar uma mudança progressiva clara e mensurável de pose (zero frames duplicados ou quase idênticos).`);
      }
      if (extra) ruleLines.push(`- Observações extras: ${extra}`);
    }

    if (ruleLines.length > 0) {
      lines.push(
        isEn
          ? `\n**ANIMATION, ANATOMY & CONSISTENCY RULES:**\n${ruleLines.join("\n")}`
          : `\n**REGRAS DE ANIMAÇÃO, ANATOMIA E CONSISTÊNCIA:**\n${ruleLines.join("\n")}`
      );
    }

    // 6. VISUAL STYLE
    lines.push(
      isEn
        ? `\n**VISUAL STYLE:**\n- ${style.en}`
        : `\n**ESTILO VISUAL:**\n- ${style.pt}`
    );

    // 7. BACKGROUND & PROHIBITIONS
    if (tpl.defaultBg !== "none" && BACKGROUNDS[state.bg]) {
      const bgText = isEn ? BACKGROUNDS[state.bg].en : BACKGROUNDS[state.bg].pt;
      lines.push(
        isEn
          ? `\n**BACKGROUND:**\n- ${bgText}`
          : `\n**FUNDO (CHROMA KEY):**\n- ${bgText}`
      );
    }

    lines.push(
      isEn
        ? `\n**STRICTLY FORBIDDEN:**\n- NO grid lines, NO borders, NO boxes, NO text, NO numbers, NO labels.\n- NO cast shadows, NO cropped limbs, NO overlapping sprites, NO blurry anti-aliasing, NO 3D render look.`
        : `\n**ESTRITAMENTE PROIBIDO:**\n- SEM linhas de grade, SEM bordas, SEM caixas, SEM texto, SEM números, SEM rótulos.\n- SEM sombras projetadas, SEM partes cortadas, SEM sprites sobrepostos, SEM borrão de anti-aliasing, SEM aspecto 3D.`
    );

    const modelTip = buildModelTip(isEn);
    if (modelTip) lines.push(modelTip);

    const output = lines.join("\n");
    $("promptOutput").value = output;
    updatePromptStats(output);
  }

  function updatePromptStats(text) {
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    $("promptStats").textContent = `${chars.toLocaleString("pt-BR")} caracteres · ${words.toLocaleString("pt-BR")} palavras`;
  }

  init();
})();
