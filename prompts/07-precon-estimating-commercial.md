# 07 — Pre-Construction, Estimating, Commercial & Value Engineering

AI-neutral pre-construction, tender analysis, takeoff structuring, commercial risk, cash flow, reconciliation audit, value engineering, and ITP prompts.

## Core Operational Philosophy
- **AI as Data Transformation:** Never ask an AI to "estimate a job with zero mistakes." Use AI to transform raw project inputs (drawings, specs, quotes, registers) into structured, auditable outputs.
- **Separation of Context:** Explicitly separate **Project Context** (drawings, specs, addenda) from **Business Context** (historical cost libraries, productivity rates, corporate contract terms).
- **Progressive Elaboration & Auditing:** Break complex tenders into verifiable checkpoints (extract → register → normalize → audit) to prevent cascading errors and uncritical AI agreement.

---

## EST-01: Initial Scope Extraction & Gap Scan
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Pre-Construction Workflow

```text
Act as an AI pre-construction document analyst.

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
| Item # | Source Document & Clause | Potential Gap / Ambiguity | Impacted Trade | Status (Missing / Duplicate / Unclear) | Action Required |
```

---

## EST-02: Tender Requirements Register (Product vs. Process)
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Pre-Construction Workflow

```text
Act as a document controller and pre-construction analyst compiling a comprehensive Requirements Register from the uploaded tender package: [TENDER_PACKAGE_REF].

Instructions:
1. Methodically extract every mandatory requirement affecting cost, schedule, or compliance.
2. Classify each requirement into one of two categories:
   - Product Requirement: Physical elements to be constructed or supplied (materials, brands, tolerances, finishes).
   - Process Requirement: Rules on execution (testing, inspections, working hours, progress programs, licensed engineer sign-offs, warranties).
3. Do not summarize loosely; record the specific obligation and exact clause/drawing reference.

Output Format (Markdown Table):
| Req ID | Category (Product / Process) | Document & Clause Ref | Verbatim Requirement Summary | Commercial / Pricing Impact | Assigned Trade / Owner |
```

---

## EST-03: Clarification & Tender RFI Register Generator
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Pre-Construction Workflow

```text
Using the compiled Requirements Register ([REQUIREMENTS_REGISTER_REF]) and tender documents ([TENDER_DOCS_REF]):

Instructions:
1. Cross-reference requirements across drawings, specifications, and scope narrative.
2. Identify direct contradictions, unstated specifications (e.g., omitted concrete strength, unspecified conduit routing), or ambiguous wording.
3. Formulate an objective, concise draft Request for Information (RFI) for each genuine conflict, explaining the exact contradiction and commercial risk if unresolved before bid close.

Output Format (Markdown Table):
| RFI # | Conflicting Documents & References | Specific Discrepancy / Ambiguity | Proposed Clarification Question | Commercial Risk if Unresolved |
```

---

## EST-04: Conceptual / Parametric Cost Estimate with Confidence Scoring
- **Stage:** Pre-Design | **Governance:** Verify Professionally | **Source:** Pre-Construction Workflow

```text
Act as a pre-construction cost analyst preparing an indicative parametric estimate strictly from the provided scope and historical cost benchmarks.

Inputs:
- Project Tender Scope / BOQ Summary: [TENDER_SCOPE_SUMMARY]
- Historical Cost Library & Benchmark Rates: [HISTORICAL_RATES_REF]

Instructions:
1. Break down the project into major trades (Earthworks, Substructures, Structure, Facades, Services, Finishes, External Works).
2. Match each activity and quantity to the closest historical unit rate. If no direct match exists, explicitly state the assumption and provide a benchmark range.
3. Assign a Confidence Rating (High / Medium / Low / Very Low) based on historical match quality and scope quantification clarity.

Output Format (Markdown Table):
| Trade / Activity | Indicative Quantity | Unit | Benchmark Unit Rate | Cost Range (Min - Max) | Confidence Rating | Benchmark Source / Rationale |
```

---

## EST-05: Bid Go / No-Go Decision Evaluation Scorecard
- **Stage:** Business Development | **Governance:** Safe to Accelerate | **Source:** Pre-Construction Workflow

```text
Evaluate whether our organization should commit resources to bid on this tender.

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
- Top 3 Strategic Arguments supporting the recommendation.
```

---

## EST-06: Assembly-Based Takeoff Configurator
- **Stage:** Design Development | **Governance:** Verify Professionally | **Source:** Pre-Construction Workflow

```text
Act as an estimating assembly builder. Do NOT guess or measure drawing quantities. Adapt our standard activity templates into project-specific assembly recipes based on drawing schedules.

Inputs:
- Project Equipment / Fixture / Structural Schedule: [DRAWING_SCHEDULE_EXTRACT]
- Standard Activity Assemblies & Productivity Rates: [STANDARD_ASSEMBLIES_REF]

Instructions:
1. Extract each distinct scheduled element type (e.g., Footing Types F1–F3, Fixture Types B1–C1).
2. Configure an assembly recipe detailing the primary counted unit and derived secondary resources: Labor (trade hours/unit), Base Materials (+ waste factor), Plant & Equipment, Consumables/fixings.
3. State the exact primary unit the estimator must count in takeoff software and include a Sanity Check Metric (e.g., m3 concrete per m2 footprint).
```

