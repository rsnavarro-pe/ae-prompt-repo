# Architecture & Engineering Master Prompt Repository

A structured, stage-by-stage prompt library and interactive web directory for **Architecture, Visualization, Civil/Site & GIS, Structural, and MEP Engineering** practices.

## Reference Frameworks

This repository synthesizes and extends six core industry references:

1. **ArchiGPT (`archigpt.ai/my-renders`)** — Multi-layer visual & image-to-image prompt architecture (Source Base → Material & Surface Textures → Lighting & Atmosphere → Context & Entourage → Camera & Toolkit Modifiers).
2. **Prompt Architects (`prompt-architects.com/blog/207-chatgpt-for-architects-a-practical-workflow`)** — Chronological project-stage workflows, reusable Practice Context Blocks, brief-interrogation templates, design-move-to-narrative translators, and strict liability boundaries.
3. **Architizer (`architizer.com/blog/practice/tools/chat-gpt-for-architects-in-practice/`)** — Prompt engineering formulas (`Role + Context + Task + Constraints + Output Format`), feasibility & precedent workflows, floorplan-to-render pipelines, and everyday studio operations.
4. **AI for Work (`aiforwork.co/role/civil-engineer`)** — Role-specific civil engineering deliverables including Environmental Impact Assessments (EIA), Traffic Impact Studies (TIS), Health & Safety Plans (HASP), Bills of Quantities (BoQ), and As-Built closeout logs.
5. **Profession Prompts (`professionprompts.com/prompts/best-perplexity-prompts-for-civil-engineers`)** — Web-grounded research prompts with mandatory code/agency citations, geotechnical soil stabilization comparisons, and infrastructure market intelligence sweeps.
6. **The C Engineer (`thecengineer.com/2026/04/chatgpt-for-civil-engineers-25-prompts.html`)** — Practical daily field observation reports, construction method statements, subcontractor variation/change-order correspondence, and client confidentiality hygiene.

## Repository Structure

| File / Folder | Purpose |
| :--- | :--- |
| [index.html](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/index.html) | Interactive searchable & filterable prompt repository (open directly in any browser; zero build required) |
| [00-practice-context-and-guardrails.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/00-practice-context-and-guardrails.md) | Reusable Practice Context Block, Prompt Formula, and Professional Liability Guardrails |
| [01-architecture-practice.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/01-architecture-practice.md) | Architecture & Practice Workflows (Briefing, Site, Precedents, Design Narratives, Specs, RFPs, CA) |
| [02-visualization-rendering.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/02-visualization-rendering.md) | Architectural Visualization & Rendering (Multi-Layer Image-to-Image, Floorplan-to-Render, Clay-to-Photo, Renovations) |
| [03-civil-site-gis.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/03-civil-site-gis.md) | Civil, Site & GIS Engineering (Site Feasibility, Stormwater/Drainage, Grading, Permitting, GIS) |
| [04-structural-mep-qaqc.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/04-structural-mep-qaqc.md) | Structural & MEP Engineering (Basis of Design, Coordination, Clash/RFI Review, QA/QC Checklists) |
| [05-civil-research-field-admin.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/05-civil-research-field-admin.md) | Civil Research, Field Operations & Contract Admin (Web-Grounded Code/Geotech Research, EIA, TIS, HASP, BoQ, Daily Field Reports, Method Statements, Closeout) |
| [06-cad-automation-scripting.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/06-cad-automation-scripting.md) | CAD, Scripting & Drawing Automation (AutoLISP 3D & Layer Tables, Constrained Floor Plans, Revision PO Impact, Takeoff Exclusions, Cloud CAD/MCP) |
| [07-precon-estimating-commercial.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/07-precon-estimating-commercial.md) | Pre-Construction, Estimating & Commercial (Scope Gap Scan, Product/Process Register, Parametric Confidence, Go/No-Go, Bid Leveling, Contracts, Cash Flow, 4-Tier Audit, VE Skeptic Panel, ITP) |
| [08-extended-practice-engineering.md](file:///Users/mavicron/Data%20and%20GIS/OpenPDFStudio/ae-prompt-repo/prompts/08-extended-practice-engineering.md) | Extended Practice & Engineering (Biophilic/Net-Zero Concepts, Material Trade-Offs, Overdue RFI Letters, Trench Swell Formulas, Lab Materials Testing, WBS Schedules, Detention Hydrology, Structural Analysis Reports) |

## Professional Liability Guardrails

Every prompt in this repository is tagged with a governance tier:

- **Safe to Accelerate**: Language-heavy, synthesis, structuring, and administrative tasks (brief structuring, narratives, meeting minutes, fee proposals, visual mood exploration, checklist drafting).
- **Verify Professionally**: Technical drafts that accelerate documentation but **must** be verified by a licensed Architect or Professional Engineer (PE) before issue (code summaries, permitting matrices, Basis of Design narratives, RFI drafts, drainage/structural framing concepts).
- **Never Delegate to AI**: Final building code compliance, fire & life safety determinations, stamped structural calculations, geotechnical bearing recommendations, hydraulic/hydrologic modeling sign-off, and accessibility compliance.

## Using the Interactive App

Open `index.html` directly in your browser to:
- Filter prompts by **Domain**, **Project Stage**, **Governance Tier**, or **Search Keyword**.
- Fill in `[PLACEHOLDER]` variables live before copying.
- Copy any rendered prompt with one click or export your filtered set as Markdown.
