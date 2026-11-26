# Architecture & Engineering Master Prompt Repository & Generator

A structured, AI-neutral, stage-by-stage prompt library, interactive web directory, and custom prompt generator for **Architecture, Visualization, Civil/Site & GIS, Structural, MEP, CAD Automation, and Pre-Construction / Estimating** practices.

## Repository Structure

| File / Folder | Purpose |
| :--- | :--- |
| [index.html](./index.html) | Interactive searchable prompt library & custom A&E Prompt Generator (open directly in any browser; zero build required) |
| [prompts/00-practice-context-and-guardrails.md](./prompts/00-practice-context-and-guardrails.md) | Reusable Practice Context Block (`CTX-01`), Prompt Formula, and Professional Liability Guardrails |
| [prompts/01-architecture-practice.md](./prompts/01-architecture-practice.md) | Architecture & Practice Workflows (Briefing, Site, Precedents, Design Narratives, Specs, RFPs, CA) |
| [prompts/02-visualization-rendering.md](./prompts/02-visualization-rendering.md) | Architectural Visualization & Rendering (Multi-Layer Image-to-Image, Floorplan-to-Render, Clay-to-Photo, Renovations, Model Input Adapter) |
| [prompts/03-civil-site-gis.md](./prompts/03-civil-site-gis.md) | Civil, Site & GIS Engineering (Site Feasibility, Stormwater/Drainage, Grading, Permitting, GIS) |
| [prompts/04-structural-mep-qaqc.md](./prompts/04-structural-mep-qaqc.md) | Structural & MEP Engineering (Basis of Design, Coordination, Clash/RFI Review, QA/QC Checklists) |
| [prompts/05-civil-research-field-admin.md](./prompts/05-civil-research-field-admin.md) | Civil Research, Field Operations & Contract Admin (Web-Grounded Code/Geotech Research, EIA, TIS, HASP, BoQ, Daily Field Reports, Method Statements, Closeout) |
| [prompts/06-cad-automation-scripting.md](./prompts/06-cad-automation-scripting.md) | CAD, Scripting & Drawing Automation (AutoLISP 3D & Layer Tables, Constrained Floor Plans, Revision PO Impact, Takeoff Exclusions, Cloud CAD/MCP) |
| [prompts/07-precon-estimating-commercial.md](./prompts/07-precon-estimating-commercial.md) | Pre-Construction, Estimating & Commercial (Scope Gap Scan, Product/Process Register, Parametric Confidence, Go/No-Go, Bid Leveling, Contracts, Cash Flow, 4-Tier Audit, VE Skeptic Panel, ITP) |
| [prompts/08-extended-practice-engineering.md](./prompts/08-extended-practice-engineering.md) | Extended Practice & Engineering (Biophilic/Net-Zero Concepts, Material Trade-Offs, Overdue RFI Letters, Trench Swell Formulas, Lab Materials Testing, WBS Schedules, Detention Hydrology, Structural Analysis Reports) |
| [prompts/09-mep-commissioning-bim.md](./prompts/09-mep-commissioning-bim.md) | MEP Engineering, Commissioning & BIM Scripting (HVAC SOO & Forensics, NEC 700 Generators, DHW Recirculation, CxA FPT Scripts, Revit/Dynamo Python, Grasshopper GhPython, ISO 19650 BIM QA) |
| [prompts/10-sustainability-landscape-ca.md](./prompts/10-sustainability-landscape-ca.md) | Sustainability, Landscape & Construction Admin (Green Certification Matrix, Embodied Carbon & Low-Carbon Concrete Specs, UHI Resilience, Native Planting & Rain Gardens, Submittal Reviews, CPM Delay Analysis, Punch Lists, Geotech Boring Logs) |
| [prompts/11-arch-drawings-visualizations.md](./prompts/11-arch-drawings-visualizations.md) | Architectural Floor Plans, Sections, Elevations & Cutaways (Space Programming/NTG, 2D/3D Floor Plans, Section-Perspectives, Orthographic Elevations, Exploded/Climate Diagrams, Twilight Cutaways) |
| [prompts/12-civil-transport-water-pavement.md](./prompts/12-civil-transport-water-pavement.md) | Civil Infrastructure (AASHTO Highway Geometry, NBIS Bridge Inspection, SWPPP/NPDES Erosion Control, Open-Channel Shear Lining, Hazen-Williams Water Distribution, AASHTO Pavement Design) |

## Professional Liability Guardrails

Every prompt in this repository is tagged with a governance tier:

- **Safe to Accelerate**: Language-heavy, synthesis, structuring, and administrative tasks (brief structuring, narratives, meeting minutes, fee proposals, visual mood exploration, checklist drafting).
- **Verify Professionally**: Technical drafts that accelerate documentation but **must** be verified by a licensed Architect or Professional Engineer (PE) before issue (code summaries, permitting matrices, Basis of Design narratives, RFI drafts, drainage/structural framing concepts, estimating/commercial audits).
- **Never Delegate to AI**: Final building code compliance, fire & life safety determinations, stamped structural calculations, geotechnical bearing recommendations, hydraulic/hydrologic modeling sign-off, and accessibility compliance.

## Using the Interactive App

Open `index.html` directly in your browser (or visit the deployed static site) to:
- **Prompt Library**: Filter all 92 prompts by **Domain**, **Project Stage**, **Governance Tier**, or **Search Keyword**, fill in `[PLACEHOLDER]` variables live, copy with one click, or export filtered sets as Markdown.
- **Prompt Generator**: Load discipline presets or compose custom AI-neutral prompts with live variable replacement, toggleable PE/RA guardrails, copy, `.md` download, and browser library persistence (`localStorage`).
