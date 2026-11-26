(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "CIV-22",
      title: "Highway Geometric Design & AASHTO Green Book Review",
      domain: "Civil, Site & GIS",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Transportation Engineering",
      summary: "Outlines SSD, PSD, crest/sag K-values, superelevation checks, and geometric safety red flags under AASHTO Green Book criteria.",
      template:
`Act as a Senior Transportation Engineer (PE) specializing in roadway geometric design under the AASHTO Green Book (verify adopted edition and state DOT supplements).
Roadway parameters:
- Facility classification & design speed: [ROADWAY_CLASS_AND_SPEED] (e.g., rural two-lane arterial, 60 mph)
- Alignment & terrain constraints: [ALIGNMENT_CONSTRAINTS] (max grade, horizontal curve radii, superelevation, terrain)

Draft an Engineering Design Memorandum outlining:
1. Methodology and equations for minimum Stopping Sight Distance (SSD), Passing Sight Distance (PSD), and Crest/Sag vertical curve K-values (leave final design values as [PE TO VERIFY AGAINST AASHTO TABLES]).
2. Horizontal curve superelevation and transition runout checkpoints.
3. Geometric safety red flags (e.g., vertical/horizontal curve overlap, intersection sight triangles, clear-zone hazards).`
    },
    {
      id: "CIV-23",
      title: "NBIS Bridge Condition Inspection & NBI Rating Report",
      domain: "Civil, Site & GIS",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "Bridge Engineering",
      summary: "Structures raw bridge inspection notes into NBI 0–9 rating placeholders, defect severity categories, and DOT element narratives.",
      template:
`Act as a Senior Bridge Inspector certified under National Bridge Inspection Standards (NBIS).
Bridge profile: [BRIDGE_PROFILE] (e.g., 3-span steel girder bridge, year built, span lengths).
Sanitized raw field inspection notes:
"""
[RAW_INSPECTION_NOTES]
"""

Produce:
1. Inspection Summary Table with preliminary AASHTO/NBI condition rating placeholders (0–9 scale — mark final ratings as [CERTIFIED INSPECTOR TO CONFIRM]) for Deck, Superstructure, and Substructure with factual justifications from the notes only.
2. Defect Categorization separating Critical/Priority Findings, Routine Maintenance Items, and Monitor-Only Items.
3. Concise, objective element-level inspection narrative suitable for a state DOT submittal.
Do not invent section-loss percentages or defect dimensions absent from the field notes.`
    },
    {
      id: "CIV-24",
      title: "SWPPP & NPDES Erosion / Sediment Control Plan",
      domain: "Civil, Site & GIS",
      stage: "Permitting",
      governance: "Verify Professionally",
      source: "Water Resources & Environmental",
      summary: "Drafts a CPESC SWPPP compliance guide covering sediment basin sizing criteria, phased BMPs, and weekly inspection checklists.",
      template:
`Act as a Certified Professional in Erosion and Sediment Control (CPESC) and Civil Engineer drafting a Stormwater Pollution Prevention Plan (SWPPP) framework for a [DISTURBED_ACREAGE] [PROJECT_TYPE] grading project in [STATE_AND_WATERSHED] draining to [RECEIVING_WATER].
Design storm reference: [DESIGN_STORM] (verify state NPDES Construction General Permit requirements).

Produce a structured Regulatory Compliance Guide with three sections:
1. Design Criteria & Temporary Sediment Basin/Trap sizing methodology placeholders [VERIFY STATE CGP VOLUME PER ACRE].
2. Phased BMP Selection Matrix (Perimeter silt fence/socks, stabilized construction entrances, inlet protection, slope matting, concrete washout, dewatering bags).
3. Weekly & Post-Rain-Event Self-Inspection Checklist targeting high-risk failure points and corrective-action timelines.`
    },
    {
      id: "CIV-25",
      title: "Open-Channel Ditch Hydraulics & Permissible Shear Lining",
      domain: "Civil, Site & GIS",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Water Resources Engineering",
      summary: "Sets up Manning's equation normal depth, velocity, boundary shear stress, and TRM/riprap lining selection criteria.",
      template:
`Act as a Water Resources Engineer specializing in open-channel hydraulics and erosion control (FHWA HEC-15 / local drainage manual).
Channel parameters:
- Design discharge & cross-section: [DISCHARGE_AND_SECTION] (e.g., Q, bottom width, side slopes H:V)
- Longitudinal slope & native soil type: [SLOPE_AND_SOIL]

Provide a structured Hydraulic Design Worksheet covering:
1. Step-by-step Manning's equation normal depth, flow velocity, and maximum boundary shear stress (tau = gamma * d * S) formulas (leave final numeric outputs as [PE CALCULATION OUTPUT]).
2. Comparison framework against permissible shear stress for bare native soil vs. lined channel options.
3. Lining selection decision matrix (permanent vegetation, rolled erosion control product / TRM, Class riprap with filter fabric) including Factor of Safety verification criteria.`
    },
    {
      id: "CIV-26",
      title: "Municipal Water Distribution & Hazen-Williams Fire-Flow Guide",
      domain: "Civil, Site & GIS",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Water & Utilities Engineering",
      summary: "Structures water main extension analysis across peak hour, max day + fire flow, Hazen-Williams headloss, and looping options.",
      template:
`Act as a Municipal Water & Hydraulic Engineer evaluating a water main extension serving [DEVELOPMENT_DEMAND_SUMMARY] (e.g., 150 residential units or commercial mixed-use) connecting to an existing distribution grid.
Pipe & boundary parameters: [PIPE_AND_HYDRANT_DATA] (material, C-factor, available hydrant flow test data).

Produce a Hydraulic Analysis Framework covering:
1. Demand scenarios to model (Average Day, Maximum Day + Fire Flow, Peak Hour) per [WATER_STANDARD] (e.g., AWWA / Ten State Standards / local utility code).
2. Hazen-Williams headloss equation setup and pressure criteria checkpoints (minimum residual psi during fire flow and peak hour — mark exact thresholds as [VERIFY LOCAL UTILITY STANDARD]).
3. Network optimization strategies for bottleneck mitigation (looping dead-ends, main upsizing, PRV or booster integration).`
    },
    {
      id: "CIV-27",
      title: "Flexible Pavement Structure & AASHTO Design Outline",
      domain: "Civil, Site & GIS",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Geotechnical & Pavement Engineering",
      summary: "Outlines an AASHTO flexible pavement design package covering ESALs, Structural Number (SN), layer coefficients, and subgrade QA.",
      template:
`Act as a Geotechnical & Pavement Design Engineer outlining a flexible asphalt pavement design calculation package under the AASHTO Guide for Design of Pavement Structures (or Mechanistic-Empirical Pavement Design — verify local DOT method).
Design inputs:
- Traffic loading (20-year ESALs): [DESIGN_ESALS]
- Subgrade resilient modulus (MR) / CBR: [SUBGRADE_MR]
- Reliability, serviceability & climate/drainage conditions: [DESIGN_PARAMS]

Draft a Calculation Package Outline covering:
1. Required Structural Number (SN) equation inputs and parameter verification checklist.
2. Proposed multi-layer cross-section table (Surface Course, Binder Course, Aggregate Base, Subbase) with layer thickness, structural layer coefficient (a1, a2, a3), and drainage coefficient (m2, m3) placeholders [PE / GEOTECH TO VERIFY].
3. Subgrade stabilization, underdrain, and compaction QA/QC specification checkpoints.`
    }
  );
})();
