# TokenWise — Model Catalogue and Pricing

## 1. Purpose

This document defines the selected model catalogue used by TokenWise, including provider-wise model categories, API identifiers, official documentation sources, and pricing records.

The assignment expects six providers with three model categories:

1. Flagship
2. Mid-tier
3. Smallest / cost-efficient

These categories help TokenWise present alternative models and compare potential cost savings.

**Important distinction:**

Catalogue categories describe a model's relative position within a provider's selected catalogue. They do not establish task-specific quality or suitability.

Task-specific model evaluation, evidence, and suitability assessments are documented separately in `MODEL_EVALUATION.md`.

**Verification date:** 22 December 2026  
**Base currency:** USD  
**Pricing unit:** USD per 1 million tokens  
**Pricing scope:** Standard API inference unless explicitly stated otherwise.

Prices and model availability are snapshots, not permanent guarantees. Recheck official documentation before submission and before updating the database catalogue.

A price marked as `Not verified` must not be treated as a confirmed discount or used to calculate guaranteed savings.

---

## 2. Catalogue Category Definitions

| Category | Meaning | Typical use |
|---|---|---|
| Flagship | Provider's selected high-capability model | Complex reasoning, demanding coding, difficult agentic workloads |
| Mid-tier | Balanced capability, speed, and cost | General coding, summarisation, RAG, business workloads |
| Smallest | Selected cost-efficient model | Classification, extraction, routine chat, high-volume workloads |

These are practical catalogue categories, not universal benchmark rankings or strict parameter-count classifications.

A flagship model is not automatically required for every workload. Similarly, a low-cost model is not automatically suitable for every task.

---

## 3. Selected Model Catalogue

### 3.1 OpenAI

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | GPT-6.3 Astra | `gpt-6.3-astra` | Selected high-capability model for demanding reasoning and coding. |
| Mid-tier | GPT-6.2 Sol | `gpt-6.2-sol` | Balanced model for everyday work, coding, and agent workloads. |
| Smallest | GPT-6 Luna | `gpt-6-luna` | Cost-efficient model for focused, high-volume tasks. |

Official sources:

- Model catalogue: https://developers.openai.com/api/docs/models
- Model selection: https://developers.openai.com/api/docs/guides/model-selection
- Pricing: https://developers.openai.com/api/docs/pricing

**Status:** Selected catalogue entries. Recheck API availability before insertion.

### 3.2 Anthropic

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | Claude Fable 5.2 | `claude-fable-5-2` | Selected for demanding reasoning and long-horizon agentic work. |
| Mid-tier | Claude Sonnet 5.6 | `claude-sonnet-5-6` | Balanced speed and intelligence for coding, analysis, and agentic tasks. |
| Smallest | Claude Haiku 5.5 | `claude-haiku-5-5` | Selected for high-volume and latency-sensitive tasks. |

Official sources:

- Model overview: https://platform.claude.com/docs/en/models/overview
- Model documentation: https://platform.claude.com/docs/en/about-claude/models
- Pricing: https://platform.claude.com/docs/en/about-claude/pricing

**Status:** Selected catalogue entries. Recheck API availability and pricing conditions before insertion.

### 3.3 Google Gemini

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | Gemini 4 Carbon | `gemini-4-carbon` | Selected as the higher-capability catalogue option. |
| Mid-tier | Gemini 4 Neon | `gemini-4-neon` | Selected as the balanced catalogue option. |
| Smallest | Gemini Helium | `gemini-helium` | Selected as the cost-efficient execution option. |

Official sources:

- Model catalogue: https://ai.google.dev/gemini-api/docs/models
- Pricing: https://ai.google.dev/gemini-api/docs/pricing

**Status:** Provisional.

Important:

- Exact API identifiers, availability, and model-specific prices must be verified against the official Gemini Developer API catalogue.
- Do not treat descriptions or availability in Google Antigravity as proof of Gemini Developer API availability.
- Do not insert these entries into the active database catalogue until API verification is complete.
- Cached and Batch pricing must also be verified for each exact model.

### 3.4 Mistral

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | Mistral Large 4 | `mistral-large-4-0` | Selected for agentic coding and demanding workloads. |
| Mid-tier | Mistral 5 Flash | `mistral-5-flash` | Balanced performance and serving efficiency for agentic and coding workloads. |
| Smallest | Mistral 5 Nano | `mistral-5-nano` | Cost-efficient model for high-volume and latency-sensitive workloads. |

Official sources:

- Model catalogue: https://docs.mistral.ai/models
- Pricing: https://docs.mistral.ai/inference/pricing

**Status:** Selected catalogue entries.

Important:

- Mistral 5 Flash and Mistral 5 Nano are listed as Public Preview in the recorded snapshot.
- Preview availability and pricing can change.
- Verify individual model licences before making licensing claims.
- Do not infer task-specific quality from catalogue categories.

