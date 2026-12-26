# TokenWise — Retrospective

## 1. What was the biggest technical challenge you faced, and how did you overcome it?

The biggest technical challenge I faced while building TokenWise was making reliable model-suitability judgments for different AI task types. Calculating token-based costs was relatively straightforward, but deciding which models were appropriate for chat, summarization, classification and extraction, code generation, RAG-based question answering, and agentic workflows was much harder.

A lower-priced model is not automatically a suitable replacement for a more capable model. Recommending a cheaper model without considering its task-specific capabilities could produce misleading optimization suggestions. I also needed to distinguish between documented model capabilities and experimentally validated performance rather than presenting assumptions as proven results.

To address this, I organized model information by provider and task type, used provider documentation and pricing sources as evidence, and recorded suitability rationale. Recommendations are treated as provisional where experimental validation is not available. I also implemented the cost engine's optimization components with care around how savings are represented: model-downgrade savings remain informational, while routing savings are incorporated into the optimized estimate. This experience taught me that a useful cost optimizer must balance price, task suitability, evidence, and transparency—not simply select the cheapest model.

## 2. What problem took longer than expected, and how did you identify and resolve it?

One issue that took longer than expected appeared while setting up the GitHub Actions CI workflow. The application worked in my local environment, but the automated backend checks failed in GitHub Actions. Initially, the failures made it difficult to tell whether the problem was in the application code, the test setup, or the CI environment.

I investigated the failure output and audited the environment variables required by the backend. The CI runner did not automatically have the local environment configuration, so required values such as the database URL and API-related environment variables needed to be supplied explicitly for the workflow. I also found that some tests were reaching database-dependent code instead of remaining isolated.

I addressed this by adding the required test environment variables to the backend test step and mocking database queries in the model-suitability service tests. I corrected the test command so generated `dist` files would not be executed as tests. After these changes, the backend test suite passed with 68 tests, and both frontend and backend checks were confirmed successful in GitHub Actions. The main lesson was to treat CI as a separate environment and make tests independent of real external services wherever possible.

## 3. What went well during the project?

A major success was taking TokenWise beyond a basic cost calculator and building an end-to-end application. Users can define workloads across multiple AI providers, enter workload details manually, or use the plain-English intake flow to extract structured information. The intake output is validated, can be reviewed and edited, and has a manual fallback when AI extraction is not suitable.

The cost engine brings together baseline estimation and multiple optimization approaches, including model downgrade, prompt caching, batch pricing, traffic routing, and committed-capacity assumptions. I paid particular attention to avoiding double-counting savings and communicating limitations instead of implying that every optimization is guaranteed. The results experience includes workload-level breakdowns, recommendations, comparisons, and visualizations.

I also completed supporting product and engineering features: report storage in PostgreSQL, shareable public report URLs that exclude personal information, social-sharing metadata, lead capture, transactional email, rate limits, and an application-level estimated daily spend cap for AI intake. Automated tests and a GitHub Actions workflow added a repeatable quality check. Seeing the frontend and backend checks pass in CI was an important milestone because it provided evidence beyond simply running the application locally.

## 4. What would you do differently if you started the project again?

If I started TokenWise again, I would define the evidence and validation strategy for model recommendations much earlier. Model suitability is not a simple property that can be inferred from price or a provider's marketing description. I would create a clear evaluation matrix at the beginning, separating official documentation, benchmark evidence, hands-on experiments, and provisional judgment. I would also plan a small repeatable evaluation dataset for each task type so that future recommendations could be tested consistently.

I would establish the CI pipeline earlier as well. Configuring it near the beginning would have exposed missing environment variables, database dependencies in tests, and build/test separation issues before the project accumulated more code. I would also keep a written record of assumptions while implementing the cost engine, especially where provider pricing rules or optimization eligibility differ.

Finally, I would break the work into smaller vertical milestones: one complete workload flow, one reliable cost calculation, one optimization at a time, and then reporting and deployment. This would make it easier to validate each layer before moving forward and reduce the effort needed to diagnose problems near the deadline.

## 5. How did you use AI tools, and what did you learn from that experience?

I used ChatGPT as an AI coding and learning assistant throughout the development of TokenWise. I used it to understand unfamiliar implementation details, discuss architecture and cost-engine logic, review code, investigate test failures, interpret GitHub Actions logs, and improve project documentation. It helped me break larger problems into smaller steps and understand possible approaches before making changes.

However, I did not treat AI-generated suggestions as automatically correct. I reviewed the proposed changes, applied them in my codebase, ran builds and tests, checked the resulting output, and used the actual CI results to confirm whether a fix worked. For example, when the GitHub Actions workflow failed, the resolution required examining the logs, auditing environment variables, and correcting test isolation—not merely accepting a suggested code change.

The model-suitability work also reinforced the need to question AI-generated judgments. A recommendation needs supporting evidence and clear limitations, particularly when it affects cost estimates. My main learning is that AI tools can accelerate development and make unfamiliar problems easier to approach, but responsibility for decisions, verification, testing, and the final implementation remains with the developer.
