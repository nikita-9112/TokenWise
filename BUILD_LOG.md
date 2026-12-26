TokenWise — Build Log
This file is a factual daily record. Update it at the end of each day. Do not backdate work or pad hours. If a day is off, record Hours worked: 0 and the reason.

Use the exact assignment format for all six days.
Day 1 — 2026-12-21
Hours worked: 5 hrs
Shipped today:
- Prepared the initial product planning and baseline documentation.
- Created the React + TypeScript + Vite frontend scaffold.
- Created the Node.js + Express + TypeScript backend scaffold.
- Configured backend dependencies, TypeScript, environment variables, and Git.
- Created a Neon PostgreSQL project and connected the backend.
- Implemented and tested the initial API health and database health endpoints.
- Created the initial Git commit.
Learned:
- How to structure a React frontend and Express backend.
- How environment variables and PostgreSQL connection pools work.
- How to organize a project using Git.
Stuck on:
- Finalizing the database structure and deciding how to preserve report input and result history.
Tomorrow:
- Finalize the database schema and relationships.
- Implement backend validation and report creation.
- Begin model catalogue and pricing preparation.
Day 2 — 2026-12-22
Hours worked: 11 hrs
Shipped today:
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
Learned:
- How to design relational database schemas and verify foreign-key relationships.
- Why model catalogue categories must be separated from task-specific quality assessments.
- How to use Zod for request and environment validation.
- How to structure Promptfoo evaluations and distinguish preliminary results from reliable evidence.
- Why deterministic cost calculations should remain separate from LLM-based workload parsing.
Stuck on:
- Some provider pricing and model availability details require further verification.
- Free-tier API evaluations produced inconsistent results and quota limitations, so cross-provider experimental comparisons remain inconclusive.
- The report creation API still needs an end-to-end POST test with valid active catalogue entries.
Tomorrow:
- Finalize and verify the model catalogue and pricing records.
- Test report creation and validation end to end.
- Begin implementing the deterministic cost calculation engine.
- Add automated tests for validation and cost calculations.
Day 3 — 2026-12-23
Hours worked: 8 hrs

Shipped today:
Backend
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
- Created the model catalogue API endpoint (GET /api/models).
- Verified that the API successfully returns 17 active models.
- Added and updated model suitability migrations (007–012).
- Expanded cost-engine test coverage. Latest test result: 38 tests passed.
- Verified that the backend TypeScript build succeeds.
Frontend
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
Documentation
- Updated model evaluation and suitability documentation.
- Maintained pricing and model suitability references.
Learned:
- How to build a database-backed cost estimation workflow.
- How to filter model recommendations using task-specific quality suitability.
- How to persist complete calculation results for shareable reports.
- How to sanitize public API responses to protect sensitive information.
- How to fetch backend data dynamically in React using API services and useEffect.
- How to manage multiple workload entries using React state.
- How to restore application state using LocalStorage.
Stuck on:
- Gemini free-tier API quota limitations prevented reliable completion of model benchmarking. Further evaluation is deferred until suitable API access is available.
- Resolved an initial React invalid hook call caused by dependency installation issues.
Tomorrow:
- Complete automatic LocalStorage saving and restoration.
- Complete workload form validation and submission.
- Integrate the frontend with POST /api/reports.
- Build the Results page using persisted estimation data.
- Display cost breakdowns, savings, and model recommendations.
- Continue with the remaining MVP requirements.
Day 4 — 2026-12-24
Hours worked: 10 hrs

Shipped today:
Frontend
- Completed the multi-workload input workflow with provider and model selection.
- Implemented workload validation, add/remove functionality, and LocalStorage persistence.
- Built the consolidated report overview and individual workload detail views.
- Integrated Recharts for cost comparison and optimization visualization.
- Added navigation between consolidated and individual workload reports.
- Implemented AI workload intake and review interfaces.
- Added editable AI-extracted workload information and missing-information feedback.
- Verified manual and AI-assisted workload entry, including multiple workloads.
AI Intake and Security
- Integrated Groq API using openai/gpt-oss-20b for plain-English workload extraction.
- Added structured JSON output validation using Zod.
- Implemented request rate limiting and a maximum input length of 2,000 characters.
- Implemented an estimated $1/day application-level Groq spending cap.
- Added token counting using js-tiktoken.
- Implemented atomic budget reservation, actual usage settlement, reservation release, and unresolved usage tracking.
- Added India-timezone-based daily usage tracking using Asia/Kolkata.
- Verified successful AI requests against actual PostgreSQL usage records.
- Added tests for budget calculations, database operations, and API failure classification.
Lead Capture and Email
- Implemented lead capture with email, optional company name, role, and monthly spend band.
- Added database persistence and duplicate lead protection.
- Integrated Resend for transactional report-link emails.
- Added a retry mechanism for failed report email delivery without creating duplicate leads.
- Implemented rate limiting for lead submission and email retry endpoints.
- Tested successful email delivery, intentional email failure, and successful retry.
- Verified and documented Resend Free plan limitations using official documentation on 24 December 2026:
  - 3,000 emails/month and 100 emails/day.
  - Testing sender restricted to the Resend account owner's email address.
  - Custom domain verification required for production email delivery.
  - 3 verified domains, 3 inboxes, 10,000 automation runs/month, and 30-day data retention.
