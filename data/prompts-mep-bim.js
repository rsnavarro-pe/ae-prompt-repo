(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "MEP-02",
      title: "HVAC Sequence of Operations (SOO) Specification Drafter",
      domain: "Structural & MEP",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "MEP Engineering",
      summary: "Drafts a technical HVAC Sequence of Operations covering operating modes, reset/economizer loops, safeties, and BAS points list.",
      template:
`Act as a Senior Mechanical Engineer specializing in HVAC controls and design.
Review the system parameters below for a [BUILDING_TYPE]:
- System topology: [HVAC_SYSTEM_TYPE] (e.g., VAV Air Handling Unit with hot water reheat coils and energy recovery)
- Peak cooling/heating load: [PEAK_LOADS]
- Ventilation basis: [VENTILATION_BASIS] (e.g., ASHRAE 62.1 — verify adopted edition)

Draft a technical Sequence of Operations (SOO) outline covering:
1. Occupied, Unoccupied, Warm-up, and Cool-down operating modes.
2. Supply air temperature reset, economizer changeover, and static pressure optimization loops.
3. Safety interlocks (smoke detectors, freezestats, high-static cutouts) and alarm conditions.
4. Points list summary table (Point Name, Type AI/AO/DI/DO, Trend/Alarm Priority).
Mark all unverified setpoints and code limits as [VERIFY WITH PE / BAS SPEC].`
    },
    {
      id: "MEP-03",
      title: "HVAC Thermal Comfort & Airflow Forensic Troubleshooting",
      domain: "Structural & MEP",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "MEP Engineering",
      summary: "Builds a forensic diagnostic matrix isolating mechanical, controls, balancing, and envelope root causes of HVAC comfort issues.",
      template:
`Act as a Mechanical Forensic & Testing/Balancing (TAB) Engineer.
Observed field symptom: [OBSERVED_SYMPTOM] (e.g., west perimeter zone chronically overheating in afternoon despite VAV damper at 100% open).
System details: [SYSTEM_DETAILS] (e.g., central chilled water AHU, pressure-independent VAV boxes, BAS readings).

Produce a structured Troubleshooting Matrix (Root Cause Category, Specific Hypothesis, Diagnostic Field Test, Expected Reading if Confirmed, Corrective Action) covering:
1. Mechanical / hydronic / airflow balancing causes.
2. Controls, sensor calibration, and actuator/damper linkage causes.
3. Envelope, solar load, or internal heat-gain discrepancies.
Flag any missing TAB or BAS trend data as [COLLECT FIELD TREND DATA].`
    },
    {
      id: "MEP-04",
      title: "Emergency Generator & NEC Article 700 Sizing Guide",
      domain: "Structural & MEP",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "MEP Engineering",
      summary: "Outlines emergency standby generator sizing logic covering NEC load grouping, motor inrush transients, and ambient derating.",
      template:
`Act as an Electrical Power Systems Engineer (PE) outlining the calculation methodology to size an emergency standby generator for a [FACILITY_TYPE] (e.g., healthcare clinic, data center, high-rise).
Connected load summary: [LOAD_SUMMARY] (life safety, legally required standby, optional standby, large motor loads).

Provide a structured Engineering Calculation Guide covering:
1. Load grouping and transfer switch separation per [ELECTRICAL_CODE] (e.g., NEC Articles 700, 701, 702 — verify edition).
2. Motor-starting transient (kVA inrush) step-loading sequence for large chillers, elevators, or fire pumps.
3. Ambient site derating parameters (altitude, maximum ambient temperature) and fuel runtime storage criteria.
4. Explicit list of missing inputs required before final generator kW/kVA selection.
Do NOT invent final generator kW ratings or voltage-dip percentages.`
    },
    {
      id: "MEP-05",
      title: "Domestic Hot Water (DHW) Recirculation Design Framework",
      domain: "Structural & MEP",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "MEP Engineering",
      summary: "Structures DHW peak demand, plant sizing, loop heat-loss pump equations, and Legionella mitigation checklists.",
      template:
`Act as a Master Plumbing Engineer outlining a Domestic Hot Water (DHW) generation and recirculation loop design for a [BUILDING_TYPE_AND_STORIES] with [FIXTURE_SUMMARY].
Design parameters:
- Supply temperature & max allowable loop temperature drop: [TEMP_CRITERIA] (e.g., 140F storage, 120F distribution, 10F max drop)
- Governing plumbing code: [PLUMBING_CODE] (verify adopted edition)

Provide a Design Summary Report outline covering:
1. Peak hourly demand & water heater/boiler plant sizing methodology (Hunter's Curve / ASHRAE method placeholders).
2. Heat-loss calculation steps for piping loops and recirculation pump flow/head equations.
3. Thermostatic mixing valve, balancing valve, and Legionella mitigation checklist.
Leave all numeric pipe diameters and pump GPM/head outputs as [PE CALCULATION OUTPUT].`
    },
    {
      id: "MEP-06",
      title: "Commissioning Functional Performance Test (FPT) Script",
      domain: "Structural & MEP",
      stage: "Closeout",
      governance: "Verify Professionally",
      source: "Commissioning (CxA)",
      summary: "Generates a tabular CxA Functional Performance Test checklist with instrumentation, staging checks, and safety trip verification.",
      template:
`Act as a Certified Commissioning Authority (CxA) drafting a Functional Performance Test (FPT) script for [EQUIPMENT_NAME] (e.g., VAV Air Handling Unit with energy recovery wheel and chilled water coil, or Chilled Water Plant).

Format as a tabular Commissioning Checklist (Step #, Test Mode / Simulated Condition, Verification Action, Expected System Response, Pass/Fail & Sign-Off) covering:
1. Pre-test prerequisites, safety clearances, and calibrated instrumentation list.
2. Normal sequence, economizer/reset, and part-load staging verification.
3. Failure modes & safety trips (smoke alarm shutdown, freezestat trip, power-fail restart, sensor override).
4. Trend logging verification period required for final acceptance.`
    },
    {
      id: "CAD-07",
      title: "Revit / Dynamo Python Node Script Generator",
      domain: "CAD & Automation",
      stage: "Construction Documents",
      governance: "Verify Professionally",
      source: "BIM Automation",
      summary: "Generates version-pinned, Transaction-wrapped, null-safe Python scripts for Dynamo nodes or pyRevit model automation.",
      template:
`Act as a Senior BIM Software Developer proficient in the Revit API and Python (Dynamo Python node / pyRevit) for [REVIT_VERSION] (e.g., Revit 2025/2026).

Task: [AUTOMATION_GOAL] (e.g., collect all unplaced rooms or audit fire-rating parameters across walls and export a summary).
Inputs: [INPUT_SIGNATURES] (e.g., IN[0] = list of views or elements, IN[1] = boolean run toggle)
Expected Output: [OUTPUT_SIGNATURE] (e.g., OUT = report list or modified ElementIds)

Strict constraints:
1. Wrap any model modifications inside a proper Revit Transaction (TransactionManager / Transaction).
2. Import only valid Autodesk.Revit.DB namespaces compatible with [REVIT_VERSION] (no deprecated API calls).
3. Handle null/empty inputs gracefully without unhandled exceptions.
4. Provide a 3-bullet logic breakdown before the commented Python code, and remind the user to test on a detached model copy first.`
    },
    {
      id: "CAD-08",
      title: "Rhino / Grasshopper Parametric Component Builder",
      domain: "CAD & Automation",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Computational Design",
      summary: "Builds RhinoCommon GhPython/C# Grasshopper components with explicit type hints and preserved DataTree branch structures.",
      template:
`Act as a Computational Designer proficient in Rhino [RHINO_VERSION] and RhinoCommon (GhPython / C# Grasshopper component).

Parametric Task: [PARAMETRIC_LOGIC] (e.g., subdivide a facade surface into panels and rotate louvers based on solar vector or attractor point distance).
Component Inputs & Type Hints: [INPUT_HINTS] (e.g., s: Surface, pt: Point3d, count: int)
Component Outputs: [OUTPUT_PARAMS] (e.g., geometries: list of Breps, angles: list of floats)

Constraints:
1. Respect input type hints and preserve Grasshopper DataTree / branch structure without unintended flattening.
2. Return clean RhinoCommon geometry objects with unit tolerance awareness.
3. Explain the geometric algorithm in 3 concise steps before outputting commented code.`
    },
    {
      id: "CAD-09",
      title: "ISO 19650 BIM Naming Convention & EIR QA Rules",
      domain: "CAD & Automation",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "BIM Management",
      summary: "Creates an ISO 19650 naming matrix and translates client EIR clauses into automated BIM model-checking rules.",
      template:
`Act as a BIM Information Manager specializing in ISO 19650 and BIM Execution Plans (BEP).
Project: [PROJECT_TYPE_AND_DISCIPLINES] (e.g., multi-story healthcare facility — Architecture, Structural, MEP, Civil).
Client EIR / Model Requirement excerpt:
"""
[EIR_REQUIREMENT_TEXT]
"""

Produce:
1. ISO 19650 File & Model Naming Convention Table (Field: Project, Originator, Volume/System, Level, Type, Role, Number; Code Length; Allowed Values) + 3 concrete filename examples.
2. Parameter QA Checklist (Parameter Name, Data Type, Target Category, Discipline Owner).
3. Plain-language Model Checking rule logic suitable for automated BIM QA tools (Solibri / Navisworks search sets).`
    }
  );
})();
