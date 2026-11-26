# 01 — Architecture & Practice Workflows

Synthesized from **Prompt Architects** (stage-by-stage studio workflows) and **Architizer** (practice formulas, feasibility, and office operations).

---

## ARCH-01: Client Brief Interrogation & Program Structuring
- **Stage:** Pre-Design / Briefing | **Governance:** Safe to Accelerate | **Source:** Prompt Architects

```text
Act as a Senior Project Architect conducting a pre-design brief audit.
I am pasting raw client notes and meeting transcripts below:
"""
[RAW_CLIENT_NOTES]
"""

Project type: [PROJECT_TYPE] | Target area: [TARGET_SF_OR_SM] | Budget range: [BUDGET_RANGE].

Produce:
1. Structured Functional Program Table (Space Name, Estimated Area, Adjacencies, Acoustic/Daylight Priority).
2. Top 8 Ambiguities or Conflicts in the client's brief.
3. A prioritized list of 10 clarification questions for the next client workshop, grouped by Scope, Budget, Schedule, and Operations.
4. Do not invent site constraints or code limits not present in the notes.
```

---

## ARCH-02: Site Context & Feasibility Synthesis
- **Stage:** Pre-Design / Site Analysis | **Governance:** Verify Professionally | **Source:** Architizer

```text
Act as an Architectural Planning Consultant preparing an early-stage Site Feasibility Summary.
Site inputs:
- Location & climate zone: [SITE_LOCATION_CLIMATE]
- Parcel area & topography: [PARCEL_AND_TOPO]
- Zoning district & known overlays: [ZONING_OVERLAYS]
- Adjacent context & access: [ADJACENT_CONTEXT]

Draft a concise Feasibility Brief covering:
1. Solar orientation, prevailing wind, and passive design opportunities.
2. Access, circulation, and service/loading considerations.
3. Key entitlement, zoning, and environmental items to verify with the local AHJ (Authority Having Jurisdiction).
4. A "Verification Checklist" table separating confirmed facts from items requiring survey or zoning counsel confirmation.
```

---

## ARCH-03: Architectural Precedent Matrix
- **Stage:** Concept Design | **Governance:** Safe to Accelerate | **Source:** Prompt Architects / Architizer

```text
Act as an Architectural Design Researcher.
We are designing a [BUILDING_TYPOLOGY] in a [CLIMATE_AND_URBAN_CONTEXT] context with primary drivers: [DESIGN_DRIVERS].

Suggest 6 well-documented built architectural precedents (mix of civic, regional, and contemporary examples).
Present them in a Markdown table with columns:
- Project Name, Architect & Year
- Location & Climate
- Massing / Spatial Strategy
- Envelope & Material System
- Transferable Lesson for Our Project

Note: Flag any project where exact area or performance metrics should be verified against primary architectural publications.
```

---

## ARCH-04: Design-Move-to-Narrative Translator
- **Stage:** Schematic Design | **Governance:** Safe to Accelerate | **Source:** Prompt Architects

```text
Act as a Principal Architect writing a clear, grounded Design Rationale for [AUDIENCE_CLIENT_OR_REVIEW_BOARD].
Translate the following bulleted design moves into a cohesive 350-word narrative without architectural jargon or clichés:

Design moves:
[DESIGN_MOVES_BULLETS]

Site & client drivers: [PRIMARY_DRIVERS].
Structure the narrative into three short sections: (1) Site Response, (2) Spatial Organization, and (3) Material & Environmental Expression.
End with 3 bulleted executive takeaways suitable for a presentation slide.
```

---

## ARCH-05: CSI MasterFormat Outline Specification Drafter
- **Stage:** Design Development | **Governance:** Verify Professionally | **Source:** Prompt Architects

```text
Act as an Architectural Specifications Writer (CSI MasterFormat).
Draft an Outline Specification section for: [CSI_DIVISION_AND_SECTION] (e.g., Division 07 — Thermal & Moisture Protection / Rainscreen Cladding).
Project context: [PROJECT_TYPE], climate zone [CLIMATE_ZONE], performance goals: [PERFORMANCE_GOALS].

Include:
1. Part 1 — General (Summary, Reference Standards to Verify, Submittals, Mockups, Warranty placeholders).
2. Part 2 — Products (Basis-of-Design system attributes, performance criteria placeholders, finishes).
3. Part 3 — Execution (Substrate preparation, installation tolerances, field quality control).
Mark all unverified ASTM/ANSI standards and test values as [VERIFY STANDARD].
```

---

## ARCH-06: Fee Proposal & Scope of Services Builder
- **Stage:** Business Development / Bidding | **Governance:** Safe to Accelerate | **Source:** Prompt Architects / Architizer

```text
Act as an Architecture Studio Principal preparing a professional Fee Proposal scope narrative.
Project: [PROJECT_NAME_AND_TYPE]
Delivery method: [DELIVERY_METHOD] (e.g., Design-Bid-Build, CMAR, Design-Build)
Included phases: [INCLUDED_PHASES] (e.g., SD, DD, CD, Permitting, CA)
Subconsultants under our contract: [SUBCONSULTANTS]

Draft:
1. Phase-by-phase Deliverables Matrix (Phase, Key Deliverables, Client Review Milestones).
2. Explicit Exclusions & Additional Services list to prevent scope creep.
3. Assumptions regarding schedule, site visits during CA, and client decision turnaround times.
Keep tone authoritative, transparent, and commercially clear.
```

---

## ARCH-07: OAC Meeting Minutes & Action Register
- **Stage:** Construction Administration | **Governance:** Safe to Accelerate | **Source:** Prompt Architects

```text
Act as a Construction Administrator. Convert the raw OAC (Owner-Architect-Contractor) meeting notes below into formal meeting minutes:
"""
[RAW_MEETING_NOTES]
"""

Format output with:
1. Meeting Header (Project, Date, Attendees placeholder, Next Meeting).
2. Summary of Decisions Made (numbered).
3. Action Item Table (Item ID, Topic, Responsible Party, Due Date, Status).
4. Open Risks / Schedule Impacts flagged for Principal review.
Do not infer commitments or cost approvals that are not explicitly stated in the notes.
```
