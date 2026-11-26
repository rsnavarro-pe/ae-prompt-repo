(function () {
  const S = window.AE_STATE;
  const dom = {
    statsBar: document.getElementById("stats-bar"),
    modeSwitch: document.getElementById("mode-switch"),
    controlsBand: document.getElementById("controls-band"),
    libraryView: document.getElementById("library-view"),
    generatorView: document.getElementById("generator-view"),
    domainTabs: document.getElementById("domain-tabs"),
    stageSelect: document.getElementById("stage-select"),
    governanceSelect: document.getElementById("governance-select"),
    searchInput: document.getElementById("search-input"),
    resetBtn: document.getElementById("reset-filters-btn"),
    exportBtn: document.getElementById("export-md-btn"),
    resultCount: document.getElementById("result-count"),
    promptList: document.getElementById("prompt-list"),
    inspectorPanel: document.getElementById("inspector-panel"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatLabel(token) {
    return token.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove("visible"), 2200);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (_) {
      showToast("Copy failed — select and copy manually.");
    }
  }

  function renderStats() {
    const total = S.state.prompts.length;
    const domains = S.getUniqueValues("domain").length - 1;
    const verifyCount = S.state.prompts.filter((p) => p.governance === "Verify Professionally").length;
    dom.statsBar.innerHTML = [
      { value: total, label: "Master Prompts" },
      { value: domains, label: "A&E Domains" },
      { value: verifyCount, label: "PE/RA Verify Tagged" }
    ].map((item) => `
      <div class="stat-item">
        <span class="stat-value">${item.value}</span>
        <span class="stat-label">${item.label}</span>
      </div>
    `).join("");
  }

  function renderDomainTabs() {
    const domains = S.getUniqueValues("domain");
    dom.domainTabs.innerHTML = domains.map((d) => {
      const isActive = S.state.domain === d;
      return `<button type="button" class="tab-btn ${isActive ? "active" : ""}" role="tab" aria-selected="${isActive}" data-domain="${escapeHtml(d)}">${escapeHtml(d)}</button>`;
    }).join("");
  }

  function renderStageOptions() {
    const stages = S.getUniqueValues("stage");
    dom.stageSelect.innerHTML = stages.map((st) => {
      const label = st === "All" ? "All Project Stages" : st;
      return `<option value="${escapeHtml(st)}">${escapeHtml(label)}</option>`;
    }).join("");
    dom.stageSelect.value = S.state.stage;
  }

  function renderPromptList() {
    const items = S.getFilteredPrompts();
    const selected = S.getSelectedPrompt();
    dom.resultCount.textContent = `${items.length} of ${S.state.prompts.length} prompts`;

    if (items.length === 0) {
      dom.promptList.innerHTML = `<div class="empty-state">No prompts match your current filters. Try clearing your search or resetting filters.</div>`;
      return;
    }

    dom.promptList.innerHTML = items.map((p) => {
      const isSelected = selected && selected.id === p.id ? "selected" : "";
      const badgeClass = p.governance === "Verify Professionally" ? "badge-verify" : "badge-safe";
      return `
        <article class="prompt-card ${isSelected}" data-id="${escapeHtml(p.id)}" tabindex="0">
          <div class="card-top">
            <span class="prompt-id">${escapeHtml(p.id)}</span>
            <span class="badge ${badgeClass}">${escapeHtml(p.governance)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(p.title)}</h3>
          <p class="card-summary">${escapeHtml(p.summary)}</p>
          <div class="card-meta">
            <span><strong>Domain:</strong> ${escapeHtml(p.domain)}</span>
            <span><strong>Stage:</strong> ${escapeHtml(p.stage)}</span>
            <span><strong>Ref:</strong> ${escapeHtml(p.source)}</span>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderInspector() {
    const prompt = S.getSelectedPrompt();
    if (!prompt) {
      dom.inspectorPanel.innerHTML = `<div class="empty-state">Select a prompt from the library to customize variables and copy.</div>`;
      return;
    }

    const placeholders = S.extractPlaceholders(prompt.template);
    const vars = S.getPromptVars(prompt.id);
    const badgeClass = prompt.governance === "Verify Professionally" ? "badge-verify" : "badge-safe";

    const inputsHtml = placeholders.length > 0
      ? `<p class="field-label">Fill-In Variables (live preview)</p>
         <div class="var-grid">
           ${placeholders.map((key) => `
             <label class="field">
               <span class="field-label">${escapeHtml(formatLabel(key))}</span>
               <input type="text" data-var="${escapeHtml(key)}" value="${escapeHtml(vars[key] || "")}" placeholder="[${escapeHtml(key)}]">
             </label>
           `).join("")}
         </div>`
      : "";

    dom.inspectorPanel.innerHTML = `
      <div class="inspector-header">
        <div class="card-top">
          <span class="prompt-id">${escapeHtml(prompt.id)} &middot; ${escapeHtml(prompt.stage)}</span>
          <span class="badge ${badgeClass}">${escapeHtml(prompt.governance)}</span>
        </div>
        <h2 class="inspector-title">${escapeHtml(prompt.title)}</h2>
        <p class="card-summary">${escapeHtml(prompt.summary)}</p>
        <div class="card-meta">
          <span><strong>Domain:</strong> ${escapeHtml(prompt.domain)}</span>
          <span><strong>Source:</strong> ${escapeHtml(prompt.source)}</span>
        </div>
      </div>
      ${inputsHtml}
      <p class="field-label">Rendered Prompt</p>
      <pre class="prompt-preview" id="prompt-preview">${escapeHtml(S.renderTemplate(prompt))}</pre>
      <div class="inspector-actions">
        <button type="button" class="btn btn-primary" id="copy-prompt-btn">Copy Rendered Prompt</button>
        <button type="button" class="btn btn-secondary" id="clear-vars-btn">Clear Variables</button>
        ${prompt.id.startsWith("CUST-") ? `<button type="button" class="btn btn-secondary" id="delete-custom-btn">Delete Custom</button>` : ""}
      </div>
    `;
  }

  function renderAll() {
    renderDomainTabs();
    renderPromptList();
    renderInspector();
  }

  function bindEvents() {
    dom.modeSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mode]");
      if (!btn) return;
      const isGen = btn.dataset.mode === "generator";
      dom.modeSwitch.querySelectorAll("[data-mode]").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      dom.controlsBand.classList.toggle("is-hidden", isGen);
      dom.libraryView.classList.toggle("is-hidden", isGen);
      dom.generatorView.classList.toggle("is-hidden", !isGen);
    });

    dom.domainTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-domain]");
      if (!btn) return;
      S.state.domain = btn.dataset.domain;
      renderAll();
    });

    dom.stageSelect.addEventListener("change", () => {
      S.state.stage = dom.stageSelect.value;
      renderAll();
    });

    dom.governanceSelect.addEventListener("change", () => {
      S.state.governance = dom.governanceSelect.value;
      renderAll();
    });

    dom.searchInput.addEventListener("input", () => {
      S.state.search = dom.searchInput.value;
      renderPromptList();
      renderInspector();
    });

    dom.resetBtn.addEventListener("click", () => {
      S.resetFilters();
      dom.searchInput.value = "";
      dom.stageSelect.value = "All";
      dom.governanceSelect.value = "All";
      renderAll();
    });

    dom.exportBtn.addEventListener("click", () => {
      const md = S.exportFilteredMarkdown();
      const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ae-master-prompts-export.md";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported filtered prompts to Markdown.");
    });

    dom.promptList.addEventListener("click", (e) => {
      const card = e.target.closest("[data-id]");
      if (!card) return;
      S.state.selectedId = card.dataset.id;
      renderPromptList();
      renderInspector();
    });

    dom.promptList.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-id]");
      if (!card) return;
      e.preventDefault();
      S.state.selectedId = card.dataset.id;
      renderPromptList();
      renderInspector();
    });

    dom.inspectorPanel.addEventListener("input", (e) => {
      const input = e.target.closest("[data-var]");
      const prompt = S.getSelectedPrompt();
      if (!input || !prompt) return;
      S.setPromptVar(prompt.id, input.dataset.var, input.value);
      const preview = document.getElementById("prompt-preview");
      if (preview) preview.textContent = S.renderTemplate(prompt);
    });

    dom.inspectorPanel.addEventListener("click", (e) => {
      const prompt = S.getSelectedPrompt();
      if (!prompt) return;
      if (e.target.id === "copy-prompt-btn") {
        copyText(S.renderTemplate(prompt), `Copied ${prompt.id} to clipboard.`);
      } else if (e.target.id === "clear-vars-btn") {
        S.clearPromptVars(prompt.id);
        renderInspector();
        showToast("Variables cleared.");
      } else if (e.target.id === "delete-custom-btn" && window.AE_GENERATOR) {
        window.AE_GENERATOR.deleteCustomPrompt(prompt.id);
        renderStats();
        renderStageOptions();
        renderAll();
        showToast(`Deleted ${prompt.id}.`);
      }
    });
  }

  if (window.AE_GENERATOR) {
    window.AE_GENERATOR.initGenerator(() => {
      renderStats();
      renderStageOptions();
      renderAll();
    }, showToast, copyText);
  }
  renderStats();
  renderStageOptions();
  bindEvents();
  renderAll();
})();
