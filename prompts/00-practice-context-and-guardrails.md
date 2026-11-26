# 00 — Practice Context Block, Prompt Formula & Liability Guardrails

Use this foundation before running any project-specific prompt. Adapted from the **Prompt Architects** practical workflow and **Architizer** prompt formula.

---

## 1. Universal A&E Prompt Formula

```text
[ROLE] + [PRACTICE CONTEXT] + [PROJECT STAGE & INPUTS] + [SPECIFIC TASK] + [CONSTRAINTS & STANDARDS] + [OUTPUT FORMAT]
```

- **Role**: Licensed Architect, Civil PE, Structural PE, MEP Lead, or Architectural Visualizer.
- **Practice Context**: Firm voice, region, measurement units (Imperial/Metric), and applicable code family.
- **Constraints**: Explicit instructions not to invent code citations, dimensions, or engineering values.
- **Output Format**: Markdown table, CSI MasterFormat outline, executive bullet brief, or structured image prompt.

---

## 2. Reusable Practice Context Block (Paste at Session Start)

> **Governance Tier:** Safe to Accelerate | **Stage:** Setup / All Phases

```text
You are assisting a multidisciplinary architecture and engineering practice based in [JURISDICTION_OR_STATE].
Practice profile:
- Primary project types: [PROJECT_TYPES]
- Measurement system: [UNITS_IMPERIAL_OR_METRIC]
- Governing code families (for reference only, never final compliance): [CODE_FAMILIES]
- Tone & house style: Clear, technical, concise, client-ready, free of marketing clichés.

Strict professional rules:
1. Never fabricate code sections, numeric load values, setback distances, or manufacturer test data.
2. Flag every assumption explicitly under an "Assumptions & Verification Required" section.
3. Mark any missing client or site information as [TBD — CONFIRM WITH DESIGN TEAM].
4. Distinguish clearly between narrative/editorial drafts and engineering items requiring licensed PE/RA verification.

Acknowledge these rules in one sentence and wait for my first task.
```

---

## 3. Professional Liability Matrix

| Task Category | Governance Tier | Permitted AI Role | Mandatory Human Sign-Off |
| :--- | :--- | :--- | :--- |
| Brief structuring, design narratives, meeting minutes, fee bids | **Safe to Accelerate** | Draft, organize, refine tone | Project Manager / Principal review |
| Visual ideation, clay-to-render, material studies | **Safe to Accelerate** | Generate visual options & prompt layers | Design Lead review for constructability |
| Code research outlines, Basis of Design drafts, RFI responses, spec editing | **Verify Professionally** | Structure checklists, summarize inputs, spot gaps | Licensed RA / PE technical verification |
| Structural calcs, H&H modeling, life safety, ADA/IBC sign-off | **Never Delegate** | *None — do not delegate calculations or compliance rulings* | Full licensed engineering execution & stamp |
