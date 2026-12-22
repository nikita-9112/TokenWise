-- TokenWise model catalogue seed
-- Source: PRICING_SOURCES.md (verification snapshot: 2026-12-22)
-- Inserts the 17 selected catalogue entries.
--
-- SAFETY:
-- All rows start inactive because PRICING_SOURCES.md explicitly requires a
-- final model-ID and availability recheck before activating catalogue entries.
-- In particular, Google model-specific verification is pending, DeepSeek V4
-- Pro has an availability/pricing caveat, and Together AI asks for a current
-- serverless-availability confirmation.
--
-- After checking each exact model ID against the provider's live official
-- catalogue, activate only confirmed rows:
-- UPDATE model_catalogue SET is_active = TRUE WHERE id IN (...);
--
-- This seed intentionally does NOT insert model_prices. Pricing has separate
-- schema constraints and provider-specific conditions that need their own
-- careful treatment. Do not infer Batch prices where marked Not verified.

BEGIN;

INSERT INTO model_catalogue (
    id,
    provider_id,
    display_name,
    model_family,
    quality_tier_metadata,
    is_active,
    source_url,
    checked_at
)
VALUES
    -- OpenAI
    (
        'gpt-6.3-astra',
        'openai',
        'GPT-6.3 Astra',
        'gpt',
        '{"catalogue_tier":"flagship","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://developers.openai.com/api/docs/models',
        DATE '2026-12-22'
    ),
    (
        'gpt-6.2-sol',
        'openai',
        'GPT-6.2 Sol',
        'gpt',
        '{"catalogue_tier":"mid_tier","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://developers.openai.com/api/docs/models',
        DATE '2026-12-22'
    ),
    (
        'gpt-6-luna',
        'openai',
        'GPT-6 Luna',
        'gpt',
        '{"catalogue_tier":"smallest","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://developers.openai.com/api/docs/models',
        DATE '2026-12-22'
    ),

    -- Anthropic
    (
        'claude-fable-5-2',
        'anthropic',
        'Claude Fable 5.2',
        'claude',
        '{"catalogue_tier":"flagship","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://platform.claude.com/docs/en/about-claude/models',
        DATE '2026-12-22'
    ),
    (
        'claude-sonnet-5-6',
        'anthropic',
        'Claude Sonnet 5.6',
        'claude',
        '{"catalogue_tier":"mid_tier","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://platform.claude.com/docs/en/about-claude/models',
        DATE '2026-12-22'
    ),
    (
        'claude-haiku-5-5',
        'anthropic',
        'Claude Haiku 5.5',
        'claude',
        '{"catalogue_tier":"smallest","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://platform.claude.com/docs/en/about-claude/models',
        DATE '2026-12-22'
    ),

    -- Google Gemini
    (
        'gemini-4-carbon',
        'google',
        'Gemini 4 Carbon',
        'gemini',
        '{"catalogue_tier":"flagship","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://ai.google.dev/gemini-api/docs/models',
        DATE '2026-12-22'
    ),
    (
        'gemini-4-neon',
        'google',
        'Gemini 4 Neon',
        'gemini',
        '{"catalogue_tier":"mid_tier","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://ai.google.dev/gemini-api/docs/models',
        DATE '2026-12-22'
    ),
    (
        'gemini-helium',
        'google',
        'Gemini Helium',
        'gemini',
        '{"catalogue_tier":"smallest","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://ai.google.dev/gemini-api/docs/models',
        DATE '2026-12-22'
    ),

    -- Mistral
    (
        'mistral-large-4-0',
        'mistral',
        'Mistral Large 4',
        'mistral',
        '{"catalogue_tier":"flagship","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed"}'::jsonb,
        FALSE,
        'https://docs.mistral.ai/models',
        DATE '2026-12-22'
    ),
    (
        'mistral-5-flash',
        'mistral',
        'Mistral 5 Flash',
        'mistral',
        '{"catalogue_tier":"mid_tier","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","availability_note":"Public Preview in the recorded snapshot"}'::jsonb,
        FALSE,
        'https://docs.mistral.ai/models',
        DATE '2026-12-22'
    ),
    (
        'mistral-5-nano',
        'mistral',
        'Mistral 5 Nano',
        'mistral',
        '{"catalogue_tier":"smallest","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","availability_note":"Public Preview in the recorded snapshot"}'::jsonb,
        FALSE,
        'https://docs.mistral.ai/models',
        DATE '2026-12-22'
    ),

    -- DeepSeek: only two native API entries are included.
    (
        'deepseek-v4-pro',
        'deepseek',
        'DeepSeek V4 Pro',
        'deepseek',
        '{"catalogue_tier":"flagship","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","availability_note":"Distinct serving availability and pricing require confirmation; see PRICING_SOURCES.md"}'::jsonb,
        FALSE,
        'https://api-docs.deepseek.com/quick_start/pricing/',
        DATE '2026-12-22'
    ),
    (
        'deepseek-flash',
        'deepseek',
        'DeepSeek V4.1 Flash',
        'deepseek',
        '{"catalogue_tier":"smallest","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","served_version":"DeepSeek-V4.1-Flash-1214"}'::jsonb,
        FALSE,
        'https://api-docs.deepseek.com/quick_start/pricing/',
        DATE '2026-12-22'
    ),

    -- Together AI: inference provider is Together AI; developer is metadata.
    (
        'moonshotai/Kimi-K3.1-Pro',
        'together',
        'Kimi K3.1 Pro',
        'kimi',
        '{"catalogue_tier":"flagship","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","original_developer":"Moonshot AI","inference_provider":"Together AI"}'::jsonb,
        FALSE,
        'https://docs.together.ai/docs/serverless/models',
        DATE '2026-12-22'
    ),
    (
        'zai-org/GLM-5.3',
        'together',
        'GLM-5.3',
        'glm',
        '{"catalogue_tier":"mid_tier","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","original_developer":"Z.ai","inference_provider":"Together AI"}'::jsonb,
        FALSE,
        'https://docs.together.ai/docs/serverless/models',
        DATE '2026-12-22'
    ),
    (
        'zai-org/GLM-5.3-Flash',
        'together',
        'GLM-5.3 Flash',
        'glm',
        '{"catalogue_tier":"smallest","tier_basis":"provider_catalogue_selection","task_quality_status":"unreviewed","original_developer":"Z.ai","inference_provider":"Together AI"}'::jsonb,
        FALSE,
        'https://docs.together.ai/docs/serverless/models',
        DATE '2026-12-22'
    )
ON CONFLICT (id) DO NOTHING;

COMMIT;

-- Verify inserted records and provider counts:
-- SELECT provider_id, COUNT(*) AS model_count,
--        COUNT(*) FILTER (WHERE is_active) AS active_count
-- FROM model_catalogue
-- GROUP BY provider_id
-- ORDER BY provider_id;
--
-- SELECT id, provider_id, display_name, quality_tier_metadata, is_active
-- FROM model_catalogue
-- ORDER BY provider_id, id;
