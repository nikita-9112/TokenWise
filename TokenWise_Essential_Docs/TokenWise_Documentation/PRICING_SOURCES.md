# PRICING_SOURCES.md

## Purpose

This document records official model documentation and pricing sources used by TokenWise.

**Verification date:** 22 December 2026  
**Base currency:** USD  
**Pricing unit:** USD per 1 million tokens  
**Pricing scope:** Standard API inference unless explicitly stated otherwise.

Prices are snapshots, not permanent guarantees. Provider prices, model availability, and API identifiers may change. Recheck official documentation before submission and before updating the database catalogue.

**Important:** A price marked as `Not verified` must not be treated as a confirmed discount or used to calculate guaranteed savings.

## 1. Official provider sources

| Provider | Official model documentation | Official pricing |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/models | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/models | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/models | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/models | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ | https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | https://docs.together.ai/docs/serverless/models | https://www.together.ai/pricing |

## 2. Pricing snapshots

All prices below are expressed in USD per million tokens.

### 2.1 OpenAI

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| GPT-6.3 Astra | gpt-6.3-astra | 8.00 | 40.00 |
| GPT-6.2 Sol | gpt-6.2-sol | 2.00 | 10.00 |
| GPT-6 Luna | gpt-6-luna | 0.10 | 0.50 |

Source: OpenAI official API pricing.

#### Cached input and Batch API pricing

| Model | Cached input | Batch input | Batch output |
|---|---:|---:|---:|
| GPT-6.3 Astra | 0.40 | 4.00 | 20.00 |
| GPT-6.2 Sol | 0.10 | 1.00 | 5.00 |
| GPT-6 Luna | 0.01 | 0.05 | 0.25 |

Notes:
- Cached input has separate pricing from standard input.
- Batch API processing has separate pricing from standard inference.
- Flex processing is a separate service tier and must not automatically be treated as Batch API pricing.
- Long-context requests may have different rates.
- Do not apply short-context pricing to requests that exceed the applicable context threshold.
- OpenAI documents different rates for requests exceeding 272,000 input tokens. Verify the applicable model-specific rates before implementing long-context pricing.
- Cache eligibility and actual cache hits are not guaranteed.

### 2.2 Anthropic

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Claude Fable 5.2 | claude-fable-5-2 | 8.00 | 40.00 |
| Claude Sonnet 5.6 | claude-sonnet-5-6 | 2.00 | 10.00 |
| Claude Haiku 5.5 | claude-haiku-5-5 | 0.10 | 0.50 |

#### Cached input and Batch pricing

| Model | Cached input | Batch input | Batch output | Batch discount |
|---|---:|---:|---:|---:|
| Claude Fable 5.2 | 0.20 | 4.00 | 20.00 | 50% |
| Claude Sonnet 5.6 | 0.10 | 1.00 | 5.00 | 50% |
| Claude Haiku 5.5 | 0.01 | 0.05 | 0.25 | 50% |

Source: Anthropic Claude Platform pricing.

Notes:
- Haiku pricing differs for prompts exceeding 100,000 input tokens: $0.50 input and $2.50 output per million tokens.

Cache writes are also separately charged:
- Up to 100K: $0.125 (5-minute), $0.20 (1-hour).
- Above 100K: $0.625 (5-minute), $1.00 (1-hour).

- Cache writes and cache reads have separate prices.
- Cached input pricing must not be confused with cache-write pricing.
- Batch API pricing is separate from standard inference.
- Verify exact API IDs, model availability, and applicable context-length pricing before database insertion.

### 2.3 Google Gemini

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Gemini 4 Carbon | gemini-4-carbon | 4.00 | 20.00 |
| Gemini 4 Neon | gemini-4-neon | 3.00 | 15.00 |
| Gemini Helium | gemini-helium | 1.50 | 7.50 |

#### Cached input and Batch pricing

| Model | Cached input | Batch input | Batch output |
|---|---:|---:|---:|
| Carbon | 0.20 | 2.00 | 10.00 |
| Neon | 0.15 | 1.50 | 7.50 |
| Helium | 0.075 | 0.75 | 3.75 |

Source: Google Gemini Developer API pricing.

Notes:
- The above values are the recorded pricing snapshot and require final model-specific verification against Google's official pricing page before database insertion.
- Thinking tokens are included in billed output tokens where applicable.
- Gemini 4 uses implicit caching; cache hits are not guaranteed.
- Carbon and Neon may have regional access restrictions.
- Google has announced cache-write pricing changes effective 12 January 2027. Do not apply future prices to the 22 December 2026 pricing snapshot.
- Batch prices must be verified for the exact model and applicable processing mode before being used by the cost engine.

### 2.4 Mistral

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Mistral Large 4 | mistral-large-4-0 | 0.70 | 2.10 |
| Mistral 5 Flash | mistral-5-flash | 0.21 | 0.60 |
| Mistral 5 Nano | mistral-5-nano | 0.105 | 0.30 |

#### Cached input and Batch pricing

| Model | Cached input | Batch pricing |
|---|---:|---|
| Mistral Large 4 | 0.07 | Not verified |
| Mistral 5 Flash | 0.025 | Not verified |
| Mistral 5 Nano | 0.0125 | Not verified |

Source: Mistral official inference pricing.

Notes:
- Regional inference may add a 10% premium where applicable.
- Flash and Nano are listed as Public Preview in the recorded snapshot. Their availability and pricing may change.
- Individual model licences must be checked before making licensing claims.
- Cached input rates are separate from normal input rates.
- Mistral supports prefix caching; actual cache hits depend on shared prefixes and token-block requirements.
- Some Mistral documentation refers to a 50% Batch discount. However, the exact model eligibility and applicable Batch rates have not been established for this catalogue.
- Therefore, Batch pricing is marked `Not verified` and must not be used to calculate savings until confirmed.

