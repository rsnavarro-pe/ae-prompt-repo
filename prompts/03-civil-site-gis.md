# 03 — Civil, Site & GIS Engineering

Extending the Practice & Feasibility workflow into **Civil Engineering, Stormwater/Drainage, Site Grading, GIS Spatial Analysis, and Permitting**.

---

## CIV-01: Civil Site Due Diligence & Constraints Matrix
- **Stage:** Pre-Design / Feasibility | **Governance:** Verify Professionally | **Source:** Engineering Extension

```text
Act as a Senior Civil Site Engineer (PE) preparing a Site Due Diligence Matrix for a [PROJECT_TYPE] on a [ACREAGE_OR_HECTARES] parcel in [MUNICIPALITY_AND_STATE].
Known site data:
- Topography & slopes: [TOPOGRAPHY_SUMMARY]
- Floodplain / wetlands / soils: [ENV_SOILS_SUMMARY]
- Existing utilities (water, sanitary, storm, power): [UTILITIES_SUMMARY]
- Access & frontage roads: [ACCESS_SUMMARY]

Produce:
1. Civil Constraints & Risk Matrix (Category, Observed Condition, Engineering Impact, Mitigation Strategy, Agency/Survey Verification Needed).
2. Recommended early-phase investigations (ALTA/NSPS survey, geotechnical borings, wetland delineation, hydrant flow test, traffic impact study).
3. Flag all unknown regulatory thresholds as [VERIFY WITH LOCAL AHJ].
```

---

## CIV-02: Stormwater & Drainage Narrative Outline
- **Stage:** Schematic / Design Development | **Governance:** Verify Professionally | **Source:** Engineering Extension

```text
Act as a Water Resources / Civil Engineer drafting the narrative structure for a Preliminary Stormwater Management Report.
Site parameters:
- Pre-development impervious area: [PRE_IMPERVIOUS]
- Post-development impervious area: [POST_IMPERVIOUS]
- Receiving waterbody / municipal outfall: [OUTFALL_DESCRIPTION]
- Proposed BMPs / LID controls: [PROPOSED_BMPS] (e.g., bioretention basins, permeable pavement, underground detention)
- Governing stormwater manual: [STORMWATER_MANUAL]

Draft a clean engineering report outline and narrative template covering:
1. Existing vs. Proposed Drainage Conditions & Subcatchment Overview.
2. Hydrology & Hydraulics (H&H) Methodology placeholders (design storms, curve numbers, time of concentration — leave numeric outputs as [CALCULATION OUTPUT]).
3. Water Quality & Peak Attenuation Strategy.
4. Operations & Maintenance (O&M) checklist for proposed BMPs.
Do NOT perform or fabricate runoff calculations.
```

---

## CIV-03: Site Grading, Earthwork & ADA Accessibility QA Checklist
- **Stage:** Construction Documents | **Governance:** Verify Professionally | **Source:** Engineering Extension

```text
Act as a Civil QA/QC Reviewer. Create a targeted Grading & Site Accessibility QA Checklist for a [PROJECT_TYPE] site plan prior to permit submittal.
Site features: [SITE_FEATURES] (e.g., surface parking, loading dock, retaining walls, pedestrian plaza, building entrances).

Organize the checklist into a table (Check ID, Verification Item, Typical Failure Mode, Sheet Reference Placeholder) covering:
1. Finished Floor Elevation (FFE) vs. adjacent grade and positive drainage away from foundations.
2. Accessible routes, curb ramps, cross-slopes, and detectable warnings (mark exact code limits as [VERIFY AGAINST PROWAG / ADA / LOCAL CODE]).
3. Earthwork balance, cut/fill tie-in to existing contours, and retaining wall drainage.
4. Utility vertical/horizontal clearance conflicts at grading low points.
```

---

## CIV-04: GIS Spatial Analysis & Workflow Design Prompt
- **Stage:** Site Analysis / Masterplanning | **Governance:** Verify Professionally | **Source:** Engineering Extension

```text
Act as a GIS & Civil Spatial Analyst.
Objective: [GIS_OBJECTIVE] (e.g., multi-criteria site suitability, watershed delineation, parcel slope/aspect screening, utility corridor buffer analysis).
Available datasets: [DATASETS] (e.g., LiDAR DEM, parcel polygons, FEMA NFHL, SSURGO soils, municipal sewer lines).
Target platform: [GIS_PLATFORM] (e.g., QGIS, ArcGIS Pro, Python/GeoPandas).

Provide:
1. Step-by-step spatial processing pipeline (CRS/projection alignment, cleaning, geoprocessing tools, validation).
2. Recommended attribute schema and symbology hierarchy for an executive map layout.
3. Data quality & edge-case checks (topology gaps, vertical datum mismatches, scale accuracy limits).
```

---

## CIV-05: Agency Permitting & Entitlement Roadmap
- **Stage:** Permitting / Approvals | **Governance:** Verify Professionally | **Source:** Engineering Extension

```text
Act as a Civil Project Manager preparing an Entitlement & Permitting Tracker for [PROJECT_NAME] in [JURISDICTION].
Project triggers: [PROJECT_TRIGGERS] (e.g., land disturbance > 1 acre, new curb cut on state DOT road, sanitary main extension, stream buffer encroachment).

Build a Permitting Roadmap Table with columns:
- Permit / Approval Name
- Reviewing Agency (Local / County / State / Federal)
- Triggering Condition
- Typical Required Technical Submittals
- Sequencing Dependencies & Lead-Time Placeholder [VERIFY AGENCY TIMELINE]

Include a short "Critical Path Risks" section highlighting approvals that commonly stall construction mobilization.
```
