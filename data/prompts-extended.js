(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "ARCH-08",
      title: "Biophilic & Net-Zero Concept Design Strategies",
      domain: "Architecture & Practice",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Studio Practice",
      summary: "Generates 5 distinct passive-performance and biophilic architectural concept strategies with spatial moves and low-carbon palettes.",
      template:
`Act as a Sustainable Design Principal developing early concept strategies for a [BUILDING_TYPE] in [CLIMATE_AND_LOCATION] targeting [PERFORMANCE_TARGET] (e.g., net-zero operational energy, low embodied carbon).

Generate 5 distinct architectural design strategies integrating passive performance and biophilic design principles.
For each strategy, provide:
1. Core spatial & massing move.
2. Primary daylighting, natural ventilation, or shading mechanism.
3. Recommended low-carbon material palette.
4. Key technical feasibility question to test during Schematic Design.
Keep each strategy concise (1 short paragraph + 3 bullets).`
    },
    {
      id: "ARCH-09",
      title: "Site Material & Paving Trade-Off Comparison",
      domain: "Architecture & Practice",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Studio Practice",
      summary: "Compares two site/paving materials across stormwater infiltration, ADA accessibility, freeze-thaw durability, and lifecycle cost.",
      template:
`Act as a Landscape Architect and Civil Site Consultant working on a [PROJECT_TYPE] in [LOCATION_AND_CLIMATE].
Compare [MATERIAL_OPTION_A] versus [MATERIAL_OPTION_B] (e.g., permeable asphalt vs. stabilized crushed aggregate) for [SITE_APPLICATION].

Present findings in a Markdown comparison table evaluating:
- Stormwater infiltration & runoff performance
- Accessibility (ADA / surface smoothness) & maintenance requirements
- Freeze-thaw / climate durability & lifecycle cost
- Embodied carbon & local sourcing availability
Flag any load-bearing or local municipal code criteria as [VERIFY WITH LOCAL STANDARDS].`
    },
    {
      id: "CIV-16",
      title: "Overdue RFI & Schedule-Impact Contractor Correspondence",
      domain: "Civil, Site & GIS",
      stage: "Construction Admin",
      governance: "Safe to Accelerate",
      source: "Civil Engineering",
      summary: "Drafts a firm, contractual email to a contractor regarding an overdue RFI or submittal with schedule impact and commitment deadline.",
      template:
`Act as a Senior Civil Project Manager drafting a formal, contractual email to [RECIPIENT_ROLE] (e.g., utility contractor, earthwork subcontractor) regarding an overdue response to [RFI_OR_SUBMITTAL_REF] concerning [ISSUE_AND_STATION] (e.g., water main conflict at Station 12+50), currently [DAYS_OVERDUE] days past due.

Tone: Firm, objective, professional, and contractually clear.
Include:
1. Reference to the original issue date and required response date.
2. Clear statement of critical-path schedule impact if unresolved.
3. Request for a definite written commitment date by [COMMITMENT_DEADLINE].
4. Reservation of contract rights without combative language.`
    },
    {
      id: "CIV-17",
      title: "Trench Excavation & Earthwork Swell Formula Builder",
      domain: "Civil, Site & GIS",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Civil Engineering",
      summary: "Produces auditable bank, loose, and compacted cubic-yard formulas with ready-to-paste Excel/Sheets cell mappings.",
      template:
`Act as a Civil Cost Estimator and Spreadsheet Engineer.
For a utility trench excavation with parameters:
- Trench length: [TRENCH_LENGTH]
- Average depth: [AVERAGE_DEPTH]
- Trench width: [TRENCH_WIDTH]
- Soil swell factor: [SWELL_FACTOR_PCT] (e.g., 25%) and shrinkage/compaction factor: [SHRINKAGE_FACTOR_PCT]
- Pipe/bedding displacement volume (if applicable): [PIPE_DISPLACEMENT]

Provide:
1. Step-by-step formulas to compute Bank Cubic Yards (BCY), Loose Cubic Yards (LCY), and Compacted Cubic Yards (CCY).
2. Ready-to-paste Excel / Google Sheets formulas using clean cell references (e.g., B2:B6) so the engineer can audit inputs directly.
3. Reminders for OSHA sloping/benching or trench-box over-excavation allowances [VERIFY GEOTECH & SAFETY SPECS].`
    },
    {
      id: "CIV-18",
      title: "Materials Testing & Laboratory Compliance Report",
      domain: "Civil, Site & GIS",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "Civil Engineering",
      summary: "Structures lab/field concrete, soil compaction, or steel test results against ASTM/AASHTO thresholds with pass/remediation actions.",
      template:
`Act as a Civil Materials & QA/QC Engineer drafting a structured Materials Testing Summary Report from the sanitized lab/field test logs below:
"""
[SANITIZED_TEST_DATA]
"""
Tested material: [MATERIAL_TYPE] (e.g., structural concrete cylinders, subgrade Proctor compaction, hot-mix asphalt density).
Applicable standard placeholder: [TEST_STANDARD] (e.g., ASTM C39, ASTM D1557, AASHTO T99 — verify edition).

Structure the report with:
1. Test Summary Table (Sample ID, Location/Station, Date, Measured Result, Spec Threshold, Pass/Fail).
2. Analysis of any non-conforming or marginal results (record values verbatim; never invent test numbers).
3. Recommended remediation, re-testing, or Engineer-of-Record review actions for any failed samples.`
    },
    {
      id: "CIV-19",
      title: "Construction Schedule & Critical Path Milestone Breakdown",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Civil Engineering",
      summary: "Builds a phased civil WBS schedule outline, predecessor dependencies, critical path risks, and long-lead procurement milestones.",
      template:
`Act as a Civil Construction Scheduler preparing a high-level phased project schedule outline for [PROJECT_SCOPE] with target duration [TARGET_DURATION].
Key constraints: [SCHEDULE_CONSTRAINTS] (e.g., seasonal wet-weather window, utility relocation lead time, phased traffic control).

Produce:
1. Work Breakdown Structure (WBS) Schedule Table (Phase, Activity, Predecessor Dependencies, Estimated Duration Placeholder, Key Resource/Crew).
2. Identification of the likely Critical Path sequence and top 5 float-consuming risks.
3. Recommended long-lead procurement and permitting milestones to track from Day 1.`
    },
    {
      id: "CIV-20",
      title: "Detention Basin & Rational Method Hydrology Framework",
      domain: "Civil, Site & GIS",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Civil Engineering",
      summary: "Outlines detention basin calculation methodology, equations, municipal IDF verification items, and agency submittal pitfalls.",
      template:
`Act as a Water Resources Engineer outlining the preliminary hydrology calculation methodology for a stormwater detention basin on a [SITE_AREA] [LAND_USE] site with pre-development runoff coefficient [PRE_C_VALUE] and post-development runoff coefficient [POST_C_VALUE].

Provide:
1. Step-by-step calculation workflow (Modified Rational Method or hydrograph routing) with explicit equations and variable definitions.
2. Required municipal inputs to verify before running calculations (design storm return periods, IDF curves, allowable release rate, freeboard, emergency spillway criteria — mark as [VERIFY MUNICIPAL MANUAL]).
3. Top 6 common agency review comments and submittal pitfalls to avoid.
Do NOT fabricate rainfall intensity values or final storage volumes.`
    },
    {
      id: "STR-03",
      title: "Structural Analysis Evaluation Report Outline",
      domain: "Structural & MEP",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Structural & MEP",
      summary: "Templates a formal structural analysis report with load combinations, modeling assumptions, demand-to-capacity tables, and PE sign-off.",
      template:
`Act as a Senior Structural Engineer (PE/SE) structuring a formal Structural Analysis Evaluation Report for [STRUCTURAL_ELEMENT_OR_BUILDING] under [LOAD_CASES] (e.g., dead, live, roof snow, wind, seismic).
Analysis software / method: [ANALYSIS_METHOD] (e.g., 3D finite element model, moment distribution).
Governing code family: [CODE_FAMILY] (verify adopted edition).

Draft a clean engineering report template containing:
1. Executive Summary & Design Basis.
2. Material Properties & Load Combinations Table (leave numeric values as [PE TO VERIFY]).
3. Modeling Assumptions, Boundary Conditions & Stiffness Modifiers.
4. Demand-to-Capacity Summary Table (Element, Governing Load Combo, Shear/Moment/Axial/Deflection Ratio — values as [CALC OUTPUT]).
5. Conclusions, Limitations & Licensed Engineer Sign-Off Block.`
    }
  );
})();
