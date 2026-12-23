-- Migration 010: Classify provisional code-generation model suitability.
-- Frontier and balanced classifications are based on documented capabilities.
-- These are candidates, not experimentally validated rankings.

UPDATE model_suitability
SET provisional_quality_fit = CASE model_id
    WHEN 'gpt-6.3-astra'
        THEN 'frontier_candidate'
    WHEN 'claude-sonnet-5-6'
        THEN 'balanced_candidate'
    WHEN 'gemini-4-carbon'
        THEN 'frontier_candidate'
    WHEN 'mistral-5-flash'
        THEN 'balanced_candidate'
    WHEN 'deepseek-v4-pro'
        THEN 'frontier_candidate'
    WHEN 'moonshotai/Kimi-K3.1-Pro'
        THEN 'frontier_candidate'
END
WHERE task_type = 'code_generation'
AND model_id IN (
    'gpt-6.3-astra',
    'claude-sonnet-5-6',
    'gemini-4-carbon',
    'mistral-5-flash',
    'deepseek-v4-pro',
    'moonshotai/Kimi-K3.1-Pro'
);