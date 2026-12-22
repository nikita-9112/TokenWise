# MODEL_SUITABILITY_MATRIX.md

## 1. Purpose

This document maps TokenWise's model catalogue to six workload categories.

It provides a practical, evidence-backed starting point for model recommendations during the internship MVP.

The matrix considers:

- Officially documented model capabilities.
- Provider-published intended use cases.
- Public benchmark evidence where available.
- Model catalogue positioning.
- Known limitations and missing evidence.

**Important:** These are provisional suitability recommendations. They are not results of a controlled comparison across all six providers.

## 2. Suitability Status

| Status | Meaning |
|---|---|
| Provisional | Candidate selected using documentation and available evidence |
| Experimentally verified | Tested using TokenWise's evaluation framework |
| Unreviewed | Insufficient evidence to assess suitability |

No model receives an experimentally verified status merely because its provider documentation describes relevant capabilities.

## 3. Task-wise Model Suitability Matrix

| Workload | OpenAI | Anthropic | Google Gemini | Mistral | DeepSeek | Together AI |
|---|---|---|---|---|---|---|
| Chat | GPT-6.2 Sol | Claude Sonnet 5.6 | Gemini Helium | Mistral 5 Flash | DeepSeek V4.1 Flash | GLM-5.3 Flash |
| Classification / extraction | GPT-6 Luna | Claude Haiku 5.5 | Gemini Helium | Mistral 5 Nano | DeepSeek V4.1 Flash | GLM-5.3 Flash |
| Summarisation | GPT-6.2 Sol | Claude Sonnet 5.6 | Gemini 4 Neon | Mistral Large 4 | DeepSeek V4 Pro | GLM-5.3 |
| Code generation | GPT-6.3 Astra | Claude Sonnet 5.6 | Gemini 4 Carbon | Mistral 5 Flash | DeepSeek V4 Pro | Kimi K3.1 Pro |
| RAG / Q&A | GPT-6.2 Sol | Claude Sonnet 5.6 | Gemini 4 Neon | Mistral Large 4 | DeepSeek V4 Pro | GLM-5.3 |
| Agentic / multi-step | GPT-6.3 Astra | Claude Fable 5.2 | Gemini 4 Carbon | Mistral 5 Flash | DeepSeek V4 Pro | Kimi K3.1 Pro |

The entries represent initial candidates to investigate, not a ranking or proof that each model meets the workload's acceptance criteria.

## 4. Provider-specific rationale

### 4.1 OpenAI

| Model | API model ID | Potential workload fit |
|---|---|---|
| GPT-6.3 Astra | `gpt-6.3-astra` | Complex coding, reasoning, research and agentic workflows |
| GPT-6.2 Sol | `gpt-6.2-sol` | General chat, coding, everyday workflows and tool-assisted tasks |
| GPT-6 Luna | `gpt-6-luna` | High-volume tasks, extraction and routine processing |

**Rationale:**

OpenAI's official model documentation positions Astra for complex coding and research, Sol for everyday work and agents, and Luna for focused high-volume tasks.

Function calling and structured output support are documented for the relevant models.

**Primary evidence:**
- https://developers.openai.com/api/docs/models
- https://developers.openai.com/api/docs/models/gpt-6.3-astra
- https://developers.openai.com/api/docs/models/gpt-6.2-sol
- https://developers.openai.com/api/docs/models/gpt-6-luna

### 4.2 Anthropic

| Model | API model ID | Potential workload fit |
|---|---|---|
| Claude Fable 5.2 | `claude-fable-5-2` | Demanding reasoning and long-horizon agentic workflows |
| Claude Sonnet 5.6 | `claude-sonnet-5-6` | General-purpose tasks, coding and knowledge work |
| Claude Haiku 5.5 | `claude-haiku-5-5` | High-volume classification, extraction and routing |

**Rationale:**

Anthropic documents Fable for demanding reasoning and long-horizon agentic work. Sonnet provides a balance of speed and intelligence, while Haiku is explicitly intended for high-volume, latency-sensitive tasks including classification and extraction.

All three support tool use according to Anthropic's model documentation.

**Primary evidence:**
- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/models/haiku-5-5/overview
- https://platform.claude.com/docs/en/claude_api_primer

### 4.3 Google Gemini

| Model | API model ID | Potential workload fit |
|---|---|---|
| Gemini 4 Carbon | `gemini-4-carbon` | Complex reasoning, coding and long-horizon agentic workflows |
| Gemini 4 Neon | `gemini-4-neon` | Analytical reasoning, coding and enterprise knowledge work |
| Gemini Helium | `gemini-helium` | High-volume chat, coding, subagent execution and multi-step tasks |

**Rationale:**

Google's published model cards describe Carbon as a frontier model for complex, long-horizon work and Neon as a model for complex coding and analytical workflows.

Google describes Helium as a model optimized for high-volume work, parallel subagents and complex everyday tasks.

