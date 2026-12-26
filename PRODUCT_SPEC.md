# TokenWise — Product Specification

**Status:** Planning baseline  
**Working product name:** TokenWise (provisional; confirm name, domain and trademark availability before public launch)  
**Assignment:** Meterline — Web Development Intern Assignment, Round 1  
**Source of requirements:** Uploaded assignment PDF, pages 1–8

---

## 1. Product Summary

TokenWise is a free web application that helps engineers and founders estimate whether their LLM workloads could be served more economically.

A user describes one or more workloads, receives an explainable cost breakdown and optimization suggestions, and can save and share a privacy-safe report.

The product is also a lead-generation asset for Meterline. It should identify teams with substantial, potentially inefficient LLM workloads without making exaggerated or unsupported savings claims.

## 2. Problem

Teams often select one model at launch and continue sending every request to it.

Simple classification, extraction, or summarization requests may not require a frontier model. Teams may also overlook provider-supported prompt caching and batch pricing.

As a result, API spending can grow without a clear understanding of which workloads can safely use cheaper options.

## 3. Target Users

Primary users:

- Software engineers responsible for LLM-backed features.
- Technical founders building products that use LLM APIs.
- Engineering leads responsible for API spend and model selection.

The exact initial customer persona and acquisition channels must be validated through the required three real customer conversations and documented in `GTM.md`.

## 4. Product Promise

TokenWise helps users understand:

1. What their described workload may cost at current published list prices.
2. Which alternative models may satisfy their stated task and quality requirements.
3. Which eligible pricing mechanisms may reduce estimated costs.
4. Which assumptions and trade-offs affect the estimate.
5. Whether Meterline's assumed committed-capacity discount could further reduce the estimate.

The product provides estimates, not guaranteed bills or quality guarantees.

## 5. Product Principles

- Explain assumptions; do not hide them.
- Never invent token counts, prices, benchmarks, or savings.
- Keep cost calculations deterministic and testable.
- Let users review and edit AI-extracted data before calculation.
- Degrade gracefully to manual input when AI is unavailable.
- Keep private lead details out of public reports.
- Prefer a useful, trustworthy estimate over an impressive but misleading number.

---

## 6. Core User Journey

1. Visitor opens the application without creating an account.
2. Visitor adds one or more workload lines manually, or describes workloads in plain English.
3. If AI intake is used, extracted fields are validated and shown for review. Inferred or unknown values are clearly marked.
4. User edits or confirms the workload.
5. Deterministic backend code calculates costs and eligible optimizations.
6. Results show headline totals, per-workload explanations, top-three model options, and savings contributions.
7. User may enter an email after seeing results to save or receive the report.
8. A report receives a unique public URL. Public output excludes email and company name.
9. If estimated savings exceed the assignment's $1,000/month threshold, Meterline is surfaced prominently. If savings are below $50/month or the setup is already efficient, the product is honest and offers price-drop alerts instead.

---

## 7. MVP Scope and Acceptance Criteria

All six features below are required. Bonus work must not delay them.

### 7.1 Workload Input

**Required provider coverage:**

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- At least one hosted open-weight model provider, such as Groq or Together AI

For each provider, include flagship, mid-tier, and smallest model options that are current during the submission week. Verify exact model names and availability during research.

**Each workload line must capture:**

- Current provider and model.
- Requests per month.
- Average input tokens per request.
- Average output tokens per request.
- Task type:
  - Chat
  - Classification / extraction
  - Summarisation
  - Code generation
  - RAG / Q&A
  - Agentic / multi-step
- Quality requirement:
  - Must stay frontier
  - Good enough is fine
  - Cheapest that works
- Share of input that is a repeated prefix.
- Share of requests that can wait up to 24 hours.

Users can add multiple workload lines. Form state persists across reloads.

**Acceptance criteria:**

- User can add, edit, and remove workload lines.
- Required numeric values are validated and cannot be negative.
- Percentages are bounded from 0 to 100.
- Task type and quality requirement use the assignment's options.
- Reloading the page restores saved draft state.
- Unknown values are not silently guessed.

### 7.2 Plain-English Intake

Use an LLM to transform a natural-language workload description into structured workload lines.

**Acceptance criteria:**

- Full prompts and output schema are documented in `PROMPTS.md`.
- LLM returns structured or JSON output.
- Backend validates the output against a code-defined schema.
- Extracted values are shown for review and editing before calculation.
- Inferred values are visibly marked.
- Missing information remains unknown or is requested from the user; it is not fabricated.
- Timeout, provider error, or invalid output falls back to manual input with a clear message.
- The app remains usable when AI is disabled.

### 7.3 Cost Engine

For each workload line, calculate:

