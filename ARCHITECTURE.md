# TokenWise — Architecture

**Status:** Implemented  
**Last updated:** 2026-12-25

## 1. System Overview

TokenWise is a web application that helps developers and engineering teams estimate their LLM API spending, compare cheaper model alternatives, and identify potential cost savings.

The system separates AI-assisted workload extraction from deterministic cost analysis. AI is used only to convert natural-language descriptions into structured workload data. Cost calculations and model recommendations are handled by backend logic.

For the complete technology list and technology choices, see [TECH_STACK.md](./TECH_STACK.md).

## 2. High-Level Architecture

```mermaid
flowchart TD
    U[User] --> FE[React Frontend]

    FE -->|Manual workload / AI description| API[Express Backend]

    API --> INTAKE[AI Intake]
    INTAKE --> BUDGET[Groq Budget Control]
    BUDGET --> LLM[Groq API]
    LLM --> VALIDATE[Schema Validation]
    VALIDATE --> FE

    FE -->|Confirmed workload| API
    API --> COST[Deterministic Cost Engine]
    COST --> MODELS[Model and Pricing Data]
    COST --> DB[(Neon PostgreSQL)]

    API --> LEAD[Lead Capture]
    LEAD --> DB
    LEAD --> EMAIL[Resend]

    PUBLIC[Public Report Visitor] --> SHARE[Share Preview Route]
    SHARE --> DB
    SHARE --> OG[Open Graph Image Generation]
    SHARE --> FE
```

The frontend and backend are deployed separately. The backend handles API requests, database access, AI integration, report generation, and public sharing.

## 3. Application Responsibilities

### Frontend

The React application provides:

- Manual workload entry and plain-English AI intake.
- Review and editing of AI-extracted workload information.
- Results page with cost breakdowns and savings visualizations.
- Lead capture after users have viewed their results.
- Public report viewing through `/reports/:publicId`.

### Backend

The Express application handles:

- Workload and request validation.
- AI intake and Groq budget management.
- Deterministic cost calculations and model recommendations.
- Report persistence and public report retrieval.
- Lead capture and transactional email.
- Shareable report previews and Open Graph image generation.

### Database

Neon PostgreSQL stores persistent application data, including saved reports and lead information.

Public report responses use an explicit public representation rather than exposing raw database records.

## 4. Main API Routes

The following routes reflect the implemented application structure.

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | `/api/health/db` | Database connectivity check |
| POST | `/api/reports` | Validate and create a report |
| GET | `/api/reports/:publicId` | Retrieve a public report |
| GET | `/share/:publicId` | Serve social sharing metadata and redirect to the frontend |
| GET | `/api/reports/:publicId/og-image.png` | Serve the generated Open Graph image |

The backend also mounts dedicated routers under:

- `/api/models` — model catalogue and model data.
- `/api/intake` — AI-assisted workload extraction.
- `/api/leads` — lead capture.

The Express application also configures CORS, JSON parsing, not-found handling, and centralized error handling.

## 5. Data Flow

### A. Workload Input

1. A visitor opens the frontend.
2. They enter workload information manually or describe it in plain English.
3. Manual workload data can be used without calling an LLM.
4. For AI intake, the description is sent to the backend.

### B. AI-Assisted Intake

1. The backend validates the description using the intake request schema.
2. Input length, rate limits, token limits, and available daily budget are checked.
3. The backend reserves an estimated request cost before calling Groq.
4. Groq processes the description and returns structured workload information.
5. The response is validated against the AI output schema.
6. Actual token usage is settled against the reserved budget.
7. The extracted information is returned to the frontend for user review and editing.

If the AI request fails or returns invalid data, the application falls back to manual workload entry.

### C. Cost Calculation

1. The user reviews and confirms workload information.
2. The frontend submits the workload to the report API.
3. The backend validates the request.
4. The deterministic cost engine calculates current spending and optimization scenarios.
5. Model suitability and pricing data are used to generate recommendations.
6. The report is persisted in PostgreSQL.
7. The resulting report information is returned to the frontend.

The cost engine does not depend on an LLM response for prices, savings, or recommendations.

### D. Lead Capture

1. Users first see their results.
2. They can optionally submit their email and additional lead information.
3. The backend processes the lead information and stores it.
4. Resend is used to send the transactional report email containing the report link.

### E. Public Report Sharing

1. Each saved report has a unique public ID.
2. A visitor opens `/share/:publicId`.
3. The backend retrieves the report and generates HTML containing Open Graph and Twitter/X metadata.
4. The metadata references a dynamically generated 1200 × 630 image at `/api/reports/:publicId/og-image.png`.
5. The share route redirects the visitor to the frontend report page at `/reports/:publicId?shared=true`.
6. The public report response excludes private lead information such as email and company name.

## 6. Trust Boundaries and Security

- Browser input is treated as untrusted.
- Server-side validation is applied to incoming request data.
- LLM output is not trusted until it passes schema validation.
- The LLM is not responsible for cost calculations or model recommendations.
- API keys and database credentials are kept in backend environment variables.
- Database access is performed server-side.
- Public report responses use an explicit public data representation.
- Private lead information is excluded from public report responses.
- Rate limiting and input-length restrictions protect sensitive endpoints.

## 7. AI Cost and Reliability Controls

AI intake is the only feature that consumes the application's Groq API budget.

The following controls are implemented:

| Control | Configuration / behavior |
|---|---|
| AI provider | Groq |
| Model | `openai/gpt-oss-20b` |
| Maximum description length | 2,000 characters |
| Maximum prompt tokens | 12,000 |
| Maximum completion tokens | 2,048 |
| Daily application-level estimated spend cap | $1 USD |
| Budget timezone | Asia/Kolkata |
| Token estimation | `js-tiktoken` |

### Budget Reservation and Settlement

- The backend reserves the estimated request cost before making the provider call.
- Successful requests settle the reservation using provider-reported token usage.
- Definite API rejections release the reservation.
- Uncertain request outcomes are marked as unresolved usage so that potentially incurred costs are not incorrectly released.
- New AI intake requests are blocked when the daily budget is exhausted.
- Manual workload entry remains available even when AI intake is unavailable.

**Important:** The $1 daily limit is an application-level estimated token-based cap, not a guaranteed Groq billing limit. Actual provider charges may differ.

## 8. Scaling to 10,000 Reports per Day

The current application is designed for the assignment MVP. Supporting 10,000 reports per day would require further measurement and infrastructure improvements.

Potential improvements include:

- Introduce background job processing for expensive report or image-generation tasks.
- Add database indexes based on actual query patterns.
- Optimize database connection management and query performance.
- Cache generated Open Graph images where appropriate.
- Add structured logging, monitoring, and alerting for latency and failures.
- Track report creation, email delivery, and AI usage independently.
- Introduce stronger abuse detection and request quotas.
- Load-test the system before selecting production infrastructure.

These are future scaling considerations, not claims about currently implemented capacity.

## 9. Key Architectural Decision

The most important architectural decision is keeping AI-assisted extraction separate from deterministic cost analysis.

An LLM is useful for understanding descriptions written by users, but pricing calculations must be reproducible and defensible. Separating these responsibilities improves reliability, cost control, and transparency of recommendations.