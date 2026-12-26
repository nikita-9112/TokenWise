# TokenWise — Cost Engine Specification

**Status:** Implementation in progress. This document defines the assignment requirements, calculation rules, current implementation status, and remaining work.  
**Source:** Assignment PDF, pages 3–4.

## 1. Core Rules

All cost calculations, optimization calculations, and model recommendations must be performed using deterministic application code.

The LLM is used only to extract structured workload information. It must never calculate or invent:

- Model prices or token costs.
- Monthly or annual savings.
- Model quality tiers.
- Model recommendations.
- Optimization eligibility or discounts.

Use decimal-safe arithmetic for all monetary calculations. Do not rely on binary floating-point arithmetic for final currency totals.

## 2. Base Workload Quantities

For a workload line:

- `R` = requests per month.
- `I` = average input tokens per request.
- `O` = average output tokens per request.
- `P_in` = input price per million tokens.
- `P_out` = output price per million tokens.

Monthly token volumes:

- Input tokens = `R × I`
- Output tokens = `R × O`

Base monthly cost:

`(R × I / 1,000,000 × P_in) + (R × O / 1,000,000 × P_out)`

The engine must calculate and preserve:

- Monthly input cost.
- Monthly output cost.
- Total monthly baseline cost.

Zero requests or zero token volumes must produce the appropriate zero cost.

Negative or invalid inputs and prices must be rejected before calculation.

## 3. Required Optimization Levers

### A. Model Downgrade

Find alternative models whose task-specific quality classification satisfies the user's quality requirement.

Quality requirements:

- `must_stay_frontier`: Only frontier candidates are eligible.
- `good_enough`: Frontier and balanced candidates are eligible.
- `cheapest_that_works`: Frontier, balanced, and cost-efficient candidates are eligible.

The cheapest model is not automatically acceptable. Quality eligibility must be established before comparing prices.

The engine must:

1. Fetch task-specific suitability candidates.
2. Exclude candidates with insufficient evidence.
3. Apply the user's quality requirement.
4. Fetch applicable pricing for eligible models.
5. Calculate costs using identical workload volumes.
6. Compare eligible alternatives against the selected model.
7. Report the recommended alternative, its rationale, evidence, price, and trade-offs.

Recommendations must remain clearly marked as provisional where they are based on documentation or public evidence rather than experimental validation.

The selected model's baseline must not be silently replaced. Any optimized model scenario must be explicitly represented in the result.

### B. Prompt Caching

Apply caching only when the provider and model support the relevant caching feature and the repeated prefix satisfies documented eligibility requirements.

The calculation must distinguish:

- Repeated-prefix token volume.
- Eligible cached token volume.
- Cache-hit assumptions.
- Cache read pricing.
- Cache write pricing, where applicable.
- Cache lifetime and applicable eligibility restrictions.

Do not assume that every repeated token becomes a cache hit.

If the required provider/model eligibility or pricing information is unavailable, caching savings must be zero for that scenario rather than based on an unsupported assumption.

### C. Batch Pricing

Apply documented batch pricing only to the share of requests that can wait up to 24 hours.

The engine must:

1. Verify that batch pricing is available for the model.
2. Verify that the relevant model/task supports the batch feature.
3. Apply batch pricing only to eligible traffic.
4. Calculate input and output savings separately.
5. Avoid negative savings when batch pricing is more expensive than regular pricing.

If batch eligibility or applicable pricing cannot be established, batch savings must be zero.

### D. Routing

Apply a documented share of easy requests to a smaller, quality-eligible model while leaving the remaining traffic on the selected stronger model.

The calculation must:

1. Identify the stronger and smaller models.
2. Verify task-specific quality eligibility for the smaller model.
3. Calculate the cost of each traffic partition independently.
4. Ensure the routing shares sum to 100%.
5. Display the assumed traffic split and its rationale.

Routing is an estimate because request-level complexity distribution may not be available.

The engine must not treat routing share as a discount applied to the original cost. It must calculate the cost of both model partitions using their respective prices.

### E. Committed Capacity

The assignment instructs the candidate to assume a flat 20% discount off list price for Meterline committed capacity.

This must be clearly labelled as an **assignment assumption**, not a verified Meterline commercial offer.

Apply the discount only to explicitly defined eligible spend.

The eligible spend share and discount percentage must be visible in the assumptions.

## 4. Optimization Order and Double-Counting Prevention

The engine must calculate mutually exclusive traffic and model scenarios.

It must not calculate standalone maximum savings for every lever and simply add them together.

The following sequence defines the intended calculation order:

1. Calculate the baseline cost using the selected model's regular input and output prices.
2. Evaluate quality-eligible model alternatives and determine the model optimization scenario.
3. Partition eligible traffic for routing. Every request must belong to exactly one route.
4. Apply caching only to eligible repeated-prefix tokens on the traffic remaining in the relevant model scenario.
5. Apply batch pricing only to eligible requests remaining after the previous allocation.
6. Apply the committed-capacity assumption to explicitly defined eligible spend after the preceding optimizations.
7. Calculate the final optimized cost.
8. Reconcile total savings against the original baseline.

Each optimization lever must report its incremental savings contribution in the same sequence.

The engine must ensure:

- Routed traffic is not counted twice.
- Cached traffic is not also counted as batch-eligible traffic unless the actual pricing rules explicitly permit that combination.
- Model downgrade savings are not calculated again as routing savings for the same requests.
- Committed-capacity savings are calculated on remaining eligible spend, not on the original baseline when that would double-count savings.
- Unsupported optimization levers contribute zero.

