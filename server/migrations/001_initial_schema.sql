
BEGIN;

-- ==========================================
-- 1. REPORTS
-- Stores generated cost estimation reports
-- ==========================================

CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    public_id TEXT NOT NULL UNIQUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'completed', 'failed')),

    currency CHAR(3) NOT NULL DEFAULT 'USD'
        CHECK (currency ~ '^[A-Z]{3}$'),

    input_snapshot JSONB,
    catalogue_version TEXT,
    calculation_version TEXT,
    result_snapshot JSONB,

    is_public BOOLEAN NOT NULL DEFAULT FALSE
);


-- ==========================================
-- 2. MODEL CATALOGUE
-- Stores available AI models
-- ==========================================

CREATE TABLE model_catalogue (
    id TEXT PRIMARY KEY,

    provider_id TEXT NOT NULL,
    display_name TEXT NOT NULL,
    model_family TEXT,

    quality_tier_metadata JSONB NOT NULL DEFAULT '{}'::JSONB,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    source_url TEXT,
    checked_at DATE
);


-- ==========================================
-- 3. WORKLOAD LINES
-- Stores individual workloads in a report
-- ==========================================

CREATE TABLE workload_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    report_id UUID NOT NULL
        REFERENCES reports(id) ON DELETE CASCADE,

    provider_id TEXT NOT NULL,

    model_id TEXT NOT NULL
        REFERENCES model_catalogue(id) ON DELETE RESTRICT,

    requests_per_month BIGINT NOT NULL
        CHECK (requests_per_month >= 0),

    avg_input_tokens BIGINT NOT NULL
        CHECK (avg_input_tokens >= 0),

    avg_output_tokens BIGINT NOT NULL
        CHECK (avg_output_tokens >= 0),

    task_type TEXT NOT NULL
        CHECK (
            task_type IN (
                'coding',
                'customer_support',
                'content_generation',
                'summarization',
                'data_analysis',
                'classification',
                'extraction',
                'translation',
                'other'
            )
        ),

    quality_requirement TEXT NOT NULL
        CHECK (
            quality_requirement IN ('low', 'medium', 'high')
        ),

    repeated_prefix_share NUMERIC(5,2) NOT NULL DEFAULT 0
        CHECK (repeated_prefix_share BETWEEN 0 AND 100),

    batch_eligible_share NUMERIC(5,2) NOT NULL DEFAULT 0
        CHECK (batch_eligible_share BETWEEN 0 AND 100),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ==========================================
-- 4. LEADS
-- Stores private customer information
-- ==========================================

CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    report_id UUID
        REFERENCES reports(id) ON DELETE SET NULL,

    email TEXT NOT NULL,
    company_name TEXT,
    role TEXT,
    monthly_spend_band TEXT,

    consent_to_contact BOOLEAN NOT NULL DEFAULT FALSE,
    consented_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_lead_consent
        CHECK (
            consent_to_contact = FALSE
            OR consented_at IS NOT NULL
        )
);


-- ==========================================
-- 5. MODEL PRICES
-- Stores pricing and historical price changes
-- ==========================================

CREATE TABLE model_prices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    model_id TEXT NOT NULL
        REFERENCES model_catalogue(id) ON DELETE RESTRICT,

    input_price_per_million NUMERIC(20,8) NOT NULL
        CHECK (input_price_per_million >= 0),

    output_price_per_million NUMERIC(20,8) NOT NULL
        CHECK (output_price_per_million >= 0),

    -- Optional provider-specific optimization prices
    cached_input_price_per_million NUMERIC(20,8)
        CHECK (
            cached_input_price_per_million IS NULL
            OR cached_input_price_per_million >= 0
        ),

    batch_input_price_per_million NUMERIC(20,8)
        CHECK (
            batch_input_price_per_million IS NULL
            OR batch_input_price_per_million >= 0
        ),

    batch_output_price_per_million NUMERIC(20,8)
        CHECK (
            batch_output_price_per_million IS NULL
            OR batch_output_price_per_million >= 0
        ),

    currency CHAR(3) NOT NULL DEFAULT 'USD'
        CHECK (currency ~ '^[A-Z]{3}$'),

    effective_from DATE NOT NULL,
    effective_to DATE,

    source_url TEXT NOT NULL,
    checked_at DATE NOT NULL DEFAULT CURRENT_DATE,

    CONSTRAINT valid_price_period
        CHECK (
            effective_to IS NULL
            OR effective_to >= effective_from
        ),

    CONSTRAINT unique_model_price_version
        UNIQUE (model_id, currency, effective_from)
);


-- ==========================================
-- 6. QUALITY TIERS
-- Stores task-specific model evaluations
-- ==========================================

CREATE TABLE quality_tiers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    model_id TEXT NOT NULL
        REFERENCES model_catalogue(id) ON DELETE RESTRICT,

    task_type TEXT NOT NULL,

    tier TEXT NOT NULL,

    evidence_url TEXT,
    rationale TEXT,

    reviewed_at DATE NOT NULL DEFAULT CURRENT_DATE,

    CONSTRAINT unique_model_quality_review
        UNIQUE (model_id, task_type, reviewed_at)
);


-- ==========================================
-- INDEXES
-- Improve frequently used database queries
-- ==========================================

CREATE INDEX idx_workload_lines_report_id
    ON workload_lines(report_id);

CREATE INDEX idx_workload_lines_model_id
    ON workload_lines(model_id);

CREATE INDEX idx_leads_report_id
    ON leads(report_id);

CREATE INDEX idx_model_prices_model_effective
    ON model_prices(model_id, effective_from DESC);

CREATE INDEX idx_quality_tiers_model_task
    ON quality_tiers(model_id, task_type);


COMMIT;
