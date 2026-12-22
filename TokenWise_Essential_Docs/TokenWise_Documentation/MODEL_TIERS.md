# MODEL_TIERS.md

## 1. Purpose

This document defines the model catalogue categories used by TokenWise.

The assignment expects six providers with three model categories:

1. Flagship
2. Mid-tier
3. Smallest / cost-efficient

These categories help TokenWise present alternative models and compare potential cost savings.

**Important distinction:**

Model catalogue categories and task-specific quality tiers are two different concepts.

- **Catalogue category:** Describes a model's relative position within a provider's selected catalogue.
- **Task-specific quality tier:** Describes the minimum acceptable model capability for a particular workload.

A flagship model is not automatically required for every task. Similarly, a low-cost model is not automatically suitable for every task.

**Verification date:** 22 December 2026

## 2. Catalogue category definitions

| Category | Meaning | Typical use |
|---|---|---|
| Flagship | Provider's selected high-capability model | Complex reasoning, demanding coding, difficult agentic workloads |
| Mid-tier | Balanced capability, speed, and cost | General coding, summarisation, RAG, business workloads |
| Smallest | Selected cost-efficient model | Classification, extraction, routine chat, high-volume workloads |

These are practical catalogue categories, not universal benchmark rankings or strict parameter-count classifications.

A model's actual suitability must be established using task-specific evaluations.

## 3. Selected model catalogue

### 3.1 OpenAI

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | GPT-6.3 Astra | gpt-6.3-astra | Provider identifies it as its flagship model for demanding reasoning and coding. |
| Mid-tier | GPT-6.2 Sol | gpt-6.2-sol | Balanced model for everyday work, coding, and agent workloads. |
| Smallest | GPT-6 Luna | gpt-6-luna | Cost-efficient model for focused, high-volume tasks. |

Source:
- https://developers.openai.com/api/docs/models
- https://developers.openai.com/api/docs/guides/model-selection

Status: Selected catalogue entries. Recheck API availability before insertion.

### 3.2 Anthropic

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | Claude Fable 5.2 | claude-fable-5-2 | Designed for demanding reasoning and long-horizon agentic work. |
| Mid-tier | Claude Sonnet 5.6 | claude-sonnet-5-6 | Balanced speed and intelligence for coding, analysis, and agentic tasks. |
| Smallest | Claude Haiku 5.5 | claude-haiku-5-5 | Designed for high-volume and latency-sensitive tasks. |

Source:
- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/about-claude/models

Status: Selected catalogue entries. Recheck API availability and pricing conditions before insertion.

### 3.3 Google Gemini

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | Gemini 4 Carbon | gemini-4-carbon | Selected as the higher-capability catalogue option. |
| Mid-tier | Gemini 4 Neon | gemini-4-neon | Selected as the balanced catalogue option. |
| Smallest | Gemini Helium | gemini-helium | Selected as the cost-efficient execution option. |

Source:
- https://ai.google.dev/gemini-api/docs/models
- https://ai.google.dev/gemini-api/docs/pricing

Status: Provisional.

Important:
- The exact API identifiers, availability, and model-specific prices must be verified against the official Gemini Developer API catalogue.
- Do not treat descriptions or availability in Google Antigravity as proof of Gemini Developer API availability.
- Do not insert these entries into the active database catalogue until the API verification is complete.

### 3.4 Mistral

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | Mistral Large 4 | mistral-large-4-0 | High-capability model for agentic coding and demanding workloads. |
| Mid-tier | Mistral 5 Flash | mistral-5-flash | Balanced performance and serving efficiency for agentic and coding workloads. |
| Smallest | Mistral 5 Nano | mistral-5-nano | Cost-efficient model for high-volume and latency-sensitive workloads. |

Source:
- https://docs.mistral.ai/models
- https://docs.mistral.ai/inference/pricing

Status: Selected catalogue entries.

Important:
- Mistral 5 Flash and Mistral 5 Nano are listed as Public Preview in the recorded snapshot.
- Preview availability and pricing can change.
- Verify the individual model licence before making licensing claims.
- Do not infer task-specific quality from the catalogue category.

### 3.5 DeepSeek

| Category | Model | API model ID | Selection rationale |
|---|---|---|---|
| Flagship | DeepSeek V4 Pro | deepseek-v4-pro | Higher-capability option in the selected native DeepSeek API catalogue. |
| Smallest | DeepSeek V4.1 Flash | deepseek-flash | Cost-efficient option for high-volume and lower-cost workloads. |
| Mid-tier | Not available in selected native API catalogue | — | No third native API model is included. |

Source:
- https://api-docs.deepseek.com/quick_start/pricing/

Status: Two selected native API models.

Important assignment limitation:
- The current official DeepSeek API pricing catalogue identifies two distinct priced models.
- TokenWise will use these two models rather than inventing a third model.
- A DeepSeek-family model hosted by another inference provider must be recorded under that hosting provider, not misrepresented as a native DeepSeek API entry.
- This limitation will be documented honestly in the project submission.

