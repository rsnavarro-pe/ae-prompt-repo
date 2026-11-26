(function () {
  const STORAGE_KEY = "ae_prompt_repo_custom_v1";
  const TOKEN_REGEX = /\[([A-Z][A-Z0-9_]{2,})\]/g;
  const GUARDRAILS = [
    { id: "no_fab", label: "Never fabricate codes, loads, or test values", text: "Never fabricate code sections, numeric load values, setback distances, or manufacturer test data." },
    { id: "flag_tbd", label: "Flag assumptions & missing data as [TBD]", text: "Flag every assumption explicitly and mark missing project information as [TBD — CONFIRM WITH DESIGN TEAM]." },
    { id: "pe_verify", label: "Require licensed PE / RA verification markers", text: "Mark all technical compliance, calculation, and regulatory items as [VERIFY WITH LICENSED PE / RA]." },
    { id: "cite_urls", label: "Cite official agency / code URLs", text: "Cite the exact code section and official municipal or agency URL for every regulatory statement." },
    { id: "geo_lock", label: "Strict geometry & camera lock (Visualization)", text: "Strictly preserve exact building massing, window proportions, rooflines, and camera perspective from the base input." }
  ];

  const PRESETS = {
    arch: {
      title: "Design Rationale & Stakeholder Brief", domain: "Architecture & Practice", stage: "Schematic Design",
      governance: "Safe to Accelerate", role: "Principal Architect",
      context: "Project type: [PROJECT_TYPE], Location: [LOCATION], Target area: [AREA_SF_OR_SM], Units: Imperial.",
      task: "Translate the studio's key design moves ([DESIGN_MOVES]) into a concise, jargon-free narrative for the client and design review board.",
      format: "3 short narrative sections (Site Response, Spatial Strategy, Material Expression) + 3 executive takeaways.",
      checks: ["no_fab", "flag_tbd"]
    },
    viz: {
      title: "Multi-Layer Architectural Render Prompt", domain: "Visualization & Rendering", stage: "Concept",
      governance: "Safe to Accelerate", role: "Architectural Visualization Art Director",
      context: "Base input: [SKETCH_OR_CLAY_MODEL]. Primary cladding: [PRIMARY_MATERIAL]. Accent: [SECONDARY_MATERIAL]. Lighting: [LIGHTING_CONDITION].",
      task: "Transform the base input into a photorealistic architectural photograph with realistic entourage, 24mm tilt-shift verticals, and zero oversaturation.",
      format: "6-Layer Visual Prompt (Base Preservation, Form, Materials, Lighting, Context, Camera).",
      checks: ["geo_lock"]
    },
    civil: {
      title: "Civil Site & Drainage Technical Outline", domain: "Civil, Site & GIS", stage: "Pre-Design",
      governance: "Verify Professionally", role: "Senior Civil Site Engineer (PE)",
      context: "Parcel: [ACREAGE] in [MUNICIPALITY_STATE]. Soils/Drainage: [SITE_CONDITIONS]. Governing manual: [STORMWATER_MANUAL].",
      task: "Draft a site constraints matrix and preliminary drainage compliance checklist separating confirmed facts from AHJ verification items.",
      format: "Markdown Table (Category, Condition, Engineering Impact, Mitigation, Verification Needed).",
      checks: ["no_fab", "flag_tbd", "pe_verify", "cite_urls"]
    },
    precon: {
      title: "Tender Scope Audit & Risk Register", domain: "Pre-Con & Estimating", stage: "Business Development",
      governance: "Verify Professionally", role: "Pre-Construction Cost Analyst",
      context: "Tender package: [TENDER_DOCS_REF]. Draft estimate: [DRAFT_ESTIMATE_REF]. Contract terms: [CONTRACT_EXTRACT].",
      task: "Cross-check the draft estimate against specifications and addenda to flag unpriced scope gaps, double-counts, and commercial risks.",
      format: "Markdown Table (Item #, Source Clause, Gap / Risk, Impacted Trade, Action Required).",
      checks: ["no_fab", "flag_tbd", "pe_verify"]
    }
  };

  function esc(str) { return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function formatLabel(token) { return token.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()); }

  function loadCustomPrompts() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }

  function saveCustomPrompts(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function nextCustomId(list) {
    const maxNum = list.reduce((max, item) => {
      const m = String(item && item.id || "").match(/^CUST-(\d+)$/);
      return m ? Math.max(max, parseInt(m[1], 10)) : max;
    }, 0);
    return `CUST-${String(maxNum + 1).padStart(2, "0")}`;
  }

  function deleteCustomPrompt(promptId) {
    const updated = loadCustomPrompts().filter((p) => p.id !== promptId);
    saveCustomPrompts(updated);
    const list = window.AE_STATE.state.prompts;
    const idx = list.findIndex((p) => p.id === promptId);
    if (idx !== -1) list.splice(idx, 1);
    if (window.AE_STATE.state.selectedId === promptId) {
      window.AE_STATE.state.selectedId = list.length > 0 ? list[0].id : null;
    }
  }

  function hydrateCustomPrompts() {
    const existingIds = new Set(window.AE_STATE.state.prompts.map((p) => p.id));
    loadCustomPrompts().forEach((item) => {
      if (item && item.id && !existingIds.has(item.id)) window.AE_STATE.state.prompts.unshift(item);
    });
  }

  function buildRawPrompt(form) {
    const role = (form.role || "Senior Architecture & Engineering Specialist").trim();
    const lines = [`Act as a ${role} supporting the ${form.domain} team during ${form.stage}.`];
    if (form.context.trim()) lines.push("", "Project Context & Inputs:", form.context.trim());
    if (form.task.trim()) lines.push("", "Task:", form.task.trim());
    if (form.format.trim()) lines.push("", `Output Format:\n${form.format.trim()}`);
    const rules = GUARDRAILS.filter((g) => form.checks.includes(g.id)).map((g, i) => `${i + 1}. ${g.text}`);
    if (rules.length > 0) lines.push("", "Constraints & Professional Guardrails:", ...rules);
    return lines.join("\n");
  }

  function substituteVars(rawText, vars) {
    return rawText.replace(TOKEN_REGEX, (full, key) => {
      const val = vars[key];
      return val && val.trim().length > 0 ? val.trim() : full;
    });
  }

  function initGenerator(onLibraryChanged, showToast, copyText) {
    hydrateCustomPrompts();
    const root = document.getElementById("generator-view");
    if (!root) return;

    const formState = {
      title: "", domain: "Architecture & Practice", stage: "Pre-Design",
      governance: "Verify Professionally", role: "Senior Project Engineer (PE)",
      context: "", task: "", format: "Markdown Table with Verification Column",
      checks: ["no_fab", "flag_tbd", "pe_verify"], vars: {}
    };
    let renderedKeysSignature = "";

    function getCleanPrompt() {
      return substituteVars(buildRawPrompt(formState), formState.vars);
    }

    function renderVarInputs(force) {
      const container = document.getElementById("gen-vars-wrap");
      if (!container) return;
      const keys = window.AE_STATE.extractPlaceholders(`${formState.context}\n${formState.task}`);
      const sig = keys.join("|");
      if (!force && sig === renderedKeysSignature) return;
      renderedKeysSignature = sig;

      if (keys.length === 0) {
        container.innerHTML = "";
        return;
      }
      container.innerHTML = `
        <p class="field-label">Fill-In Variables (replaces placeholders cleanly)</p>
        <div class="var-grid">
          ${keys.map((k) => `
            <label class="field">
              <span class="field-label">${esc(formatLabel(k))}</span>
              <input type="text" data-gen-var="${esc(k)}" value="${esc(formState.vars[k] || "")}" placeholder="Enter ${esc(formatLabel(k))}">
            </label>
          `).join("")}
        </div>`;
    }

    function updatePreview(forceVars) {
      renderVarInputs(Boolean(forceVars));
      const el = document.getElementById("gen-preview");
      if (el) el.textContent = getCleanPrompt();
    }

    function renderForm() {
      const domains = window.AE_STATE.getUniqueValues("domain").filter((d) => d !== "All");
      const stages = window.AE_STATE.getUniqueValues("stage").filter((s) => s !== "All");
      renderedKeysSignature = "";
      root.innerHTML = `
        <div class="gen-grid">
          <div class="inspector-card">
            <p class="eyebrow">AI-Neutral Builder</p>
            <h2 class="h2-heading">Custom A&amp;E Prompt Generator</h2>
            <p class="card-summary">Load a discipline preset or compose a structured prompt with automatic PE/RA guardrails.</p>
            <div class="preset-row">
              <button type="button" class="tab-btn" data-preset="arch">Architecture Preset</button>
              <button type="button" class="tab-btn" data-preset="viz">Visualization Preset</button>
              <button type="button" class="tab-btn" data-preset="civil">Civil / GIS Preset</button>
              <button type="button" class="tab-btn" data-preset="precon">Pre-Con / Bid Preset</button>
            </div>
            <div class="var-grid">
              <label class="field"><span class="field-label">Prompt Title</span><input type="text" id="gen-title" value="${esc(formState.title)}" placeholder="e.g., Stormwater Submittal QA Review"></label>
              <label class="field"><span class="field-label">Professional Role</span><input type="text" id="gen-role" value="${esc(formState.role)}" placeholder="e.g., Principal Architect, Civil PE"></label>
              <label class="field"><span class="field-label">Domain</span><select id="gen-domain">${domains.map((d) => `<option ${d === formState.domain ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
              <label class="field"><span class="field-label">Project Stage</span><select id="gen-stage">${stages.map((s) => `<option ${s === formState.stage ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label>
              <label class="field"><span class="field-label">Governance Tier</span><select id="gen-gov"><option ${formState.governance === "Safe to Accelerate" ? "selected" : ""}>Safe to Accelerate</option><option ${formState.governance === "Verify Professionally" ? "selected" : ""}>Verify Professionally</option></select></label>
              <label class="field"><span class="field-label">Output Format</span><input type="text" id="gen-format" value="${esc(formState.format)}"></label>
            </div>
            <label class="field gen-block"><span class="field-label">Project Context &amp; Inputs (use [PLACEHOLDERS] for fill-in fields)</span><textarea id="gen-context" rows="3" placeholder="Location, units, governing code family, drawings or raw notes...">${esc(formState.context)}</textarea></label>
            <label class="field gen-block"><span class="field-label">Specific Task / Objective</span><textarea id="gen-task" rows="3" placeholder="What exact analysis, register, narrative, or visual transformation should the AI produce?">${esc(formState.task)}</textarea></label>
            <p class="field-label">Professional Guardrails</p>
            <div class="check-list">
              ${GUARDRAILS.map((g) => `<label class="check-item"><input type="checkbox" data-guard="${g.id}" ${formState.checks.includes(g.id) ? "checked" : ""}><span>${esc(g.label)}</span></label>`).join("")}
            </div>
          </div>
          <div class="inspector-card inspector-column">
            <p class="eyebrow">Live Output</p>
            <h2 class="h2-heading">Generated AI-Neutral Prompt</h2>
            <p class="card-summary">Populate any fill-in variables below to remove placeholders and produce a clean final prompt.</p>
            <div id="gen-vars-wrap"></div>
            <p class="field-label">Clean Rendered Prompt</p>
            <pre class="prompt-preview" id="gen-preview"></pre>
            <div class="inspector-actions">
              <button type="button" class="btn btn-primary" id="gen-copy-btn">Copy Clean Prompt</button>
              <button type="button" class="btn btn-secondary" id="gen-save-btn">Save to Library</button>
              <button type="button" class="btn btn-secondary" id="gen-dl-btn">Download .md</button>
              <button type="button" class="btn btn-secondary" id="gen-clear-vars-btn">Clear Variables</button>
              <button type="button" class="btn btn-secondary" id="gen-reset-btn">Reset Form</button>
            </div>
          </div>
        </div>`;
      updatePreview(true);
    }

    root.addEventListener("input", (e) => {
      if (e.target.dataset.genVar) {
        formState.vars[e.target.dataset.genVar] = e.target.value;
        const el = document.getElementById("gen-preview");
        if (el) el.textContent = getCleanPrompt();
        return;
      }
      const map = { "gen-title": "title", "gen-role": "role", "gen-domain": "domain", "gen-stage": "stage", "gen-gov": "governance", "gen-format": "format", "gen-context": "context", "gen-task": "task" };
      if (map[e.target.id]) {
        formState[map[e.target.id]] = e.target.value;
        updatePreview(false);
      } else if (e.target.dataset.guard) {
        const id = e.target.dataset.guard;
        formState.checks = e.target.checked ? [...new Set([...formState.checks, id])] : formState.checks.filter((c) => c !== id);
        updatePreview(false);
      }
    });

    root.addEventListener("click", (e) => {
      const presetBtn = e.target.closest("[data-preset]");
      if (presetBtn && PRESETS[presetBtn.dataset.preset]) {
        Object.assign(formState, JSON.parse(JSON.stringify(PRESETS[presetBtn.dataset.preset])), { vars: {} });
        renderForm();
        return;
      }
      if (e.target.id === "gen-copy-btn") {
        copyText(getCleanPrompt(), "Copied clean prompt to clipboard.");
      } else if (e.target.id === "gen-clear-vars-btn") {
        formState.vars = {};
        updatePreview(true);
        showToast("Fill-in variables cleared.");
      } else if (e.target.id === "gen-reset-btn") {
        Object.assign(formState, {
          title: "", domain: "Architecture & Practice", stage: "Pre-Design",
          governance: "Verify Professionally", role: "Senior Project Engineer (PE)",
          context: "", task: "", format: "Markdown Table with Verification Column",
          checks: ["no_fab", "flag_tbd", "pe_verify"], vars: {}
        });
        renderForm();
        showToast("Generator form reset.");
      } else if (e.target.id === "gen-save-btn") {
        const customList = loadCustomPrompts();
        const entry = {
          id: nextCustomId(customList),
          title: formState.title.trim() || `Custom ${formState.domain} Prompt`,
          domain: formState.domain, stage: formState.stage, governance: formState.governance,
          source: "Custom Generated", summary: (formState.task || "Custom generated A&E prompt.").trim().slice(0, 140),
          template: getCleanPrompt()
        };
        customList.unshift(entry);
        saveCustomPrompts(customList);
        window.AE_STATE.state.prompts.unshift(entry);
        window.AE_STATE.state.selectedId = entry.id;
        onLibraryChanged();
        showToast(`Saved ${entry.id} to Prompt Library.`);
      } else if (e.target.id === "gen-dl-btn") {
        const title = formState.title.trim() || "custom-ae-prompt";
        const md = `# ${title}\n\n- **Domain:** ${formState.domain} | **Stage:** ${formState.stage} | **Governance:** ${formState.governance}\n\n\`\`\`text\n${getCleanPrompt()}\n\`\`\`\n`;
        const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Downloaded clean prompt as Markdown.");
      }
    });

    renderForm();
  }

  window.AE_GENERATOR = { initGenerator, buildRawPrompt, substituteVars, nextCustomId, deleteCustomPrompt };
})();
