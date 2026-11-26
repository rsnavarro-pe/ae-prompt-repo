(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "STR-01",
      title: "Structural Basis of Design (BOD) Narrative Drafter",
      domain: "Structural & MEP",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Drafts a Schematic Structural BOD outline with PE-verified design criteria placeholders and cross-discipline impacts.",
      template:
`Act as a Senior Structural Engineer (PE/SE) drafting a Schematic Design Structural Basis of Design (BOD) narrative.
Project inputs:
- Building typology & stories: [TYPOLOGY_AND_STORIES]
- Primary gravity & lateral system options: [STRUCTURAL_SYSTEMS]
- Geotechnical summary / foundation concept: [FOUNDATION_CONCEPT]
- Governing code reference: [GOVERNING_CODE] (e.g., IBC / ASCE 7 — verify edition)

Structure the BOD with:
1. Design Criteria Table (Dead, Live, Snow, Wind, Seismic parameters — leave all numeric values as [PE TO VERIFY]).
2. Gravity Framing & Lateral Force-Resisting System narrative.
3. Foundation & Slab-on-Grade assumptions pending final geotechnical report.
4. Coordination items impacting Architecture & MEP (structural depth, shear wall locations, slab penetrations, deflection limits).
Do NOT calculate member sizes or invent seismic/wind load values.`
    },
    {
      id: "STR-02",
      title: "Structural Framing Trade-Off Comparison Matrix",
      domain: "Structural & MEP",
      stage: "Concept",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Compares steel, concrete, and mass timber framing systems across depth, flexibility, embodied carbon, and schedule.",
      template:
`Act as a Structural Engineering Consultant comparing structural framing options for a [BUILDING_TYPE] with typical bay spacing [BAY_SPACING] and height [BUILDING_HEIGHT].
Options to compare: [OPTIONS_LIST] (e.g., Structural Steel Composite Deck, Cast-in-Place Post-Tensioned Concrete, Mass Timber Hybrid).

Create an executive comparison matrix evaluating:
- Structural Depth & Floor-to-Floor Impact
- Column Grid Flexibility & Future Adaptability
- Embodied Carbon & Sustainability Profile
- Fireproofing & Acoustic Considerations
- Regional Constructability & Schedule Drivers

Conclude with 5 clarifying questions for the CM/Contractor and Architect before locking the Schematic framing system.`
    },
    {
      id: "MEP-01",
      title: "MEP Systems Basis of Design & Energy Strategy",
      domain: "Structural & MEP",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Outlines coordinated HVAC, Electrical, Plumbing, and Fire Protection BOD narratives with explicit load verification tags.",
      template:
`Act as a Principal MEP Engineer drafting a coordinated MEP Basis of Design (BOD) outline for a [BUILDING_TYPE] ([AREA_SF_OR_SM]) in climate zone [CLIMATE_ZONE].
Sustainability / electrification targets: [ENERGY_TARGETS] (e.g., all-electric, ASHRAE 90.1 baseline, heat recovery).

Draft structured sections for:
1. Mechanical (HVAC): Proposed plant/distribution strategy, ventilation/DOAS concept, space allowances (shafts, mechanical rooms, rooftop equipment).
2. Electrical: Service voltage/capacity assumptions [VERIFY LOAD CALC], emergency/standby power, lighting control strategy, EV-ready/PV-ready provisions.
3. Plumbing & Fire Protection: Domestic hot water strategy, sanitary/storm routing, sprinkler hazard classification placeholder [VERIFY NFPA 13].
4. Architectural & Structural Coordination Needs (equipment weights, louvers, acoustic isolation, ceiling plenum depths).`
    },
    {
      id: "COORD-01",
      title: "Multidisciplinary Clash & Coordination Review Agenda",
      domain: "Structural & MEP",
      stage: "Design Development",
      governance: "Safe to Accelerate",
      source: "Engineering Extension",
      summary: "Prioritizes BIM clash hot spots into a structured workshop agenda with trade ownership and prevention rules.",
      template:
`Act as a BIM / Multidisciplinary Design Coordinator preparing for a 60% CD Coordination Workshop between Architecture, Structural, Civil, and MEP.
Known hot spots / clash log summary:
"""
[CLASH_SUMMARY_OR_HOTSPOTS]
"""

Generate:
1. Prioritized Clash Resolution Agenda ordered by spatial criticality (structure & gravity piping first, then primary ductwork, then branch MEP).
2. Decision Ownership Table (Zone/Issue, Conflicting Trades, Proposed Resolution Options, Decision Owner, Target Resolution Date).
3. Five systemic modeling/coordination rules to prevent recurring clashes before 90% CD.`
    },
    {
      id: "COORD-02",
      title: "Technical RFI Response Drafter",
      domain: "Structural & MEP",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "Prompt Architects / Engineering Extension",
      summary: "Drafts a concise, defensible RFI response tied to drawings/specs with cost/schedule impact and subconsultant reminders.",
      template:
`Act as the Design Engineer / Architect of Record drafting a clear, defensible response to a contractor RFI.
RFI Number & Subject: [RFI_NUMBER_SUBJECT]
Contractor Question:
"""
[CONTRACTOR_RFI_TEXT]
"""
Relevant Drawing/Spec References: [DRAWING_SPEC_REFS]
Technical Direction from Engineer/Architect: [TECHNICAL_DIRECTION]

Draft:
1. Concise, unambiguous RFI Response referencing exact sheets/specifications.
2. Statement clarifying whether the response constitutes a change in Contract Sum or Contract Time (placeholder: [CONFIRM COST/SCHEDULE IMPACT]).
3. Internal QA reminder of any affected sheets or subconsultants that must be notified.`
    },
    {
      id: "QAQC-01",
      title: "Cross-Discipline CD Submittal QA/QC Checklist",
      domain: "Structural & MEP",
      stage: "Construction Documents",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Creates a 12-point pre-permit cross-discipline coordination checklist across Architecture, Civil, Structural, and MEP.",
      template:
`Act as a Senior QA/QC Director for an A&E firm.
Generate a focused Pre-Permit / 90% CD Cross-Discipline Coordination Checklist for [PROJECT_TYPE] covering intersections between Architecture, Civil, Structural, and MEP.

Format as a Markdown table (Check ID, Interface Pair, Specific Coordination Check, Consequence if Missed) with 12 high-value checks covering:
- Structural grid alignment across all discipline backgrounds
- FFE, site utility inverts, and foundation wall penetrations
- Mechanical rooftop/floor loads vs. structural framing
- Fire-rated wall/floor penetrations, dampers, and egress clearances
- Spec-to-drawing alignment and general notes consistency`
    }
  );
})();
