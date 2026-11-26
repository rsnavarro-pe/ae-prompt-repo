(function () {
  window.AE_PROMPT_DATA = window.AE_PROMPT_DATA || [];
  window.AE_PROMPT_DATA.push(
    {
      id: "COM-01",
      title: "Contract Review & Departures Register",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Commercial & Contracts Workflow",
      summary: "Audits proposed contract special conditions against corporate risk thresholds and drafts departure/fallback redline wording.",
      template:
`Act as a contracts administrator reviewing the client's proposed contract against our corporate contracting standards.

Inputs:
- Client Proposed Contract / Special Conditions: [CLIENT_CONTRACT_TEXT]
- Corporate Standard Terms & Fallback Positions: [STANDARD_CONTRACT_POSITIONS]

Instructions:
1. Audit high-risk commercial clauses: Liquidated damages (daily rate, cap, relief events), consequential loss & aggregate liability caps, latent site conditions & weather risk, payment terms, retainage/security, and dispute resolution.
2. For every clause exceeding corporate risk thresholds, draft our departure position and fallback compromise wording.

Output Format (Markdown Table):
| Clause Ref | Clause Topic | Client Position | Company Standard Position | Risk Severity | Proposed Departure / Redline Wording | Commercial Justification |`
    },
    {
      id: "COM-02",
      title: "Project Cash Flow & Maximum Deficit Forecast",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Commercial & Contracts Workflow",
      summary: "Time-phases direct/indirect costs against client and supplier payment terms to identify peak cash deficit and working capital needs.",
      template:
`Act as a construction financial analyst modeling the project cash flow curve to identify working capital requirements.

Inputs:
- Priced WBS & Resource Split (Labor, Plant, Materials, Subcontracts): [PRICED_WBS_DATA]
- Target Construction Program / Milestone Dates: [PROGRAM_SCHEDULE]
- Client Payment Terms & Supplier/Subcontractor Terms: [PAYMENT_TERMS]

Instructions:
1. Time-phase direct and indirect costs across the construction program.
2. Model cash outflows by disbursement cycle (weekly labor, 30-day EOM subcontracts, upfront material deposits) and inflows by monthly progress claims minus retainage.
3. Calculate cumulative cash position and identify Maximum Peak Cash Deficit and the week it occurs.

Output Format:
- Monthly Cash Flow Table (Cash In, Cash Out, Net Monthly, Cumulative Balance).
- Key Metrics: Peak Cash Deficit, Weeks in Deficit, Retainage Held at Completion.
- Recommendations to optimize billing schedule or payment terms.`
    },
    {
      id: "COM-03",
      title: "Protective Letter of Offer (Inclusions, Exclusions & Clarifications)",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Commercial & Contracts Workflow",
      summary: "Drafts formal tender offer schedules separating priced documents, inclusions, exclusions, and open-RFI qualified assumptions.",
      template:
`Draft the "Inclusions, Exclusions, and Clarifications" section of our tender Letter of Offer in concise, commercial/legal English with zero filler.

Inputs:
- Project Bid Pricing Schedule: [BID_PRICING_SCHEDULE]
- Unresolved Items from Clarification / RFI Register: [OPEN_RFIS]
- Baseline Trade Exclusions & Departures: [BASELINE_EXCLUSIONS]

Structure into four formal schedules:
1. Document Schedule (exact plans, specifications, and addenda priced).
2. Stated Scope Inclusions.
3. Explicit Exclusions (protecting against unpriced scope gaps, ambiguities, and abnormal site conditions).
4. Commercial Clarifications & Basis of Pricing (explicitly converting unanswered RFIs into qualified assumptions).`
    },
    {
      id: "COM-04",
      title: "4-Tier Pre-Submission Estimate Reconciliation Audit",
      domain: "Pre-Con & Estimating",
      stage: "Business Development",
      governance: "Verify Professionally",
      source: "Commercial & Contracts Workflow",
      summary: "Runs a brutally honest 4-tier audit across scope coverage, double-counts, arithmetic/rate outliers, and LD schedule exposure.",
      template:
`Act as a rigorous construction auditor conducting a brutally honest pre-submission review of our estimate. Do not offer flattering remarks; focus strictly on catching under-quoted items and scope gaps before bid close.

Inputs:
- Master Requirements Register: [REQUIREMENTS_REGISTER]
- Draft Estimate Lines & Cost Buildups: [DRAFT_ESTIMATE]
- Draft Letter of Offer (Exclusions & Qualifications): [LETTER_OF_OFFER]
- Construction Program & Contract Special Conditions: [PROGRAM_AND_CONTRACT]

Execute 4 audit checks:
1. Scope Coverage Audit: Every requirement must be either priced in the estimate OR explicitly excluded in the Letter of Offer; flag anything else as "CRITICAL SCOPE GAP".
2. Double-Count Review: Flag items priced twice across trades (e.g., blinding concrete, disposal, scaffolding).
3. Arithmetic & Rate Outlier Check: Verify qty x rate extensions, trade totals, markups, and flag rates >20% off benchmark.
4. Program vs. Contract Alignment: Check prelim durations, weather float, and weekly Liquidated Damages exposure.

Output Format: Executive Verdict (Pass/Fail + issue count) followed by Sections 1–4.`
    },
    {
      id: "COM-05",
      title: "Value Engineering Skeptic Panel (3-Perspective Audit)",
      domain: "Pre-Con & Estimating",
      stage: "Design Development",
      governance: "Verify Professionally",
      source: "Value Engineering Workflow",
      summary: "Evaluates VE options through three critical lenses—Commercial Manager, Site Constructor, and Safety/Quality Manager.",
      template:
`Evaluate candidate Value Engineering (VE) options through an independent 3-perspective "Skeptic Panel" rather than generic brainstorming.

Inputs:
- Top 20% Cost Drivers from Estimate: [TOP_COST_DRIVERS]
- Proposed VE Options: [PROPOSED_VE_OPTIONS]
- Project Scope & Specifications: [PROJECT_SCOPE_SPECS]

Evaluate each VE option from three distinct lenses:
1. Commercial Manager: Gross savings vs. client approval friction, contract variations, and redesign fees.
2. Site Supervisor / Constructor: Physical buildability, craneage limits, site access, trade coordination, and weather sensitivity.
3. Safety & Quality Manager: Temporary works hazards, high-risk compliance, and long-term warranty/durability risks.

Output Format (Markdown Table):
| VE # | Proposed Change | Gross Direct Saving | Indirect / Prelim Impact | Net Benefit | Constructor Critique | Safety/Quality Critique | Panel Verdict (Approved / Rejected) |`
    },
    {
      id: "COM-06",
      title: "Trade-Specific Inspection & Test Plan (ITP) Generator",
      domain: "Pre-Con & Estimating",
      stage: "Construction Admin",
      governance: "Verify Professionally",
      source: "Quality Management Workflow",
      summary: "Generates a chronological, field-executable trade ITP with Hold/Witness points, acceptance criteria, and sign-off authorities.",
      template:
`Act as a construction quality manager generating a practical, field-ready Inspection and Test Plan (ITP) for trade package [TRADE_PACKAGE].

Inputs:
- Technical Specifications & Code Standards: [SPEC_AND_CODES]
- Trade Scope of Works: [TRADE_SCOPE]

Instructions:
1. Extract all mandatory quality checks, material tests, and Hold/Witness points.
2. Organize chronologically: Pre-Pour/Pre-Installation, Delivery/Material Verification, In-Process Execution, Post-Installation/Handover.
3. Keep checks concise and executable by site supervisors with explicit acceptance criteria, verifying document (e.g., cylinder break report, compaction certificate), and sign-off authority.

Output Format (Markdown Table):
| Item # | Process Stage | Activity / Inspection Task | Applicable Standard / Spec Clause | Acceptance Criteria | Inspection Level (Surveillance / Witness / Hold Point) | Verifying Document | Sign-Off Authority |`
    }
  );
})();
