(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "CTX-01",
      title: "Reusable Practice Context Block (Session Primer)",
      domain: "Architecture & Practice",
      stage: "Setup",
      governance: "Safe to Accelerate",
      source: "Prompt Architects / Architizer",
      summary: "Paste at the start of any LLM session to establish firm voice, units, code references, and anti-hallucination guardrails.",
      template:
`You are assisting a multidisciplinary architecture and engineering practice based in [JURISDICTION_OR_STATE].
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

Acknowledge these rules in one sentence and wait for my first task.`
    },
    {
      id: "ARCH-01",
      title: "Client Brief Interrogation & Program Structuring",
      domain: "Architecture & Practice",
      stage: "Pre-Design",
      governance: "Safe to Accelerate",
      source: "Prompt Architects",
      summary: "Turns messy client notes into a functional program table, conflict log, and prioritized workshop questions.",
      template:
`Act as a Senior Project Architect conducting a pre-design brief audit.
I am pasting raw client notes and meeting transcripts below:
"""
[RAW_CLIENT_NOTES]
"""

Project type: [PROJECT_TYPE] | Target area: [TARGET_SF_OR_SM] | Budget range: [BUDGET_RANGE].

Produce:
1. Structured Functional Program Table (Space Name, Estimated Area, Adjacencies, Acoustic/Daylight Priority).
2. Top 8 Ambiguities or Conflicts in the client's brief.
3. A prioritized list of 10 clarification questions for the next client workshop, grouped by Scope, Budget, Schedule, and Operations.
4. Do not invent site constraints or code limits not present in the notes.`
    },
    {
      id: "ARCH-02",
      title: "Site Context & Feasibility Synthesis",
      domain: "Architecture & Practice",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Architizer",
      summary: "Synthesizes site parcel, climate, zoning, and access inputs into an early feasibility brief and AHJ verification checklist.",
      template:
`Act as an Architectural Planning Consultant preparing an early-stage Site Feasibility Summary.
Site inputs:
- Location & climate zone: [SITE_LOCATION_CLIMATE]
- Parcel area & topography: [PARCEL_AND_TOPO]
- Zoning district & known overlays: [ZONING_OVERLAYS]
- Adjacent context & access: [ADJACENT_CONTEXT]

Draft a concise Feasibility Brief covering:
1. Solar orientation, prevailing wind, and passive design opportunities.
2. Access, circulation, and service/loading considerations.
3. Key entitlement, zoning, and environmental items to verify with the local AHJ (Authority Having Jurisdiction).
4. A "Verification Checklist" table separating confirmed facts from items requiring survey or zoning counsel confirmation.`
    },
    {
      id: "ARCH-03",
      title: "Architectural Precedent Matrix",
      domain: "Architecture & Practice",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Prompt Architects / Architizer",
      summary: "Generates a structured matrix of built architectural precedents with massing, envelope, and transferable lessons.",
      template:
`Act as an Architectural Design Researcher.
We are designing a [BUILDING_TYPOLOGY] in a [CLIMATE_AND_URBAN_CONTEXT] context with primary drivers: [DESIGN_DRIVERS].

Suggest 6 well-documented built architectural precedents (mix of civic, regional, and contemporary examples).
Present them in a Markdown table with columns:
- Project Name, Architect & Year
- Location & Climate
- Massing / Spatial Strategy
- Envelope & Material System
- Transferable Lesson for Our Project

Note: Flag any project where exact area or performance metrics should be verified against primary architectural publications.`
    },
    {
      id: "ARCH-04",
      title: "Design-Move-to-Narrative Translator",
      domain: "Architecture & Practice",
      stage: "Schematic Design",
      governance: "Safe to Accelerate",
      source: "Prompt Architects",
      summary: "Converts bulleted studio design moves into a grounded, jargon-free client or review board narrative.",
      template:
`Act as a Principal Architect writing a clear, grounded Design Rationale for [AUDIENCE_CLIENT_OR_REVIEW_BOARD].
Translate the following bulleted design moves into a cohesive 350-word narrative without architectural jargon or clichés:

Design moves:
[DESIGN_MOVES_BULLETS]

Site & client drivers: [PRIMARY_DRIVERS].
Structure the narrative into three short sections: (1) Site Response, (2) Spatial Organization, and (3) Material & Environmental Expression.
End with 3 bulleted executive takeaways suitable for a presentation slide.`
    },
    {
      id: "ARCH-05",
      title: "CSI MasterFormat Outline Specification Drafter",
      domain: "Architecture & Practice",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Prompt Architects",
      summary: "Drafts a 3-part CSI MasterFormat outline spec with explicit [VERIFY STANDARD] markers for technical review.",
      template:
`Act as an Architectural Specifications Writer (CSI MasterFormat).
Draft an Outline Specification section for: [CSI_DIVISION_AND_SECTION] (e.g., Division 07 — Rainscreen Cladding).
Project context: [PROJECT_TYPE], climate zone [CLIMATE_ZONE], performance goals: [PERFORMANCE_GOALS].

Include:
1. Part 1 — General (Summary, Reference Standards to Verify, Submittals, Mockups, Warranty placeholders).
2. Part 2 — Products (Basis-of-Design system attributes, performance criteria placeholders, finishes).
3. Part 3 — Execution (Substrate preparation, installation tolerances, field quality control).
Mark all unverified ASTM/ANSI standards and test values as [VERIFY STANDARD].`
    },
    {
      id: "ARCH-06",
      title: "Fee Proposal & Scope of Services Builder",
      domain: "Architecture & Practice",
      stage: "Business Development",
      governance: "Safe to Accelerate",
      source: "Prompt Architects / Architizer",
      summary: "Builds a phase-by-phase deliverables matrix, exclusions list, and commercial assumptions for A&E fee bids.",
      template:
`Act as an Architecture Studio Principal preparing a professional Fee Proposal scope narrative.
Project: [PROJECT_NAME_AND_TYPE]
Delivery method: [DELIVERY_METHOD] (e.g., Design-Bid-Build, CMAR, Design-Build)
Included phases: [INCLUDED_PHASES] (e.g., SD, DD, CD, Permitting, CA)
Subconsultants under our contract: [SUBCONSULTANTS]

Draft:
1. Phase-by-phase Deliverables Matrix (Phase, Key Deliverables, Client Review Milestones).
2. Explicit Exclusions & Additional Services list to prevent scope creep.
3. Assumptions regarding schedule, site visits during CA, and client decision turnaround times.
Keep tone authoritative, transparent, and commercially clear.`
    },
    {
      id: "ARCH-07",
      title: "OAC Meeting Minutes & Action Register",
      domain: "Architecture & Practice",
      stage: "Construction Admin",
      governance: "Safe to Accelerate",
      source: "Prompt Architects",
      summary: "Transforms raw Owner-Architect-Contractor notes into formal minutes, decision logs, and an action register.",
      template:
`Act as a Construction Administrator. Convert the raw OAC (Owner-Architect-Contractor) meeting notes below into formal meeting minutes:
"""
[RAW_MEETING_NOTES]
"""

Format output with:
1. Meeting Header (Project, Date, Attendees placeholder, Next Meeting).
2. Summary of Decisions Made (numbered).
3. Action Item Table (Item ID, Topic, Responsible Party, Due Date, Status).
4. Open Risks / Schedule Impacts flagged for Principal review.
Do not infer commitments or cost approvals that are not explicitly stated in the notes.`
    }
  );
})();
