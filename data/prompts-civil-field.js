(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "CIV-06",
      title: "Web-Grounded Regulatory & Code Compliance Research",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Profession Prompts",
      summary: "Web-grounded research prompt to cross-reference municipal codes, DOT rules, and ASCE/IBC criteria with mandatory URL citations.",
      template:
`Act as a Principal Civil & Structural Engineer using web-grounded research.
I am designing a [PROJECT_TYPE] in [CITY_AND_STATE].
Search current local municipal codes, state DOT standards, and [CODE_FAMILY] (e.g., ASCE 7, IBC, local drainage manual) provisions to summarize:
1. Applicable design category / environmental overlay requirements.
2. Minimum geotechnical investigation and submittal parameters.
3. Key setback, easement, and right-of-way rules for this jurisdiction.

Strict rules:
- Cite the exact code section and official municipal/agency URL for every requirement.
- If a numeric threshold or local amendment is not found in official sources, explicitly state [VERIFY WITH LOCAL AHJ] rather than assuming values.`
    },
    {
      id: "CIV-07",
      title: "Geotechnical Risk & Soil Stabilization Comparison",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Profession Prompts",
      summary: "Compares geotechnical stabilization or deep foundation options using cited journals, DOT manuals, and case studies.",
      template:
`Act as a Geotechnical Engineer. We have encountered [SOIL_CONDITION] (e.g., high-plasticity expansive fat clay, soft organic silt) on a [PROJECT_TYPE] site in [REGION].
Search recent geotechnical engineering journals, DOT manuals, and peer-reviewed case studies to compare [STABILIZATION_OPTION_A] versus [STABILIZATION_OPTION_B].

Format as a comparative Markdown matrix covering:
- Engineering Mechanism & Suitability
- Long-Term Performance & Settlement Risk
- Relative Cost Drivers & Schedule Impact
- Field QA/QC Testing Requirements
Cite all referenced standards and case studies; note that final foundation selection requires a stamped Geotechnical Report.`
    },
    {
      id: "CIV-08",
      title: "Infrastructure & Megaproject Market Intelligence Sweep",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Safe to Accelerate",
      source: "Profession Prompts",
      summary: "Sweeps recent agency filings, board minutes, and supply-chain news for major infrastructure corridors without inferring unstated facts.",
      template:
`Provide a cited synthesis of public notices, agency board minutes, environmental filings, and trade news published in the last [TIMEFRAME] regarding [INFRASTRUCTURE_PROJECT_OR_CORRIDOR] in [LOCATION].
Focus specifically on:
1. Reported schedule adjustments, funding milestones, or permitting updates.
2. Material supply chain bottlenecks (structural steel, cement, precast pipe, aggregates).
3. Regulatory or community review comments.

Do not infer facts beyond what is explicitly stated in the retrieved sources; include direct citations for every bullet.`
    },
    {
      id: "CIV-09",
      title: "Environmental Impact Assessment (EIA) Scoping Outline",
      domain: "Civil, Site & GIS",
      stage: "Permitting",
      governance: "Verify Professionally",
      source: "AI for Work",
      summary: "Structures an EIA scoping document with baseline survey lists, impact/mitigation matrix, and NEPA/state agency checks.",
      template:
`Act as a Senior Civil & Environmental Engineer preparing a preliminary Environmental Impact Assessment (EIA) scoping outline.
Project: [PROJECT_NAME_AND_TYPE] | Footprint: [DISTURBED_AREA] | Location: [LOCATION_AND_WATERSHED]
Known sensitive receptors: [SENSITIVE_RECEPTORS] (e.g., wetlands, floodway, endangered habitat, residential buffer).

Draft a structured EIA outline covering:
1. Project Description & Alternatives Analysis.
2. Baseline Conditions & Required Field Surveys (wetlands, cultural resources, noise, air, water quality).
3. Potential Construction & Operational Impacts Matrix (Resource, Impact Severity, Mitigation Measure, Monitoring Metric).
4. Regulatory Agency Coordination Checklist [VERIFY NEPA / STATE EQUIVALENT TRIGGERS].`
    },
    {
      id: "CIV-10",
      title: "Traffic Impact Study (TIS) Framework & Data Checklist",
      domain: "Civil, Site & GIS",
      stage: "Permitting",
      governance: "Verify Professionally",
      source: "AI for Work",
      summary: "Builds a Traffic Impact Study scoping outline, traffic count data checklist, and agency mitigation agenda without inventing ITE rates.",
      template:
`Act as a Transportation / Civil Engineer preparing a Traffic Impact Study (TIS) scoping document for a [LAND_USE_AND_SIZE] development accessing [ADJACENT_ROADWAYS] in [MUNICIPALITY].

Produce:
1. TIS Report Outline (Existing Conditions, Trip Generation [VERIFY ITE EDITION], Trip Distribution, Background Growth, Sight Distance, Turn-Lane Warrants, Level of Service).
2. Data Collection Checklist (turning movement counts, crash history years, signal timing plans, speed studies).
3. Potential Multimodal & Access Mitigation Measures to discuss at the agency scoping meeting.
Do NOT invent ITE trip generation rates or LOS grades.`
    },
    {
      id: "CIV-11",
      title: "Site Health & Safety Plan (HASP) & Hazard Checklist",
      domain: "Civil, Site & GIS",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "AI for Work",
      summary: "Drafts a Job Hazard Analysis (JHA) table, PPE controls, and emergency/toolbox checklists with OSHA verification markers.",
      template:
`Act as a Civil Construction Safety Coordinator drafting a site-specific Health & Safety Plan (HASP) outline for [CONSTRUCTION_SCOPE].
Site hazards: [SITE_HAZARDS] (e.g., live traffic, overhead power lines, excavations > 5 ft, confined spaces).

Generate:
1. Job Hazard Analysis (JHA) Table (Work Activity, Identified Hazard, Engineering/Administrative Control, Required PPE).
2. Emergency Response & Daily Toolbox Talk checklist.
3. Regulatory reference placeholders marked [VERIFY OSHA 29 CFR 1926 / LOCAL SAFETY CODE].`
    },
    {
      id: "CIV-12",
      title: "Cost Estimation & Bill of Quantities (BoQ) Structurer",
      domain: "Civil, Site & GIS",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "AI for Work / The C Engineer",
      summary: "Creates a structured civil OPCC / BoQ table with pay-item placeholders, milestone contingencies, and commonly missed general conditions.",
      template:
`Act as a Civil Cost Estimator structuring an Engineer's Opinion of Probable Construction Cost (OPCC) and Bill of Quantities (BoQ) template for [PROJECT_SCOPE].
Measurement system: [UNITS_IMPERIAL_OR_METRIC] | Design level: [DESIGN_MILESTONE] (e.g., 30% Concept, 60% DD, 90% CD).

Produce a Markdown BoQ table with columns:
- Pay Item No. (CSI / State DOT placeholder)
- Work Item Description
- Unit (CY, LF, SY, TON, EA, LS)
- Quantity Placeholder [FROM TAKEOFF]
- Unit Rate Placeholder [VERIFY REGIONAL BID TABS]
- Basis / Inclusions Note

Include recommended contingency percentages by design milestone and commonly missed items (mobilization, erosion control, traffic control, utility relocation).`
    },
    {
      id: "CIV-13",
      title: "Daily Field Observation & Site Progress Report",
      domain: "Civil, Site & GIS",
      stage: "Construction Admin",
      governance: "Safe to Accelerate",
      source: "The C Engineer",
      summary: "Converts sanitized voice memos or rough field notes into a factual RPR Daily Field Report without inventing test values.",
      template:
`Act as a Resident Project Representative (RPR) / Field Civil Engineer.
Convert the sanitized raw field notes / voice memo transcript below into a formal Daily Field Observation Report:
"""
[SANITIZED_FIELD_NOTES]
"""

Structure the report with:
1. Header (Date, Weather/Temp, Active Crews & Equipment observed).
2. Work Observed by Station / Area (factual observations only — no means-and-methods direction).
3. Materials Delivered & Field Testing Performed (slump, compaction, cylinders — record values verbatim only).
4. Non-Conformances, Safety Observations, or Delays Flagged for the Project Engineer.
Do not invent test results, crew counts, or contract directives absent from the notes.`
    },
    {
      id: "CIV-14",
      title: "Construction Method Statement & Sequence Outline",
      domain: "Civil, Site & GIS",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "The C Engineer",
      summary: "Outlines a civil construction method statement with utility locates, hold points, equipment staging, and ITP quality checks.",
      template:
`Act as a Civil Construction Engineer drafting a technical Method Statement outline for [WORK_ACTIVITY].
Site constraints: [SITE_CONSTRAINTS].

Include:
1. Scope of Work & Reference Drawings/Specs.
2. Prerequisite Submittals, Permits & Utility Locates (811 / SUE).
3. Step-by-Step Construction Sequence & Hold Points for Inspector Sign-Off.
4. Plant, Equipment & Material Staging Checklist.
5. Quality Control (ITP) & Environmental/Erosion Controls.`
    },
    {
      id: "CIV-15",
      title: "Variation / Change-Order Notice & As-Built Closeout Log",
      domain: "Civil, Site & GIS",
      stage: "Closeout",
      governance: "Verify Professionally",
      source: "AI for Work / The C Engineer",
      summary: "Drafts neutral variation evaluations or an As-Built redline & closeout change register with survey/directive verification flags.",
      template:
`Act as a Civil Contract Administrator preparing documentation for a field change / closeout package.
Document type: [DOC_TYPE] (e.g., Subcontractor Variation Evaluation Letter OR As-Built Redline & Closeout Change Log).
Inputs:
"""
[CHANGE_OR_CLOSEOUT_NOTES]
"""

Produce:
1. Clear, neutral, contract-ready narrative or structured Closeout Change Register (Item ID, Sheet/Station, Field Change Description, Approved CO/RFI Ref, As-Built Verification Status).
2. Explicit reservation of rights / verification checklist for cost, schedule, and record-drawing certification.
3. Flag any missing signed directives or survey shots as [CONFIRM PRIOR TO CLOSEOUT].`
    }
  );
})();
