# TokenWise — Build Log

This file is a factual daily record. Update it at the end of each day. Do not backdate work or pad hours. If a day is off, record `Hours worked: 0` and the reason.

Use the exact assignment format for all six days.

## Day 1 — 2026-12-21
**Hours worked:** [Enter actual hours]  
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
**Hours worked:** [Enter actual hours]  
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

## Day 3 — YYYY-MM-DD
**Hours worked:** 0  
**Shipped today:**  
**Learned:**  
**Stuck on:**  
**Tomorrow:**  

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