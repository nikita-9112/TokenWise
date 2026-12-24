# TokenWise — Architecture

**Status:** Proposed architecture; update when implementation decisions are verified.  
**Source requirements:** Assignment PDF, pages 2–5.

## 1. Proposed stack

- Frontend: React + TypeScript + Vite
- Styling: Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Database: Neon-managed PostgreSQL
- Runtime validation: Zod
- Charts: Recharts
- Transactional email: Resend
- Tests: Vitest (plus HTTP/API test tooling selected during implementation)
- CI: GitHub Actions
- Deployment: frontend and backend deployed separately on suitable free/low-cost tiers, subject to current plan limits

The product name TokenWise and Neon are working decisions, not claims of domain/trademark availability or permanent vendor commitment.

## 2. High-level system

```mermaid
flowchart TD
    U[Visitor] --> FE[React + TypeScript frontend]
    FE -->|Manual workload| API[Express API]
    FE -->|Plain-English description| API
    API --> V[Zod validation]
    V -->|Intake request only| LLM[LLM provider]
    LLM -->|Structured extraction| V
    V -->|Reviewed workload data| FE
    FE -->|Confirmed workload| API
    API --> CE[Deterministic cost engine]
    CE --> CAT[Versioned model and pricing catalogue]
    CE --> DB[(Neon PostgreSQL)]
    API --> DB
    API --> MAIL[Resend]
    PUBLIC[Public report visitor] --> API
    API --> OG[Dynamic Open Graph image]
```

## 3. Trust boundaries

- Browser input is untrusted.
- All request payloads are validated on the server.
- LLM output is untrusted until schema-validated.
- The LLM must not choose prices or calculate savings.
- API keys and database credentials exist only in server environment variables.
- Public report endpoints return an explicit public DTO, never a raw database row.
- Lead PII is stored separately from public report data or excluded by strict query/serialization rules.

## 4. Main backend responsibilities

Suggested modules:
- `routes/`: HTTP route definitions
- `controllers/`: request/response orchestration
- `services/intake/`: LLM call, prompt and structured-output handling
- `validators/`: Zod request and response schemas
- `services/cost-engine/`: pure deterministic calculations
- `services/recommendations/`: task-tier filtering and ranking
- `services/reports/`: report persistence and public DTO creation
- `services/leads/`: lead capture
- `services/email/`: transactional email
- `middleware/`: rate limiting, error handling and request limits
- `config/`: environment parsing and provider configuration

## 5. Proposed API surface

These are proposed endpoints; finalize request/response schemas before implementation.

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/intake/parse` | Parse plain-English workload into reviewable structured data |
| POST | `/api/reports/preview` | Validate confirmed workload and calculate a preview |
| POST | `/api/reports` | Save report and optionally associate a lead |
| GET | `/api/reports/:publicId` | Return privacy-safe public report |
| POST | `/api/leads` | Capture email and optional lead details |
| GET | `/api/health` | Health check |

Do not expose an endpoint that lets an unauthenticated visitor trigger arbitrary, unbounded LLM calls.

## 6. Data flow

1. User enters manual workload data or plain-English text.
2. For AI intake only, backend checks the IP-based rate limit, input length, token limit, and available daily Groq budget. It reserves the maximum estimated request cost before calling the provider.
3. Backend sends a constrained prompt to the LLM.
4. On successful Groq response, backend records actual token usage and settles the reserved budget.
5. On a definite API rejection, backend releases the reservation.
6. On an uncertain failure, backend moves the reservation into unresolved usage to avoid incorrectly freeing budget.
7. Backend validates confirmed workload again.
8. Cost engine loads a versioned price/model catalogue and computes deterministic scenarios.
9. User sees results.
10. If user requests saving, backend stores report and lead details, sends email, and returns a public URL.
11. Public URL serves a privacy-safe report and dynamic social preview.

## 7. Cost and latency controls

### AI intake controls
- Keep the AI endpoint separate from deterministic cost calculation.
- Apply IP-based rate limiting to AI intake and lead-related endpoints.
- Limit AI intake descriptions to 2,000 characters.
- Count prompt tokens using `js-tiktoken` before sending requests.
- Enforce a maximum prompt token limit of 12,000 and maximum completion token limit of 2,048.
- Apply an application-level estimated daily Groq spending cap of $1 USD.
- Use atomic budget reservation before making a Groq API request.
- Calculate actual usage from provider-reported prompt and completion tokens.
- Release reservations for known API rejections.
- Move reservations into unresolved usage when the API request outcome cannot be confirmed.
- Track daily usage using the `Asia/Kolkata` timezone.
- Block new AI intake requests when actual, reserved, and unresolved estimated usage reaches the daily limit.
- Keep manual workload entry available when the AI budget is exhausted.

**Important limitation:** The $1 limit is an application-level estimate based on configured token prices. It is not a guaranteed Groq account-level billing limit. Actual provider charges may differ.

### General cost and reliability controls
- Use timeouts and bounded retries; do not retry indefinitely.
- Prefer a low-cost model suitable for structured extraction.
- Do not call the LLM again when a user edits already-extracted fields.
- If AI is unavailable or the cap is reached, manual entry remains usable.
- Cache only safe, non-sensitive catalogue data; do not cache private lead data publicly.
## 8. Scaling discussion: 10,000 reports/day

Potential changes to evaluate:
- Move report generation to a background job queue if synchronous requests become slow.
- Add database indexes based on measured query patterns.
- Store immutable pricing/catalogue versions used by each report.
- Add observability for latency, errors, provider spend and report completion.
- Add abuse detection and stronger quotas.
- Generate OG images asynchronously or cache them by report/version.
- Load-test before selecting infrastructure. Do not claim capacity without measurements.

## 9. Open decisions

- Groq with `openai/gpt-oss-20b` is implemented for AI intake. Revisit only if model quality, availability, or cost requires a change.
