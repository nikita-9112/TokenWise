# MODEL_SUITABILITY_MATRIX.md

## 1. Purpose

This document maps TokenWise's 17-model catalogue across six workload categories.

Its purpose is to identify promising models for each workload by considering:

- Officially documented capabilities and intended use cases.
- Public benchmark results and their methodology.
- Independent developer and community feedback.
- Standard API pricing and available cost optimizations.
- Model availability, limitations and evidence confidence.

**Core principle: Quality determines suitability; price determines cost efficiency among suitable models.**

The matrix provides provisional recommendations. It is not a controlled experimental ranking of all 17 models.

## 2. Assessment Status and Confidence

### Suitability status

| Status | Meaning |
|---|---|
| Provisional | Candidate supported by documentation and available evidence |
| Experimentally verified | Tested using TokenWise's evaluation framework under documented conditions |
| Unreviewed | Insufficient evidence for a meaningful assessment |

### Evidence confidence

| Confidence | Meaning |
|---|---|
| High | Strong model-specific official documentation and relevant published evaluation evidence |
| Medium | Official capability documentation supports the workload, but comparative evidence is limited |
| Low | Mainly inferred from general model positioning, limited community feedback or indirect evidence |

Confidence describes the strength of available evidence, not a measured probability of success.

## 3. Task-wise Suitability Matrix

These are initial candidates to investigate, not proven winners.

| Workload | OpenAI | Anthropic | Google Gemini | Mistral | DeepSeek | Together AI |
|---|---|---|---|---|---|---|
| Chat | GPT-6.2 Sol | Claude Sonnet 5.6 | Gemini Helium | Mistral 5 Flash | DeepSeek V4.1 Flash | GLM-5.3 Flash |
| Classification / extraction | GPT-6 Luna | Claude Haiku 5.5 | Gemini Helium | Mistral 5 Nano | DeepSeek V4.1 Flash | GLM-5.3 Flash |
| Summarisation | GPT-6.2 Sol | Claude Sonnet 5.6 | Gemini 4 Neon | Mistral Large 4 | DeepSeek V4 Pro | GLM-5.3 |
| Code generation | GPT-6.3 Astra | Claude Sonnet 5.6 | Gemini 4 Carbon | Mistral 5 Flash | DeepSeek V4 Pro | Kimi K3.1 Pro |
| RAG / Q&A | GPT-6.2 Sol | Claude Sonnet 5.6 | Gemini 4 Neon | Mistral Large 4 | DeepSeek V4 Pro | GLM-5.3 |
| Agentic / multi-step | GPT-6.3 Astra | Claude Fable 5.2 | Gemini 4 Carbon | Mistral Large 4 | DeepSeek V4 Pro | Kimi K3.1 Pro |

A model appearing in this matrix does not mean that it has passed TokenWise's workload acceptance tests.

## 4. Cost Comparison

The following standard API prices are the 22 December 2026 pricing snapshot recorded in PRICING_SOURCES.md.

All prices are USD per 1 million tokens.

| Provider | Model | Input | Output |
|---|---|---:|---:|
| OpenAI | GPT-6.3 Astra | $8.00 | $40.00 |
| OpenAI | GPT-6.2 Sol | $2.00 | $10.00 |
| OpenAI | GPT-6 Luna | $0.10 | $0.50 |
| Anthropic | Claude Fable 5.2 | $8.00 | $40.00 |
| Anthropic | Claude Sonnet 5.6 | $2.00 | $10.00 |
| Anthropic | Claude Haiku 5.5 | $0.10 | $0.50 |
| Google | Gemini 4 Carbon | $4.00 | $20.00 |
| Google | Gemini 4 Neon | $3.00 | $15.00 |
| Google | Gemini Helium | $1.50 | $7.50 |
| Mistral | Mistral Large 4 | $0.70 | $2.10 |
| Mistral | Mistral 5 Flash | $0.21 | $0.60 |
| Mistral | Mistral 5 Nano | $0.105 | $0.30 |
| DeepSeek | DeepSeek V4 Pro | $1.32 | $3.96 |
| DeepSeek | DeepSeek V4.1 Flash | $0.30 | $1.20 |
| Together AI | Kimi K3.1 Pro | $2.00 | $10.00 |
| Together AI | GLM-5.3 | $1.26 | $3.96 |
| Together AI | GLM-5.3 Flash | $0.15 | $0.50 |

