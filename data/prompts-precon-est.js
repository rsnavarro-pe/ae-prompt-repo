(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "EST-01",
      title: "Initial Scope Extraction & Gap Scan",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Pre-Construction Workflow",
      summary: "Compares a draft estimate against scope, specs, and addenda to flag missing, duplicated, or ambiguous items with exact clause citations.",
      template:
`Act as an AI pre-construction document analyst.

Inputs:
- Project Scope Narrative & Drawing Notes: [SCOPE_AND_DRAWING_NOTES]
- Project Specifications & Addenda: [SPECS_AND_ADDENDA]
- Draft Estimate / Takeoff Line Items: [DRAFT_ESTIMATE_LINES]

Instructions:
1. Compare the attached draft estimate against the written scope, specifications, and addenda.
2. Flag any required physical work, site protection, disposal, temporary works, testing, or commissioning that is missing, duplicated, or ambiguous in the estimate.
3. For each flag, identify the exact source document, clause, or sheet number.
4. If a piece of scope is unknown or unspecified, mark it as "UNKNOWN" rather than inferring standard trade practice.

Output Format (Markdown Table):
| Item # | Source Document & Clause | Potential Gap / Ambiguity | Impacted Trade | Status (Missing / Duplicate / Unclear) | Action Required |`
    },
    {
      id: "EST-02",
      title: "Tender Requirements Register (Product vs. Process)",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Pre-Construction Workflow",
      summary: "Extracts mandatory tender obligations into a structured register separating physical Product requirements from execution Process rules.",
      template:
`Act as a document controller and pre-construction analyst compiling a comprehensive Requirements Register from the uploaded tender package: [TENDER_PACKAGE_REF].

Instructions:
1. Methodically extract every mandatory requirement affecting cost, schedule, or compliance.
2. Classify each requirement into one of two categories:
   - Product Requirement: Physical elements to be constructed or supplied (materials, brands, tolerances, finishes).
   - Process Requirement: Rules on execution (testing, inspections, working hours, progress programs, licensed engineer sign-offs, warranties).
3. Do not summarize loosely; record the specific obligation and exact clause/drawing reference.

Output Format (Markdown Table):
| Req ID | Category (Product / Process) | Document & Clause Ref | Verbatim Requirement Summary | Commercial / Pricing Impact | Assigned Trade / Owner |`
    },
    {
      id: "EST-03",
      title: "Clarification & Tender RFI Register Generator",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Pre-Construction Workflow",
      summary: "Cross-references tender drawings, specs, and scope to draft objective pre-bid RFIs with commercial risk statements.",
      template:
`Using the compiled Requirements Register ([REQUIREMENTS_REGISTER_REF]) and tender documents ([TENDER_DOCS_REF]):

Instructions:
1. Cross-reference requirements across drawings, specifications, and scope narrative.
2. Identify direct contradictions, unstated specifications (e.g., omitted concrete strength, unspecified conduit routing), or ambiguous wording.
3. Formulate an objective, concise draft Request for Information (RFI) for each genuine conflict, explaining the exact contradiction and commercial risk if unresolved before bid close.

Output Format (Markdown Table):
| RFI # | Conflicting Documents & References | Specific Discrepancy / Ambiguity | Proposed Clarification Question | Commercial Risk if Unresolved |`
    },
    {
      id: "EST-04",
      title: "Conceptual / Parametric Cost Estimate with Confidence Scoring",
      domain: "Pre-Con & Estimating",
      stage: "Pre-Design",
      governance: "Verify Professionally",
      source: "Pre-Construction Workflow",
      summary: "Matches major trades to historical unit rates with min-max cost ranges and High-to-Very-Low confidence scoring.",
      template:
`Act as a pre-construction cost analyst preparing an indicative parametric estimate strictly from the provided scope and historical cost benchmarks.

Inputs:
- Project Tender Scope / BOQ Summary: [TENDER_SCOPE_SUMMARY]
- Historical Cost Library & Benchmark Rates: [HISTORICAL_RATES_REF]

Instructions:
1. Break down the project into major trades (Earthworks, Substructures, Structure, Facades, Services, Finishes, External Works).
2. Match each activity and quantity to the closest historical unit rate. If no direct match exists, explicitly state the assumption and provide a benchmark range.
3. Assign a Confidence Rating (High / Medium / Low / Very Low) based on historical match quality and scope quantification clarity.

Output Format (Markdown Table):
| Trade / Activity | Indicative Quantity | Unit | Benchmark Unit Rate | Cost Range (Min - Max) | Confidence Rating | Benchmark Source / Rationale |`
    },
    {
      id: "EST-05",
      title: "Bid Go / No-Go Decision Evaluation Scorecard",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Safe to Accelerate",
      source: "Pre-Construction Workflow",
      summary: "Scores a tender across Strength of Proposition and Project Attractiveness to produce a clear Bid / Do Not Bid recommendation.",
      template:
`Evaluate whether our organization should commit resources to bid on this tender.

Inputs:
- Project Summary & Value Range: [CONCEPTUAL_ESTIMATE_SUMMARY]
- Tender Timeline, Contract Type & Liquidated Damages: [CONTRACT_EXTRACT]
- Company Strategy, Win/Loss History & Current Capacity: [BUSINESS_PROFILE]

Evaluate across two axes:
1. Strength of Proposition: Technical capability match, historical win/loss record for this project type/client/size band, market competition.
2. Project Attractiveness: Revenue/margin alignment, labor & equipment capacity impact, commercial contract risk profile (uncapped damages, payment terms).

Output Format:
- Scorecard Table (Criteria, Project Metric, Company Position, Score 1–5).
- Clear Recommendation: "Bid" or "Do Not Bid".
- Top 3 Strategic Arguments supporting the recommendation.`
    },
    {
      id: "EST-06",
      title: "Assembly-Based Takeoff Configurator",
      domain: "Pre-Con & Estimating",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Pre-Construction Workflow",
      summary: "Converts drawing schedules into takeoff assembly recipes (primary counted unit + derived labor, material, plant, and sanity check ratios).",
      template:
`Act as an estimating assembly builder. Do NOT guess or measure drawing quantities. Adapt our standard activity templates into project-specific assembly recipes based on drawing schedules.

Inputs:
- Project Equipment / Fixture / Structural Schedule: [DRAWING_SCHEDULE_EXTRACT]
- Standard Activity Assemblies & Productivity Rates: [STANDARD_ASSEMBLIES_REF]

Instructions:
1. Extract each distinct scheduled element type (e.g., Footing Types F1–F3, Fixture Types B1–C1).
2. Configure an assembly recipe detailing the primary counted unit and derived secondary resources: Labor (trade hours/unit), Base Materials (+ waste factor), Plant & Equipment, Consumables/fixings.
3. State the exact primary unit the estimator must count in takeoff software and include a Sanity Check Metric (e.g., m3 concrete per m2 footprint).`
    },
    {
      id: "EST-07",
      title: "Subcontractor Bid Leveling & Normalization Matrix",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Pre-Construction Workflow",
      summary: "Normalizes competing trade quotes apples-to-apples against baseline scope with plug allowances for excluded mandatory items.",
      template:
`Act as a commercial construction estimator performing subcontractor bid leveling to normalize competing trade quotes against our baseline scope.

Inputs:
- Trade Package Scope & Deliverables Checklist: [TRADE_SCOPE_CHECKLIST]
- Competing Subcontractor Quotes: [SUBCONTRACTOR_QUOTES]
- Baseline Trade Rates for Plug Allowances: [BASELINE_RATES]

Instructions:
1. Extract base price, validity, payment terms, and lead times for each bidder.
2. Audit each quote line-by-line against the baseline scope (Included / Excluded / Unclear).
3. Apply an estimated plug allowance from baseline rates or complying quote averages for every mandatory exclusion, then compute the Normalized Total Cost.

Output Format:
- Comparison Matrix (Scope Item, Baseline Requirement, Bidder A, Bidder B, Bidder C, Plug Cost Basis).
- Commercial Assessment: Lowest normalized compliant bidder and key qualifications/risks per quote.`
    }
  );
})();
