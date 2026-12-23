-- Migration 011: Classify provisional RAG/Q&A model suitability.
-- These are balanced candidates based on documented capabilities.
-- They have not been experimentally validated by TokenWise.

UPDATE model_suitability
SET provisional_quality_fit = 'balanced_candidate'
WHERE task_type = 'rag_qa'
AND model_id IN (
    'claude-sonnet-5-6',
    'deepseek-v4-pro',
    'gemini-4-neon',
    'mistral-large-4-0',
    'gpt-6.2-sol',
    'zai-org/GLM-5.3'
);