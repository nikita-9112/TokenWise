import { GROQ_BUDGET } from "../config/groq-budget.js";
import { pool } from "../config/db.js";

export function getIndiaCurrentDate(): string {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: GROQ_BUDGET.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

export function calculateGroqCost(
  promptTokens: number,
  completionTokens: number
): number {
  const inputCost =
    (promptTokens / 1_000_000) *
    GROQ_BUDGET.pricing.inputPerMillionTokens;

  const outputCost =
    (completionTokens / 1_000_000) *
    GROQ_BUDGET.pricing.outputPerMillionTokens;

  return Number((inputCost + outputCost).toFixed(8));
}

export function calculateMaximumReservation(): number {
  return calculateGroqCost(
    GROQ_BUDGET.maxPromptTokens +
      GROQ_BUDGET.reservationSafetyMarginTokens,
    GROQ_BUDGET.maxCompletionTokens
  );
}

export async function reserveGroqBudget() {
  const usageDate = getIndiaCurrentDate();
  const reservation = calculateMaximumReservation();

  const result = await pool.query(
    `INSERT INTO groq_daily_usage (
      usage_date,
      reserved_cost_usd
    )
    VALUES ($1, $2)
    ON CONFLICT (usage_date)
    DO UPDATE SET
      reserved_cost_usd =
        groq_daily_usage.reserved_cost_usd + EXCLUDED.reserved_cost_usd,
      updated_at = NOW()
      WHERE
      groq_daily_usage.actual_cost_usd +
      groq_daily_usage.reserved_cost_usd +
      groq_daily_usage.unresolved_cost_usd +
      EXCLUDED.reserved_cost_usd <= $3
    RETURNING usage_date`,
    [
      usageDate,
      reservation,
      GROQ_BUDGET.dailyLimitUsd,
    ]
  );

  if (result.rowCount === 0) {
    const error = new Error(
      "Daily AI usage limit reached. Please use manual workload entry or try again tomorrow."
    ) as Error & { statusCode?: number };

    error.statusCode = 429;
    throw error;
  }

  return {
    usageDate,
    reservation,
  };
}

export async function markGroqUsageUnresolved(
  usageDate: string,
  reservation: number
) {
  const result = await pool.query(
    `UPDATE groq_daily_usage
     SET
       reserved_cost_usd = reserved_cost_usd - $2,
       unresolved_cost_usd = unresolved_cost_usd + $2,
       updated_at = NOW()
     WHERE usage_date = $1
       AND reserved_cost_usd >= $2`,
    [usageDate, reservation]
  );

  if (result.rowCount !== 1) {
    throw new Error("Unable to mark Groq usage as unresolved");
  }
}

export async function settleGroqUsage(
  usageDate: string,
  reservation: number,
  promptTokens: number,
  completionTokens: number
) {
  const actualCost = calculateGroqCost(
    promptTokens,
    completionTokens
  );

  const result = await pool.query(
    `UPDATE groq_daily_usage
    SET
      reserved_cost_usd = reserved_cost_usd - $2,
      actual_cost_usd = actual_cost_usd + $3,
      total_prompt_tokens = total_prompt_tokens + $4,
      total_completion_tokens = total_completion_tokens + $5,
      successful_requests = successful_requests + 1,
      updated_at = NOW()
    WHERE usage_date = $1
      AND reserved_cost_usd >= $2`,
    [
      usageDate,
      reservation,
      actualCost,
      promptTokens,
      completionTokens,
    ]
  );

  if (result.rowCount !== 1) {
    throw new Error("Unable to settle Groq usage reservation");
  }

  return { actualCost };
}

export async function releaseGroqBudget(
  usageDate: string,
  reservation: number
) {
  const result = await pool.query(
    `UPDATE groq_daily_usage
     SET
       reserved_cost_usd = reserved_cost_usd - $2,
       updated_at = NOW()
     WHERE usage_date = $1
       AND reserved_cost_usd >= $2`,
    [usageDate, reservation]
  );

  if (result.rowCount !== 1) {
    throw new Error("Unable to release Groq budget reservation");
  }
}

export async function getGroqDailyUsage() {
  const usageDate = getIndiaCurrentDate();

  const result = await pool.query(
    `SELECT
       actual_cost_usd,
       reserved_cost_usd,
       total_prompt_tokens,
       total_completion_tokens,
       unresolved_cost_usd,
       successful_requests
     FROM groq_daily_usage
     WHERE usage_date = $1`,
    [usageDate]
  );

  const usage = result.rows[0];

  const actualCost = Number(usage?.actual_cost_usd ?? 0);
  const reservedCost = Number(usage?.reserved_cost_usd ?? 0);
  const unresolvedCost = Number(
    usage?.unresolved_cost_usd ?? 0
  );

  
  return {
    date: usageDate,
    dailyLimitUsd: GROQ_BUDGET.dailyLimitUsd,
    actualCostUsd: actualCost,
    reservedCostUsd: reservedCost,
    totalUsedBudgetUsd:
  actualCost + reservedCost + unresolvedCost,
    remainingBudgetUsd: Math.max(
      0,
      GROQ_BUDGET.dailyLimitUsd -
        actualCost -
        reservedCost -
        unresolvedCost
    ),
    unresolvedCostUsd: unresolvedCost,
    totalPromptTokens: Number(usage?.total_prompt_tokens ?? 0),
    totalCompletionTokens: Number(usage?.total_completion_tokens ?? 0),
    successfulRequests: Number(usage?.successful_requests ?? 0),
  };
}