### 2.5 DeepSeek

#### Standard pricing

| Model | API model ID | Peak input | Peak output |
|---|---|---:|---:|
| DeepSeek V4 Pro | deepseek-v4-pro | 1.32 | 3.96 |
| DeepSeek V4.1 Flash | deepseek-flash | 0.30 | 1.20 |

#### Cache-hit and off-peak pricing

| Model | Peak cached input | Off-peak uncached input | Off-peak output |
|---|---:|---:|---:|
| DeepSeek V4 Pro | 0.044 | 0.66 | 1.98 |
| DeepSeek V4.1 Flash | 0.006 | 0.15 | 0.60 |

Batch discount: Not supported / Not documented in the recorded pricing source.

Source: DeepSeek official API pricing.

Notes:
- The official API pricing page identifies two distinct priced native API models in this catalogue.
- Peak input and output prices are used as the conservative standard baseline.
- DeepSeek V4 Pro peak cache-hit input price is $0.044 per million tokens.
- DeepSeek V4.1 Flash peak cache-hit input price is $0.006 per million tokens.
- Off-peak rates are half the corresponding peak rates in the recorded pricing schedule.
- Peak and off-peak rates depend on UTC time, weekdays, and Chinese public holidays.
- The API model ID `deepseek-flash` currently serves model version `DeepSeek-V4.1-Flash-1214` in the recorded snapshot.
- The current database pricing schema does not represent time-dependent pricing.
- Consequently, TokenWise must not claim that peak pricing applies to every request or calculate off-peak savings without modelling the applicable schedule.
- Batch discounts are not included because no applicable official Batch pricing has been established.

**Peak hours:** 01:00–04:00 and 06:00–10:00 UTC, Monday to Friday, excluding Chinese public holidays.

### 2.6 Together AI

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Kimi K3.1 Pro | moonshotai/Kimi-K3.1-Pro | 2.00 | 10.00 |
| GLM-5.3 | zai-org/GLM-5.3 | 1.26 | 3.96 |
| GLM-5.3 Flash | zai-org/GLM-5.3-Flash | 0.15 | 0.50 |

#### Cached input and Batch pricing

| Model | Cached input | Batch pricing |
|---|---:|---|
| Kimi K3.1 Pro | 0.20 | Not verified |
| GLM-5.3 | 0.234 | Not verified |
| GLM-5.3 Flash | 0.03 | Not verified |

Sources:
- https://docs.together.ai/docs/serverless/models
- https://www.together.ai/pricing

Purpose:
- Provide hosted open-weight model alternatives.
- Distinguish the original model developer from the inference provider.
- Store Together AI as the API provider for these entries.

Status:
- Three selected models have been identified in Together AI's official serverless catalogue.
- The selected models are Kimi K3.1 Pro, GLM-5.3, and GLM-5.3 Flash.
- Their recorded standard and cached input prices are included above.
- Individual model licences should be verified separately.
- Batch pricing has not been verified and is excluded from the initial pricing catalogue.

Important notes:
- These are Together-hosted models, not models operated through their original providers' APIs.
- Together AI provides serverless inference, with pricing based on token usage for the selected serverless models.
- The inference provider is Together AI; the original model developer should be recorded separately where applicable.
- Do not make blanket licensing claims for all selected models.
- Confirm that each model remains available for serverless inference before database insertion.

## 3. Pricing rules for TokenWise

1. Every stored price must have an official source URL.
2. Every stored price must have a verification timestamp.
3. Store prices per one million tokens.
4. Preserve historical prices using `effective_from` and `effective_to`.
5. Never overwrite historical pricing records.
6. Cached input pricing must be stored separately from ordinary input pricing.
7. Batch pricing must be stored separately from standard pricing.
8. Use USD as the initial calculation currency.
9. Do not invent missing prices or discounts.
10. Do not infer model quality from price or parameter count.
11. Do not treat unverified pricing as a confirmed optimization.
12. Record the inference provider separately from the original model developer when they differ.
13. Keep model catalogue categories separate from task-specific quality tiers.

## 4. Known limitations

- DeepSeek currently has only two verified native API model entries in this catalogue. Do not fabricate a third native DeepSeek model to satisfy the three-model-per-provider target.
- Together AI provides hosted alternatives, but these must remain identified as Together-hosted models rather than native APIs from the original model developers.
- Provider pricing can change during the assignment.
- Some providers have context-length-dependent prices.
- Some providers have time-dependent prices.
- Some providers have separate cache-write and cache-read charges.
- Cache hits are not guaranteed merely because a workload contains repeated prefixes.
- Batch eligibility and discounts may vary by model and provider.
- Regional pricing and availability may affect actual costs.
- The initial pricing schema does not represent every provider-specific pricing condition.

These limitations must be considered when calculating costs and savings. If the pricing schema cannot represent a particular condition, TokenWise must either exclude that optimization or clearly label the assumption.

## 5. Reverification before submission

Before submitting TokenWise:

- Revisit all six official provider pricing sources.
- Verify every active model ID against its official model catalogue.
- Verify standard input and output prices.
- Verify cache rates separately, including cache-write and cache-read differences where applicable.
- Verify Batch pricing and eligibility separately.
- Check model retirement and replacement notices.
- Check regional and context-length restrictions.
- Verify model-specific licences before making open-weight or licensing claims.
- Update `checked_at`, `effective_from`, and `effective_to` where applicable.
- Ensure the UI does not present unsupported optimizations or unverified discounts as guaranteed savings.

**Implementation rule:** The cost engine must use only pricing conditions represented accurately in the database. Unsupported or unverified pricing conditions must not silently produce estimated savings.