# MODEL_EVALUATION.md

## 1. Purpose

This document defines how TokenWise assesses LLM suitability across different workload types.

The objective is to identify models that can satisfy workload quality requirements at the lowest practical cost.

TokenWise must not recommend a model merely because it is cheaper, more expensive, larger, or marketed as a flagship model.

**Core principle: Quality determines suitability; price determines cost efficiency among suitable models.**

The internship MVP uses a documentation-backed suitability assessment. Experimental benchmarking across all providers is planned as a future enhancement.

## 2. Evaluation Scope and Budget Constraints

TokenWise supports six LLM providers:

1. OpenAI
2. Anthropic
3. Google Gemini
4. Mistral
5. DeepSeek
6. Together AI

The MVP evaluates model suitability across six workload categories:

1. Chat
2. Classification and extraction
3. Summarisation
4. Code generation
5. RAG/Q&A
6. Agentic and multi-step tasks

Due to the limited internship timeline and evaluation budget, the initial assessment relies primarily on:

- Official model documentation.
- Officially published model capabilities.
- Relevant public benchmark evidence.
- Documented model limitations.
- Preliminary TokenWise experiments where available.

The MVP does not claim that all six providers or all catalogue models have undergone equivalent experimental testing.

Task-wise recommendations are provisional candidates based on available evidence, not definitive cross-provider rankings.

A comprehensive experimental comparison using paid API access is planned for a future phase.

## 3. Evaluation Methodology

TokenWise uses three evidence sources.

### 3.1 Official model documentation

Official provider documentation is used to verify:

- Exact API model identifiers.
- Model availability.
- Input and output modalities.
- Context window and limitations.
- Structured output capabilities.
- Function and tool calling support.
- Relevant model-specific capabilities.

Documentation establishes supported capabilities, not guaranteed task performance.

### 3.2 Public benchmark evidence

Public benchmark results may support model suitability assessments.

Relevant benchmark categories include:

- Instruction following and general reasoning.
- Classification and structured extraction.
- Summarisation.
- Coding and software engineering.
- Mathematical reasoning.
- Tool use and agentic task execution.

For each benchmark, record:

- Benchmark name.
- Source URL.
- Publication date.
- Model version.
- Evaluation conditions.
- Relevant score, if available.

Benchmark scores must not be compared directly when datasets, scoring methods, or evaluation conditions differ.

### 3.3 TokenWise experimental evaluation

Promptfoo is maintained as the reusable experimental evaluation framework.

It includes:

- Six task-specific prompts.
- Six representative datasets.
- Six evaluation configurations.
- A reusable provider configuration.
- Automated assertions and evaluation reports.

The initial free-tier Gemini experiments are preliminary observations only.

Experimental evaluation across all providers and paid models is deferred until suitable API access and budget are available.

## 4. Task-Specific Evaluation Criteria

| Task | Evaluation criteria |
|---|---|
| Chat | Instruction following, relevance, factual consistency |
| Classification / extraction | Accuracy, precision, recall, structured-output validity |
| Summarisation | Information coverage, factual consistency, conciseness |
| Code generation | Correctness, test pass rate, security, maintainability |
| RAG / Q&A | Groundedness, answer accuracy, retrieval relevance |
| Agentic / multi-step | Task completion, tool-use reliability, error recovery |

### 4.1 Chat

Assess:

- Understanding of user instructions.
- Relevance and coherence.
- Factual consistency.
- Ability to follow requested output formats.

### 4.2 Classification / extraction

Assess:

- Correct extraction of required fields.
- Accuracy against labelled examples.
- Precision and recall, when measured.
- Structured JSON validity.
- Handling of missing information.

### 4.3 Summarisation

Assess:

- Coverage of important information.
- Preservation of factual meaning.
- Avoidance of unsupported details.
- Conciseness and readability.

### 4.4 Code generation

Assess:

- Functional correctness.
- Automated test pass rate.
- Security.
- Maintainability.
- Compliance with programming constraints.

### 4.5 RAG / Q&A

Assess:

- Grounding in supplied context.
- Answer accuracy.
- Retrieval relevance.
- Handling of missing information.
- Citation and source-grounding quality where applicable.

### 4.6 Agentic / multi-step

Assess:

- Task completion.
- Tool selection and usage.
- Tool-call argument validity.
- Dependency-aware planning.
- Error recovery.
- Avoidance of unnecessary actions.

## 5. Evidence and Scoring Methodology

TokenWise distinguishes between evidence-backed capability assessments and experimentally measured performance.

### 5.1 Evidence categories

| Evidence category | Meaning |
|---|---|
| Official documentation | Provider-documented capabilities and limitations |
| Public benchmark | Published results under specified evaluation conditions |
| TokenWise experimental result | Actual result from a reproducible TokenWise test |
| Unverified hypothesis | A potential task fit requiring further investigation |

