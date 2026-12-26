

# TokenWise — Assignment Deliverable Checklist

Use this as the final submission audit. The assignment says missing items can cause automatic rejection.

## Submission

- [x] Public GitHub repository URL
- [x] Live deployed URL, reachable without local machine access
- [ ] One Google Form response containing all requested items
- [ ] Submitted before deadline (release date + 6 days, 11:59 PM IST)

## Required root-level engineering files

- [ ] `README.md` — 2–3 sentence summary, 3+ screenshots, demo video, quick start, env vars, 5 decisions, deployed URL
- [x] `ARCHITECTURE.md` — system diagram, data flow, stack rationale, LLM cost/latency bounds, 10,000 reports/day discussion
- [ ] `BUILD_LOG.md` — six dated entries, exact required format. Day 1–5 recorded; Day 6 pending.
- [ ] `RETRO.md` — all five questions, 150–400 words each
- [x] `TESTS.md` — all automated tests, file names, coverage and run command; minimum 8 tests
- [ ] `.github/workflows/ci.yml` — lint, type-check and tests on every push to `main`; latest commit green
- [x] `MODEL_CATALOGUE.md` — consolidated model-tier and pricing documentation, including official pricing sources, checked dates, quality tiers per task type, evidence and judgment notes
- [x] `PROMPTS.md` — full prompts, output schema, rationale and failed experiments

**Documentation consolidation:** `PRICING_SOURCES.md` and `MODEL_TIERS.md` have been consolidated into `MODEL_CATALOGUE.md`. Use the consolidated file as the source of truth rather than maintaining duplicate documents.

## Required entrepreneurial files

- [ ] `GTM.md` — 300–700 words, exact target user and first 100 users plan
- [ ] `UNIT_ECONOMICS.md` — 300–700 words, assumptions and calculations
- [ ] `CUSTOMER_CONVERSATIONS.md` — three real interviews, 150–300 words each, 10–15 minutes each
- [ ] `LANDING_COPY.md` — headline, subheadline, CTA, labelled mocked social proof, five FAQs
- [ ] `METRICS.md` — 200–500 words, North Star, three input metrics, instrumentation and change threshold

## MVP feature audit

- [x] Workload input: six providers, model catalogue, all required workload fields, multiple lines, LocalStorage persistence. **Note:** DeepSeek currently has two native API models; the other five providers have three each.
- [x] Plain-English intake: Groq structured output, Zod validation, review/edit, missing-information feedback and manual fallback.
- [x] Cost engine: baseline, model downgrade, caching, batch, routing, committed-capacity assumption and no double-counting.
  **Note:** All five cost-engine optimization components are implemented. Model downgrade savings remain informational, while routing savings are incorporated into optimized cost. Caching and batch support have documented limitations.
- [x] Results: headline totals, per-workload breakdown, top-three recommendations, cost comparison and optimization savings visualizations.
- [x] Lead capture: email and optional fields, Neon database, Resend transactional email, rate limits, maximum AI input length and $1/day estimated application-level Groq spend cap.
- [x] Shareable URL: unique public ID, public report retrieval, PII exclusion, dynamic Open Graph image and social-sharing metadata. WhatsApp preview verified after deployment.

## Engineering and quality

- [x] At least 8 automated tests
- [x] At least 5 cost-engine tests, including no-double-counting
- [x] At least 2 LLM-output validation tests
- [x] Commits on at least 5 distinct calendar days within the 6-day window
- [x] Meaningful Conventional Commit messages preferred
- [x] No secrets in Git history or client bundle
- [x] Lighthouse mobile: Performance >= 85, Accessibility >= 90, Best Practices >= 90
- [x] Public deployment verified
- [ ] Demo video and 3+ screenshots included

**Latest Lighthouse audit recorded:**

- Performance: 94
- Accessibility: 91
- Best Practices: 100
- SEO: 82

Verify that these scores are from the mobile audit before marking the mobile Lighthouse requirement complete.

## Ground rules

- [ ] AI coding tool usage disclosed honestly in `RETRO.md`
- [ ] Three customer conversations are real; no invented quotes or interviews
- [ ] Pricing and benchmark evidence verified
- [ ] Assumptions and ambiguity decisions recorded
- [ ] Bonus features attempted only after MVP works end to end
