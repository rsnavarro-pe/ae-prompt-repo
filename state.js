(function () {
  const prompts = Array.isArray(window.AE_PROMPT_DATA) ? window.AE_PROMPT_DATA : [];
  const TOKEN_REGEX = /\[([A-Z][A-Z0-9_]{2,})\]/g;
  const RESERVED_TOKENS = new Set(["TBD"]);

  const state = {
    prompts,
    domain: "All",
    stage: "All",
    governance: "All",
    search: "",
    selectedId: prompts.length > 0 ? prompts[0].id : null,
    variables: {}
  };

  function getUniqueValues(field) {
    const seen = new Set();
    state.prompts.forEach((p) => {
      if (p && p[field]) seen.add(p[field]);
    });
    return ["All", ...Array.from(seen)];
  }

  function getFilteredPrompts() {
    const q = (state.search || "").trim().toLowerCase();
    return state.prompts.filter((p) => {
      if (state.domain !== "All" && p.domain !== state.domain) return false;
      if (state.stage !== "All" && p.stage !== state.stage) return false;
      if (state.governance !== "All" && p.governance !== state.governance) return false;
      if (!q) return true;
      const haystack = [p.id, p.title, p.domain, p.stage, p.source, p.summary, p.template]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function getSelectedPrompt() {
    const filtered = getFilteredPrompts();
    const match = filtered.find((p) => p.id === state.selectedId);
    if (match) return match;
    if (filtered.length > 0) {
      state.selectedId = filtered[0].id;
      return filtered[0];
    }
    return null;
  }

  function extractPlaceholders(template) {
    const found = new Set();
    let match;
    TOKEN_REGEX.lastIndex = 0;
    while ((match = TOKEN_REGEX.exec(template || "")) !== null) {
      if (!RESERVED_TOKENS.has(match[1])) found.add(match[1]);
    }
    return Array.from(found);
  }

  function getPromptVars(promptId) {
    return state.variables[promptId] || {};
  }

  function setPromptVar(promptId, key, value) {
    if (!state.variables[promptId]) state.variables[promptId] = {};
    state.variables[promptId][key] = value;
  }

  function clearPromptVars(promptId) {
    if (state.variables[promptId]) delete state.variables[promptId];
  }

  function renderTemplate(prompt) {
    if (!prompt) return "";
    const vars = getPromptVars(prompt.id);
    return prompt.template.replace(TOKEN_REGEX, (full, key) => {
      const val = vars[key];
      return val && val.trim().length > 0 ? val : full;
    });
  }

  function resetFilters() {
    state.domain = "All";
    state.stage = "All";
    state.governance = "All";
    state.search = "";
  }

  function exportFilteredMarkdown() {
    const items = getFilteredPrompts();
    const lines = [
      "# Architecture & Engineering Master Prompt Export",
      "",
      `Exported prompts: ${items.length}`,
      ""
    ];
    items.forEach((p) => {
      lines.push(`## ${p.id}: ${p.title}`);
      lines.push(`- **Domain:** ${p.domain} | **Stage:** ${p.stage} | **Governance:** ${p.governance} | **Source:** ${p.source}`);
      lines.push("");
      lines.push("```text");
      lines.push(renderTemplate(p));
      lines.push("```");
      lines.push("");
    });
    return lines.join("\n");
  }

  window.AE_STATE = {
    state,
    getUniqueValues,
    getFilteredPrompts,
    getSelectedPrompt,
    extractPlaceholders,
    getPromptVars,
    setPromptVar,
    clearPromptVars,
    renderTemplate,
    resetFilters,
    exportFilteredMarkdown
  };
})();