---

## EST-07: Subcontractor Bid Leveling & Normalization Matrix
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Pre-Construction Workflow

```text
Act as a commercial construction estimator performing subcontractor bid leveling to normalize competing trade quotes against our baseline scope.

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
- Commercial Assessment: Lowest normalized compliant bidder and key qualifications/risks per quote.
```

---

## COM-01: Contract Review & Departures Register
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Commercial & Contracts Workflow

```text
Act as a contracts administrator reviewing the client's proposed contract against our corporate contracting standards.

Inputs:
- Client Proposed Contract / Special Conditions: [CLIENT_CONTRACT_TEXT]
- Corporate Standard Terms & Fallback Positions: [STANDARD_CONTRACT_POSITIONS]

Instructions:
1. Audit high-risk commercial clauses: Liquidated damages (daily rate, cap, relief events), consequential loss & aggregate liability caps, latent site conditions & weather risk, payment terms, retainage/security, and dispute resolution.
2. For every clause exceeding corporate risk thresholds, draft our departure position and fallback compromise wording.

Output Format (Markdown Table):
| Clause Ref | Clause Topic | Client Position | Company Standard Position | Risk Severity | Proposed Departure / Redline Wording | Commercial Justification |
```

---

## COM-02: Project Cash Flow & Maximum Deficit Forecast
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Commercial & Contracts Workflow

```text
Act as a construction financial analyst modeling the project cash flow curve to identify working capital requirements.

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
- Recommendations to optimize billing schedule or payment terms.
```

---

## COM-03: Protective Letter of Offer (Inclusions, Exclusions & Clarifications)
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Commercial & Contracts Workflow

```text
Draft the "Inclusions, Exclusions, and Clarifications" section of our tender Letter of Offer in concise, commercial/legal English with zero filler.

Inputs:
- Project Bid Pricing Schedule: [BID_PRICING_SCHEDULE]
- Unresolved Items from Clarification / RFI Register: [OPEN_RFIS]
- Baseline Trade Exclusions & Departures: [BASELINE_EXCLUSIONS]

Structure into four formal schedules:
1. Document Schedule (exact plans, specifications, and addenda priced).
2. Stated Scope Inclusions.
3. Explicit Exclusions (protecting against unpriced scope gaps, ambiguities, and abnormal site conditions).
4. Commercial Clarifications & Basis of Pricing (explicitly converting unanswered RFIs into qualified assumptions).
```

---

## COM-04: 4-Tier Pre-Submission Estimate Reconciliation Audit
- **Stage:** Business Development | **Governance:** Verify Professionally | **Source:** Commercial & Contracts Workflow

```text
Act as a rigorous construction auditor conducting a brutally honest pre-submission review of our estimate. Do not offer flattering remarks; focus strictly on catching under-quoted items and scope gaps before bid close.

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

Output Format: Executive Verdict (Pass/Fail + issue count) followed by Sections 1–4.
```

---

## COM-05: Value Engineering "Skeptic Panel"
- **Stage:** Design Development | **Governance:** Verify Professionally | **Source:** Value Engineering Workflow

```text
Evaluate candidate Value Engineering (VE) options through an independent 3-perspective "Skeptic Panel" rather than generic brainstorming.

Inputs:
- Top 20% Cost Drivers from Estimate: [TOP_COST_DRIVERS]
- Proposed VE Options: [PROPOSED_VE_OPTIONS]
- Project Scope & Specifications: [PROJECT_SCOPE_SPECS]

Evaluate each VE option from three distinct lenses:
1. Commercial Manager: Gross savings vs. client approval friction, contract variations, and redesign fees.
2. Site Supervisor / Constructor: Physical buildability, craneage limits, site access, trade coordination, and weather sensitivity.
3. Safety & Quality Manager: Temporary works hazards, high-risk compliance, and long-term warranty/durability risks.

Output Format (Markdown Table):
| VE # | Proposed Change | Gross Direct Saving | Indirect / Prelim Impact | Net Benefit | Constructor Critique | Safety/Quality Critique | Panel Verdict (Approved / Rejected) |
```

---

## COM-06: Trade-Specific Inspection & Test Plan (ITP) Generator
- **Stage:** Construction Admin | **Governance:** Verify Professionally | **Source:** Quality Management Workflow

```text
Act as a construction quality manager generating a practical, field-ready Inspection and Test Plan (ITP) for trade package [TRADE_PACKAGE].

Inputs:
- Technical Specifications & Code Standards: [SPEC_AND_CODES]
- Trade Scope of Works: [TRADE_SCOPE]

Instructions:
1. Extract all mandatory quality checks, material tests, and Hold/Witness points.
2. Organize chronologically: Pre-Pour/Pre-Installation, Delivery/Material Verification, In-Process Execution, Post-Installation/Handover.
3. Keep checks concise and executable by site supervisors with explicit acceptance criteria, verifying document (e.g., cylinder break report, compaction certificate), and sign-off authority.

Output Format (Markdown Table):
| Item # | Process Stage | Activity / Inspection Task | Applicable Standard / Spec Clause | Acceptance Criteria | Inspection Level (Surveillance / Witness / Hold Point) | Verifying Document | Sign-Off Authority |
```