### 3.5 DeepSeek

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | DeepSeek V4 Pro | `deepseek-v4-pro` | Higher-capability option in the selected native DeepSeek API catalogue. |
| Smallest | DeepSeek V4.1 Flash | `deepseek-flash` | Cost-efficient option for high-volume and lower-cost workloads. |
| Mid-tier | Not available in selected native API catalogue | — | No third native API model is included. |

Official source:

- API pricing and model identifiers: https://api-docs.deepseek.com/quick_start/pricing/

**Status:** Two selected native API models.

Important assignment limitation:

- The recorded official DeepSeek API pricing catalogue identifies two distinct priced native API models.
- TokenWise uses these two models rather than inventing a third model.
- A DeepSeek-family model hosted by another inference provider must be recorded under that hosting provider, not misrepresented as a native DeepSeek API entry.
- This limitation will be documented honestly in the project submission.

### 3.6 Together AI

| Category | Model | API model ID | Original model developer | Selection rationale |
|---|---|---|---|---|
| Flagship | Kimi K3.1 Pro | `moonshotai/Kimi-K3.1-Pro` | Moonshot AI | Selected high-capability hosted model. |
| Mid-tier | GLM-5.3 | `zai-org/GLM-5.3` | Z.ai | Balanced hosted model for general workloads. |
| Smallest | GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | Z.ai | Cost-efficient hosted option for high-volume workloads. |

Official sources:

- Serverless models: https://docs.together.ai/docs/serverless/models
- Pricing: https://www.together.ai/pricing

**Status:** Selected Together AI serverless catalogue entries.

Important:

- Together AI is the inference provider for these entries.
- The original model developer must remain separately identifiable.
- These are not native API entries from Moonshot AI or Z.ai.
- Verify each model's licence independently.
- Batch pricing is not included unless verified for the selected model.

---

## 4. Catalogue Summary

| Provider | Flagship | Mid-tier | Smallest | Selected models |
|---|---:|---:|---:|---:|
| OpenAI | 1 | 1 | 1 | 3 |
| Anthropic | 1 | 1 | 1 | 3 |
| Google Gemini | 1 | 1 | 1 | 3 |
| Mistral | 1 | 1 | 1 | 3 |
| DeepSeek | 1 | Not available | 1 | 2 |
| Together AI | 1 | 1 | 1 | 3 |
| **Total** | **6** | **5** | **6** | **17** |

The initial selected catalogue contains 17 model entries.

The three-model-per-provider target is met for five providers. DeepSeek has two selected native API entries, and this limitation is explicitly documented.

Google's three entries remain provisional until their exact API availability is verified.

---

## 5. Official Provider Documentation and Pricing Sources

| Provider | Official model documentation | Official pricing |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/models | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/models | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/models | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/models | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ | https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | https://docs.together.ai/docs/serverless/models | https://www.together.ai/pricing |

The pricing records below are the snapshots recorded on 22 December 2026. Model-specific availability and pricing conditions must be rechecked before production use.

---

## 6. Pricing Snapshots

All prices are expressed in USD per million tokens.

### 6.1 OpenAI

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| GPT-6.3 Astra | `gpt-6.3-astra` | 8.00 | 40.00 |
| GPT-6.2 Sol | `gpt-6.2-sol` | 2.00 | 10.00 |
| GPT-6 Luna | `gpt-6-luna` | 0.10 | 0.50 |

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
- OpenAI documents different rates for requests exceeding 272,000 input tokens. Verify applicable model-specific rates before implementing long-context pricing.
- Cache eligibility and actual cache hits are not guaranteed.

### 6.2 Anthropic

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Claude Fable 5.2 | `claude-fable-5-2` | 8.00 | 40.00 |
| Claude Sonnet 5.6 | `claude-sonnet-5-6` | 2.00 | 10.00 |
| Claude Haiku 5.5 | `claude-haiku-5-5` | 0.10 | 0.50 |

#### Cached input and Batch pricing

| Model | Cached input | Batch input | Batch output | Batch discount |
|---|---:|---:|---:|---:|
| Claude Fable 5.2 | 0.20 | 4.00 | 20.00 | 50% |
| Claude Sonnet 5.6 | 0.10 | 1.00 | 5.00 | 50% |
| Claude Haiku 5.5 | 0.01 | 0.05 | 0.25 | 50% |

Source: Anthropic Claude Platform pricing.

Notes:

- Haiku pricing differs for prompts exceeding 100,000 input tokens: $0.50 input and $2.50 output per million tokens.
- Cache writes are also separately charged:
  - Up to 100K: $0.125 for 5-minute writes and $0.20 for 1-hour writes.
  - Above 100K: $0.625 for 5-minute writes and $1.00 for 1-hour writes.
- Cache writes and cache reads have separate prices.
- Cached input pricing must not be confused with cache-write pricing.
- Batch API pricing is separate from standard inference.
- Verify exact API IDs, model availability, and applicable context-length pricing before database insertion.

### 6.3 Google Gemini

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Gemini 4 Carbon | `gemini-4-carbon` | 4.00 | 20.00 |
| Gemini 4 Neon | `gemini-4-neon` | 3.00 | 15.00 |
| Gemini Helium | `gemini-helium` | 1.50 | 7.50 |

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

