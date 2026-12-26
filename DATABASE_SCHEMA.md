# TokenWise — Database Schema

**Status:** Implemented  
**Database:** Neon PostgreSQL  
**Last verified:** 2026-12-25

This document describes the database schema currently deployed in Neon. Column definitions, relationships and constraints were verified using PostgreSQL's `information_schema` and `pg_constraint`.


## Entity Relationship Diagram

The following ER diagram represents the implemented Neon PostgreSQL database schema, including all eight tables, their columns, primary keys, foreign keys, and relationships.

![TokenWise Database ER Diagram](./er-diagram.png)



## 1. Database Overview

TokenWise uses PostgreSQL to store reports, workload inputs, leads, model catalogue data, pricing information and AI usage-budget records.

| Table | Purpose |
|---|---|
| `reports` | Stores report metadata, input snapshots and calculated results. |
| `workload_lines` | Stores individual workload entries associated with a report. |
| `leads` | Stores contact information and communication consent. |
| `model_catalogue` | Stores supported model metadata. |
| `model_prices` | Stores versioned model pricing, including cache and batch prices. |
| `quality_tiers` | Stores model quality-tier assessments by task type. |
| `model_suitability` | Stores evidence-backed, provisional model suitability assessments. |
| `groq_daily_usage` | Tracks daily Groq API usage and reserved/unresolved budget. |

## 2. Tables and Columns

### 2.1 `reports`

Stores report information and snapshots.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | UUID | No | `gen_random_uuid()` |
| `public_id` | TEXT | No | — |
| `created_at` | TIMESTAMPTZ | No | `now()` |
| `updated_at` | TIMESTAMPTZ | No | `now()` |
| `status` | TEXT | No | `draft` |
| `currency` | CHARACTER | No | `USD` |
| `input_snapshot` | JSONB | Yes | — |
| `catalogue_version` | TEXT | Yes | — |
| `calculation_version` | TEXT | Yes | — |
| `result_snapshot` | JSONB | Yes | — |
| `is_public` | BOOLEAN | No | `false` |

**Constraints:**
- Primary key: `id`
- Unique: `public_id`
- Allowed status values: `draft`, `completed`, `failed`
- Currency must match a three-letter uppercase code.

### 2.2 `workload_lines`

Stores individual workload inputs belonging to a report.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | UUID | No | `gen_random_uuid()` |
| `report_id` | UUID | No | — |
| `provider_id` | TEXT | No | — |
| `model_id` | TEXT | No | — |
| `requests_per_month` | BIGINT | No | — |
| `avg_input_tokens` | BIGINT | No | — |
| `avg_output_tokens` | BIGINT | No | — |
| `task_type` | TEXT | No | — |
| `quality_requirement` | TEXT | No | — |
| `repeated_prefix_share` | NUMERIC | No | `0` |
| `batch_eligible_share` | NUMERIC | No | `0` |
| `created_at` | TIMESTAMPTZ | No | `now()` |

**Constraints:**
- Primary key: `id`
- Foreign key: `report_id` → `reports.id`
- Foreign key: `model_id` → `model_catalogue.id`
- Requests and token counts cannot be negative.
- Prefix and batch eligibility shares must be between 0 and 100.
- Allowed task types: `chat`, `classification_extraction`, `summarisation`, `code_generation`, `rag_qa`, `agentic`.
- Allowed quality requirements: `must_stay_frontier`, `good_enough`, `cheapest_that_works`.

### 2.3 `leads`

Stores contact details and communication consent.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | UUID | No | `gen_random_uuid()` |
| `report_id` | UUID | Yes | — |
| `email` | TEXT | No | — |
| `company_name` | TEXT | Yes | — |
| `role` | TEXT | Yes | — |
| `monthly_spend_band` | TEXT | Yes | — |
| `consent_to_contact` | BOOLEAN | No | `false` |
| `consented_at` | TIMESTAMPTZ | Yes | — |
| `created_at` | TIMESTAMPTZ | No | `now()` |

**Constraints:**
- Primary key: `id`
- Foreign key: `report_id` → `reports.id`
- If `consent_to_contact` is true, `consented_at` must not be null.

### 2.4 `model_catalogue`

Stores supported model information.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | TEXT | No | — |
| `provider_id` | TEXT | No | — |
| `display_name` | TEXT | No | — |
| `model_family` | TEXT | Yes | — |
| `quality_tier_metadata` | JSONB | No | `{}` |
| `is_active` | BOOLEAN | No | `true` |
| `source_url` | TEXT | Yes | — |
| `checked_at` | DATE | Yes | — |

**Constraints:**
- Primary key: `id`

### 2.5 `model_prices`

