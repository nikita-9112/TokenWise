CREATE TABLE groq_daily_usage (
  usage_date DATE PRIMARY KEY,

  actual_cost_usd NUMERIC(12, 8)
    NOT NULL DEFAULT 0,

  reserved_cost_usd NUMERIC(12, 8)
    NOT NULL DEFAULT 0,

  unresolved_cost_usd NUMERIC(12, 8)
    NOT NULL DEFAULT 0,

  total_prompt_tokens BIGINT
    NOT NULL DEFAULT 0,

  total_completion_tokens BIGINT
    NOT NULL DEFAULT 0,

  successful_requests INTEGER
    NOT NULL DEFAULT 0,

  updated_at TIMESTAMPTZ
    NOT NULL DEFAULT NOW(),

  CONSTRAINT non_negative_actual_cost
    CHECK (actual_cost_usd >= 0),

  CONSTRAINT non_negative_reserved_cost
    CHECK (reserved_cost_usd >= 0),

  CONSTRAINT non_negative_unresolved_cost
    CHECK (unresolved_cost_usd >= 0)
);