# 06 — CAD, Scripting & Drawing Automation

AI-neutral prompts for **AutoLISP/CAD scripting, dimensionally constrained floor plan generation, drawing revision impact queries, automated takeoff filtering, and cloud CAD / MCP batch automation**.

---

## CAD-01: AutoLISP 3D Solid Parametric Geometry Script
- **Stage:** Design Development | **Governance:** Verify Professionally | **Source:** CAD Scripting Workflow

```text
Write an AutoCAD AutoLISP script to accurately generate a 3D solid [COMPONENT_NAME] (e.g., flange, baseplate, pipe fitting) with the following exact parameters:
- Outer diameter / envelope: [OUTER_DIMENSIONS] (e.g., 200 mm OD)
- Thickness / extrusion depth: [THICKNESS] (e.g., 20 mm thickness)
- Center bore / cutouts: [CENTER_BORE_OR_CUTOUTS] (e.g., 60 mm center bore)
- Bolt pattern / features: [BOLT_PATTERN] (e.g., eight bolts on a 150 mm PCD pitch circle diameter)

Set the viewport directly to 3D isometric with shaded visual style so it renders as a 3D solid immediately upon execution.
Include clear inline comments for every geometric operation and verify unit consistency before running in production CAD.
```

---

## CAD-02: AutoLISP Closed-Boundary Layer Length Calculator & Table
- **Stage:** Construction Documents | **Governance:** Verify Professionally | **Source:** CAD Scripting Workflow

```text
Write an AutoCAD AutoLISP script that prompts the user to select a closed boundary ([BOUNDARY_TYPE], e.g., closed rectangle or polyline) and calculates the total length of all [ENTITY_TYPES] (e.g., lines, polylines, arcs) contained within that boundary, grouped by layer.

Output inside the drawing:
- Insert a cleanly formatted AutoCAD Table displaying: Layer Name, Entity Count, and Total Length in [DRAWING_UNITS].
- Include a formatted header row, consistent text height, readable column widths, and a grand total row.
- Handle zero-length or locked-layer entities safely without crashing.
```

---

## CAD-03: Dimensionally Constrained Floor Plan Layout Generator
- **Stage:** Concept | **Governance:** Safe to Accelerate | **Source:** Generative Floor Plan Workflow

```text
Generate a [PROGRAM_SUMMARY] (e.g., 3-bedroom apartment or single-floor villa) floor plan strictly constrained within a [FOOTPRINT_DIMENSIONS] (e.g., 40 x 35 ft) rectangular boundary.

Layout requirements:
- Mandatory spaces: [MANDATORY_SPACES] (e.g., living/dining, kitchen, 3 bedrooms, 2 baths, utility)
- Circulation & adjacency rules: [ADJACENCY_RULES] (e.g., direct entry foyer, minimal hallway waste, bedrooms grouped away from entry)
- Dimensional accuracy: Maintain target footprint dimensions and realistic minimum room widths/door clearances.
- Optional 3D space visualization style: [RENDER_STYLE] (e.g., Scandinavian, minimalist, warm contemporary) from camera placements inside the main living zone.
```

---

## CAD-04: Engineering Drawing Revision Comparison & Commercial Impact
- **Stage:** Construction Admin | **Governance:** Verify Professionally | **Source:** Drawing Interpretation Workflow

```text
Act as an Engineering Document Analyst comparing two drawing revisions:
- Baseline Drawing: [REVISION_A_REF] (e.g., Revision A)
- Updated Drawing: [REVISION_B_REF] (e.g., Revision B)
- Associated Commercial Record: [PO_OR_CONTRACT_REF] (e.g., Purchase Order / Fabrication Spec)

Answer concisely:
1. What exact geometric, dimensional, material, or note changes occurred between [REVISION_A_REF] and [REVISION_B_REF] (e.g., plate thickness, hole diameters, tolerances, callouts)?
2. Does any change affect the associated purchase order, material grade, fabrication lead time, or unit price?
3. Present findings in a Markdown table (Change ID, Sheet/Zone, Old Value, New Value, Commercial / PO Impact, Verification Required).
Flag any illegible callout as [VERIFY ON ORIGINAL DRAWING].
```

---

## CAD-05: Civil & Earthworks Takeoff Exclusion & Refinement Rules
- **Stage:** Pre-Design | **Governance:** Verify Professionally | **Source:** Automated Takeoff Workflow

```text
Act as a Civil & Earthworks Quantity Takeoff Assistant reviewing the attached site drawing / takeoff layer set: [DRAWING_OR_LAYER_SET].

Apply the following strict inclusion and exclusion filters before generating the Bill of Quantities export:
- Exclude markups / zones: [EXCLUSION_MARKUPS] (e.g., "Do not measure anything in red", ignore revision clouds and future-phase hatch)
- Exclude specific civil elements: [EXCLUDED_CATEGORIES] (e.g., "Do not measure the curbs", exclude existing utilities to remain)
- Target measured categories: [TARGET_CATEGORIES] (e.g., asphalt paving SY, cut/fill earthwork CY, storm pipe LF by diameter)

Output a structured takeoff verification log listing included layers, explicitly excluded items, and any ambiguous symbols requiring human estimator confirmation.
```

---

## CAD-06: Cloud CAD & MCP Drawing Audit & Batch Automation
- **Stage:** Construction Documents | **Governance:** Safe to Accelerate | **Source:** CAD Cloud / MCP Workflow

```text
Execute the following natural-language CAD workspace / MCP automation request against project [PROJECT_NAME_OR_SHEET_SET]:

Task type: [AUTOMATION_TASK]
Examples of supported workflows:
- Drawing Audit & Block Inspection: "Check all drawings linked to [SHEET_SET_NAME] and report any insertions of block [BLOCK_NAME] that are outdated."
- File Sharing & Access Audit: "List all files shared with [CONTACT_A] and generate a view-only link for the same files for [CONTACT_B]."
- Scheduled BIM-to-CAD Sync: "Trigger an automation creating floor plans, sections, and elevations in DWG from [BIM_MODEL_REF], plus a scheduled weekend geometry refresh."
- Nightly QA & PDF Batch: "Print [SHEET_SET_NAME] to PDF nightly and run an automated drawing compare highlighting sheet differences."

Before modifying shared permissions or triggering batch jobs, output a dry-run confirmation summary of affected files, recipients, and schedule cadence.
```
