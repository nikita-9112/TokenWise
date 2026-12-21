# TokenWise — Assignment Deliverable Checklist

Use this as the final submission audit. The assignment says missing items can cause automatic rejection.

## Submission
- [ ] Public GitHub repository URL
- [ ] Live deployed URL, reachable without local machine access
- [ ] One Google Form response containing all requested items
- [ ] Submitted before deadline (release date + 6 days, 11:59 PM IST)

## Required root-level engineering files
- [ ] `README.md` — 2–3 sentence summary, 3+ screenshots, demo video, quick start, env vars, 5 decisions, deployed URL
- [ ] `ARCHITECTURE.md` — system diagram, data flow, stack rationale, LLM cost/latency bounds, 10,000 reports/day discussion
- [ ] `BUILD_LOG.md` — six dated entries, exact required format
- [ ] `RETRO.md` — all five questions, 150–400 words each
- [ ] `TESTS.md` — all automated tests, file names, coverage and run command; minimum 8 tests
- [ ] `.github/workflows/ci.yml` — lint, type-check and tests on every push to `main`; latest commit green
- [ ] `PRICING_SOURCES.md` — every engine price, official URL and checked date
- [ ] `MODEL_TIERS.md` — quality tiers per task type, evidence for each placement and judgment notes
- [ ] `PROMPTS.md` — full prompts, output schema, rationale and failed experiments

## Required entrepreneurial files
- [ ] `GTM.md` — 300–700 words, exact target user and first 100 users plan
- [ ] `UNIT_ECONOMICS.md` — 300–700 words, assumptions and calculations
- [ ] `CUSTOMER_CONVERSATIONS.md` — three real interviews, 150–300 words each, 10–15 minutes each
- [ ] `LANDING_COPY.md` — headline, subheadline, CTA, labelled mocked social proof, five FAQs
- [ ] `METRICS.md` — 200–500 words, North Star, three input metrics, instrumentation and change threshold

## MVP feature audit
- [ ] Workload input: six providers, three model sizes per provider, all required fields, multiple lines, persistence
- [ ] Plain-English intake: structured output, schema validation, review/edit, inferred markers, manual fallback
- [ ] Cost engine: baseline, downgrade, caching, batch, routing, 20% committed-capacity assumption, no double-counting
- [ ] Results: headline totals, per-line explanation, top-three options, lever chart, high/low savings behavior
- [ ] Lead capture: email and optional fields, real database, transactional email, rate limits, max input and $5/day LLM cap
- [ ] Shareable URL: unique public ID, PII excluded, dynamic OG image and Twitter/X tags

## Engineering and quality
- [ ] At least 8 automated tests
- [ ] At least 5 cost-engine tests, including no-double-counting
- [ ] At least 2 LLM-output validation tests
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
