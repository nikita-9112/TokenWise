# TokenWise — Product Specification

**Status:** Planning baseline  
**Working product name:** TokenWise (provisional; confirm name, domain and trademark availability before public launch)  
**Assignment:** Meterline — Web Development Intern Assignment, Round 1  
**Source of requirements:** Uploaded assignment PDF, pages 1–8

## 1. Product summary

TokenWise is a free web application that helps engineers and founders estimate whether their LLM workloads could be served more economically. A user describes one or more workloads, receives an explainable cost breakdown and optimization suggestions, and can save and share a privacy-safe report.

The product is also a lead-generation asset for Meterline. It should identify teams with substantial, potentially inefficient LLM workloads without making exaggerated or unsupported savings claims.

## 2. Problem

Teams often select one model at launch and continue sending every request to it. Simple classification, extraction or summarization requests may not require a frontier model. Teams may also overlook provider-supported prompt caching and batch pricing. As a result, API spending can grow without a clear understanding of which workloads can safely use cheaper options.

## 3. Target users

Primary users:
- Software engineers responsible for LLM-backed features.
- Technical founders building products that use LLM APIs.
- Engineering leads responsible for API spend and model selection.

The exact initial customer persona and acquisition channels must be validated through the required three real customer conversations and documented in `GTM.md`.

## 4. Product promise

Help a user understand:
1. What their described workload may cost at current published list prices.
2. Which alternative models may satisfy their stated task and quality requirements.
3. Which eligible pricing mechanisms may reduce estimated costs.
4. Which assumptions and trade-offs affect the estimate.
5. Whether Meterline's assumed committed-capacity discount could further reduce the estimate.

The product provides estimates, not guaranteed bills or quality guarantees.

## 5. Core user journey

1. Visitor opens the application without creating an account.
2. Visitor adds one or more workload lines manually, or describes workloads in plain English.
3. If AI intake is used, extracted fields are validated and shown for review. Inferred or unknown values are clearly marked.
4. User edits/confirms the workload.
5. Deterministic backend code calculates costs and eligible optimizations.
6. Results show headline totals, per-workload explanations, top-three model options and savings contributions.
7. User may enter an email after seeing results to save/receive the report.
8. A report receives a unique public URL. Public output excludes email and company name.
9. If estimated savings exceed the assignment's $1,000/month threshold, Meterline is surfaced prominently. If savings are below $50/month or the setup is already efficient, the product is honest and offers price-drop alerts instead.

## 6. Non-goals for the MVP

- Replacing a production LLM gateway or routing live customer traffic.
- Guaranteeing that a cheaper model has equivalent output quality.
- Automatically changing a user's production model.
- Requiring account creation or login.
- Treating LLM-generated cost calculations as authoritative.
- Building bonus features before all six MVP features work end to end.

## 7. Product principles

- Explain assumptions; do not hide them.
- Never invent token counts, prices, benchmarks or savings.
- Keep cost calculations deterministic and testable.
- Let users review and edit AI-extracted data before calculation.
- Degrade gracefully to manual input when AI is unavailable.
- Keep private lead details out of public reports.
- Prefer a useful, trustworthy estimate over an impressive but misleading number.

## 8. Success criteria

The MVP is successful when a new visitor can complete the journey without login, receive a reproducible report based on reviewed inputs and sourced prices, optionally receive it by email, and share a privacy-safe URL.

Quantitative product metrics will be defined in `METRICS.md` after customer discovery.
