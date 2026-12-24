
import {Decimal} from "decimal.js";
import type {
  WorkloadInput,
  ModelPricing,
  CostBreakdown,
  OptimizationAssumptions,
  DecimalValue,
  CostEngineResult,
  OptimizationContribution,
  DatabaseCostEstimationResult,
  QualityRequirement,
  ModelRecommendation,
} from "../types/cost-engine.types.js";

import {
  costEngineInputSchema,
  modelPricingSchema,
  optimizationAssumptionsSchema,
} from "../utils/cost-engine.schema.js";

import { getSuitableModels } from "./model-suitability.service.js";
import type { ModelSuitabilityCandidate } from "./model-suitability.service.js";
import { getModelPricing } from "./model-pricing.service.js";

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

  //  totalInputToken in a month
  const monthlyInputTokens = requests.times(
    validatedWorkload.data.averageInputTokens
  );

  //  totalOutputToken in a month
  const monthlyOutputTokens = requests.times(
    validatedWorkload.data.averageOutputTokens
  );

  // input token cost = (monthlyInputTokens / 1 million )* modelInputTokenPrice
  const inputCost = monthlyInputTokens
    .dividedBy(MILLION)
    .times(validatedPricing.data.inputPricePerMillion);

     // output token cost = (monthlyOutputTokens / 1 million )* modelOutputTokenPrice
  const outputCost = monthlyOutputTokens
    .dividedBy(MILLION)
    .times(validatedPricing.data.outputPricePerMillion);

    // sum of inputcost + outputcost
  const totalCost = inputCost.plus(outputCost);

  return {
    inputCost,
    outputCost,
    totalCost,
  };
}

type RecommendableModelSuitabilityCandidate =
  ModelSuitabilityCandidate & {
    provisionalQualityFit:
      | "frontier_candidate"
      | "balanced_candidate"
      | "cost_efficient_candidate";
  };

function isQualityFitEligible(
  qualityRequirement: QualityRequirement,
  candidate: ModelSuitabilityCandidate
): candidate is RecommendableModelSuitabilityCandidate {
  switch (qualityRequirement) {
    case "must_stay_frontier":
      return candidate.provisionalQualityFit === "frontier_candidate";

    case "good_enough":
      return (
        candidate.provisionalQualityFit === "frontier_candidate" ||
        candidate.provisionalQualityFit === "balanced_candidate"
      );

    case "cheapest_that_works":
      return (
        candidate.provisionalQualityFit === "frontier_candidate" ||
        candidate.provisionalQualityFit === "balanced_candidate" ||
        candidate.provisionalQualityFit === "cost_efficient_candidate"
      );
  }

  return false;
}

export async function recommendModels(
  workload: WorkloadInput,
  currentModelId: string
): Promise<ModelRecommendation[]> {
  // Validate the workload before querying the database.
  const validation = costEngineInputSchema.safeParse(workload);

  if (!validation.success) {
    throw new Error("Invalid workload input for model recommendation");
  }

  // Retrieve documented candidates for this workload type.
  const candidates = await getSuitableModels(workload.taskType);

  // Do not include the currently selected model as an alternative.
  const alternatives = candidates.filter(
    (
      candidate
    ): candidate is RecommendableModelSuitabilityCandidate => {
      return (
        candidate.modelId !== currentModelId &&
        isQualityFitEligible(workload.qualityRequirement, candidate)
      );
    }
  );

  if (alternatives.length === 0) {
    return [];
  }

  // Retrieve pricing for the candidate models.
  const pricingRecords = await getModelPricing(
    alternatives.map((candidate) => candidate.modelId)
  );

  const pricingMap = new Map(
    pricingRecords.map((pricing) => [pricing.modelId, pricing])
  );

  // Calculate the monthly cost of each candidate.
  const recommendations: ModelRecommendation[] = [];

  for (const candidate of alternatives) {
    const pricing = pricingMap.get(candidate.modelId);

    // Skip models without applicable verified pricing.
    if (!pricing) {
      continue;
    }

    const cost = calculateBaselineCost(workload, pricing);

    recommendations.push({
      modelId: candidate.modelId,
      providerId: candidate.providerId,
      displayName: candidate.displayName,

      estimatedMonthlyCost: cost.totalCost,
      inputCost: cost.inputCost,
      outputCost: cost.outputCost,

      suitabilityStatus: "provisional",
      provisionalQualityFit: candidate.provisionalQualityFit,
      evidenceType: candidate.evidenceType,
      rationale: candidate.rationale,
      evidenceUrl: candidate.evidenceUrl,
      isExperimentallyValidated: false,
    });
  }

  // Lowest estimated monthly cost first.
  recommendations.sort((a, b) =>
    a.estimatedMonthlyCost.comparedTo(b.estimatedMonthlyCost)
  );

  // Return up to three alternatives.
  return recommendations.slice(0, 3);
}