- Current monthly cost using published per-token prices.
- Eligible model downgrade options based on task-specific quality tiers and user requirement.
- Prompt-caching savings using provider-specific cache write/read prices and eligible repeated-prefix volume.
- Batch savings only for eligible traffic that can wait up to 24 hours.
- Routing savings for a documented share of easy requests, with the assumed split and rationale stated.
- Committed-capacity scenario using the assignment's flat 20% off list-price assumption.

**Acceptance criteria:**

- All prices trace to official pricing sources in `MODEL_CATALOGUE.md`.
- Model placements trace to a benchmark, leaderboard, or provider documentation in `MODEL_EVALUATION.md`.
- The optimization order and interactions are documented.
- No lever is applied to traffic or a model scenario that no longer exists after an earlier optimization.
- Cost logic is deterministic and independent of LLM output.
- Tests include at least one explicit no-double-counting case.

### 7.4 Results Page

The results page must show:

- Current monthly spend.
- Optimized monthly spend.
- Annual savings.
- Per-line current model and cost, recommended change, savings, and one-sentence reason.
- Top three model options per line, including price, quality tier, and trade-off.
- Chart showing contribution from downgrade, caching, batch, and routing.
- Meterline promotion when savings exceed $1,000/month.
- Honest low-savings messaging below $50/month or for already-efficient workloads, with a price-drop signup offer.

Visual quality matters because users may screenshot and share the result.

### 7.5 Lead Capture, Storage, and Abuse Protection

**Capture:**

- Email (required to save or email a report).
- Company name (optional).
- Role (optional).
- Monthly LLM spend band (optional).

Use a real backend database. Send a transactional email containing the report link.

**Abuse protection required:**

- Rate limiting per IP on the lead form and LLM endpoint.
- Maximum intake input length.
- Hard daily spend cap of $5 on the LLM key.
- Document behavior when the cap is reached.

Secrets must stay server-side and out of source control.

### 7.6 Shareable Result URL

**Acceptance criteria:**

- Each report has a unique public URL.
- Public report contains models, volumes, and savings.
- Public response excludes email and company name.
- Dynamic Open Graph image includes the savings figure.
- Twitter/X card metadata is included.
- Public report does not expose private database fields or secrets.

---

## 8. Non-goals for the MVP

- Replacing a production LLM gateway or routing live customer traffic.
- Guaranteeing that a cheaper model has equivalent output quality.
- Automatically changing a user's production model.
- Requiring account creation or login.
- Treating LLM-generated cost calculations as authoritative.
- Building bonus features before all six MVP features work end to end.

---

## 9. Bonus Features — Only After MVP

The following features are optional and must not delay completion of the required MVP:

- Live prompt spot-check with tightly capped usage.
- CSV usage import.
- Price-change alerts.
- Embeddable widget.
- Launch blog post or X thread.

---

## 10. Global Assignment Constraints

### Technology

- Frontend may use React, Next.js, Vue, Svelte, SolidJS, or vanilla JavaScript.
- The technology choice must be justified in `ARCHITECTURE.md`.
- TypeScript is strongly preferred.
- No website builders or prebuilt dashboard templates.

### Performance and Accessibility

Deployed Lighthouse mobile targets:

| Metric | Minimum target |
|---|---:|
| Performance | 85 |
| Accessibility | 90 |
| Best Practices | 90 |

### Security and LLM Usage

- No secrets in the repository or client bundle.
- LLM calls must go through a server or serverless function.
- A visitor must not be able to cause more than $5/day spend on the LLM key.
- Input length and request rate must be controlled.
- Backend must validate all AI-generated structured output before using it.

---

## 11. Success Criteria

The MVP is successful when a new visitor can:

1. Complete the journey without login.
2. Enter or describe workloads.
3. Review and confirm extracted information.
4. Receive a reproducible report based on reviewed inputs and sourced prices.
5. Optionally receive the report by email.
6. Share a privacy-safe URL.

Quantitative product metrics will be defined in `METRICS.md` after customer discovery.

---

## 12. Source-of-Truth Documentation

To avoid duplicating detailed information across project documentation:

| Document | Responsibility |
|---|---|
| `PRODUCT_SPEC.md` | Product requirements, MVP scope, acceptance criteria, and global constraints |
| `ARCHITECTURE.md` | System design, components, data flow, and scaling considerations |
| `TECH_STACK.md` | Implemented technologies and technology decisions |
| `MODEL_CATALOGUE.md` | Selected models, catalogue categories, official sources, and pricing |
| `MODEL_EVALUATION.md` | Task-specific model suitability, evaluation methodology, and supporting evidence |
| `PROMPTS.md` | AI intake prompts, output schema, and prompt evolution |
| `TESTS.md` | Automated tests, coverage, and execution instructions |

Detailed implementation decisions and current implementation status should be documented in their respective technical documents rather than duplicated here.

---

## 13. Final Product Principle

TokenWise should help users make informed LLM cost decisions through transparent assumptions, sourced pricing, deterministic calculations, and explainable recommendations.

The product must prioritize trustworthy estimates over impressive but unsupported savings claims.