# TokenWise — MVP Scope and Acceptance Criteria

**Source:** Meterline assignment PDF, pages 2–4.  
**Rule:** All six features below are required. Bonus work must not delay them.

## 1. Workload input

Required provider coverage:
- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- At least one hosted open-weight model provider, such as Groq or Together

For each provider, include flagship, mid-tier and smallest model options that are current during the submission week. Verify exact model names and availability during research.

Each workload line must capture:
- Current provider and model
- Requests per month
- Average input tokens per request
- Average output tokens per request
- Task type: chat, classification/extraction, summarisation, code generation, RAG/Q&A, or agentic/multi-step
- Quality requirement: must stay frontier, good enough is fine, or cheapest that works
- Share of input that is a repeated prefix
- Share of requests that can wait up to 24 hours

Users can add multiple workload lines. Form state persists across reloads.

**Acceptance criteria**
- User can add, edit and remove workload lines.
- Required numeric values are validated and cannot be negative.
- Percentages are bounded from 0 to 100.
- Task type and quality requirement use the assignment's options.
- Reloading the page restores saved draft state.
- Unknown values are not silently guessed.

## 2. Plain-English intake

Use an LLM to transform a natural-language workload description into structured workload lines.

**Acceptance criteria**
- Full prompts and output schema are documented in `PROMPTS.md`.
- LLM returns structured/JSON output.
- Backend validates the output against a code-defined schema.
- Extracted values are shown for review and editing before calculation.
- Inferred values are visibly marked.
- Missing information remains unknown or is requested from the user; it is not fabricated.
- Timeout, provider error or invalid output falls back to manual input with a clear message.
- The app remains usable when AI is disabled.

## 3. Cost engine

For each workload line, calculate:
- Current monthly cost using published per-token prices.
- Eligible model downgrade options based on task-specific quality tiers and user requirement.
- Prompt-caching savings using provider-specific cache write/read prices and eligible repeated-prefix volume.
- Batch savings only for eligible traffic that can wait up to 24 hours.
- Routing savings for a documented share of easy requests, with the assumed split and rationale stated.
- Committed-capacity scenario using the assignment's flat 20% off list-price assumption.

**Acceptance criteria**
- All prices trace to official pricing sources in `PRICING_SOURCES.md`.
- Model placements trace to a benchmark, leaderboard or provider documentation in `MODEL_TIERS.md`.
- The optimization order and interactions are documented.
- No lever is applied to traffic or a model scenario that no longer exists after an earlier optimization.
- Cost logic is deterministic and independent of LLM output.
- Tests include at least one explicit no-double-counting case.

## 4. Results page

Must show:
- Current monthly spend
- Optimized monthly spend
- Annual savings
- Per-line current model/cost, recommended change, savings and one-sentence reason
- Top three model options per line, including price, quality tier and trade-off
- Chart showing contribution from downgrade, caching, batch and routing
- Meterline promotion when savings exceed $1,000/month
- Honest low-savings messaging below $50/month or for already-efficient workloads, with price-drop signup offer

Visual quality matters because users may screenshot and share the result.

## 5. Lead capture, storage and abuse protection

Capture:
- Email (required to save/email a report)
- Company name (optional)
- Role (optional)
- Monthly LLM spend band (optional)

Use a real backend database. Send a transactional email containing the report link.

Abuse protection required:
- Rate limiting per IP on lead form and LLM endpoint
- Maximum intake input length
- Hard daily spend cap of $5 on the LLM key
- Document behavior when the cap is reached

Secrets must stay server-side and out of source control.

## 6. Shareable result URL

**Acceptance criteria**
- Each report has a unique public URL.
- Public report contains models, volumes and savings.
- Public response excludes email and company name.
- Dynamic Open Graph image includes the savings figure.
- Twitter/X card metadata is included.
- Public report does not expose private database fields or secrets.

## 7. Bonus features — only after MVP

- Live prompt spot-check with tightly capped usage
- CSV usage import
- Price-change alerts
- Embeddable widget
- Launch blog post or X thread

## 8. Global assignment constraints

- Frontend may use React, Next.js, Vue, Svelte, SolidJS or vanilla; justify choice in `ARCHITECTURE.md`.
- TypeScript strongly preferred.
- No website builders or prebuilt dashboard templates.
- Deployed Lighthouse mobile targets: Performance >= 85, Accessibility >= 90, Best Practices >= 90.
- No secrets in repository or client bundle.
- LLM calls must go through server/serverless function.
- Visitor must not be able to cause more than $5/day spend on the LLM key.
