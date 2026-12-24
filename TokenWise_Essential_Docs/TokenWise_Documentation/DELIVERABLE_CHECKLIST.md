# TokenWise — Assignment Deliverable Checklist

Use this as the final submission audit. The assignment says missing items can cause automatic rejection.

## Submission
- [ ] Public GitHub repository URL
- [ ] Live deployed URL, reachable without local machine access
- [ ] One Google Form response containing all requested items
- [ ] Submitted before deadline (release date + 6 days, 11:59 PM IST)

## Required root-level engineering files
- [ ] `README.md` — 2–3 sentence summary, 3+ screenshots, demo video, quick start, env vars, 5 decisions, deployed URL
- [x] `ARCHITECTURE.md` — system diagram, data flow, stack rationale, LLM cost/latency bounds, 10,000 reports/day discussion
- [ ] `BUILD_LOG.md` — six dated entries, exact required format
- [ ] `RETRO.md` — all five questions, 150–400 words each
- [ ] `TESTS.md` — all automated tests, file names, coverage and run command; minimum 8 tests
- [ ] `.github/workflows/ci.yml` — lint, type-check and tests on every push to `main`; latest commit green
- [x] `PRICING_SOURCES.md` — every engine price, official URL and checked date
- [x] `MODEL_TIERS.md` — quality tiers per task type, evidence for each placement and judgment notes
- [x] `PROMPTS.md` — full prompts, output schema, rationale and failed experiments

## Required entrepreneurial files
- [ ] `GTM.md` — 300–700 words, exact target user and first 100 users plan
- [ ] `UNIT_ECONOMICS.md` — 300–700 words, assumptions and calculations
- [ ] `CUSTOMER_CONVERSATIONS.md` — three real interviews, 150–300 words each, 10–15 minutes each
- [ ] `LANDING_COPY.md` — headline, subheadline, CTA, labelled mocked social proof, five FAQs
- [ ] `METRICS.md` — 200–500 words, North Star, three input metrics, instrumentation and change threshold

## MVP feature audit
- [x] Workload input: six providers, model catalogue, all required workload fields, multiple lines, LocalStorage persistence. **Note:** DeepSeek currently has two native API models; the other five providers have three each.
- [x] Plain-English intake: Groq structured output, Zod validation, review/edit, missing-information feedback and manual fallback.
- [ ] Cost engine: baseline, downgrade, caching, batch, routing, committed-capacity assumption and no double-counting. **Routing savings are not yet implemented.**
- [x] Results: headline totals, per-workload breakdown, top-three recommendations, cost comparison and optimization savings visualizations.
- [x] Lead capture: email and optional fields, Neon database, Resend transactional email, rate limits, maximum AI input length and $1/day estimated application-level Groq spend cap.
- [ ] Shareable URL: unique public ID and PII exclusion implemented; dynamic OG image and Twitter/X metadata pending.

## Engineering and quality
- [x] At least 8 automated tests
- [x] At least 5 cost-engine tests, including no-double-counting
- [x] At least 2 LLM-output validation tests
- [ ] Commits on at least 5 distinct calendar days within the 6-day window
- [ ] Meaningful Conventional Commit messages preferred
- [ ] No secrets in Git history or client bundle
- [ ] Lighthouse mobile: Performance >= 85, Accessibility >= 90, Best Practices >= 90
- [ ] Public deployment verified
- [ ] Demo video and 3+ screenshots included

## Ground rules
- [ ] AI coding tool usage disclosed honestly in `RETRO.md`
- [ ] Three customer conversations are real; no invented quotes or interviews
- [ ] Pricing and benchmark evidence verified
- [ ] Assumptions and ambiguity decisions recorded
- [ ] Bonus features attempted only after MVP works end to end