Do not present documentation-based suitability as experimentally verified performance.

### 5.2 Experimental scoring

When experimental evaluations become available, individual dimensions may be scored from 0 to 5.

| Score | Interpretation |
|---:|---|
| 0 | Complete failure |
| 1 | Poor |
| 2 | Below acceptable |
| 3 | Acceptable |
| 4 | Good |
| 5 | Excellent |

Where measurable, prefer objective metrics such as accuracy, precision, recall, and test pass rate.

### 5.3 Proposed weighted scoring

Weights are task-specific and must total 100%.

Example: Classification and extraction.

| Dimension | Weight |
|---|---:|
| Accuracy | 40% |
| Precision and recall | 30% |
| Structured output validity | 20% |
| Consistency | 10% |

Example: Code generation.

| Dimension | Weight |
|---|---:|
| Correctness / test pass rate | 40% |
| Security | 25% |
| Maintainability | 20% |
| Instruction following | 15% |

These are proposed internal weights, not established industry benchmarks.

### 5.4 Weighted score calculation

For experimentally measured scores:

Weighted score = Sum of (dimension score × dimension weight)

Quality percentage = (Weighted score / 5) × 100

Do not calculate an experimental quality score from documentation alone.

Do not calculate a final score when essential evaluation dimensions are missing.

A high aggregate score must not hide a critical failure.

## 6. Model Suitability Classification

TokenWise distinguishes between model catalogue categories and task-specific quality assessments.

### 6.1 Catalogue categories

- Flagship
- Mid-tier
- Smallest / cost-efficient

These describe practical catalogue positioning, not verified task performance.

### 6.2 Task-specific quality tiers

| Tier | Meaning |
|---|---|
| frontier | Demonstrated suitability for demanding workloads under sufficient evaluation evidence |
| mid | Meets the required quality threshold for general workloads |
| efficient | Demonstrates sufficient quality for cost-sensitive workloads |

These tiers require supporting evidence.

### 6.3 Provisional task suitability

During the internship MVP, TokenWise may identify promising models for particular workloads using official documentation and public benchmark evidence.

Such assessments must be labelled **provisional**.

For example:

- A model with documented structured-output support may be considered a candidate for classification.
- A model with documented tool-calling capabilities may be considered a candidate for agentic workloads.
- A model with strong published coding benchmark evidence may be considered a candidate for code generation.

These are suitability hypotheses, not proof that a model is the best performer.

### 6.4 Assignment rules

1. Never infer quality from price or catalogue size.
2. Never treat missing evidence as proof of suitability.
3. Keep provisional assessments separate from experimentally verified tiers.
4. Record evidence URLs and assessment rationale.
5. Reassess models when versions or capabilities change.
6. Do not assign definitive quality tiers without sufficient evidence.

## 7. Acceptance Criteria

Before recommending a cheaper alternative, define minimum acceptable performance for the workload.

Examples:

- Classification: minimum extraction accuracy and valid structured output.
- Code generation: required test pass rate and security conditions.
- RAG/Q&A: minimum answer correctness and groundedness.
- Agentic: required task completion and tool-use reliability.

For documentation-based assessments, identify relevant capabilities and known limitations but do not claim experimental acceptance thresholds have been met.

A model that fails a critical requirement must not qualify as a suitable alternative merely because it is inexpensive.

## 8. Evaluation Record Format

Every assessment should record:

| Field | Description |
|---|---|
| Provider | Inference provider |
| Model ID | Exact API model identifier |
| Model version | Version assessed |
| Task type | One of the six supported workload types |
| Evidence type | Documentation, benchmark, or experiment |
| Evidence URL | Official source or benchmark |
| Evaluation date | Date of assessment |
| Metrics | Actual measured metrics, if available |
| Weighted score | Experimental score, when valid |
| Quality tier | Assigned only when evidence supports it |
| Suitability status | Provisional, experimentally verified, or unreviewed |
| Rationale | Explanation of the assessment |
| Limitations | Known gaps and constraints |

Never enter hypothetical scores as measured results.

## 9. Quality Versus Cost Comparison

Quality assessment and cost calculation are separate processes.

The assessment process identifies models that are potentially suitable for a workload.

The deterministic cost engine calculates the estimated cost of alternatives using verified pricing records.

The recommendation process should:

1. Read the workload task type.
2. Read the user's quality requirement.
3. Identify models with relevant suitability evidence.
4. Exclude models with documented critical capability limitations.
5. Compare verified prices among eligible candidates.
6. Explain the recommendation and its evidence limitations.
7. Avoid presenting provisional candidates as experimentally proven winners.

For `must_stay_frontier`, do not downgrade without sufficient evaluation-based justification.

