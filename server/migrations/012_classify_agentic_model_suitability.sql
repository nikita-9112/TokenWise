-- Migration 012: Classify provisional agentic model suitability.
-- These are frontier candidates based on documented capabilities.
-- They have not been experimentally validated by TokenWise.
-- Mistral 5 Flash remains insufficient_evidence.

UPDATE model_suitability
SET provisional_quality_fit = 'frontier_candidate'
WHERE task_type = 'agentic'
AND model_id IN (
    'claude-fable-5-2',
    'deepseek-v4-pro',
    'gemini-4-carbon',
    'gpt-6.3-astra',
    'moonshotai/Kimi-K3.1-Pro'
);