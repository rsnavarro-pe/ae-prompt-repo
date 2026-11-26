(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "CIV-01",
      title: "Civil Site Due Diligence & Constraints Matrix",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Organizes topography, floodplain, soils, utilities, and access into a risk matrix and early investigation plan.",
      template:
`Act as a Senior Civil Site Engineer (PE) preparing a Site Due Diligence Matrix for a [PROJECT_TYPE] on a [ACREAGE_OR_HECTARES] parcel in [MUNICIPALITY_AND_STATE].
Known site data:
- Topography & slopes: [TOPOGRAPHY_SUMMARY]
- Floodplain / wetlands / soils: [ENV_SOILS_SUMMARY]
- Existing utilities (water, sanitary, storm, power): [UTILITIES_SUMMARY]
- Access & frontage roads: [ACCESS_SUMMARY]

Produce:
1. Civil Constraints & Risk Matrix (Category, Observed Condition, Engineering Impact, Mitigation Strategy, Agency/Survey Verification Needed).
2. Recommended early-phase investigations (ALTA/NSPS survey, geotechnical borings, wetland delineation, hydrant flow test, traffic impact study).
3. Flag all unknown regulatory thresholds as [VERIFY WITH LOCAL AHJ].`
    },
    {
      id: "CIV-02",
      title: "Stormwater & Drainage Narrative Outline",
      domain: "Civil, Site & GIS",
      stage: "Schematic Design",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Structures a Preliminary Stormwater Management Report with H&H calculation placeholders and BMP O&M checklists.",
      template:
`Act as a Water Resources / Civil Engineer drafting the narrative structure for a Preliminary Stormwater Management Report.
Site parameters:
- Pre-development impervious area: [PRE_IMPERVIOUS]
- Post-development impervious area: [POST_IMPERVIOUS]
- Receiving waterbody / municipal outfall: [OUTFALL_DESCRIPTION]
- Proposed BMPs / LID controls: [PROPOSED_BMPS]
- Governing stormwater manual: [STORMWATER_MANUAL]

Draft a clean engineering report outline and narrative template covering:
1. Existing vs. Proposed Drainage Conditions & Subcatchment Overview.
2. Hydrology & Hydraulics (H&H) Methodology placeholders (design storms, curve numbers, time of concentration — leave numeric outputs as [CALCULATION OUTPUT]).
3. Water Quality & Peak Attenuation Strategy.
4. Operations & Maintenance (O&M) checklist for proposed BMPs.
Do NOT perform or fabricate runoff calculations.`
    },
    {
      id: "CIV-03",
      title: "Site Grading, Earthwork & ADA Accessibility QA Checklist",
      domain: "Civil, Site & GIS",
      stage: "Construction Documents",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Generates a pre-permit civil QA/QC table covering FFE drainage, accessible routes, earthwork tie-ins, and utility clearances.",
      template:
`Act as a Civil QA/QC Reviewer. Create a targeted Grading & Site Accessibility QA Checklist for a [PROJECT_TYPE] site plan prior to permit submittal.
Site features: [SITE_FEATURES] (e.g., surface parking, loading dock, retaining walls, pedestrian plaza, building entrances).

Organize the checklist into a table (Check ID, Verification Item, Typical Failure Mode, Sheet Reference Placeholder) covering:
1. Finished Floor Elevation (FFE) vs. adjacent grade and positive drainage away from foundations.
2. Accessible routes, curb ramps, cross-slopes, and detectable warnings (mark exact code limits as [VERIFY AGAINST PROWAG / ADA / LOCAL CODE]).
3. Earthwork balance, cut/fill tie-in to existing contours, and retaining wall drainage.
4. Utility vertical/horizontal clearance conflicts at grading low points.`
    },
    {
      id: "CIV-04",
      title: "GIS Spatial Analysis & Workflow Design Prompt",
      domain: "Civil, Site & GIS",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Designs a reproducible QGIS / ArcGIS Pro / GeoPandas spatial pipeline with CRS, schema, and topology QA checks.",
      template:
`Act as a GIS & Civil Spatial Analyst.
Objective: [GIS_OBJECTIVE] (e.g., multi-criteria site suitability, watershed delineation, parcel slope/aspect screening, utility corridor buffer analysis).
Available datasets: [DATASETS] (e.g., LiDAR DEM, parcel polygons, FEMA NFHL, SSURGO soils, municipal sewer lines).
Target platform: [GIS_PLATFORM] (e.g., QGIS, ArcGIS Pro, Python/GeoPandas).

Provide:
1. Step-by-step spatial processing pipeline (CRS/projection alignment, cleaning, geoprocessing tools, validation).
2. Recommended attribute schema and symbology hierarchy for an executive map layout.
3. Data quality & edge-case checks (topology gaps, vertical datum mismatches, scale accuracy limits).`
    },
    {
      id: "CIV-05",
      title: "Agency Permitting & Entitlement Roadmap",
      domain: "Civil, Site & GIS",
      stage: "Permitting",
      governance: "Verify Professionally",
      source: "Engineering Extension",
      summary: "Maps local, county, state, and federal civil permits, triggering conditions, required submittals, and critical-path risks.",
      template:
`Act as a Civil Project Manager preparing an Entitlement & Permitting Tracker for [PROJECT_NAME] in [JURISDICTION].
Project triggers: [PROJECT_TRIGGERS] (e.g., land disturbance > 1 acre, new curb cut on state DOT road, sanitary main extension, stream buffer encroachment).

Build a Permitting Roadmap Table with columns:
- Permit / Approval Name
- Reviewing Agency (Local / County / State / Federal)
- Triggering Condition
- Typical Required Technical Submittals
- Sequencing Dependencies & Lead-Time Placeholder [VERIFY AGENCY TIMELINE]

Include a short "Critical Path Risks" section highlighting approvals that commonly stall construction mobilization.`
    }
  );
})();
