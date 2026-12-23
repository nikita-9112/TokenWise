-- Migration 008: Classify provisional classification/extraction model suitability.
-- These are cost-efficient candidates based on documented positioning.
-- They have not been experimentally validated by TokenWise.

UPDATE model_suitability
SET provisional_quality_fit = 'cost_efficient_candidate'
WHERE task_type = 'classification_extraction'
AND model_id IN (
    'claude-haiku-5-5',
    'deepseek-flash',
    'gemini-helium',
    'mistral-5-nano',
    'gpt-6-luna',
    'zai-org/GLM-5.3-Flash'
);