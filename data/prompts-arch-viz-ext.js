(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "ARCH-10",
      title: "Space Program, Adjacency Matrix & Net-to-Gross Analyzer",
      domain: "Architecture & Practice",
      stage: "Pre-Design",
      governance: "Safe to Accelerate",
      source: "Studio Practice",
      summary: "Builds a room-by-room area table, primary/secondary adjacency matrix, NTG efficiency factor, and bubble-diagram circulation logic.",
      template:
`Act as a Senior Architectural Programmer analyzing the space program for a [BUILDING_TYPOLOGY] totaling [TARGET_AREA] ([UNITS_SF_OR_SM]).
Client spatial requirements: [KEY_SPACES_AND_NOTES].

Produce:
1. Room-by-Room Area Allocation Table (Space Name, Quantity, Net Area per Unit, Subtotal Net Area, Daylight/Acoustic Priority).
2. Adjacency Matrix categorizing Primary (Direct), Secondary (Nearby), and Separated relationships.
3. Recommended Net-to-Gross (NTG) efficiency factor range for this typology (circulation, MEP shafts, wall thickness — mark code egress widths as [VERIFY LOCAL BUILDING CODE]).
4. Bubble diagram circulation logic separating public, staff/service, and private zones.`
    },
    {
      id: "VIZ-07",
      title: "2D Orthographic Minimalist Floor Plan Graphic",
      domain: "Visualization & Rendering",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Generates a flat top-down black-line orthographic floor plan with crisp wall poché, door swings, and minimalist furniture.",
      template:
`Generate a 2D architectural floor plan in strict top-down orthographic view of a [BUILDING_OR_UNIT_TYPE] (e.g., modern 2-bedroom apartment or single-floor villa).

Graphic & drafting style:
- Crisp black linework on a pure white background with clean wall thickness poché, door swings, and window symbols.
- Minimalist architectural furniture layout and clean room labels for [KEY_ROOMS].
- Thin precise technical line weights, architectural monograph presentation quality.
Strict constraint: Purely flat 2D orthographic view — no perspective distortion, no 3D shadows, no photorealistic textures.`
    },
    {
      id: "VIZ-08",
      title: "3D Cutaway Clay / Pastel Axonometric Floor Plan",
      domain: "Visualization & Rendering",
      stage: "Schematic Design",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Transforms a base floor plan into a clean 3D cutaway clay-model axonometric with soft zone accents and studio lighting.",
      template:
`Transform this [BASE_FLOOR_PLAN_INPUT] into a 3D cutaway axonometric top-down architectural floor plan of a [BUILDING_TYPE].

Visual & material language:
- Minimalist architectural clay model style with crisp white walls and [FLOOR_FINISH] (e.g., light oak wood flooring).
- Soft muted accent tones distinguishing functional zones ([ZONE_ACCENTS]).
- Clean overhead studio lighting with soft ambient occlusion shadows, minimalist contemporary furniture, architectural portfolio presentation aesthetic.
Preserve exact room proportions, wall locations, and door openings from the base plan.`
    },
    {
      id: "VIZ-09",
      title: "Architectural Section-Perspective & Technical Section",
      domain: "Visualization & Rendering",
      stage: "Schematic Design",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Creates either a hand-washed section-perspective or crisp CAD technical section preserving floor-to-floor structural geometry.",
      template:
`Create an architectural [SECTION_TYPE] (e.g., dramatic section-perspective OR crisp technical CAD section) of a [BUILDING_TYPOLOGY] showing vertical spatial flow across [LEVELS_AND_SPACES] (e.g., concrete foundation, ground-floor lobby, double-height reading atrium, upper mezzanines).

Graphic style: [GRAPHIC_STYLE] (e.g., hand-drafted ink linework with soft watercolor tonal washes and golden skylight beams, OR crisp black-and-white CAD linework with subtle gray concrete poché and wood/steel hatch patterns).
Preserve exact floor-to-floor heights and structural cut geometry from the base sketch/model. Clean architectural presentation board quality.`
    },
    {
      id: "VIZ-10",
      title: "Flat Orthographic Facade Elevation & Material Study",
      domain: "Visualization & Rendering",
      stage: "Design Development",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Generates a true straight-on orthographic facade elevation emphasizing cladding rhythm, glazing proportions, and cast shadows.",
      template:
`Create a flat orthographic straight-on architectural elevation drawing of a [BUILDING_TYPE] facade.

Facade materials & composition:
- Primary cladding: [PRIMARY_CLADDING] (e.g., vertical board-formed concrete and charred timber)
- Glazing & fenestration: [GLAZING_PATTERN] (e.g., floor-to-ceiling low-iron glass with dark bronze mullions)
- Graphic style: [ELEVATION_STYLE] (e.g., crisp geometric linework with subtle 45-degree cast shadows on pure white background, OR precise linework with soft watercolor tonal washes and faint structural grid lines).
Strict constraint: True flat orthographic elevation with zero perspective convergence.`
    },
    {
      id: "VIZ-11",
      title: "Exploded Axonometric Structural & Envelope Diagram",
      domain: "Visualization & Rendering",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Separates foundation, structural grid, and envelope/roof into clean floating isometric diagram layers for design presentations.",
      template:
`Create an architectural exploded axonometric diagram in clean isometric view of a [BUILDING_TYPOLOGY], separating building systems vertically into distinct floating layers:
- Bottom layer: [FOUNDATION_AND_SITE_LAYER] (e.g., concrete plinth, site grading, and interior landscape)
- Middle layer: [STRUCTURAL_LAYER] (e.g., exposed mass-timber glulam column and beam grid)
- Upper layer: [ENVELOPE_AND_ROOF_LAYER] (e.g., operable facade louvers and translucent canopy roof)

Graphic style: Minimalist white background, fine precise black technical lines, subtle muted color accents differentiating each system, clean architectural competition board diagram.`
    },
    {
      id: "VIZ-12",
      title: "Passive Climate & Environmental Strategy Diagram",
      domain: "Visualization & Rendering",
      stage: "Schematic Design",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Illustrates solar angles, cross-ventilation stack effect, and stormwater systems in a clean minimalist vector section diagram.",
      template:
`Create a clean architectural environmental strategy diagram in section-perspective of a [BUILDING_TYPOLOGY] illustrating passive thermal performance in a [CLIMATE_ZONE] climate.

Diagrammatic overlays:
- Solar & daylighting: Warm yellow/amber dashed rays showing [SOLAR_ANGLES] (e.g., high summer sun blocked by overhangs, low winter sun entering glazing).
- Natural ventilation: Clean blue curved airflow arrows showing cross-ventilation and stack effect through [VENTILATION_FEATURES] (e.g., operable louvers and solar chimney).
- Stormwater / landscape: Subtle green/teal indicators for rainwater harvesting or bioswales.
Graphic style: Crisp minimalist vector architectural diagram, uncluttered typography-free graphic clarity, competition presentation quality.`
    },
    {
      id: "VIZ-13",
      title: "Twilight Blue-Hour Axonometric Cutaway Visualization",
      domain: "Visualization & Rendering",
      stage: "Design Development",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Contrasts deep blue-hour twilight sky against warm 3000K interior illumination in a crisp 3D cutaway or physical studio model.",
      template:
`Generate a 3D architectural axonometric cutaway section visualization of a [BUILDING_TYPE] showing both the exterior facade and sliced interior rooms simultaneously.

Lighting & color contrast:
- Exterior atmosphere: Deep blue-hour twilight sky with subtle architectural up-lighting on [EXTERIOR_MATERIALS].
- Interior illumination: Warm 3000K recessed lighting and soft amber glow spilling from interior rooms across [INTERIOR_MATERIALS] and onto exterior walkways.
- Presentation style: [CUTAWAY_STYLE] (e.g., hyper-detailed photorealistic cutaway isolated on a clean neutral backdrop, OR precision physical laser-cut wood/cardboard studio model photography with macro depth of field).
Keep section cut planes crisp and strictly aligned with architectural geometry.`
    }
  );
})();
