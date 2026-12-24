# TokenWise — Test Documentation

## 1. Testing Framework

- **Framework:** Vitest
- **Language:** TypeScript
- **Test location:** `server/src/services/`
- **Total automated test cases:** 60
- **Latest test result:** 60 passed

## 2. Test Files and Coverage

### 2.1 Cost Engine Tests

**File:** `server/src/services/cost-engine.service.test.ts`

**35 test cases covering:**

- Baseline input, output, and total cost calculations.
- Zero requests and zero token volumes.
- Invalid workload and pricing validation.
- Model recommendations and quality requirements.
- Prompt caching savings and invalid assumptions.
- Batch pricing savings and unavailable pricing.
- Committed-capacity savings.
- Combined optimization calculations.
- Prevention of double-counting optimization savings.
- Database pricing integration and missing pricing handling.

### 2.2 Groq AI Intake Tests

**File:** `server/src/services/intake.service.test.ts`

**11 test cases covering:**

- Classification of definite Groq API rejections.
- Classification of uncertain failures.
- Handling of non-Groq errors.

HTTP status cases include 400, 401, 403, 404, 413, 422, 408, 429, 500, and 503.

#### AI Output Schema Validation

Two additional tests verify the Zod schema validation:

- Accepts a valid AI-generated workload response.
- Rejects invalid AI-generated workload values, including negative request counts, unsupported task types, and out-of-range percentages.


### 2.3 Model Suitability Tests

**File:** `server/src/services/model-suitability.service.test.ts`

**3 test cases covering:**

- Retrieval of active candidates for chat tasks.
- Provisional status for documentation-backed recommendations.
- Provider information, evidence URLs, and recommendation rationale.

### 2.4 Groq Budget Tests

**File:** `server/src/services/groq-budget.service.test.ts`

**11 test cases covering:**

- India timezone date formatting.
- Input and output token cost calculations.
- Maximum budget reservation calculation.
- Budget reservation when sufficient budget is available.
- Rejection when the daily budget is exhausted.
- Settlement of actual Groq usage.
- Release of reservations after definite failures.
- Tracking of unresolved usage.
- Daily budget usage retrieval.

## 3. Test Execution

Run the following command from the server directory:

```bash
npm test
```

## 4. Latest Test Results

| Metric | Result |
|---|---:|
| Total test cases | 60 |
| Passed | 60 |
| Failed | 0 |

**Result: All 60 automated test cases passed.**

## 5. Additional Build Verification

The following build checks were also completed successfully:

- Backend TypeScript build.
- Frontend TypeScript and Vite production build.

## 6. Testing Limitations

- The current intake test file verifies Groq API error classification, not direct Zod validation of AI-generated output.
- The reviewed tests primarily cover backend service logic. They do not represent complete end-to-end browser testing.
- Model suitability tests depend on the configured database and active model records.