export function calculatePromptCachingSavings(
  workload: WorkloadInput,
  pricing: ModelPricing,
  assumptions: OptimizationAssumptions
): DecimalValue {
  // Validate all inputs before calculating savings.
  const workloadValidation = costEngineInputSchema.safeParse(workload);
  const pricingValidation = modelPricingSchema.safeParse(pricing);
  const assumptionsValidation =
    optimizationAssumptionsSchema.safeParse(assumptions);

  if (
    !workloadValidation.success ||
    !pricingValidation.success ||
    !assumptionsValidation.success
  ) {
    throw new Error("Invalid input for prompt caching calculation");
  }

  // Use validated data, including schema defaults.
  const validatedWorkload = workloadValidation.data;
  const validatedPricing = pricingValidation.data;
  const validatedAssumptions = assumptionsValidation.data;

  // Caching cannot be calculated without a cached-input price.
  if (validatedPricing.cachedInputPricePerMillion === undefined) {
    return new Decimal(0);
  }

  const monthlyInputTokens = new Decimal(
    validatedWorkload.requestsPerMonth
  ).times(validatedWorkload.averageInputTokens);

  // Calculate tokens that actually receive cache hits.
  // Exclude batch-eligible traffic to prevent double-counting.
  const nonBatchShare = new Decimal(100).minus(
    validatedWorkload.batchEligibleShare
  );

  const cacheHitTokens = monthlyInputTokens
    .times(validatedWorkload.repeatedPrefixShare)
    .dividedBy(100)
    .times(nonBatchShare)
    .dividedBy(100)
    .times(validatedAssumptions.cacheHitRate)
    .dividedBy(100);

  const priceDifference = validatedPricing.inputPricePerMillion.minus(
    validatedPricing.cachedInputPricePerMillion
  );

  if (priceDifference.lessThanOrEqualTo(0)) {
    return new Decimal(0);
  }

  return cacheHitTokens
    .dividedBy(MILLION)
    .times(priceDifference);
}

export function calculateBatchPricingSavings(
  workload: WorkloadInput,
  pricing: ModelPricing
): DecimalValue {
  // Batch optimization requires both verified batch prices.
  if (
    pricing.batchInputPricePerMillion === undefined ||
    pricing.batchOutputPricePerMillion === undefined
  ) {
    return new Decimal(0);
  }

  // Validate workload and pricing.
  const workloadValidation = costEngineInputSchema.safeParse(workload);
  const pricingValidation = modelPricingSchema.safeParse(pricing);

  if (!workloadValidation.success || !pricingValidation.success) {
    throw new Error("Invalid input for batch pricing calculation");
  }

  const validatedWorkload = workloadValidation.data;
  const validatedPricing = pricingValidation.data;

  if (
    validatedPricing.batchInputPricePerMillion === undefined ||
    validatedPricing.batchOutputPricePerMillion === undefined
  ) {
    return new Decimal(0);
  }

  // Calculate monthly token volumes.
  const monthlyInputTokens = new Decimal(
    validatedWorkload.requestsPerMonth
  ).times(validatedWorkload.averageInputTokens);

  const monthlyOutputTokens = new Decimal(
    validatedWorkload.requestsPerMonth
  ).times(validatedWorkload.averageOutputTokens);

  // Only the explicitly eligible percentage receives batch pricing.
  const eligibleInputTokens = monthlyInputTokens
    .times(validatedWorkload.batchEligibleShare)
    .dividedBy(100);

  const eligibleOutputTokens = monthlyOutputTokens
    .times(validatedWorkload.batchEligibleShare)
    .dividedBy(100);

  // Calculate price differences.
  const inputPriceDifference =
    validatedPricing.inputPricePerMillion.minus(
      validatedPricing.batchInputPricePerMillion
    );

  const outputPriceDifference =
    validatedPricing.outputPricePerMillion.minus(
      validatedPricing.batchOutputPricePerMillion
    );

  // Negative savings are never counted.
  const inputSavings = inputPriceDifference.greaterThan(0)
    ? eligibleInputTokens.dividedBy(MILLION).times(inputPriceDifference)
    : new Decimal(0);

  const outputSavings = outputPriceDifference.greaterThan(0)
    ? eligibleOutputTokens.dividedBy(MILLION).times(outputPriceDifference)
    : new Decimal(0);

  return inputSavings.plus(outputSavings);
}

