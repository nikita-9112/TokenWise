# TokenWise — Model TIERS

## 1. Purpose

This document defines how TokenWise evaluates LLM suitability across different workload types and identifies cost-efficient candidates without compromising required quality.

The objective is to identify models that can satisfy workload quality requirements at the lowest practical cost.

**Core principle: Quality determines suitability; price determines cost efficiency among suitable models.**

The internship MVP uses documentation-backed suitability assessments. Comprehensive experimental benchmarking across all providers is planned as a future enhancement.

## 2. Evaluation Scope

TokenWise currently supports six providers:

1. OpenAI
2. Anthropic
3. Google Gemini
4. Mistral
5. DeepSeek
6. Together AI

The evaluation covers six workload categories:

1. Chat
2. Classification and extraction
3. Summarisation
4. Code generation
5. RAG / Q&A
6. Agentic and multi-step tasks

The current catalogue contains 17 models.

Due to the  evaluation budget, the MVP primarily relies on:

- Official provider documentation.
- Officially published model capabilities.
- Relevant public benchmark evidence.
- Documented model limitations.
- Preliminary TokenWise experiments where available.

The MVP does not claim that all catalogue models have undergone equivalent experimental testing.

## 3. Evaluation Methodology

TokenWise uses three primary evidence sources.

### 3.1 Official documentation

Official provider documentation is used to verify:

- Exact API model identifiers.
- Model availability.
- Input and output modalities.
- Context windows and limitations.
- Structured-output capabilities.
- Function and tool-calling support.
- Relevant model-specific capabilities.

Documentation establishes supported capabilities, not guaranteed task performance.

### 3.2 Public benchmark evidence

Relevant public benchmarks may support suitability assessments.

Benchmark categories include:

- Instruction following and reasoning.
- Classification and structured extraction.
- Summarisation.
- Coding and software engineering.
- Mathematical reasoning.
- Tool use and agentic execution.

When recording benchmark evidence, retain the benchmark name, source URL, publication date, model version, evaluation conditions and relevant score.

Benchmark scores must not be compared directly when datasets, scoring methods or evaluation conditions differ.

### 3.3 TokenWise experimental evaluation

Promptfoo is maintained as the reusable experimental evaluation framework.

It includes:

- Six task-specific prompts.
- Six representative datasets.
- Six evaluation configurations.
- Reusable provider configuration.
- Automated assertions and evaluation reports.

Initial free-tier Gemini experiments are preliminary observations only.

Experimental evaluation across all providers and paid models is deferred until suitable API access and budget are available.

## 4. Task-Specific Evaluation Criteria

| Workload                    | Evaluation criteria                                     |
| --------------------------- | ------------------------------------------------------- |
| Chat                        | Instruction following, relevance, factual consistency   |
| Classification / extraction | Accuracy, precision, recall, structured-output validity |
| Summarisation               | Information coverage, factual consistency, conciseness  |
| Code generation             | Correctness, test pass rate, security, maintainability  |
| RAG / Q&A                   | Groundedness, answer accuracy, retrieval relevance      |
| Agentic / multi-step        | Task completion, tool-use reliability, error recovery   |

A model may perform well in one workload and poorly in another. Suitability must therefore be assessed separately for each task.

## 5. Evidence Confidence and Scoring

### 5.1 Evidence categories

| Evidence type          | Meaning                                                 |
| ---------------------- | ------------------------------------------------------- |
| Official documentation | Provider-documented capabilities and limitations        |
| Public benchmark       | Published results under specified evaluation conditions |
| TokenWise experiment   | Actual results from reproducible TokenWise tests        |
| Unverified hypothesis  | Potential task fit requiring further investigation      |

Documentation-based suitability must never be presented as experimentally verified performance.

### 5.2 Evidence confidence

| Confidence | Meaning                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------ |
| High       | Strong model-specific documentation and relevant published evaluation evidence                   |
| Medium     | Official capability documentation supports the workload, but comparative evidence is limited     |
| Low        | Assessment relies mainly on general positioning, limited community feedback or indirect evidence |

