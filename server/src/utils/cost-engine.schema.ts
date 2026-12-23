
import { z } from "zod";
import { Decimal } from "decimal.js";

export const costEngineInputSchema = z.object({
  requestsPerMonth: z.number().int().nonnegative().safe(),
  averageInputTokens: z.number().int().nonnegative().safe(),
  averageOutputTokens: z.number().int().nonnegative().safe(),

  taskType: z.enum([
    "chat",
    "classification_extraction",
    "summarisation",
    "code_generation",
    "rag_qa",
    "agentic",
  ]),

  qualityRequirement: z.enum([
    "must_stay_frontier",
    "good_enough",
    "cheapest_that_works",
  ]),

  repeatedPrefixShare: z.number().min(0).max(100),
  batchEligibleShare: z.number().min(0).max(100),
});

const decimalPriceSchema = z.custom<Decimal>(
  (value) =>
    Decimal.isDecimal(value) &&
    value.isFinite() &&
    value.greaterThanOrEqualTo(0),
  "Price must be a valid non-negative Decimal value"
);

export const modelPricingSchema = z.object({
  inputPricePerMillion: decimalPriceSchema,
  outputPricePerMillion: decimalPriceSchema,
  cachedInputPricePerMillion: decimalPriceSchema.optional(),
  batchInputPricePerMillion: decimalPriceSchema.optional(),
  batchOutputPricePerMillion: decimalPriceSchema.optional(),
});

export const optimizationAssumptionsSchema = z.object({
  cacheHitRate: z.number().min(0).max(100).default(0),
  routingShare: z.number().min(0).max(100).default(0),
  committedCapacityEligibleShare: z.number().min(0).max(100).default(0),
  committedCapacityDiscount: z.number().min(0).max(100).default(20),
});