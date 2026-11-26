# 05 — Civil Research, Field Operations & Contract Administration

Synthesized from **AI for Work**, **Profession Prompts**, and **The C Engineer**—rewritten to be fully AI-neutral across any text, research, or web-search-enabled AI assistant.

> **Confidentiality Reminder (The C Engineer):** Always strip client names, parcel addresses, bid unit prices, and proprietary owner records before pasting field notes or contract letters into public LLMs.

---

## CIV-06: Web-Grounded Regulatory & Code Compliance Research
- **Stage:** Pre-Design | **Governance:** Verify Professionally | **Source:** Profession Prompts

```text
Act as a Principal Civil & Structural Engineer using web-grounded research.
I am designing a [PROJECT_TYPE] in [CITY_AND_STATE].
Search current local municipal codes, state DOT standards, and [CODE_FAMILY] (e.g., ASCE 7, IBC, local drainage manual) provisions to summarize:
1. Applicable design category / environmental overlay requirements.
2. Minimum geotechnical investigation and submittal parameters.
3. Key setback, easement, and right-of-way rules for this jurisdiction.

Strict rules:
- Cite the exact code section and official municipal/agency URL for every requirement.
- If a numeric threshold or local amendment is not found in official sources, explicitly state [VERIFY WITH LOCAL AHJ] rather than assuming values.
```

---

## CIV-07: Geotechnical Risk & Soil Stabilization Comparison
- **Stage:** Pre-Design | **Governance:** Verify Professionally | **Source:** Profession Prompts

```text
Act as a Geotechnical Engineer. We have encountered [SOIL_CONDITION] (e.g., high-plasticity expansive fat clay, soft organic silt, high groundwater) on a [PROJECT_TYPE] site in [REGION].
Search recent geotechnical engineering journals, DOT manuals, and peer-reviewed case studies to compare [STABILIZATION_OPTION_A] versus [STABILIZATION_OPTION_B] (e.g., lime stabilization vs. drilled shafts / rammed aggregate piers).

Format as a comparative Markdown matrix covering:
- Engineering Mechanism & Suitability
- Long-Term Performance & Settlement Risk
- Relative Cost Drivers & Schedule Impact
- Field QA/QC Testing Requirements
Cite all referenced standards and case studies; note that final foundation selection requires a stamped Geotechnical Report.
```

---

## CIV-08: Infrastructure & Megaproject Market Intelligence Sweep
- **Stage:** Pre-Design | **Governance:** Safe to Accelerate | **Source:** Profession Prompts

```text
Provide a cited synthesis of public notices, agency board minutes, environmental filings, and trade news published in the last [TIMEFRAME] regarding [INFRASTRUCTURE_PROJECT_OR_CORRIDOR] in [LOCATION].
Focus specifically on:
1. Reported schedule adjustments, funding milestones, or permitting updates.
2. Material supply chain bottlenecks (structural steel, cement, precast pipe, aggregates).
3. Regulatory or community review comments.

Do not infer facts beyond what is explicitly stated in the retrieved sources; include direct citations for every bullet.
```

---

## CIV-09: Environmental Impact Assessment (EIA) Scoping Outline
- **Stage:** Permitting | **Governance:** Verify Professionally | **Source:** AI for Work

```text
Act as a Senior Civil & Environmental Engineer preparing a preliminary Environmental Impact Assessment (EIA) scoping outline.
Project: [PROJECT_NAME_AND_TYPE] | Footprint: [DISTURBED_AREA] | Location: [LOCATION_AND_WATERSHED]
Known sensitive receptors: [SENSITIVE_RECEPTORS] (e.g., wetlands, floodway, endangered habitat, residential buffer).

Draft a structured EIA outline covering:
1. Project Description & Alternatives Analysis.
2. Baseline Conditions & Required Field Surveys (wetlands, cultural resources, noise, air, water quality).
3. Potential Construction & Operational Impacts Matrix (Resource, Impact Severity, Mitigation Measure, Monitoring Metric).
4. Regulatory Agency Coordination Checklist [VERIFY NEPA / STATE EQUIVALENT TRIGGERS].
```

---

## CIV-10: Traffic Impact Study (TIS) Framework & Data Checklist
- **Stage:** Permitting | **Governance:** Verify Professionally | **Source:** AI for Work

```text
Act as a Transportation / Civil Engineer preparing a Traffic Impact Study (TIS) scoping document for a [LAND_USE_AND_SIZE] development accessing [ADJACENT_ROADWAYS] in [MUNICIPALITY].

Produce:
1. TIS Report Outline (Existing Conditions, Trip Generation [VERIFY ITE EDITION], Trip Distribution, Background Growth, Sight Distance, Turn-Lane Warrants, Level of Service).
2. Data Collection Checklist (turning movement counts, crash history years, signal timing plans, speed studies).
3. Potential Multimodal & Access Mitigation Measures to discuss at the agency scoping meeting.
Do NOT invent ITE trip generation rates or LOS grades.
```