Confidence describes the strength of available evidence, not a measured probability of success.

### 5.3 Experimental scoring

When experimental evaluations become available, individual dimensions may be scored from 0 to 5.

| Score | Interpretation   |
| ----: | ---------------- |
|     0 | Complete failure |
|     1 | Poor             |
|     2 | Below acceptable |
|     3 | Acceptable       |
|     4 | Good             |
|     5 | Excellent        |

Where measurable, prefer objective metrics such as accuracy, precision, recall and test pass rate.

Proposed task-specific weights must total 100%.

Example: Classification and extraction.

| Dimension                  | Weight |
| -------------------------- | -----: |
| Accuracy                   |    40% |
| Precision and recall       |    30% |
| Structured-output validity |    20% |
| Consistency                |    10% |

Example: Code generation.

| Dimension                    | Weight |
| ---------------------------- | -----: |
| Correctness / test pass rate |    40% |
| Security                     |    25% |
| Maintainability              |    20% |
| Instruction following        |    15% |

These are proposed internal weights, not established industry benchmarks.

Weighted score = Sum of (dimension score × dimension weight)

Quality percentage = (Weighted score / 5) × 100

Do not calculate experimental quality scores from documentation alone or when essential evaluation dimensions are missing.

## 6. Suitability Classification

TokenWise distinguishes catalogue positioning from task-specific suitability.

### 6.1 Catalogue categories

- Flagship
- Mid-tier
- Smallest / cost-efficient

These describe practical catalogue positioning, not verified task performance.

### 6.2 Provisional quality fit

| Classification           | Meaning                                                          |
| ------------------------ | ---------------------------------------------------------------- |
| frontier_candidate       | Potential candidate for demanding workloads                      |
| balanced_candidate       | Potential candidate balancing capability and cost                |
| cost_efficient_candidate | Potential candidate for cost-sensitive workloads                 |
| insufficient_evidence    | Available evidence is insufficient to establish a meaningful fit |

These classifications are provisional assessments. They are not equivalent to experimentally verified quality tiers.

### 6.3 Task-specific quality tiers

| Tier      | Meaning                                                                               |
| --------- | ------------------------------------------------------------------------------------- |
| frontier  | Demonstrated suitability for demanding workloads under sufficient evaluation evidence |
| mid       | Meets the required quality threshold for general workloads                            |
| efficient | Demonstrates sufficient quality for cost-sensitive workloads                          |

Definitive quality tiers require supporting evidence.

### 6.4 Suitability rules

1. Never infer quality from price or catalogue size.
2. Never treat missing evidence as proof of suitability.
3. Keep provisional assessments separate from experimentally verified tiers.
4. Record evidence URLs and assessment rationale.
5. Reassess models when versions or capabilities change.
6. Do not assign definitive quality tiers without sufficient evidence.

## 7. Task-wise Suitability Matrix

The following matrix identifies initial candidates for each workload. These are not proven winners or controlled experimental rankings.

| Workload                    | OpenAI        | Anthropic         | Google Gemini   | Mistral         | DeepSeek            | Together AI   |
| --------------------------- | ------------- | ----------------- | --------------- | --------------- | ------------------- | ------------- |
| Chat                        | GPT-6.2 Sol   | Claude Sonnet 5.6 | Gemini Helium   | Mistral 5 Flash | DeepSeek V4.1 Flash | GLM-5.3 Flash |
| Classification / extraction | GPT-6 Luna    | Claude Haiku 5.5  | Gemini Helium   | Mistral 5 Nano  | DeepSeek V4.1 Flash | GLM-5.3 Flash |
| Summarisation               | GPT-6.2 Sol   | Claude Sonnet 5.6 | Gemini 4 Neon   | Mistral Large 4 | DeepSeek V4 Pro     | GLM-5.3       |
| Code generation             | GPT-6.3 Astra | Claude Sonnet 5.6 | Gemini 4 Carbon | Mistral 5 Flash | DeepSeek V4 Pro     | Kimi K3.1 Pro |
| RAG / Q&A                   | GPT-6.2 Sol   | Claude Sonnet 5.6 | Gemini 4 Neon   | Mistral Large 4 | DeepSeek V4 Pro     | GLM-5.3       |
| Agentic / multi-step        | GPT-6.3 Astra | Claude Fable 5.2  | Gemini 4 Carbon | Mistral Large 4 | DeepSeek V4 Pro     | Kimi K3.1 Pro |

