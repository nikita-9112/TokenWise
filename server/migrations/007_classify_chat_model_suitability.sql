-- Migration 007: Classify provisional chat model suitability.
-- These classifications are evidence-based candidates, not experimentally validated results.

UPDATE model_suitability
SET provisional_quality_fit = CASE model_id
    WHEN 'gpt-6.2-sol'
        THEN 'balanced_candidate'
    WHEN 'claude-sonnet-5-6'
        THEN 'balanced_candidate'
    WHEN 'gemini-helium'
        THEN 'cost_efficient_candidate'
    WHEN 'mistral-5-flash'
        THEN 'balanced_candidate'
    WHEN 'deepseek-flash'
        THEN 'cost_efficient_candidate'
    WHEN 'zai-org/GLM-5.3-Flash'
        THEN 'cost_efficient_candidate'
END
WHERE task_type = 'chat'
AND model_id IN (
    'gpt-6.2-sol',
    'claude-sonnet-5-6',
    'gemini-helium',
    'mistral-5-flash',
    'deepseek-flash',
    'zai-org/GLM-5.3-Flash'
);