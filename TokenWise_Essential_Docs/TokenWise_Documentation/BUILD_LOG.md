# TokenWise — Build Log

This file is a factual daily record. Update it at the end of each day. Do not backdate work or pad hours. If a day is off, record `Hours worked: 0` and the reason.

Use the exact assignment format for all six days.

## Day 1 — 2026-12-21
**Hours worked:** 5 hrs
**Shipped today:**
- Prepared the initial product planning and baseline documentation.
- Created the React + TypeScript + Vite frontend scaffold.
- Created the Node.js + Express + TypeScript backend scaffold.
- Configured backend dependencies, TypeScript, environment variables, and Git.
- Created a Neon PostgreSQL project and connected the backend.
- Implemented and tested the initial API health and database health endpoints.
- Created the initial Git commit.

**Learned:**
- How to structure a React frontend and Express backend.
- How environment variables and PostgreSQL connection pools work.
- How to organize a project using Git.

**Stuck on:**
- Finalizing the database structure and deciding how to preserve report input and result history.

**Tomorrow:**
- Finalize the database schema and relationships.
- Implement backend validation and report creation.
- Begin model catalogue and pricing preparation.

## Day 2 — 2026-12-22
**Hours worked:** 13 hrs  
**Shipped today:**
- Created and applied the initial PostgreSQL database migration with six tables: reports, workload_lines, model_catalogue, model_prices, quality_tiers, and leads.
- Verified database relationships, foreign keys, indexes, and workload validation constraints.
- Centralized environment configuration and error handling.
- Created reusable API response and request-validation utilities.
- Implemented the initial report creation API and database persistence logic.
- Selected six providers: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Together AI.
- Prepared the model catalogue seed and initial pricing seed, keeping unverified entries inactive.
- Documented official pricing sources and model-tier distinctions.
- Created the Promptfoo evaluation project with six workload categories, prompts, datasets, and task-specific configurations.
- Validated all six Promptfoo configurations.
- Documented the evaluation methodology and provisional model suitability assessments.
- Recorded preliminary Gemini evaluation results and their limitations without claiming definitive model rankings.

**Learned:**
- How to design relational database schemas and verify foreign-key relationships.
- Why model catalogue categories must be separated from task-specific quality assessments.
- How to use Zod for request and environment validation.
- How to structure Promptfoo evaluations and distinguish preliminary results from reliable evidence.
- Why deterministic cost calculations should remain separate from LLM-based workload parsing.

**Stuck on:**
- Some provider pricing and model availability details require further verification.
- Free-tier API evaluations produced inconsistent results and quota limitations, so cross-provider experimental comparisons remain inconclusive.
- The report creation API still needs an end-to-end POST test with valid active catalogue entries.

**Tomorrow:**
- Finalize and verify the model catalogue and pricing records.
- Test report creation and validation end to end.
- Begin implementing the deterministic cost calculation engine.
- Add automated tests for validation and cost calculations.

## Day 3 — 2026-12-23

**Hours worked:** [Actual hours]

**Shipped today:**

### Backend
- Implemented the Decimal.js-based cost calculation and optimization engine.
- Added caching, batch pricing, and committed capacity savings calculations.
- Implemented combined optimization calculations and tests to prevent double-counting savings.
- Integrated database-backed cost estimation using model pricing data.
- Implemented quality-aware model recommendations based on task type and quality requirements.
- Added provisional quality-fit classifications for model suitability across six task categories.
- Excluded models with insufficient quality evidence from recommendations.
- Added database persistence for cost estimation results and report snapshots.
- Implemented public report retrieval using unique public IDs.
- Added response sanitization to prevent exposing sensitive lead information such as email and company name in public reports.
- Created the model catalogue API endpoint (`GET /api/models`).
- Verified that the API successfully returns 17 active models.
- Added and updated model suitability migrations (007–012).
- Expanded cost-engine test coverage. Latest test result: **38 tests passed**.
- Verified that the backend TypeScript build succeeds.

### Frontend
- Set up React Router and configured the initial application routes.
- Created the API service for communicating with the backend.
- Created frontend workload types matching the backend schema.
- Implemented model fetching from the backend API.
- Added provider selection dropdown populated dynamically from available models.
- Added model selection dropdown filtered by the selected provider.
- Implemented workload input fields:
  - Requests per month
  - Average input tokens
  - Average output tokens
  - Repeated prefix share
  - Batch eligible share
- Added Task Type and Quality Requirement dropdowns.
- Implemented the ability to add multiple workload lines.
- Added workload removal functionality.
- Added basic validation for workload inputs and the maximum limit of 20 workloads.
- Implemented the initial LocalStorage restoration logic for previously added workloads.

### Documentation
- Updated model evaluation and suitability documentation.
- Maintained pricing and model suitability references.

**Learned:**
- How to build a database-backed cost estimation workflow.
- How to filter model recommendations using task-specific quality suitability.
- How to persist complete calculation results for shareable reports.
- How to sanitize public API responses to protect sensitive information.
- How to fetch backend data dynamically in React using API services and `useEffect`.
- How to manage multiple workload entries using React state.
- How to restore application state using LocalStorage.

**Stuck on:**
- Gemini free-tier API quota limitations prevented reliable completion of model benchmarking. Further evaluation is deferred until suitable API access is available.
- Resolved an initial React invalid hook call caused by dependency installation issues.

**Tomorrow:**
- Complete automatic LocalStorage saving and restoration.
- Complete workload form validation and submission.
- Integrate the frontend with `POST /api/reports`.
- Build the Results page using persisted estimation data.
- Display cost breakdowns, savings, and model recommendations.
- Continue with the remaining MVP requirements.


## Day 4 — YYYY-MM-DD
**Hours worked:** 0  
**Shipped today:**  
**Learned:**  
**Stuck on:**  
**Tomorrow:**  

## Day 5 — YYYY-MM-DD
**Hours worked:** 0  
**Shipped today:**  
**Learned:**  
**Stuck on:**  
**Tomorrow:**  

## Day 6 — YYYY-MM-DD
**Hours worked:** 0  
**Shipped today:**  
**Learned:**  
**Stuck on:**  
**Tomorrow:**