### Pricing interpretation

- Prices are standard input/output rates, not quality scores.
- Cached input and batch prices must be evaluated separately.
- Do not apply batch discounts to models without verified batch rates.
- Gemini models have documented cached-input and batch prices in the current pricing snapshot.
- DeepSeek uses time-dependent peak and off-peak rates. The current database stores peak rates as the conservative baseline. Do not claim off-peak savings until the cost engine can represent the pricing schedule.
- Provider-specific context, tokenization, regional and request-mode conditions may affect actual billing.
- Prices are snapshots and must be checked again before production recommendations.

## 5. Provider-specific assessment

### 5.1 OpenAI

| Model | API model ID | Candidate workload fit | Standard input/output |
|---|---|---|---:|
| GPT-6.3 Astra | `gpt-6.3-astra` | Complex coding, research and agentic workflows | $8 / $40 |
| GPT-6.2 Sol | `gpt-6.2-sol` | General chat, everyday coding and multi-step work | $2 / $10 |
| GPT-6 Luna | `gpt-6-luna` | Classification, extraction and repeatable tasks | $0.10 / $0.50 |

**Evidence-based rationale:**

OpenAI positions Astra for coding, design and research, Sol for efficient everyday work, and Luna for frequent bounded tasks.

This positioning supports the initial task mapping. It does not prove that Astra is better than every competing model on coding or that Luna meets every extraction accuracy requirement.

**Primary evidence:**
- https://developers.openai.com/api/docs/guides/model-selection
- https://developers.openai.com/api/docs/models
- https://developers.openai.com/api/docs/pricing

**Provisional assessment:** Medium to high confidence for the broad task positioning. Controlled TokenWise comparison remains pending.

### 5.2 Anthropic

| Model | API model ID | Candidate workload fit | Standard input/output |
|---|---|---|---:|
| Claude Fable 5.2 | `claude-fable-5-2` | Demanding reasoning and long-horizon agentic workflows | $8 / $40 |
| Claude Sonnet 5.6 | `claude-sonnet-5-6` | General-purpose tasks, coding and knowledge work | $2 / $10 |
| Claude Haiku 5.5 | `claude-haiku-5-5` | Classification, extraction, routing and high-volume tasks | $0.10 / $0.50 |

**Evidence-based rationale:**

Anthropic explicitly positions Fable for demanding reasoning and long-horizon agentic work.

Sonnet is positioned as a balance of speed and intelligence. Haiku is intended for high-volume, latency-sensitive tasks, including classification and extraction.

These documented use cases support the candidate mapping.

**Primary evidence:**
- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/models/fable-5-2/overview
- https://platform.claude.com/docs/en/models/sonnet-5-6/overview
- https://platform.claude.com/docs/en/models/haiku-5-5/overview
- https://platform.claude.com/docs/en/about-claude/pricing

**Limitations:**
- Haiku pricing can depend on prompt context length.
- A model's documented tool-use capability does not establish agentic reliability.
- Fable's higher price does not automatically make it the best choice for every complex task.

**Provisional assessment:** High confidence in the broad intended-use mapping; actual comparative suitability remains unverified.

### 5.3 Google Gemini

| Model | API model ID | Candidate workload fit | Standard input/output |
|---|---|---|---:|
| Gemini 4 Carbon | `gemini-4-carbon` | Complex reasoning, coding and long-horizon agentic work | $4 / $20 |
| Gemini 4 Neon | `gemini-4-neon` | Coding, analytical reasoning and enterprise workflows | $3 / $15 |
| Gemini Helium | `gemini-helium` | High-volume chat, parallel subagents and everyday tasks | $1.50 / $7.50 |

**Evidence-based rationale:**

Google describes Carbon as a model for frontier-level complex and long-horizon work.

