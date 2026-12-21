# TokenWise — Proposed Database Schema

**Status:** Initial proposal; validate before migrations.  
**Database:** Neon PostgreSQL (working choice).

## 1. Design principles

- Use relational tables for reports, workload lines, leads and pricing/model catalogue data.
- Store a snapshot of the inputs and catalogue version used for each report so historical results remain explainable.
- Never return lead PII from public report queries.
- Use UUID primary keys unless an implementation constraint justifies otherwise.
- Store money as numeric/decimal values, not floating-point database columns.
- Store percentages as numeric values constrained to 0–100 or normalized fractions consistently.

## 2. Proposed entities

### `reports`
- `id` UUID primary key
- `public_id` unique, high-entropy public identifier
- `created_at`, `updated_at`
- `status` (draft/completed/failed, as needed)
- `currency` (initially USD if the pricing catalogue is USD)
- `input_snapshot` JSONB (confirmed workload input)
- `catalogue_version` text
- `calculation_version` text
- `result_snapshot` JSONB
- `is_public` boolean

### `workload_lines`
- `id` UUID primary key
- `report_id` UUID foreign key
- `provider_id` text
- `model_id` text
- `requests_per_month` bigint
- `avg_input_tokens` bigint
- `avg_output_tokens` bigint
- `task_type` text constrained to supported task types
- `quality_requirement` text constrained to supported values
- `repeated_prefix_share` numeric
- `batch_eligible_share` numeric
- `created_at`

### `leads`
- `id` UUID primary key
- `report_id` UUID nullable foreign key, according to product flow
- `email` text
- `company_name` text nullable
- `role` text nullable
- `monthly_spend_band` text nullable
- `created_at`
- Consent/communication preference fields to be defined before production email use.

### `model_catalogue`
- `id` text primary key
- `provider_id` text
- `display_name` text
- `model_family` text
- `quality_tier_metadata` JSONB or normalized related table
- `is_active` boolean
- `source_url` text
- `checked_at` date

### `model_prices`
- `id` UUID primary key
- `model_id` foreign key
- `input_price_per_million` numeric
- `output_price_per_million` numeric
- `currency` text
- `effective_from` date
- `effective_to` date nullable
- `source_url` text
- `checked_at` date
- Provider-specific cache/batch prices should be represented explicitly rather than assumed equal across providers.

### `quality_tiers`
- `id` UUID primary key
- `model_id` foreign key
- `task_type` text
- `tier` text
- `evidence_url` text
- `rationale` text
- `reviewed_at` date

## 3. Relationships

```mermaid
erDiagram
    REPORTS ||--o{ WORKLOAD_LINES : contains
    REPORTS ||--o{ LEADS : may_have
    MODEL_CATALOGUE ||--o{ MODEL_PRICES : priced_by
    MODEL_CATALOGUE ||--o{ QUALITY_TIERS : evaluated_for
    WORKLOAD_LINES }o--|| MODEL_CATALOGUE : selects
```

## 4. Important privacy rule

The public report endpoint must select only public report fields. It must not join or serialize `leads.email`, `leads.company_name`, or other private lead fields.

## 5. Implementation note

This is a conceptual schema, not an applied migration. Before coding, confirm whether workload lines and full result snapshots should both be persisted, and define retention/deletion behavior.