The exact allocation rules and calculation order must be covered by automated tests.

## 5. Required Output Per Workload

The cost engine result must provide:

### Baseline

- Monthly input cost.
- Monthly output cost.
- Total monthly baseline cost.

### Model Recommendations

- Recommended model and rationale.
- Up to three eligible alternative models.
- Input and output pricing.
- Task-specific quality classification.
- Evidence source and trade-offs.
- Provisional status where applicable.

### Optimization Results

- Cost after each applied optimization lever.
- Savings contribution per lever.
- Final optimized monthly cost.
- Total monthly savings.
- Annualized savings (`monthly savings × 12`).

### Transparency

- Assumptions used.
- Unsupported or excluded optimizations.
- Pricing and quality evidence.
- Catalogue version or verification date.
- Any provisional quality assessments.

The engine must not present estimated savings as guaranteed savings.

## 6. Data Provenance and Catalogue

`MODEL_CATALOGUE.md` is the consolidated documentation source for model pricing, official pricing references, verification dates, and model quality information.

Every model price must have:

- An official provider pricing URL.
- A checked date.
- Applicable currency.
- Effective pricing information.

Every model quality placement must have supporting public evidence, such as:

- Provider documentation.
- Public benchmarks.
- Public leaderboards.

Model availability and prices must be rechecked during the assignment submission week.

Database pricing records must use applicable effective dates and current verification information.

Do not use stale or unverified model names or prices.

## 7. Current Implementation Status

This section records the implementation state established during the latest code and database review. It must be updated as implementation changes.

| Component | Current status | Remaining work |
|---|---|---|
| Baseline calculation | Implemented | Preserve existing validation and tests |
| Decimal-safe arithmetic | Implemented | Continue using Decimal for monetary calculations |
| Quality-based candidate filtering | Implemented | Preserve evidence-based eligibility |
| Alternative model recommendations | Implemented | Apply model selection to a separate optimization scenario |
| Actual model downgrade savings | Not implemented | Calculate optimized cost using an eligible alternative model |
| Prompt caching | Partially implemented | Add provider/model eligibility and missing cache assumptions |
| Batch pricing | Partially implemented | Verify model/task eligibility and allocation rules |
| Routing | Not implemented | Implement model partitions and routing cost calculation |
| Committed capacity | Implemented | Preserve assignment-assumption labelling |
| Combined optimization | Partially implemented | Extend calculation to include downgrade and routing without double-counting |

### 7.1 Existing Pricing Data

The `model_prices` table currently provides:

- Regular input price.
- Regular output price.
- Cached input price.
- Batch input price.
- Batch output price.
- Currency.
- Effective dates.
- Official source URL.
- Checked date.

The current pricing schema does not separately store:

- Cache write pricing.
- Cache lifetime or TTL.
- Provider/model cache eligibility.
- Provider/model batch capability metadata.

These limitations must be respected when calculating optimization savings. Missing information must not be replaced with invented provider capabilities or pricing.

### 7.2 Existing Suitability Data

The `model_suitability` table stores:

- Model ID.
- Task type.
- Provisional quality fit.
- Evidence type.
- Rationale.
- Evidence URL.
- Experimental validation status.

Suitability records are documentation-backed provisional assessments. They must not be presented as experimentally validated results unless actual validation has taken place.

The `quality_tiers` data remains separate from provisional suitability assessments.

### 7.3 Existing Calculation Assumptions

The current optimization assumptions include:

- `cacheHitRate`
- `routingShare`
- `committedCapacityEligibleShare`
- `committedCapacityDiscount`

The workload input includes:

- `repeatedPrefixShare`
- `batchEligibleShare`

These values are percentage-based and validated between 0 and 100.

The current routing assumption is not sufficient by itself to calculate routing savings. Model selection, quality eligibility, and traffic partition calculations are also required.

## 8. Required Automated Tests

The cost engine must cover at least the following cases:

1. Correct baseline input, output, and total cost calculation.
2. Zero requests and zero token volumes.
3. Model downgrade selects only quality-eligible task-specific candidates.
4. Model downgrade savings use the alternative model's actual pricing.
5. Cache savings respect provider/model eligibility and repeated-prefix share.
6. Batch savings apply only to supported, wait-eligible traffic.
7. Routing partitions traffic without counting requests twice.
8. Combined optimization proves that no lever double-counts savings.
9. Committed-capacity savings apply only to explicitly eligible remaining spend.
10. Invalid or negative workload inputs, prices, and assumptions are rejected.

The assignment requires at least five cost-engine tests, including a no-double-counting test. The broader list above is the recommended target.

Existing tests should be preserved and extended when adding missing functionality.

## 9. Completion Criteria

The cost engine must not be considered complete until:

- All required optimization levers have deterministic calculation logic.
- Model downgrade and routing use quality-eligible candidates.
- Cache and batch calculations respect supported pricing and eligibility.
- Combined optimization follows the defined allocation order.
- No-double-counting behavior is verified through automated tests.
- Invalid inputs are rejected before calculations.
- The final result exposes assumptions, exclusions, and savings contributions.
- Documentation accurately reflects implemented behavior.

**Important:** A recommendation or an available pricing field alone does not prove that an optimization has been implemented. Savings must only be reported when the corresponding calculation is implemented, tested, and supported by applicable pricing and eligibility evidence.