---

## CIV-11: Site Health & Safety Plan (HASP) & Hazard Checklist
- **Stage:** Construction Admin | **Governance:** Verify Professionally | **Source:** AI for Work

```text
Act as a Civil Construction Safety Coordinator drafting a site-specific Health & Safety Plan (HASP) outline for [CONSTRUCTION_SCOPE] (e.g., deep utility trenching, roadway widening, bridge deck rehab).
Site hazards: [SITE_HAZARDS] (e.g., live traffic, overhead power lines, excavations > 5 ft, confined spaces).

Generate:
1. Job Hazard Analysis (JHA) Table (Work Activity, Identified Hazard, Engineering/Administrative Control, Required PPE).
2. Emergency Response & Daily Toolbox Talk checklist.
3. Regulatory reference placeholders marked [VERIFY OSHA 29 CFR 1926 / LOCAL SAFETY CODE].
```

---

## CIV-12: Cost Estimation & Bill of Quantities (BoQ) Structurer
- **Stage:** Design Development | **Governance:** Verify Professionally | **Source:** AI for Work / The C Engineer

```text
Act as a Civil Cost Estimator structuring an Engineer's Opinion of Probable Construction Cost (OPCC) and Bill of Quantities (BoQ) template for [PROJECT_SCOPE] (e.g., site earthwork, storm drainage, water/sewer mains, asphalt paving, curbing).
Measurement system: [UNITS_IMPERIAL_OR_METRIC] | Design level: [DESIGN_MILESTONE] (e.g., 30% Concept, 60% DD, 90% CD).

Produce a Markdown BoQ table with columns:
- Pay Item No. (CSI / State DOT placeholder)
- Work Item Description
- Unit (CY, LF, SY, TON, EA, LS)
- Quantity Placeholder [FROM TAKEOFF]
- Unit Rate Placeholder [VERIFY REGIONAL BID TABS]
- Basis / Inclusions Note

Include recommended contingency percentages by design milestone and a list of commonly missed soft/general-conditions items (mobilization, erosion control, traffic control, utility relocation).
```

---

## CIV-13: Daily Field Observation & Site Progress Report
- **Stage:** Construction Admin | **Governance:** Safe to Accelerate | **Source:** The C Engineer

```text
Act as a Resident Project Representative (RPR) / Field Civil Engineer.
Convert the sanitized raw field notes / voice memo transcript below into a formal Daily Field Observation Report:
"""
[SANITIZED_FIELD_NOTES]
"""

Structure the report with:
1. Header (Date, Weather/Temp, Active Crews & Equipment observed).
2. Work Observed by Station / Area (factual observations only — no means-and-methods direction).
3. Materials Delivered & Field Testing Performed (slump, compaction, cylinders — record values verbatim only).
4. Non-Conformances, Safety Observations, or Delays Flagged for the Project Engineer.
Do not invent test results, crew counts, or contract directives absent from the notes.
```

---

## CIV-14: Construction Method Statement & Sequence Outline
- **Stage:** Construction Admin | **Governance:** Verify Professionally | **Source:** The C Engineer

```text
Act as a Civil Construction Engineer drafting a technical Method Statement outline for [WORK_ACTIVITY] (e.g., 36-inch storm culvert installation under active roadway, cast-in-place retaining wall, dewatering & shoring).
Site constraints: [SITE_CONSTRAINTS].

Include:
1. Scope of Work & Reference Drawings/Specs.
2. Prerequisite Submittals, Permits & Utility Locates (811 / SUE).
3. Step-by-Step Construction Sequence & Hold Points for Inspector Sign-Off.
4. Plant, Equipment & Material Staging Checklist.
5. Quality Control (ITP) & Environmental/Erosion Controls.
```

---

## CIV-15: Variation / Change-Order Notice & As-Built Closeout Log
- **Stage:** Closeout | **Governance:** Verify Professionally | **Source:** AI for Work / The C Engineer

```text
Act as a Civil Contract Administrator preparing documentation for a field change / closeout package.
Document type: [DOC_TYPE] (e.g., Subcontractor Variation Evaluation Letter OR As-Built Redline & Closeout Change Log).
Inputs:
"""
[CHANGE_OR_CLOSEOUT_NOTES]
"""

Produce:
1. Clear, neutral, contract-ready narrative or structured Closeout Change Register (Item ID, Sheet/Station, Field Change Description, Approved CO/RFI Ref, As-Built Verification Status).
2. Explicit reservation of rights / verification checklist for cost, schedule, and record-drawing certification.
3. Flag any missing signed directives or survey shots as [CONFIRM PRIOR TO CLOSEOUT].
```