Stores model pricing and its effective period.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | UUID | No | `gen_random_uuid()` |
| `model_id` | TEXT | No | — |
| `input_price_per_million` | NUMERIC | No | — |
| `output_price_per_million` | NUMERIC | No | — |
| `cached_input_price_per_million` | NUMERIC | Yes | — |
| `batch_input_price_per_million` | NUMERIC | Yes | — |
| `batch_output_price_per_million` | NUMERIC | Yes | — |
| `currency` | CHARACTER | No | `USD` |
| `effective_from` | DATE | No | — |
| `effective_to` | DATE | Yes | — |
| `source_url` | TEXT | No | — |
| `checked_at` | DATE | No | `CURRENT_DATE` |

**Constraints:**
- Primary key: `id`
- Foreign key: `model_id` → `model_catalogue.id`
- Unique combination: `(model_id, currency, effective_from)`
- All provided prices must be non-negative.
- Currency must match a three-letter uppercase code.
- `effective_to` must be null or greater than/equal to `effective_from`.

### 2.6 `quality_tiers`

Stores quality-tier assessments for models and task types.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | UUID | No | `gen_random_uuid()` |
| `model_id` | TEXT | No | — |
| `task_type` | TEXT | No | — |
| `tier` | TEXT | No | — |
| `evidence_url` | TEXT | Yes | — |
| `rationale` | TEXT | Yes | — |
| `reviewed_at` | DATE | No | `CURRENT_DATE` |

**Constraints:**
- Primary key: `id`
- Foreign key: `model_id` → `model_catalogue.id`
- Unique combination: `(model_id, task_type, reviewed_at)`

### 2.7 `model_suitability`

Stores evidence-based suitability assessments. These records are explicitly provisional.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | UUID | No | `gen_random_uuid()` |
| `model_id` | TEXT | No | — |
| `task_type` | TEXT | No | — |
| `suitability_status` | TEXT | No | `provisional` |
| `evidence_type` | TEXT | No | — |
| `rationale` | TEXT | No | — |
| `evidence_url` | TEXT | No | — |
| `is_experimentally_validated` | BOOLEAN | No | `false` |
| `assessed_at` | TIMESTAMPTZ | No | `now()` |
| `provisional_quality_fit` | TEXT | No | `insufficient_evidence` |

**Constraints:**
- Primary key: `id`
- Foreign key: `model_id` → `model_catalogue.id`
- Unique combination: `(model_id, task_type, evidence_type)`
- Current allowed status: `provisional`
- Allowed evidence types: `official_documentation`, `public_benchmark`, `community_feedback`.
- Allowed task types: `chat`, `classification_extraction`, `summarisation`, `code_generation`, `rag_qa`, `agentic`.
- Allowed provisional quality fits: `frontier_candidate`, `balanced_candidate`, `cost_efficient_candidate`, `insufficient_evidence`.

### 2.8 `groq_daily_usage`

Tracks daily Groq API usage and budget reservations.

| Column | Type | Nullable | Default |
|---|---|---|---|
| `usage_date` | DATE | No | — |
| `actual_cost_usd` | NUMERIC | No | `0` |
| `reserved_cost_usd` | NUMERIC | No | `0` |
| `unresolved_cost_usd` | NUMERIC | No | `0` |
| `total_prompt_tokens` | BIGINT | No | `0` |
| `total_completion_tokens` | BIGINT | No | `0` |
| `successful_requests` | INTEGER | No | `0` |
| `updated_at` | TIMESTAMPTZ | No | `now()` |

**Constraints:**
- Primary key: `usage_date`
- Actual, reserved and unresolved costs cannot be negative.

This table supports the application's daily AI spend-control mechanism by tracking actual, reserved and unresolved usage separately.

## 3. Entity Relationships

```mermaid
erDiagram
    reports ||--o{ workload_lines : contains
    reports ||--o{ leads : associated_with
    model_catalogue ||--o{ workload_lines : references
    model_catalogue ||--o{ model_prices : has
    model_catalogue ||--o{ quality_tiers : assessed_in
    model_catalogue ||--o{ model_suitability : evaluated_in
```

`groq_daily_usage` is independent of these report and model relationships.

## 4. Data Integrity and Privacy

- UUID primary keys are used for report-related records and assessment records; model IDs are text-based.
- Monetary pricing and usage costs use PostgreSQL `NUMERIC` rather than floating-point database columns.
- Foreign keys maintain report and model references.
- CHECK constraints enforce valid statuses, non-negative values, allowed task types and percentage ranges.
- Pricing records preserve effective dates and source references.
- Lead consent is stored separately from report visibility.
- Public report responses must not expose lead email, company name or other private contact information.

## 5. Implementation Notes

- `input_snapshot` and `result_snapshot` are JSONB fields on `reports`.
- Individual workload entries are stored separately in `workload_lines`.
- Model pricing, quality tiers and suitability assessments are separate tables with different purposes.
- `model_suitability` currently permits only provisional assessments; its records should not be presented as experimentally validated.
- `groq_daily_usage` tracks application-level Groq budget usage independently of individual reports.

This document reflects the deployed database structure, not a proposed migration or future schema design.

