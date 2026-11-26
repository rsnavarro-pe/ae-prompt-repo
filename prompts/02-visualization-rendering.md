# 02 — Architectural Visualization & Rendering

AI-neutral multi-layer visualization prompts compatible with any image-to-image or multimodal AI rendering tool. Reference patterns adapted from architectural visualization workflows.

---

## Multi-Layer Visual Prompt Formula

```text
[INPUT BASE / PRESERVATION RULE] + [ARCHITECTURAL STYLE & MASSING] + [MATERIAL & SURFACE TEXTURES] + [LIGHTING & ATMOSPHERE] + [CONTEXT, LANDSCAPE & ENTOURAGE] + [CAMERA, LENS & RENDER STYLE]
```

## Model Input Adapter Cheat Sheet (Optional Wrapper)

All prompts below are **AI-neutral**—use the same prompt text across tools and adjust only the input wrapper:

| Tool Category | How to Feed the Neutral Prompt |
| :--- | :--- |
| **Conversational / Multimodal Image Editors** | Paste the prompt verbatim alongside your sketch, floorplan, or photo; iterate with short follow-up edits. |
| **Parameter-Driven Image Generators** | Paste the core description and optionally append aspect-ratio or exclusion flags (e.g., `--ar 16:9 --no warped verticals, oversaturation`). |
| **ControlNet / BIM Plugin Renderers** | Paste the core description and lock geometry using the tool's Depth/Lineart weight or Geometry Retention slider. |

---

## VIZ-01: Sketch / Clay Viewport to Photorealistic Exterior
- **Stage:** Concept / Schematic Design | **Governance:** Safe to Accelerate | **Source:** Visualization Workflow

```text
Transform this [INPUT_TYPE_SKETCH_OR_CLAY_MODEL] into a photorealistic architectural exterior photograph while strictly preserving the exact massing, roofline, window proportions, and camera perspective.

Materials & surfaces:
- Primary facade: [PRIMARY_MATERIAL] (e.g., honed travertine limestone with subtle horizontal coursing)
- Secondary accent: [SECONDARY_MATERIAL] (e.g., warm vertical cedar slats and dark bronze anodized aluminum mullions)
- Glazing: Low-iron architectural glass with realistic sky reflections and subtle interior depth

Lighting & atmosphere: [LIGHTING_CONDITION] (e.g., late afternoon golden hour, soft raking sunlight casting crisp architectural shadows, warm 2700K interior glow).
Context & entourage: [LANDSCAPE_AND_CONTEXT] (e.g., native drought-tolerant planting, textured concrete paving, two blurred pedestrians for scale).
Camera: Eye-level 24mm tilt-shift architectural lens, vertical lines strictly parallel, editorial architectural photography, high material realism, zero oversaturation.
```

---

## VIZ-02: 2D Floorplan to Furnished Interior Perspective
- **Stage:** Schematic Design | **Governance:** Safe to Accelerate | **Source:** Architizer / Visualization Workflow

```text
Using the attached 2D floorplan as strict spatial reference, generate a photorealistic eye-level interior perspective looking from [VIEWPOINT_ORIGIN] toward [VIEWPOINT_TARGET].

Spatial fidelity: Preserve wall locations, door/window openings, ceiling height ([CEILING_HEIGHT]), and furniture layout shown in the plan.
Interior palette:
- Flooring: [FLOOR_MATERIAL]
- Walls & millwork: [WALL_MILLWORK_MATERIAL]
- Furnishings: [FURNITURE_STYLE]

Lighting: Natural daylight entering from [WINDOW_ORIENTATION] with soft bounce light, supplemented by recessed architectural cove lighting.
Camera: 28mm architectural interior lens, balanced exposure, clean editorial composition in the style of architectural monograph photography.
```

---

## VIZ-03: Material & Facade Optioneering Swapper
- **Stage:** Design Development | **Governance:** Safe to Accelerate | **Source:** Visualization Workflow

```text
Keep the exact building geometry, camera angle, sky, landscaping, and surrounding context unchanged from the base image.
Modify ONLY the facade material palette to test Option [OPTION_LABEL]:
- Replace primary cladding with: [NEW_PRIMARY_CLADDING]
- Replace soffits and trim with: [NEW_ACCENT_MATERIAL]
- Adjust window framing to: [NEW_MULLION_FINISH]

Maintain consistent daylight direction, shadow softness, and photorealistic surface imperfections (joints, reveals, weathering).
```

---

## VIZ-04: Existing Building Renovation / Adaptive Reuse Study
- **Stage:** Pre-Design / Concept | **Governance:** Safe to Accelerate | **Source:** Visualization Workflow

```text
Use the uploaded site photograph of an existing [EXISTING_BUILDING_TYPE] as the fixed structural base.
Propose a contemporary adaptive reuse renovation that retains the existing [ELEMENTS_TO_RETAIN] while introducing:
- New storefront/glazing intervention: [GLAZING_INTERVENTION]
- New entry canopy or addition: [ADDITION_DESCRIPTION]
- Streetscape upgrade: [STREETSCAPE_UPGRADE]

Lighting: Crisp overcast daylight for neutral material evaluation. Maintain realistic neighboring buildings, street grade, and pedestrian scale.
```

---

## VIZ-05: Aerial Site Masterplan & Context Visualization
- **Stage:** Masterplanning / Entitlement | **Governance:** Safe to Accelerate | **Source:** Visualization Workflow / Architizer

```text
Convert this CAD site plan / massing model into a realistic drone-elevation architectural photograph from [ALTITUDE_AND_ANGLE] (e.g., 120m elevation, 35-degree oblique angle).

Site features:
- Proposed buildings: [PROPOSED_MASSING_MATERIALS]
- Landscape & stormwater: [LANDSCAPE_AND_BIOSWALES]
- Circulation & parking: [ROADS_PATHS_PARKING]
- Surrounding urban/rural fabric: [SURROUNDING_CONTEXT]

Atmosphere: Clear morning light with light atmospheric depth on the horizon, crisp shadow definition showing building heights and open-space hierarchy. No cartoonish saturation; realistic asphalt, tree canopy variation, and pedestrian paths.
```

---

## VIZ-06: Render Critique & Post-Production Prompt Refiner
- **Stage:** Visualization QA | **Governance:** Safe to Accelerate | **Source:** Visualization Workflow / Architizer

```text
Act as an Architectural Visualization Art Director.
I want to improve an architectural render for [PROJECT_TYPE] targeting [AUDIENCE].
Current prompt used:
"""
[CURRENT_RENDER_PROMPT]
"""
Observed issues in output: [OBSERVED_ISSUES] (e.g., warped verticals, plastic concrete texture, overly dramatic sky, floating people).

Provide:
1. Root-cause diagnosis of why the prompt produced those artifacts.
2. A rewritten, tightly structured 6-layer prompt (Base Preservation, Form, Materials, Lighting, Context, Camera).
3. Specific negative constraints (what to exclude) to stabilize geometry and realism.
```