### 3.6 Together AI

| Category | Model | API model ID | Original model developer | Selection rationale |
|---|---|---|---|---|
| Flagship | Kimi K3.1 Pro | moonshotai/Kimi-K3.1-Pro | Moonshot AI | Selected high-capability hosted model. |
| Mid-tier | GLM-5.3 | zai-org/GLM-5.3 | Z.ai | Balanced hosted model for general workloads. |
| Smallest | GLM-5.3 Flash | zai-org/GLM-5.3-Flash | Z.ai | Cost-efficient hosted option for high-volume workloads. |

Source:
- https://docs.together.ai/docs/serverless/models
- https://www.together.ai/pricing

Status: Selected Together AI serverless catalogue entries.

Important:
- Together AI is the inference provider for these entries.
- The original model developer must remain separately identifiable.
- These are not native API entries from Moonshot AI or Z.ai.
- Verify each model's licence independently.
- Batch pricing is not included unless verified for the selected model.

## 4. Catalogue summary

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

## 5. Task-specific quality tiers

Catalogue categories must not be used as automatic quality labels.

TokenWise supports three workload quality requirements:

| Quality requirement | Internal value | Meaning |
|---|---|---|
| Must stay frontier | must_stay_frontier | The workload requires the strongest available capability and should not be downgraded without evidence. |
| Good enough is fine | good_enough | A less expensive model may be selected if it meets the workload's quality requirements. |
| Cheapest that works | cheapest_that_works | Prefer the least expensive model that passes the required task evaluation. |

### Task types

TokenWise supports these six workload types:

1. Chat
2. Classification / extraction
3. Summarisation
4. Code generation
5. RAG / Q&A
6. Agentic / multi-step

### Quality assignment methodology

A model must not receive a task-specific quality tier simply because it is:
- More expensive.
- Larger by parameter count.
- Described as flagship by its provider.
- Faster than another model.

Quality assignments should be supported by:
- Official model capabilities and documentation.
- Relevant benchmark results where available.
- Task-specific evaluation using representative prompts.
- Accuracy and output-quality comparisons.
- Tool-use reliability where relevant.
- Human review for tasks where correctness is important.

Until suitable evidence is recorded, task-specific model quality assignments must remain unreviewed or provisional.

## 6. Quality evaluation plan

The following evaluation areas will be used when assigning task-specific quality tiers.

| Task type | Evaluation criteria |
|---|---|
| Chat | Instruction following, relevance, factual consistency |
| Classification / extraction | Accuracy, precision, recall, structured-output validity |
| Summarisation | Coverage, factual consistency, conciseness |
| Code generation | Correctness, test pass rate, security, maintainability |
| RAG / Q&A | Groundedness, retrieval relevance, answer accuracy |
| Agentic / multi-step | Task completion, tool-call reliability, error recovery |

A model should only be assigned to a quality tier after sufficient evaluation evidence exists.

The evaluation should use comparable prompts, inputs, and acceptance criteria across candidate models.

## 7. Database representation

TokenWise stores catalogue information and task-specific quality information separately.

### model_catalogue

Stores:
- Provider ID.
- Model API ID.
- Display name.
- Model family.
- Catalogue category metadata.
- Active/inactive status.
- Official source URL.

The catalogue category should be stored independently from task-specific quality.

### quality_tiers

Stores:
- Model ID.
- Task type.
- Assigned quality tier.
- Evidence URL.
- Rationale.
- Review date.

This allows one model to have different quality assessments for different tasks.

For example, a model may perform well for summarisation but may not meet the quality requirements for complex code generation.

Do not assign the same quality tier to every task without supporting evidence.

## 8. Rules for model recommendations

1. Never recommend a model solely because it is cheaper.
2. Respect the workload's quality requirement.
3. Do not downgrade workloads marked `must_stay_frontier` without an explicit evaluation-based justification.
4. For `good_enough`, recommend lower-cost alternatives only when they satisfy the task's quality threshold.
5. For `cheapest_that_works`, select the least expensive model that passes the required evaluation.
6. Do not treat missing quality evidence as proof of suitability.
7. Do not present catalogue categories as benchmark rankings.
8. Do not claim that a model is open-weight without checking its individual licence.
9. Distinguish native provider APIs from third-party hosted inference.
10. Keep model availability and pricing verification dates up to date.

## 9. Reverification before submission

Before submitting TokenWise:

- Verify all 17 selected model entries.
- Confirm exact API model identifiers.
- Confirm provider ownership and inference provider.
- Check active, preview, deprecated, and retired status.
- Verify the three Google Gemini API entries.
- Preserve the two-model DeepSeek limitation unless an additional official native API model is verified.
- Verify individual open-weight licences.
- Confirm that catalogue categories remain reasonable.
- Record task-specific quality evidence separately.
- Update the model catalogue and pricing database consistently.

**Final principle:** Model categories help users explore alternatives. Task-specific evaluation determines whether those alternatives are actually suitable.