For `good_enough`, consider lower-cost candidates when supporting evidence indicates that they may satisfy the workload.

For `cheapest_that_works`, prefer the least expensive candidate that meets the required acceptance criteria.

If quality evidence is insufficient, communicate that limitation rather than assuming suitability.

## 10. Database Representation

The `quality_tiers` table stores:

- `model_id`
- `task_type`
- `tier`
- `evidence_url`
- `rationale`
- `reviewed_at`

Catalogue information remains in `model_catalogue`.

Pricing information remains in `model_prices`.

Quality information remains separate from both.

The current database schema stores definitive quality tiers. Provisional documentation-based recommendations should not be inserted as experimentally verified quality records.

If richer evidence tracking becomes necessary, the schema can be extended in a future phase.

## 11. Evaluation Limitations

TokenWise is a cost estimation and recommendation tool, not a universal LLM benchmark.

Limitations include:

- Provider model updates.
- API version differences.
- Dataset limitations.
- Prompt sensitivity.
- Sampling variability.
- Serving and latency differences.
- Incomplete public benchmark coverage.
- Free-tier API availability and quota restrictions.
- Limited experimental validation during the internship MVP.
- Differences between documented capabilities and real-world performance.

Recommendations must communicate uncertainty wherever evidence is incomplete.

## 12. Internship MVP Evaluation Plan

The internship MVP prioritizes a practical, evidence-backed suitability assessment.

The planned activities are:

1. Maintain a catalogue of models from all six providers.
2. Verify model identifiers and capabilities using official documentation.
3. Identify relevant public benchmark evidence.
4. Assess potential suitability across all six workload categories.
5. Prepare a task-wise provisional recommendation matrix.
6. Record supporting sources and known limitations.
7. Preserve Promptfoo configurations and representative datasets for future experiments.
8. Keep experimentally unverified models separate from verified quality assessments.
9. Integrate the available suitability evidence with the deterministic cost engine.

The MVP does not claim comprehensive experimental benchmarking across all providers.

## 13. Future Experimental Evaluation

When paid API access or sufficient evaluation budgets become available:

1. Enable additional providers in Promptfoo.
2. Run comparable datasets and prompts across candidate models.
3. Measure task-specific accuracy and quality.
4. Evaluate code execution, structured output, groundedness, and tool-use behavior where applicable.
5. Measure latency and API reliability.
6. Record actual token usage and evaluation costs.
7. Compare experimental results with published benchmark evidence.
8. Assign or revise task-specific quality tiers only when sufficient evidence exists.
9. Update recommendations using verified results.

The existing evaluation framework is designed to support this expansion without requiring a complete redesign.

## 14. Preliminary Gemini Experiments — 22 December 2026

### 14.1 Evaluation environment

| Field | Value |
|---|---|
| Framework | Promptfoo |
| Version | 0.128.0 |
| Provider | Google Gemini |
| API access | Google AI Studio free tier |
| Task | Chat |
| Prompt | `prompts/chat.txt` |
| Dataset | `datasets/chat.yaml` |
| Configuration | `configs/chat.eval.yaml` |
| Evaluation date | 22 December 2026 |

### 14.2 Models and execution outcomes

| Model | API model ID | Observed outcome |
|---|---|---|
| Gemini 3.5 Flash Lite | `gemini-3.5-flash-lite` | Successful responses; mixed assertion results |
| Gemini 3.1 Flash Lite | `gemini-3.1-flash-lite` | Successful responses; mixed assertion results |
| Gemini 4 Hydrogen | `gemini-4-hydrogen` | Repeated HTTP 503 availability errors |

### 14.3 Interpretation

The initial one-test evaluation reported PASS for Gemini 3.5 Flash Lite and Gemini 3.1 Flash Lite.

A subsequent three-test evaluation reported mixed results, with 3 passes and 3 failures across the two models.

After modifications to the chat assertions, another run returned unexpected generic responses and reported 0 passes and 2 failures.

These results demonstrate that the initial evaluation setup requires further validation. They are not sufficient to establish comparative model quality.

Gemini 4 Hydrogen returned repeated HTTP 503 errors. These are provider availability errors, not evidence of poor model quality.

### 14.4 Limitations

- The Gemini experiments used a limited number of examples.
- The test assertions and grading behavior require further validation.
- No comprehensive quality benchmark was completed.
- No cross-provider experimental comparison was performed.
- No definitive task-specific quality tiers can be assigned from these experiments.

The preliminary results must not be used as proof that one Gemini model is superior to another.

## 15. Final Principle

**TokenWise recommends models based on documented capabilities, relevant evidence, demonstrated task suitability where experimentally verified, and verified cost—not assumptions based on price, model size, or marketing descriptions.**