### 6.4 Mistral

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Mistral Large 4 | `mistral-large-4-0` | 0.70 | 2.10 |
| Mistral 5 Flash | `mistral-5-flash` | 0.21 | 0.60 |
| Mistral 5 Nano | `mistral-5-nano` | 0.105 | 0.30 |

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
- Some Mistral documentation refers to a 50% Batch discount. However, exact model eligibility and applicable Batch rates have not been established for this catalogue.
- Therefore, Batch pricing is marked `Not verified` and must not be used to calculate savings until confirmed.

### 6.5 DeepSeek

#### Standard pricing

| Model | API model ID | Peak input | Peak output |
|---|---|---:|---:|
| DeepSeek V4 Pro | `deepseek-v4-pro` | 1.32 | 3.96 |
| DeepSeek V4.1 Flash | `deepseek-flash` | 0.30 | 1.20 |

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

### 6.6 Together AI

#### Standard pricing

| Model | API model ID | Input | Output |
|---|---|---:|---:|
| Kimi K3.1 Pro | `moonshotai/Kimi-K3.1-Pro` | 2.00 | 10.00 |
| GLM-5.3 | `zai-org/GLM-5.3` | 1.26 | 3.96 |
| GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | 0.15 | 0.50 |

#### Cached input and Batch pricing

| Model | Cached input | Batch pricing |
|---|---:|---|
| Kimi K3.1 Pro | 0.20 | Not verified |
| GLM-5.3 | 0.234 | Not verified |
| GLM-5.3 Flash | 0.03 | Not verified |

Sources:

- Serverless models: https://docs.together.ai/docs/serverless/models
- Pricing: https://www.together.ai/pricing

Notes:

- Together AI provides hosted inference for these selected models.
- Kimi models are developed by Moonshot AI.
- GLM models are developed by Z.ai.
- These are Together-hosted models, not models operated through their original providers' APIs.
- The inference provider is Together AI; the original model developer should be recorded separately.
- Individual model licences should be verified separately.
- Batch pricing has not been verified and is excluded from the initial pricing catalogue.
- Confirm that each model remains available for serverless inference before database insertion.

---

## 7. Pricing Rules for TokenWise

1. Every stored price must have an official source URL.
2. Every stored price must have a verification date.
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
13. Keep catalogue categories separate from task-specific quality tiers.
14. Apply provider-specific context-length, regional, cache, and time-dependent conditions only when they are represented accurately.
15. Do not calculate guaranteed savings from cache or Batch pricing unless the workload and model are eligible.

---

## 8. Known Limitations

- DeepSeek currently has only two selected native API model entries in this catalogue. Do not fabricate a third native DeepSeek model to satisfy the three-model-per-provider target.
- Together AI provides hosted alternatives, but these must remain identified as Together-hosted models rather than native APIs from the original model developers.
- Google Gemini's selected entries remain provisional until exact API availability and pricing are verified.
- Provider pricing can change during the assignment.
- Some providers have context-length-dependent prices.
- Some providers have time-dependent prices.
- Some providers have separate cache-write and cache-read charges.
- Cache hits are not guaranteed merely because a workload contains repeated prefixes.
- Batch eligibility and discounts may vary by model and provider.
- Regional pricing and availability may affect actual costs.
- The initial pricing schema does not represent every provider-specific pricing condition.

These limitations must be considered when calculating costs and savings. If the pricing schema cannot represent a particular condition, TokenWise must either exclude that optimization or clearly label the assumption.

---

## 9. Reverification Before Submission

Before submitting TokenWise:

### Model catalogue verification

- Verify all 17 selected model entries.
- Confirm exact API model identifiers.
- Confirm provider ownership and inference provider.
- Check active, preview, deprecated, and retired status.
- Verify the three Google Gemini API entries.
- Preserve the two-model DeepSeek limitation unless an additional official native API model is verified.
- Verify individual open-weight licences.
- Confirm that catalogue categories remain reasonable.

### Pricing verification

- Revisit all six official provider pricing sources.
- Verify standard input and output prices.
- Verify cache rates separately, including cache-write and cache-read differences where applicable.
- Verify Batch pricing and eligibility separately.
- Check model retirement and replacement notices.
- Check regional and context-length restrictions.
- Update `checked_at`, `effective_from`, and `effective_to` where applicable.
- Ensure the UI does not present unsupported optimizations or unverified discounts as guaranteed savings.

### Documentation consistency

- Keep model identifiers consistent between the catalogue and database.
- Keep pricing records consistent with `PRICING_SOURCES` data previously used for implementation.
- Keep task-specific suitability assessments in `MODEL_EVALUATION.md`.
- Do not duplicate evaluation methodology or quality assignments in this document.

---

## 10. Final Principle

Catalogue categories help users explore model alternatives. Verified pricing helps TokenWise estimate their costs.

Neither catalogue positioning nor low pricing proves task-specific suitability.

**TokenWise must use verified model information and pricing conditions, and must never present unsupported discounts or savings as guaranteed results.**