Neon targets complex coding, analytical reasoning and production-grade enterprise workflows.

Helium is positioned for high-volume work, parallel subagents and complex everyday tasks.

Google publishes model cards and benchmark methodology. These results are provider-published evidence and should be labelled accordingly.

**Primary evidence:**
- https://deepmind.google/models/model-cards/gemini-4-carbon/
- https://deepmind.google/models/model-cards/gemini-4-neon/
- https://deepmind.google/models/model-cards/gemini-helium/
- https://ai.google.dev/gemini-api/docs/models
- https://ai.google.dev/gemini-api/docs/pricing

**Limitations:**
- Published benchmark scores are not TokenWise test results.
- Benchmark methodology and evaluation dates must be recorded before comparisons.
- Gemini API availability, pricing and caching behavior may vary by model and request conditions.

**Provisional assessment:** High confidence in Carbon's broad agentic positioning; medium confidence in the remaining task mappings pending independent evaluation.

### 5.4 Mistral

| Model | API model ID | Candidate workload fit | Standard input/output |
|---|---|---|---:|
| Mistral Large 4 | `mistral-large-4-0` | Complex reasoning, coding and agentic workflows | $0.70 / $2.10 |
| Mistral 5 Flash | `mistral-5-flash` | Coding, chat and agentic workflows | $0.21 / $0.60 |
| Mistral 5 Nano | `mistral-5-nano` | High-volume and cost-sensitive tasks | $0.105 / $0.30 |

**Evidence-based rationale:**

Mistral positions Large 4 for agentic coding and complex work.

Mistral 5 Flash is positioned for agentic and coding workloads, balancing capability, speed and cost.

Mistral 5 Nano targets high-volume and latency-sensitive workloads.

The official documentation identifies relevant features such as structured outputs and function calling.

**Primary evidence:**
- https://docs.mistral.ai/models
- https://docs.mistral.ai/models/mistral-large-4-0
- https://docs.mistral.ai/inference/model-features
- https://docs.mistral.ai/inference/pricing

**Limitations:**
- Preview status must be recorded when applicable.
- Public community comparisons are anecdotal and may involve self-hosted quantized models rather than hosted API inference.
- Hosted API performance should not be inferred from local hardware benchmarks.

**Provisional assessment:** Medium confidence. Large 4 and Flash have documented agentic/coding positioning; Nano is a cost-sensitive candidate requiring task-specific validation.

### 5.5 DeepSeek

| Model | API model ID | Candidate workload fit | Standard peak input/output |
|---|---|---|---:|
| DeepSeek V4 Pro | `deepseek-v4-pro` | Complex reasoning, coding and agentic workflows | $1.32 / $3.96 |
| DeepSeek V4.1 Flash | `deepseek-flash` | High-volume chat, extraction and cost-sensitive tasks | $0.30 / $1.20 |

**Evidence-based rationale:**

DeepSeek documents JSON output, tool calls and long-context capabilities for both models.

V4 Pro is the higher-capability candidate for demanding workloads. V4.1 Flash is the lower-cost candidate for workloads that do not require Pro-level capability.

These are provisional mappings, not proven quality rankings.

**Primary evidence:**
- https://api-docs.deepseek.com/
- https://api-docs.deepseek.com/quick_start/pricing/

**Limitations:**
- Only two native DeepSeek API models are included in the verified catalogue.
- Do not invent a third native DeepSeek model to complete the three-category catalogue.
- Peak and off-peak prices are time-dependent.
- The current cost-engine schema cannot fully represent time-dependent rates.
- Community feedback about locally hosted or quantized variants does not directly establish hosted API quality.

**Provisional assessment:** Medium confidence for general capability mapping. Controlled task comparisons remain pending.

### 5.6 Together AI

| Model | API model ID | Candidate workload fit | Standard input/output |
|---|---|---|---:|
| Kimi K3.1 Pro | `moonshotai/Kimi-K3.1-Pro` | Complex reasoning, coding and agentic workflows | $2 / $10 |
| GLM-5.3 | `zai-org/GLM-5.3` | General reasoning, long-context and knowledge work | $1.26 / $3.96 |
| GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | High-volume chat, extraction and cost-sensitive tasks | $0.15 / $0.50 |