Google also publishes benchmark results for these models. Those results are provider-published evidence and must not be confused with TokenWise experimental results.

**Primary evidence:**
- https://deepmind.google/models/model-cards/gemini-4-carbon/
- https://deepmind.google/models/model-cards/gemini-4-neon/
- https://deepmind.google/models/model-cards/gemini-helium/
- https://ai.google.dev/gemini-api/docs

### 4.4 Mistral

| Model | API model ID | Potential workload fit |
|---|---|---|
| Mistral Large 4 | `mistral-large-4-0` | Complex reasoning, coding and knowledge work |
| Mistral 5 Flash | `mistral-5-flash` | Coding and agentic workflows |
| Mistral 5 Nano | `mistral-5-nano` | High-volume and cost-sensitive processing |

**Rationale:**

Mistral describes Large 4 as a capable model for agentic coding and complex work.

Mistral 5 Flash is positioned for agentic and coding workloads, while Mistral 5 Nano targets high-volume, latency-sensitive and cost-sensitive tasks.

Official feature documentation identifies support for structured outputs and function calling on relevant models.

**Primary evidence:**
- https://docs.mistral.ai/models
- https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview
- https://docs.mistral.ai/inference/model-features

**Limitation:** Mistral 5 Flash and Nano were in public preview at the time of this assessment. Their preview status must be preserved in the catalogue.

### 4.5 DeepSeek

| Model | API model ID | Potential workload fit |
|---|---|---|
| DeepSeek V4 Pro | `deepseek-v4-pro` | Complex reasoning, coding and agentic workflows |
| DeepSeek V4.1 Flash | `deepseek-flash` | High-volume chat, extraction and cost-sensitive tasks |

**Rationale:**

DeepSeek's official API documentation lists JSON output and tool-call support for both models.

The Pro model is the higher-capability candidate, while Flash is the cost-sensitive candidate for workloads that do not require the Pro model's capabilities.

These are provisional workload mappings, not benchmark-proven task rankings.

**Primary evidence:**
- https://api-docs.deepseek.com/quick_start/pricing/
- https://api-docs.deepseek.com/

**Limitation:** Only two native DeepSeek API models are included in the verified catalogue. Do not invent a third native DeepSeek model to fill the three-category catalogue structure.

### 4.6 Together AI

| Model | API model ID | Potential workload fit |
|---|---|---|
| Kimi K3.1 Pro | `moonshotai/Kimi-K3.1-Pro` | Complex coding, reasoning and agentic workflows |
| GLM-5.3 | `zai-org/GLM-5.3` | General reasoning, long-context and knowledge work |
| GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | High-volume chat, extraction and cost-sensitive tasks |

**Rationale:**

Together AI provides hosted inference for open-weight models developed by other organizations.

Its serverless catalogue documents model availability, context limits, function calling and structured-output support.

Kimi K3.1 Pro and GLM-5.3 are candidates for demanding workloads. GLM-5.3 Flash is the more cost-efficient candidate for high-volume workloads.

**Primary evidence:**
- https://docs.together.ai/docs/serverless/models
- https://www.together.ai/serverless-inference

**Important distinction:**

Together AI is the inference provider for these models. Moonshot AI and Z.ai are the original model developers.

A model hosted by Together AI must not be represented as a native Together-developed model.

## 5. Evidence interpretation

The matrix uses three distinct forms of evidence:

1. Provider-documented intended use cases.
2. Provider-documented technical capabilities.
3. Publicly reported benchmark results.

A provider's own benchmark results may be useful evidence, but they are not independent comparative verification.

A model may support a feature without being the most accurate or reliable model for a particular workload.

No definitive quality tier is assigned by this matrix.

## 6. Recommendation policy

TokenWise should use this matrix as a candidate-selection reference.

The recommendation engine must:

1. Identify the workload category.
2. Read the user's quality requirement.
3. Retrieve eligible models with relevant evidence.
4. Check model availability and pricing records.
5. Compare costs only among suitable candidates.
6. Communicate when suitability is provisional or unverified.

A provisional candidate must not automatically qualify as a verified `frontier`, `mid`, or `efficient` quality tier.

## 7. Future validation plan

When additional API access and evaluation budget become available:

- Run the same task datasets across providers.
- Compare models under equivalent conditions.
- Record accuracy, quality, latency and reliability.
- Validate structured output and tool-use behavior.
- Update suitability recommendations with actual results.
- Assign task-specific quality tiers only when sufficient evidence exists.

## 8. Assessment metadata

| Field | Value |
|---|---|
| Assessment date | 22 December 2026 |
| Scope | Six providers, 17 catalogue models |
| Workload categories | Six |
| Main evidence | Official provider documentation |
| Experimental comparison | Not completed across providers |
| Recommendation status | Provisional |
| Next review | After additional model evaluation |

**Final principle:** The matrix identifies promising candidates. Actual workload suitability must ultimately be established through acceptance criteria and experimental validation.