Public Reports
- Completed public report retrieval using unique report IDs.
- Sanitized public report responses to exclude email and company information.
- Verified that public reports expose workload details, cost calculations, savings, and model recommendations without exposing lead PII.
Testing and Git
- Verified frontend and backend TypeScript builds.
- Completed end-to-end testing of workload creation, AI intake, report retrieval, lead capture, and email delivery.
- Added Groq budget and failure-classification tests.
- Latest automated test result: 60 tests passed.
- Committed Groq daily budget implementation.
Learned:
- How to implement token-based application-level API spending controls.
- How to handle budget reservations and uncertain API failures safely.
- How to integrate transactional email delivery and retry handling.
- How to separate public report data from private lead information.
- How to build multi-workload report visualizations and AI-assisted review workflows.
Stuck on:
- Groq's application-level spending estimate is not a guaranteed provider-level billing limit.
- Resend's testing sender has recipient restrictions; production email delivery requires a verified domain.
- Dynamic Open Graph image generation and final deployment work remain pending.
Tomorrow:
- Implement dynamic Open Graph images and social-sharing metadata.
- Complete the remaining documentation and assignment checklist.
- Verify current provider pricing and external service limitations.
- Prepare production deployment and perform final end-to-end testing.
Day 5 — 2026-12-25
Hours worked: 10 hrs

Shipped today:
- Implemented and deployed the shareable report link feature.
- Completed public report URL routing for direct access to shared reports.
- Implemented dynamic Open Graph image generation and social-sharing metadata.
- Verified that shared report links display the correct preview on WhatsApp.
- Completed production deployment and verified the deployed functionality.
- Performed a Lighthouse audit:
  - Performance: 94
  - Accessibility: 91
  - Best Practices: 100
  - SEO: 82
Learned:
- How Open Graph metadata and preview images improve social sharing.
- How to deploy and verify a full-stack application in production.
- How to use Lighthouse to evaluate website quality.
Stuck on:
- No major blocker recorded.
Tomorrow:
- Continue reviewing and consolidating project documentation.
- Update the remaining assignment deliverables.
Day 6 — 2026-12-26
Hours worked: 5 hrs

Shipped today:
- Implemented model-downgrade recommendations and traffic-routing calculations in the cost engine.
- Integrated routing savings into optimized cost calculations while keeping model-downgrade savings informational to avoid overstating savings.
- Reviewed optimization assumptions and no-double-counting behavior.
- Expanded and verified backend automated tests; the full backend test suite passed with 68 tests.
- Fixed GitHub Actions CI failures by auditing required environment variables, supplying test configuration in the workflow, and isolating database-dependent tests with mocks.
- Updated the backend test command to exclude generated dist files.
- Verified successful frontend and backend CI checks in GitHub Actions.
- Updated and pushed README documentation.
- Created RETRO.md covering technical challenges, problem-solving, project outcomes, improvements, and AI-tool usage.
Learned:
- Why model suitability requires task-specific judgment and evidence, not price alone.
- How to make routing savings part of an optimized estimate without double-counting other optimization contributions.
- Why CI must be configured with its own environment variables and why tests should not depend on live external services.
- How database mocking makes automated tests more reliable and repeatable.
- The importance of documenting assumptions, limitations, and AI-tool assistance honestly.
Stuck on:
- Model suitability recommendations remain provisional where experimental validation is unavailable.
- The Lighthouse scores recorded earlier have not yet been separately confirmed as mobile-audit scores.
- Demo video recording and adding its link to the submission documentation remain pending.
Tomorrow:
- Record and upload the project demo video, then add its link to the README.
- Complete the remaining entrepreneurial deliverables and submission checklist.
- Verify the final repository, deployed application, and Google Form submission requirements.