**Evidence-based rationale:**

Together AI provides hosted inference for models developed by other organizations.

Its serverless catalogue documents model availability, context limits, pricing and supported inference features.

Kimi K3.1 Pro supports long-context and tool-assisted workloads. GLM-5.3 is a candidate for general reasoning and coding. GLM-5.3 Flash is the lower-cost candidate for high-volume work and agentic workflows.

**Primary evidence:**
- https://docs.together.ai/docs/serverless/models
- https://docs.together.ai/docs/inference/recommended-models
- https://docs.together.ai/docs/changelog
- https://www.together.ai/pricing

**Important distinction:**

Together AI is the inference provider, not the original developer of these models.

- Kimi models are developed by Moonshot AI.
- GLM models are developed by Z.ai.

Do not represent these as native Together-developed models.

**Provisional assessment:** Medium confidence for model availability and documented technical capabilities. Workload quality still requires comparative testing.

## 6. Independent Community Feedback

Community feedback can reveal practical strengths, weaknesses, reliability concerns and differences between benchmark performance and real usage.

However, it is anecdotal evidence.

It may be affected by:
- Different prompts and system instructions.
- Model versions and routing behavior.
- Subscription interfaces versus direct API access.
- Quantization and self-hosted hardware.
- Different evaluation criteria.
- Individual preferences and reporting bias.

### Observations from recent discussions

| Discussion | Observation | Interpretation |
|---|---|---|
| OpenAI vs Anthropic coding experiences | Some developers report strong results from Astra, while others prefer combining it with Claude models | No universal coding winner established |
| Mistral Flash vs DeepSeek Flash | Users report mixed preferences for coding, writing and speed | Requires controlled comparisons |
| Claude Fable experiences | Some users report inconsistent writing or workflow behavior | Anecdotes cannot establish general model quality |

Example community sources:
- https://www.reddit.com/r/OpenAI/
- https://www.reddit.com/r/ClaudeAI/
- https://www.reddit.com/r/LocalLLaMA/
- https://www.reddit.com/r/MistralAI/

**Policy:** Never convert an isolated Reddit opinion into a quality score or definitive recommendation. Record the discussion date, model version, provider, workload and testing conditions whenever a specific community claim is used.

## 7. Evaluation Criteria by Workload

| Workload | Important quality criteria | Suggested evaluation |
|---|---|---|
| Chat | Instruction following, relevance, factual accuracy, clarity | Representative conversation prompts and human review |
| Classification / extraction | Field accuracy, schema compliance, null handling, consistency | Exact-match and structured-output validation |
| Summarisation | Factual preservation, completeness, conciseness, uncertainty handling | Required-fact checks and hallucination review |
| Code generation | Functional correctness, edge cases, security, maintainability | Execute generated code and run test cases |
| RAG / Q&A | Context faithfulness, answer correctness, citation support, abstention | Grounded-answer and unsupported-question tests |
| Agentic / multi-step | Planning, tool selection, execution reliability, recovery and verification | Multi-step tasks with observable tool outcomes |

A model may perform well in one workload and poorly in another. Quality tiers must therefore be task-specific.

## 8. Recommendation Policy

TokenWise must follow this order:

1. Identify the workload category.
2. Read the user's quality requirement.
3. Retrieve models with relevant task-specific suitability evidence.
4. Exclude models that fail mandatory capability or quality requirements.
5. Confirm that the model is active and has usable pricing.
6. Calculate standard and eligible optimization costs.
7. Compare cost among suitable models.
8. Return the best-value candidates with explanations and confidence labels.

### Quality requirements

- `must_stay_frontier`: Consider only models with strong evidence for demanding quality requirements. Do not downgrade solely to reduce cost.
- `good_enough`: Consider models with credible evidence of meeting the workload's acceptance criteria, then compare costs.
- `cheapest_that_works`: Choose the lowest-cost model that passes the required quality criteria. Low price alone is insufficient.

