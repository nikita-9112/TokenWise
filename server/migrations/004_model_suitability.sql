
-- Migration 004: Documentation-backed model suitability
-- Keeps provisional assessments separate from experimentally
-- validated quality_tiers.

CREATE TABLE model_suitability (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    model_id TEXT NOT NULL
        REFERENCES model_catalogue(id) ON DELETE CASCADE,

    task_type TEXT NOT NULL CHECK (
        task_type IN (
            'chat',
            'classification_extraction',
            'summarisation',
            'code_generation',
            'rag_qa',
            'agentic'
        )
    ),

    suitability_status TEXT NOT NULL DEFAULT 'provisional'
        CHECK (suitability_status = 'provisional'),

    evidence_type TEXT NOT NULL CHECK (
        evidence_type IN (
            'official_documentation',
            'public_benchmark',
            'community_feedback'
        )
    ),

    rationale TEXT NOT NULL,
    evidence_url TEXT NOT NULL,

    is_experimentally_validated BOOLEAN NOT NULL DEFAULT FALSE,

    assessed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (model_id, task_type, evidence_type)
);

CREATE INDEX idx_model_suitability_task
ON model_suitability(task_type);