export function calculateCommittedCapacitySavings(
  baselineCost: DecimalValue,
  assumptions: OptimizationAssumptions
): DecimalValue {
  const assumptionsValidation =
    optimizationAssumptionsSchema.safeParse(assumptions);

  if (!assumptionsValidation.success) {
    throw new Error("Invalid assumptions for committed capacity calculation");
  }

  if (!Decimal.isDecimal(baselineCost) ||
      !baselineCost.isFinite() ||
      baselineCost.isNegative()) {
    throw new Error("Invalid baseline cost for committed capacity calculation");
  }

  const validatedAssumptions = assumptionsValidation.data;

  // Only the explicitly eligible share receives the discount.
  const eligibleSpend = baselineCost
    .times(validatedAssumptions.committedCapacityEligibleShare)
    .dividedBy(100);

  const savings = eligibleSpend
    .times(validatedAssumptions.committedCapacityDiscount)
    .dividedBy(100);

  return savings;
}

export function calculateCostEngineResult(
  workload: WorkloadInput,
  pricing: ModelPricing,
  assumptions: OptimizationAssumptions
): CostEngineResult {

  const assumptionsValidation =
  optimizationAssumptionsSchema.safeParse(assumptions);

if (!assumptionsValidation.success) {
  throw new Error("Invalid optimization assumptions");
}

const validatedAssumptions = assumptionsValidation.data;
  // 1. Calculate original monthly cost.
  const baseline = calculateBaselineCost(workload, pricing);

  // 2. Calculate prompt caching savings.
  const cachingSavings = calculatePromptCachingSavings(
    workload,
    pricing,
    validatedAssumptions 

  );

  // 3. Calculate batch pricing savings.
  const batchSavings = calculateBatchPricingSavings(workload, pricing);

  // 4. Calculate the remaining cost after token-level optimizations.
  const remainingAfterTokenOptimizations = Decimal.max(
    new Decimal(0),
    baseline.totalCost.minus(cachingSavings).minus(batchSavings)
  );

  // 5. Apply committed-capacity savings to the remaining spend.
  const committedCapacitySavings = calculateCommittedCapacitySavings(
    remainingAfterTokenOptimizations,
    assumptions
  );

  // 6. Calculate final optimized cost.
  const optimizedCost = Decimal.max(
    new Decimal(0),
    remainingAfterTokenOptimizations.minus(committedCapacitySavings)
  );

  // 7. Calculate total monthly and annual savings.
  const monthlySavings = baseline.totalCost.minus(optimizedCost);
  const annualizedSavings = monthlySavings.times(12);

  // 8. Record only optimizations that produce actual savings.
  const contributions: OptimizationContribution[] = [];

  if (cachingSavings.greaterThan(0)) {
    contributions.push({
      lever: "prompt_caching",
      savings: cachingSavings,
      explanation: "Savings from caching repeated prompt prefixes.",
    });
  }

  if (batchSavings.greaterThan(0)) {
    contributions.push({
      lever: "batch_pricing",
      savings: batchSavings,
      explanation: "Savings from eligible batch-processed requests.",
    });
  }

  if (committedCapacitySavings.greaterThan(0)) {
    contributions.push({
      lever: "committed_capacity",
      savings: committedCapacitySavings,
      explanation: "Assumed discount on eligible remaining spend.",
    });
  }

  return {
    baseline,
    optimizedCost,
    monthlySavings,
    annualizedSavings,
    contributions,
    assumptions: [
      `Cache hit rate: ${assumptions.cacheHitRate}%`,
      `Batch-eligible traffic: ${workload.batchEligibleShare}%`,
      `Committed-capacity eligible spend: ${assumptions.committedCapacityEligibleShare}%`,
      `Committed-capacity discount: ${assumptions.committedCapacityDiscount}%`,
      "Model downgrade and routing savings are not included in this calculation.",
    ],
  };
}

export async function estimateWorkloadCost(
  workload: WorkloadInput,
  selectedModelId: string,
  assumptions: OptimizationAssumptions
): Promise<DatabaseCostEstimationResult> {
  // 1. Validate workload input.
  const workloadValidation = costEngineInputSchema.safeParse(workload);

  if (!workloadValidation.success) {
    throw new Error("Invalid workload input for cost estimation");
  }

  const validatedWorkload = workloadValidation.data;

  // 2. Fetch selected model pricing from the database.
  const pricingRecords = await getModelPricing([selectedModelId]);

  const selectedPricing = pricingRecords[0];

  if (!selectedPricing) {
    throw new Error(
      "Selected model has no applicable active USD pricing"
    );
  }

  // 3. Calculate baseline and optimized costs.
  const costResult = calculateCostEngineResult(
    validatedWorkload,
    selectedPricing,
    assumptions
  );

  // 4. Fetch alternative model recommendations.
  const recommendations = await recommendModels(
    validatedWorkload,
    selectedModelId
  );

  // 5. Return the complete estimation result.
  return {
    selectedModel: {
      modelId: selectedPricing.modelId,
      providerId: selectedPricing.providerId,
      displayName: selectedPricing.displayName,
    },
    costResult,
    recommendations,
  };
}