### Recommendation labels

| Label | Meaning |
|---|---|
| Quality-first | Strongest evidence-backed candidate for demanding work |
| Best-value candidate | Promising quality-to-cost balance |
| Cost-efficient candidate | Lower-cost option that may meet the task requirements |
| Needs validation | Evidence is insufficient for a confident recommendation |

Do not display a model as the definitive winner when only provisional evidence is available.

## 9. Database Representation

The `quality_tiers` table stores task-specific quality assessments.

Only sufficiently reviewed and supported assessments should be inserted as definitive quality tiers.

Provisional documentation-based candidate mappings must not be represented as experimentally verified quality tiers.

The `model_catalogue` table's model categories remain separate from task-specific quality.

The cost engine must use actual stored pricing records. A model without usable pricing cannot be included in a numerical cost recommendation.

## 10. Experimental Validation Plan

When paid API access is available:

1. Use the same workload datasets across providers.
2. Use equivalent prompts and output requirements.
3. Record exact model IDs and model versions.
4. Record evaluation date and provider configuration.
5. Measure quality, latency, reliability and token usage.
6. Validate structured output and tool-use behavior.
7. Execute generated code where applicable.
8. Record errors and failed requests.
9. Compare total cost for equivalent workloads.
10. Update suitability and confidence only when sufficient evidence exists.

Promptfoo remains the reusable evaluation framework.

Preliminary Gemini free-tier tests from 22 December 2026 were inconsistent and affected by API errors and generic outputs. They are not sufficient for cross-provider quality conclusions.

The evaluation framework is prepared for later paid API testing. No claim of comprehensive experimental verification is made.

## 11. Known Limitations

- No controlled evaluation has been completed across all 17 models.
- Public benchmarks may use different prompts, datasets, versions and scoring methodologies.
- Provider-published benchmark results are not independent comparative evidence.
- Community opinions are anecdotal.
- Some models may have preview or availability restrictions.
- DeepSeek pricing is time-dependent and not fully represented by the current database schema.
- Batch pricing is not available or verified for every model.
- The current evaluation datasets do not yet execute generated code or use real external tools for agentic tasks.
- Pricing and model capabilities may change after the assessment date.

## 12. Assessment Metadata

| Field | Value |
|---|---|
| Assessment date | 23 December 2026 |
| Providers | 6 |
| Catalogue models | 17 |
| Workload categories | 6 |
| Standard pricing coverage | 17 / 17 |
| Primary evidence | Official provider documentation |
| Additional evidence | Public benchmarks and community discussions |
| Controlled cross-provider experiments | Not completed |
| Suitability status | Provisional |
| Next review | After paid API evaluation |

## 13. Final Principle

TokenWise must not recommend a model merely because it is cheaper, more expensive, larger or described as a flagship model.

**Quality determines suitability. Price determines cost efficiency among suitable models.**

The matrix identifies promising candidates. Actual workload suitability must ultimately be established through explicit acceptance criteria and experimental validation.

<!-- ___________________________________________________________________________ _______________________________________--___________________________________________ ______________ -->

chat

Provider	Model	Provisional quality fit	Evidence confidence
OpenAI	GPT-6.2 Sol	balanced_candidate	Medium
Anthropic	Claude Sonnet 5.6	balanced_candidate	High
Google	Gemini Helium	cost_efficient_candidate	Medium
Mistral	Mistral 5 Flash	balanced_candidate	Medium
DeepSeek	DeepSeek V4.1 Flash	cost_efficient_candidate	Medium
Together AI	GLM-5.3 Flash	cost_efficient_candidate	Medium


Classification & Extraction

Provider	Model	Proposed quality fit
OpenAI	GPT-6 Luna	cost_efficient_candidate
Anthropic	Claude Haiku 5.5	cost_efficient_candidate
Google	Gemini Helium	cost_efficient_candidate
Mistral	Mistral 5 Nano	cost_efficient_candidate
DeepSeek	DeepSeek V4.1 Flash	cost_efficient_candidate
Together AI	GLM-5.3 Flash	cost_efficient_candidate