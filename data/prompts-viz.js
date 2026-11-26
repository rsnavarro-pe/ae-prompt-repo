(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "VIZ-01",
      title: "Sketch / Clay Viewport to Photorealistic Exterior",
      domain: "Visualization & Rendering",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Multi-layer image-to-image prompt preserving exact 3D/sketch geometry while layering materials, lighting, context, and tilt-shift camera.",
      template:
`Transform this [INPUT_TYPE_SKETCH_OR_CLAY_MODEL] into a photorealistic architectural exterior photograph while strictly preserving the exact massing, roofline, window proportions, and camera perspective.

Materials & surfaces:
- Primary facade: [PRIMARY_MATERIAL] (e.g., honed travertine limestone with subtle horizontal coursing)
- Secondary accent: [SECONDARY_MATERIAL] (e.g., warm vertical cedar slats and dark bronze anodized aluminum mullions)
- Glazing: Low-iron architectural glass with realistic sky reflections and subtle interior depth

Lighting & atmosphere: [LIGHTING_CONDITION] (e.g., late afternoon golden hour, soft raking sunlight casting crisp architectural shadows, warm 2700K interior glow).
Context & entourage: [LANDSCAPE_AND_CONTEXT] (e.g., native drought-tolerant planting, textured concrete paving, two blurred pedestrians for scale).
Camera: Eye-level 24mm tilt-shift architectural lens, vertical lines strictly parallel, editorial architectural photography, high material realism, zero oversaturation.`
    },
    {
      id: "VIZ-02",
      title: "2D Floorplan to Furnished Interior Perspective",
      domain: "Visualization & Rendering",
      stage: "Schematic Design",
      governance: "Safe to Accelerate",
      source: "Architizer / Visualization Workflow",
      summary: "Generates an eye-level architectural interior render directly from a 2D floorplan while respecting spatial layout.",
      template:
`Using the attached 2D floorplan as strict spatial reference, generate a photorealistic eye-level interior perspective looking from [VIEWPOINT_ORIGIN] toward [VIEWPOINT_TARGET].

Spatial fidelity: Preserve wall locations, door/window openings, ceiling height ([CEILING_HEIGHT]), and furniture layout shown in the plan.
Interior palette:
- Flooring: [FLOOR_MATERIAL]
- Walls & millwork: [WALL_MILLWORK_MATERIAL]
- Furnishings: [FURNITURE_STYLE]

Lighting: Natural daylight entering from [WINDOW_ORIENTATION] with soft bounce light, supplemented by recessed architectural cove lighting.
Camera: 28mm architectural interior lens, balanced exposure, clean editorial composition in the style of architectural monograph photography.`
    },
    {
      id: "VIZ-03",
      title: "Material & Facade Optioneering Swapper",
      domain: "Visualization & Rendering",
      stage: "Design Development",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Swaps only cladding, trim, and mullion materials on an existing render to compare design options under identical lighting.",
      template:
`Keep the exact building geometry, camera angle, sky, landscaping, and surrounding context unchanged from the base image.
Modify ONLY the facade material palette to test Option [OPTION_LABEL]:
- Replace primary cladding with: [NEW_PRIMARY_CLADDING]
- Replace soffits and trim with: [NEW_ACCENT_MATERIAL]
- Adjust window framing to: [NEW_MULLION_FINISH]

Maintain consistent daylight direction, shadow softness, and photorealistic surface imperfections (joints, reveals, weathering).`
    },
    {
      id: "VIZ-04",
      title: "Existing Building Renovation / Adaptive Reuse Study",
      domain: "Visualization & Rendering",
      stage: "Pre-Design",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow",
      summary: "Uses an existing site photo as a fixed structural base to explore adaptive reuse glazing, canopy, and streetscape upgrades.",
      template:
`Use the uploaded site photograph of an existing [EXISTING_BUILDING_TYPE] as the fixed structural base.
Propose a contemporary adaptive reuse renovation that retains the existing [ELEMENTS_TO_RETAIN] while introducing:
- New storefront/glazing intervention: [GLAZING_INTERVENTION]
- New entry canopy or addition: [ADDITION_DESCRIPTION]
- Streetscape upgrade: [STREETSCAPE_UPGRADE]

Lighting: Crisp overcast daylight for neutral material evaluation. Maintain realistic neighboring buildings, street grade, and pedestrian scale.`
    },
    {
      id: "VIZ-05",
      title: "Aerial Site Masterplan & Context Visualization",
      domain: "Visualization & Rendering",
      stage: "Concept",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow / Architizer",
      summary: "Converts a CAD site plan or massing block into a realistic oblique drone photograph showing landscape and urban fabric.",
      template:
`Convert this CAD site plan / massing model into a realistic drone-elevation architectural photograph from [ALTITUDE_AND_ANGLE] (e.g., 120m elevation, 35-degree oblique angle).

Site features:
- Proposed buildings: [PROPOSED_MASSING_MATERIALS]
- Landscape & stormwater: [LANDSCAPE_AND_BIOSWALES]
- Circulation & parking: [ROADS_PATHS_PARKING]
- Surrounding urban/rural fabric: [SURROUNDING_CONTEXT]

Atmosphere: Clear morning light with light atmospheric depth on the horizon, crisp shadow definition showing building heights and open-space hierarchy. No cartoonish saturation; realistic asphalt, tree canopy variation, and pedestrian paths.`
    },
    {
      id: "VIZ-06",
      title: "Render Critique & Post-Production Prompt Refiner",
      domain: "Visualization & Rendering",
      stage: "Design Development",
      governance: "Safe to Accelerate",
      source: "Visualization Workflow / Architizer",
      summary: "Diagnoses visual artifacts in an AI render and rewrites the prompt into a tight 6-layer architectural structure.",
      template:
`Act as an Architectural Visualization Art Director.
I want to improve an architectural render for [PROJECT_TYPE] targeting [AUDIENCE].
Current prompt used:
"""
[CURRENT_RENDER_PROMPT]
"""
Observed issues in output: [OBSERVED_ISSUES] (e.g., warped verticals, plastic concrete texture, overly dramatic sky, floating people).

Provide:
1. Root-cause diagnosis of why the prompt produced those artifacts.
2. A rewritten, tightly structured 6-layer prompt (Base Preservation, Form, Materials, Lighting, Context, Camera).
3. Specific negative constraints (what to exclude) to stabilize geometry and realism.`
    }
  );
})();
