(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "SUS-01",
      title: "Green Building Certification Pathway & Credit Matrix",
      domain: "Architecture & Practice",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Sustainability & Resilience",
      summary: "Compares certification pathways (LEED, BREEAM, WELL) and maps low-cost vs. stretch credits with documentation bottlenecks.",
      template:
`Act as a Lead Sustainability Consultant for a [BUILDING_TYPE_AND_AREA] in [CITY_AND_CLIMATE_ZONE] evaluating [TARGET_CERTIFICATIONS] (e.g., LEED v4.1 BD+C Gold vs. WELL / BREEAM).

Provide:
1. Comparative Feasibility Summary highlighting how each system scores our building typology and primary structural/MEP strategies.
2. Targeted Credit Matrix (Credit Category, Credit Name, Difficulty: Low-Cost Win vs. Stretch, Required Documentation/Modeling, Design Team Owner).
3. Top 3 documentation bottlenecks or compliance risks to resolve before Schematic Design lock.
Flag all point thresholds and regional priority credits as [VERIFY AGAINST CURRENT RATING GUIDE].`
    },
    {
      id: "SUS-02",
      title: "Embodied Carbon Structural Swap & Low-Carbon Concrete Spec",
      domain: "Architecture & Practice",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Sustainability & Resilience",
      summary: "Compares lower-carbon structural alternatives and drafts a CSI Section 03 30 00 low-carbon concrete clause with EPD/GWP targets.",
      template:
`Act as a Sustainable Structural & Specifications Consultant reviewing a [BUILDING_TYPE] currently using [BASELINE_STRUCTURAL_SYSTEM] in [REGION].

Produce two deliverables:
1. Embodied Carbon Trade-Off Table comparing 3 lower-carbon alternatives (e.g., high-SCM low-carbon concrete, mass timber hybrid, high-recycled EAF steel) across: Relative GWP Reduction Range [VERIFY VIA LCA], Structural/Fire Implications, Regional Supply Chain Risk, and Certification Credit Impact.
2. CSI MasterFormat Section 03 30 00 performance-based specification clause template for low-carbon ready-mix concrete mandating SCM substitution targets ([SCM_TARGET_PCT]), third-party verified Product-Specific EPDs, and maximum GWP limits per strength class (mark numeric limits as [ENGINEER TO VERIFY]).`
    },
    {
      id: "SUS-03",
      title: "Urban Heat Island (UHI) & Microclimate Resilience Checklist",
      domain: "Architecture & Practice",
      stage: "Pre-Design",
      governance: "Safe to Accelerate",
      source: "Urban Planning",
      summary: "Creates a masterplanning checklist for albedo/SRI targets, street canyon shading, canopy cover, and walkable 15-minute access.",
      template:
`Act as an Urban Climatologist and Masterplanner developing a climate-resilience framework for a [SITE_AREA_AND_TYPE] in [CLIMATE_ZONE].

Draft an actionable Masterplanning Checklist covering:
1. Hardscape & roof surface targets (Solar Reflectance Index / albedo placeholders [VERIFY LOCAL CODE / LEED]).
2. Urban form & microclimate geometry (street canyon aspect ratios, shade corridors, prevailing breeze channeling).
3. Urban forestry canopy targets, permeable paving ratios, and pedestrian thermal comfort zones.
4. Phasing & multimodal mobility benchmarks (400m–800m walkable access to shade, transit, and civic amenities).`
    },
    {
      id: "SUS-04",
      title: "Regenerative Planting Palette & Bioretention Rain Garden",
      domain: "Architecture & Practice",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Landscape Architecture",
      summary: "Designs a tiered native botanical planting palette alongside a WSUD bioretention rain garden cross-section outline.",
      template:
`Act as a Landscape Ecologist and Water-Sensitive Urban Design (WSUD) Engineer working in [CLIMATE_OR_HARDINESS_ZONE] for a [PROJECT_TYPE] site.

Provide:
1. Tiered Native Planting Palette Table (Layer: Canopy, Understory, Shrub, Groundcover; Botanical/Latin Name; Common Name; Drought/Flood Tolerance; Ecological Function).
2. Bioretention Cell / Rain Garden Cross-Section Specification Outline (ponding depth & freeboard, engineered planting soil mix ratio, choker/filter layer, underdrain aggregate — mark exact depths and infiltration rates as [VERIFY WITH CIVIL PE & LOCAL STORMWATER MANUAL]).`
    },
    {
      id: "CA-01",
      title: "Subcontractor Submittal Compliance Review Memo",
      domain: "Pre-Con & Estimating",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "Construction Administration",
      summary: "Audits a subcontractor submittal against specification clauses to isolate compliant items, red flags, and return comments.",
      template:
`Act as a Senior Construction Project Manager / QA Reviewer auditing a subcontractor submittal package for [EQUIPMENT_OR_MATERIAL] against Specification Section [SPEC_SECTION].
Submittal data excerpt:
"""
[SUBMITTAL_EXCERPT]
"""
Specification requirements excerpt:
"""
[SPEC_REQUIREMENTS_EXCERPT]
"""

Draft a formal Submittal Review Memo with three sections:
1. Compliant Items (verified directly against provided excerpts).
2. Non-Compliance / Red Flags (itemized with exact spec clause references and missing documentation such as warranties, stamped calcs, or UL/ASTM listings).
3. Actionable Return Comments for the subcontractor (Recommended Action: Revise & Resubmit / Furnish as Corrected / Approved — [CONFIRM BY ENGINEER OF RECORD]).
Do not assume compliance for any specification requirement not explicitly evidenced in the submittal excerpt.`
    },
    {
      id: "CA-02",
      title: "CPM Delay Analysis & Time Extension Notice Drafter",
      domain: "Pre-Con & Estimating",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "Construction Administration",
      summary: "Structures delay events into a chronological classification table, identifies notice-window risks, and drafts an objective delay notice.",
      template:
`Act as a CPM Scheduling Analyst and Construction Claims Consultant reviewing the delay sequence below for [PROJECT_NAME] under contract type [CONTRACT_TYPE]:
"""
[DELAY_EVENTS_AND_LOGS]
"""

Produce:
1. Chronological Delay Event Table (Event Date, Description, Supporting Record, Preliminary Classification: Excusable-Compensable / Excusable-Non-Compensable / Inexcusable / Concurrent, Critical Path vs. Float Impact [VERIFY IN CPM SCHEDULE]).
2. Key evidence gaps or notice-window risks to confirm against contract time-bar clauses.
3. Objective, neutral draft paragraph for a Preliminary Notice of Delay / Time Extension Request (avoiding inflammatory language; mark contractual notice deadlines as [VERIFY CONTRACT CLAUSE]).`
    },
    {
      id: "CA-03",
      title: "Field Walkthrough Punch List Table Organizer",
      domain: "Pre-Con & Estimating",
      stage: "Closeout",
      governance: "Safe to Accelerate",
      source: "Construction Administration",
      summary: "Converts unstructured walkthrough voice notes into a trade-accountable punch list table prioritized by life safety and function.",
      template:
`Act as a Quality Control Inspector organizing rough walkthrough notes / voice transcripts from a [PROJECT_TYPE] site inspection into a trade-accountable Punch List:
"""
[RAW_WALKTHROUGH_NOTES]
"""

Format output as a clean Markdown table with columns:
| Item # | Location / Room / Station | Responsible Trade | Specific Deficiency Description | Required Remediation / Verification | Priority (Life Safety / Functional / Cosmetic) |

Do not invent locations or deficiencies absent from the raw notes; flag any unclear location as [CONFIRM LOCATION ON SITE].`
    },
    {
      id: "CIV-21",
      title: "Geotechnical Boring Log Interpretation & Shoring Risk Brief",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Geotechnical Engineering",
      summary: "Translates boring log strata, N-values, and groundwater readings into excavation, dewatering, shoring, and foundation insights.",
      template:
`Act as a Senior Geotechnical Engineer translating the sanitized boring log excerpt below for [PROJECT_NAME_AND_LOCATION] into practical design and excavation insights:
"""
[BORING_LOG_EXCERPT]
"""
Proposed foundation / excavation type: [PROPOSED_FOUNDATION_OR_EXCAVATION].

Structure the brief into four sections:
1. Plain-English Soil Stratigraphy & Groundwater Summary (quoting N-values and strata depths verbatim only).
2. Excavation, Dewatering & Shoring Risks (e.g., caving sands, soft clays, perched groundwater, adjacent structure surcharge).
3. Foundation Constructability & Settlement Considerations (pending final stamped Geotechnical Report).
4. Top 4 Technical Clarification Questions for the Geotechnical Engineer of Record before finalizing structural/civil drawings.
Do NOT calculate allowable bearing pressures or lateral earth pressures.`
    }
  );
})();
