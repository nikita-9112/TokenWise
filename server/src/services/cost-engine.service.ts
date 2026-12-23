
import {Decimal} from "decimal.js";
import type {
  WorkloadInput,
  ModelPricing,
  CostBreakdown,
} from "../types/cost-engine.types.js";

import {
  costEngineInputSchema,
  modelPricingSchema,
} from "../utils/cost-engine.schema.js";

const MILLION = new Decimal(1_000_000);

// Use consistent precision for financial calculations.
Decimal.set({
  precision: 40,
  rounding: Decimal.ROUND_HALF_UP,
});

export function calculateBaselineCost(
  workload: WorkloadInput,
  pricing: ModelPricing
): CostBreakdown {

  const validatedWorkload = costEngineInputSchema.safeParse(workload);
  const validatedPricing = modelPricingSchema.safeParse(pricing);

  if (!validatedWorkload.success) {
    throw new Error("Invalid workload input for cost calculation");
  }

  if (!validatedPricing.success) {
    throw new Error("Invalid model pricing for cost calculation");
  }
  const requests = new Decimal(validatedWorkload.data.requestsPerMonth);

  const monthlyInputTokens = requests.times(
    validatedWorkload.data.averageInputTokens
  );

  const monthlyOutputTokens = requests.times(
    validatedWorkload.data.averageOutputTokens
  );

  const inputCost = monthlyInputTokens
    .dividedBy(MILLION)
    .times(validatedPricing.data.inputPricePerMillion);

  const outputCost = monthlyOutputTokens
    .dividedBy(MILLION)
    .times(validatedPricing.data.outputPricePerMillion);

  const totalCost = inputCost.plus(outputCost);

  return {
    inputCost,
    outputCost,
    totalCost,
  };
}