A model appearing in this matrix does not mean that it has passed TokenWise's workload acceptance tests.

### 7.1 Initial chat assessment

| Provider    | Model               | Provisional quality fit  | Evidence confidence |
| ----------- | ------------------- | ------------------------ | ------------------- |
| OpenAI      | GPT-6.2 Sol         | balanced_candidate       | Medium              |
| Anthropic   | Claude Sonnet 5.6   | balanced_candidate       | High                |
| Google      | Gemini Helium       | cost_efficient_candidate | Medium              |
| Mistral     | Mistral 5 Flash     | balanced_candidate       | Medium              |
| DeepSeek    | DeepSeek V4.1 Flash | cost_efficient_candidate | Medium              |
| Together AI | GLM-5.3 Flash       | cost_efficient_candidate | Medium              |

### 7.2 Initial classification and extraction assessment

| Provider    | Model               | Proposed quality fit     |
| ----------- | ------------------- | ------------------------ |
| OpenAI      | GPT-6 Luna          | cost_efficient_candidate |
| Anthropic   | Claude Haiku 5.5    | cost_efficient_candidate |
| Google      | Gemini Helium       | cost_efficient_candidate |
| Mistral     | Mistral 5 Nano      | cost_efficient_candidate |
| DeepSeek    | DeepSeek V4.1 Flash | cost_efficient_candidate |
| Together AI | GLM-5.3 Flash       | cost_efficient_candidate |

These initial mappings are provisional and require task-specific validation.

## 8. Provider-wise Assessment

### 8.1 OpenAI

| Model         | API model ID    | Candidate workload fit                            |
| ------------- | --------------- | ------------------------------------------------- |
| GPT-6.3 Astra | `gpt-6.3-astra` | Complex coding, research and agentic workflows    |
| GPT-6.2 Sol   | `gpt-6.2-sol`   | General chat, everyday coding and multi-step work |
| GPT-6 Luna    | `gpt-6-luna`    | Classification, extraction and repeatable tasks   |

OpenAI's model documentation and model-selection guidance support the broad intended-use mapping. This does not prove that one model outperforms every competing model.

Sources:

- [https://developers.openai.com/api/docs/guides/model-selection](https://developers.openai.com/api/docs/guides/model-selection)
- [https://developers.openai.com/api/docs/models](https://developers.openai.com/api/docs/models)
- [https://developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing)

### 8.2 Anthropic

| Model             | API model ID        | Candidate workload fit                                    |
| ----------------- | ------------------- | --------------------------------------------------------- |
| Claude Fable 5.2  | `claude-fable-5-2`  | Demanding reasoning and long-horizon agentic workflows    |
| Claude Sonnet 5.6 | `claude-sonnet-5-6` | General-purpose tasks, coding and knowledge work          |
| Claude Haiku 5.5  | `claude-haiku-5-5`  | Classification, extraction, routing and high-volume tasks |

Anthropic's model documentation supports the broad intended-use mapping.

Limitations:

- Haiku pricing may depend on prompt context length.
- Documented tool-use capability does not establish agentic reliability.
- Higher pricing does not automatically make a model the best choice for every complex task.

Sources:

- [https://platform.claude.com/docs/en/models/overview](https://platform.claude.com/docs/en/models/overview)
- [https://platform.claude.com/docs/en/models/fable-5-2/overview](https://platform.claude.com/docs/en/models/fable-5-2/overview)
- [https://platform.claude.com/docs/en/models/sonnet-5-6/overview](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)
- [https://platform.claude.com/docs/en/models/haiku-5-5/overview](https://platform.claude.com/docs/en/models/haiku-5-5/overview)
- [https://platform.claude.com/docs/en/about-claude/pricing](https://platform.claude.com/docs/en/about-claude/pricing)

### 8.3 Google Gemini

| Model           | API model ID      | Candidate workload fit                                  |
| --------------- | ----------------- | ------------------------------------------------------- |
| Gemini 4 Carbon | `gemini-4-carbon` | Complex reasoning, coding and long-horizon agentic work |
| Gemini 4 Neon   | `gemini-4-neon`   | Coding, analytical reasoning and enterprise workflows   |
| Gemini Helium   | `gemini-helium`   | High-volume chat, parallel subagents and everyday tasks |

Google publishes model cards and benchmark methodology. Provider-published results must be labelled as such and must not be presented as TokenWise experiments.

Sources:

- [https://deepmind.google/models/model-cards/gemini-4-carbon/](https://deepmind.google/models/model-cards/gemini-4-carbon/)
- [https://deepmind.google/models/model-cards/gemini-4-neon/](https://deepmind.google/models/model-cards/gemini-4-neon/)
- [https://deepmind.google/models/model-cards/gemini-helium/](https://deepmind.google/models/model-cards/gemini-helium/)
- [https://ai.google.dev/gemini-api/docs/models](https://ai.google.dev/gemini-api/docs/models)
- [https://ai.google.dev/gemini-api/docs/pricing](https://ai.google.dev/gemini-api/docs/pricing)

### 8.4 Mistral

| Model           | API model ID        | Candidate workload fit                          |
| --------------- | ------------------- | ----------------------------------------------- |
| Mistral Large 4 | `mistral-large-4-0` | Complex reasoning, coding and agentic workflows |
| Mistral 5 Flash | `mistral-5-flash`   | Coding, chat and agentic workflows              |
| Mistral 5 Nano  | `mistral-5-nano`    | High-volume and cost-sensitive tasks            |

Official documentation identifies relevant capabilities such as structured outputs and function calling.

Limitations:

- Preview status must be recorded where applicable.
- Community comparisons may involve self-hosted quantized models rather than hosted API inference.
- Hosted API performance must not be inferred from local hardware benchmarks.

Sources:

- [https://docs.mistral.ai/models](https://docs.mistral.ai/models)
- [https://docs.mistral.ai/models/mistral-large-4-0](https://docs.mistral.ai/models/mistral-large-4-0)
- [https://docs.mistral.ai/inference/model-features](https://docs.mistral.ai/inference/model-features)
- [https://docs.mistral.ai/inference/pricing](https://docs.mistral.ai/inference/pricing)

### 8.5 DeepSeek

| Model               | API model ID      | Candidate workload fit                                |
| ------------------- | ----------------- | ----------------------------------------------------- |
| DeepSeek V4 Pro     | `deepseek-v4-pro` | Complex reasoning, coding and agentic workflows       |
| DeepSeek V4.1 Flash | `deepseek-flash`  | High-volume chat, extraction and cost-sensitive tasks |

DeepSeek documents capabilities such as JSON output, tool calls and long-context support.

Limitations:

- Only two native DeepSeek API models are included in the verified catalogue.
- Peak and off-peak prices are time-dependent.
- The current cost-engine schema cannot fully represent time-dependent rates.
- Community feedback about locally hosted or quantized variants does not directly establish hosted API quality.

Sources:

- [https://api-docs.deepseek.com/](https://api-docs.deepseek.com/)
- [https://api-docs.deepseek.com/quick_start/pricing/](https://api-docs.deepseek.com/quick_start/pricing/)

### 8.6 Together AI

| Model         | API model ID               | Candidate workload fit                                |
| ------------- | -------------------------- | ----------------------------------------------------- |
| Kimi K3.1 Pro | `moonshotai/Kimi-K3.1-Pro` | Complex reasoning, coding and agentic workflows       |
| GLM-5.3       | `zai-org/GLM-5.3`          | General reasoning, long-context and knowledge work    |
| GLM-5.3 Flash | `zai-org/GLM-5.3-Flash`    | High-volume chat, extraction and cost-sensitive tasks |

Together AI provides hosted inference for models developed by other organizations.

- Kimi models are developed by Moonshot AI.
- GLM models are developed by Z.ai.

These models should not be represented as native Together AI-developed models.

Sources:

- [https://docs.together.ai/docs/serverless/models](https://docs.together.ai/docs/serverless/models)
- [https://docs.together.ai/docs/inference/recommended-models](https://docs.together.ai/docs/inference/recommended-models)
- [https://docs.together.ai/docs/changelog](https://docs.together.ai/docs/changelog)
- [https://www.together.ai/pricing](https://www.together.ai/pricing)

## 9. Pricing Considerations

TokenWise uses the verified pricing records documented in
`PRICING_SOURCES.md`.

Pricing is considered only after identifying models that may satisfy
the workload's quality requirements.

Provider-specific conditions such as cached input, Batch API,
context-length pricing, regional rates, and time-dependent pricing
must be handled according to the verified pricing rules.

Unverified discounts or unsupported pricing conditions must not be
presented as guaranteed savings.

## 10. Community Feedback

Community feedback may reveal practical strengths, weaknesses, reliability concerns and differences between benchmark performance and real usage.

However, it is anecdotal evidence and may be affected by different prompts, model versions, serving conditions, quantization, evaluation criteria and reporting bias.

Example discussion sources:

- [https://www.reddit.com/r/OpenAI/](https://www.reddit.com/r/OpenAI/)
- [https://www.reddit.com/r/ClaudeAI/](https://www.reddit.com/r/ClaudeAI/)
- [https://www.reddit.com/r/LocalLLaMA/](https://www.reddit.com/r/LocalLLaMA/)
- [https://www.reddit.com/r/MistralAI/](https://www.reddit.com/r/MistralAI/)

Never convert an isolated community opinion into a quality score or definitive recommendation.

When a specific community claim is used, record its discussion date, model version, provider, workload and testing conditions.

## 11. Recommendation Policy

TokenWise follows this sequence:

1. Identify the workload category.
2. Read the user's quality requirement.
3. Retrieve models with relevant task-specific suitability evidence.
4. Exclude models with documented critical capability limitations.
5. Confirm that the model is active and has usable pricing.
6. Calculate standard and eligible optimization costs.
7. Compare cost among suitable candidates.
8. Return candidates with explanations and evidence limitations.

### Quality requirements

| Requirement           | Recommendation behavior                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `must_stay_frontier`  | Consider only models with strong evidence for demanding requirements. Do not downgrade solely to reduce cost.      |
| `good_enough`         | Consider lower-cost candidates when supporting evidence indicates that they may satisfy the workload.              |
| `cheapest_that_works` | Prefer the least expensive candidate that meets the required acceptance criteria. Low price alone is insufficient. |

### Recommendation labels

| Label                    | Meaning                                                 |
| ------------------------ | ------------------------------------------------------- |
| Quality-first            | Strongest evidence-backed candidate for demanding work  |
| Best-value candidate     | Promising quality-to-cost balance                       |
| Cost-efficient candidate | Lower-cost option that may meet task requirements       |
| Needs validation         | Evidence is insufficient for a confident recommendation |

Do not display a provisional candidate as a definitive winner.

## 12. Database Representation

TokenWise separates suitability evidence from reviewed quality-tier assignments.

### `model_suitability`

Stores provisional, task-specific suitability assessments.

Relevant fields:

- `model_id`
- `task_type`
- `suitability_status`
- `evidence_type`
- `rationale`
- `evidence_url`
- `is_experimentally_validated`
- `assessed_at`
- `provisional_quality_fit`

The current implementation restricts `suitability_status` to `provisional`. This records evidence-backed candidate assessments without claiming experimental verification.

### `quality_tiers`

Stores reviewed task-specific quality-tier assignments.

Relevant fields:

- `model_id`
- `task_type`
- `tier`
- `evidence_url`
- `rationale`
- `reviewed_at`

Only sufficiently reviewed and supported assessments should be represented as definitive quality tiers.

### Related tables

- `model_catalogue` stores model identity and catalogue metadata.
- `model_prices` stores pricing records.
- `model_suitability` stores provisional suitability evidence.
- `quality_tiers` stores reviewed quality-tier assignments.

This separation prevents catalogue positioning, provisional suitability and reviewed quality classifications from being treated as the same thing.

## 13. Preliminary Gemini Experiments — 22 December 2026

### Evaluation environment

| Field           | Value                      |
| --------------- | -------------------------- |
| Framework       | Promptfoo                  |
| Version         | 0.128.0                    |
| Provider        | Google Gemini              |
| API access      | Google AI Studio free tier |
| Task            | Chat                       |
| Prompt          | `prompts/chat.txt`         |
| Dataset         | `datasets/chat.yaml`       |
| Configuration   | `configs/chat.eval.yaml`   |
| Evaluation date | 22 December 2026           |

### Models and execution outcomes

| Model                 | API model ID            | Observed outcome                              |
| --------------------- | ----------------------- | --------------------------------------------- |
| Gemini 3.5 Flash Lite | `gemini-3.5-flash-lite` | Successful responses; mixed assertion results |
| Gemini 3.1 Flash Lite | `gemini-3.1-flash-lite` | Successful responses; mixed assertion results |
| Gemini 4 Hydrogen     | `gemini-4-hydrogen`     | Repeated HTTP 503 availability errors         |

### Interpretation

The initial one-test evaluation reported PASS for Gemini 3.5 Flash Lite and Gemini 3.1 Flash Lite.

A subsequent three-test evaluation reported mixed results, with 3 passes and 3 failures across the two models.

After modifications to the chat assertions, another run returned unexpected generic responses and reported 0 passes and 2 failures.

These results demonstrate that the initial evaluation setup requires further validation. They are not sufficient to establish comparative model quality.

Gemini 4 Hydrogen returned repeated HTTP 503 errors. These are provider availability errors, not evidence of poor model quality.

### Limitations

- The experiments used a limited number of examples.
- Test assertions and grading behavior require further validation.
- No comprehensive quality benchmark was completed.
- No cross-provider experimental comparison was performed.
- No definitive task-specific quality tiers can be assigned from these experiments.

## 14. Evaluation Limitations

TokenWise is a cost estimation and recommendation tool, not a universal LLM benchmark.

Current limitations include:

- Provider model updates.
- API version differences.
- Dataset limitations.
- Prompt sensitivity and sampling variability.
- Serving and latency differences.
- Incomplete public benchmark coverage.
- Free-tier API availability and quota restrictions.
- Limited experimental validation during the internship MVP.
- Differences between documented capabilities and real-world performance.
- Incomplete representation of time-dependent and provider-specific pricing.

Recommendations must communicate uncertainty wherever evidence is incomplete.

## 15. Future Experimental Validation

When paid API access or sufficient evaluation budgets become available:

1. Enable additional providers in Promptfoo.
2. Run comparable datasets and prompts across candidate models.
3. Record exact model IDs, versions and evaluation dates.
4. Measure task-specific accuracy and quality.
5. Evaluate structured output, groundedness and tool-use behavior.
6. Execute generated code where applicable.
7. Measure latency, reliability and token usage.
8. Record actual evaluation costs.
9. Compare results with published benchmark evidence.
10. Assign or revise quality tiers only when sufficient evidence exists.

The existing evaluation framework is designed to support this expansion without requiring a complete redesign.

## 16. Final Principle

**TokenWise recommends models based on documented capabilities, relevant evidence, demonstrated task suitability where experimentally verified, and verified cost—not assumptions based on price, model size or marketing descriptions.**

Quality determines suitability. Price determines cost efficiency among suitable models.
