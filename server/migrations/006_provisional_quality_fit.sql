-- Migration 006: Add provisional quality-fit classification.
-- These classifications are evidence-based candidates, not validated quality scores.

ALTER TABLE model_suitability
ADD COLUMN provisional_quality_fit TEXT
NOT NULL DEFAULT 'insufficient_evidence'
CHECK (
    provisional_quality_fit IN (
        'frontier_candidate',
        'balanced_candidate',
        'cost_efficient_candidate',
        'insufficient_evidence'
    )
);

CREATE INDEX idx_model_suitability_quality_fit
ON model_suitability(task_type, provisional_quality_fit);