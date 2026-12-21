# TokenWise — Cost Engine Specification

**Status:** Design contract; formulas must be implemented and tested before claiming savings.  
**Source:** Assignment PDF, pages 3–4.

## 1. Core rule

All cost calculations and recommendations are deterministic code. The LLM is used only to extract structured workload information. It must never calculate or invent costs, prices, savings, quality tiers or model recommendations.

## 2. Base workload quantities

For a workload line:

- `R` = requests per month
- `I` = average input tokens per request
- `O` = average output tokens per request
- `P_in` = input price per million tokens
- `P_out` = output price per million tokens

Monthly token volumes:

- Input tokens = `R × I`
- Output tokens = `R × O`

Base monthly cost:

`(R × I / 1,000,000 × P_in) + (R × O / 1,000,000 × P_out)`

Use decimal-safe arithmetic or a money library. Avoid relying on binary floating-point for final currency totals.

## 3. Required optimization levers

### A. Model downgrade
Find candidate models whose task-specific quality tier satisfies the user's quality requirement. Compare their prices using the same workload volumes. The cheapest candidate is not automatically acceptable unless its evidence-backed tier meets the requirement.

### B. Prompt caching
Only apply where the provider/model supports caching and the repeated prefix meets provider-specific eligibility requirements. Model cache writes, cache reads, cache lifetime and cache-hit assumptions separately. Do not treat every repeated token as a cache hit without stating an assumption.

### C. Batch pricing
Only apply the provider's documented batch price to the share of requests the user says can wait up to 24 hours, and only where the provider's batch feature supports the relevant model/task.

### D. Routing
Apply a documented share of easy requests to a smaller model and leave the remaining share on the selected stronger model. The assumed split and its rationale must be visible. This is an estimate because the user may not provide request-level complexity distribution.

### E. Committed capacity
The assignment instructs the candidate to assume a flat 20% discount off list price for Meterline committed capacity. Label this clearly as an assignment assumption, not a verified Meterline commercial offer.

## 4. Avoiding double-counting

The engine must model mutually exclusive traffic/model scenarios. Do not calculate each lever's standalone maximum saving and simply add the results.

Proposed approach:
1. Establish baseline current-model cost.
2. Choose the model scenario for each workload according to quality requirement.
3. Partition eligible traffic for routing so each request belongs to exactly one route.
4. Apply caching only to eligible repeated-prefix tokens on the model and traffic that remain in that scenario.
5. Apply batch pricing only to eligible requests that remain and can wait.
6. Apply the committed-capacity assumption to the explicitly defined eligible spend scenario.
7. Reconcile the final optimized cost against the baseline and report each incremental lever contribution in the same sequence.

The exact ordering and interaction rules must be encoded in tests and described to the user. If a provider does not support a lever for a model, that lever contributes zero for that scenario.

## 5. Required output per workload

- Baseline monthly input cost
- Baseline monthly output cost
- Baseline total
- Recommended model and rationale
- Top three eligible model options, with price, task-specific quality tier and trade-off
- Incremental cost after each applied lever
- Savings contribution per lever
- Final optimized monthly cost
- Monthly savings
- Annualized savings (`monthly savings × 12`)
- Assumptions, exclusions and source/catalogue version

## 6. Data provenance

Every model price must have an official pricing URL and checked date in `PRICING_SOURCES.md`. Every model quality placement must have a public benchmark, leaderboard or provider documentation reference in `MODEL_TIERS.md`.

Do not use stale or unverified model names/prices. Re-check during the submission week and store the checked date.

## 7. Required tests

At minimum:
1. Base input/output cost calculation.
2. Zero requests or zero token volume.
3. Model downgrade only selects eligible task-tier candidates.
4. Cache savings respect provider eligibility and repeated-prefix share.
5. Batch savings apply only to wait-eligible traffic.
6. Routing partitions traffic without counting requests twice.
7. A combined-levers test proves no double-counting.
8. Invalid/negative input is rejected before calculation.

The assignment requires at least five cost-engine tests, including one no-double-counting test. The broader list above is a recommended target.
