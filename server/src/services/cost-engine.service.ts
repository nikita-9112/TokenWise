
import { Decimal } from "decimal.js";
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
  ModelDowngradeRecommendation,
  RoutingRecommendation,
  RoutingResult,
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

  // Total input tokens per month.
  const monthlyInputTokens = requests.times(
    validatedWorkload.data.averageInputTokens
  );

  // Total output tokens per month.
  const monthlyOutputTokens = requests.times(
    validatedWorkload.data.averageOutputTokens
  );

  // Input token cost.
  const inputCost = monthlyInputTokens
    .dividedBy(MILLION)
    .times(validatedPricing.data.inputPricePerMillion);

  // Output token cost.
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
  // Validate workload before querying the database.
  const validation = costEngineInputSchema.safeParse(workload);

  if (!validation.success) {
    throw new Error("Invalid workload input for model recommendation");
  }

  // Retrieve documented candidates for this workload type.
  const candidates = await getSuitableModels(workload.taskType);

  // Exclude the currently selected model and quality-ineligible candidates.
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

  // Retrieve pricing for candidate models.
  const pricingRecords = await getModelPricing(
    alternatives.map((candidate) => candidate.modelId)
  );

  const pricingMap = new Map(
    pricingRecords.map((pricing) => [pricing.modelId, pricing])
  );

  const recommendations: ModelRecommendation[] = [];

  // Calculate the monthly cost of each candidate.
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

      // Preserve unit pricing for future optimization calculations.
      inputPricePerMillion: pricing.inputPricePerMillion,
      outputPricePerMillion: pricing.outputPricePerMillion,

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
  if (
    pricing.batchInputPricePerMillion === undefined ||
    pricing.batchOutputPricePerMillion === undefined
  ) {
    return new Decimal(0);
  }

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

  const monthlyInputTokens = new Decimal(
    validatedWorkload.requestsPerMonth
  ).times(validatedWorkload.averageInputTokens);

  const monthlyOutputTokens = new Decimal(
    validatedWorkload.requestsPerMonth
  ).times(validatedWorkload.averageOutputTokens);

  const eligibleInputTokens = monthlyInputTokens
    .times(validatedWorkload.batchEligibleShare)
    .dividedBy(100);

  const eligibleOutputTokens = monthlyOutputTokens
    .times(validatedWorkload.batchEligibleShare)
    .dividedBy(100);

  const inputPriceDifference =
    validatedPricing.inputPricePerMillion.minus(
      validatedPricing.batchInputPricePerMillion
    );

  const outputPriceDifference =
    validatedPricing.outputPricePerMillion.minus(
      validatedPricing.batchOutputPricePerMillion
    );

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

  if (
    !Decimal.isDecimal(baselineCost) ||
    !baselineCost.isFinite() ||
    baselineCost.isNegative()
  ) {
    throw new Error(
      "Invalid baseline cost for committed capacity calculation"
    );
  }

  const validatedAssumptions = assumptionsValidation.data;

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

  // 4. Calculate remaining cost after token-level optimizations.
  const remainingAfterTokenOptimizations = Decimal.max(
    new Decimal(0),
    baseline.totalCost.minus(cachingSavings).minus(batchSavings)
  );

  // 5. Apply committed-capacity savings to remaining spend.
  const committedCapacitySavings = calculateCommittedCapacitySavings(
    remainingAfterTokenOptimizations,
    validatedAssumptions
  );

  // 6. Calculate final optimized cost.
  const optimizedCost = Decimal.max(
    new Decimal(0),
    remainingAfterTokenOptimizations.minus(committedCapacitySavings)
  );

  // 7. Calculate total monthly and annual savings.
  const monthlySavings = baseline.totalCost.minus(optimizedCost);
  const annualizedSavings = monthlySavings.times(12);

  // 8. Record optimizations that produce actual savings.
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
      `Cache hit rate: ${validatedAssumptions.cacheHitRate}%`,
      `Batch-eligible traffic: ${workload.batchEligibleShare}%`,
      `Committed-capacity eligible spend: ${validatedAssumptions.committedCapacityEligibleShare}%`,
      `Committed-capacity discount: ${validatedAssumptions.committedCapacityDiscount}%`,
      "Model downgrade savings are shown separately as potential savings.",
      "Routing savings are not included in this calculation.",
    ],
  };
}
function calculateRoutingResult(
  workload: WorkloadInput,
  selectedPricing: ModelPricing,
  assumptions: OptimizationAssumptions,
  recommendations: ModelRecommendation[]
): RoutingResult {
  const validation =
    optimizationAssumptionsSchema.safeParse(assumptions);

  if (!validation.success) {
    throw new Error("Invalid assumptions for routing calculation");
  }

  const selectedBaseline = calculateBaselineCost(
    workload,
    selectedPricing
  );

  const selectedMonthlyCost = selectedBaseline.totalCost;
  const cheapestAlternative = recommendations[0];

  const requestedShare = new Decimal(validation.data.routingShare);

  const shouldRoute =
    cheapestAlternative !== undefined &&
    requestedShare.greaterThan(0) &&
    cheapestAlternative.estimatedMonthlyCost.lessThan(
      selectedMonthlyCost
    );

  const routingShare = shouldRoute
    ? requestedShare
    : new Decimal(0);

  const selectedModelTrafficShare = new Decimal(100).minus(
    routingShare
  );

  const selectedModelMonthlyCost = selectedMonthlyCost
    .times(selectedModelTrafficShare)
    .dividedBy(100);

  const routedAlternativesMonthlyCost = shouldRoute
    ? cheapestAlternative.estimatedMonthlyCost
        .times(routingShare)
        .dividedBy(100)
    : new Decimal(0);

  const blendedMonthlyCost = selectedModelMonthlyCost.plus(
    routedAlternativesMonthlyCost
  );

  const potentialMonthlySavings = Decimal.max(
    new Decimal(0),
    selectedMonthlyCost.minus(blendedMonthlyCost)
  );

  const routingRecommendations: RoutingRecommendation[] =
    shouldRoute && cheapestAlternative
      ? [
          {
            modelId: cheapestAlternative.modelId,
            providerId: cheapestAlternative.providerId,
            displayName: cheapestAlternative.displayName,
            routedTrafficShare: routingShare,
            estimatedRoutedMonthlyCost:
              routedAlternativesMonthlyCost,
            provisionalQualityFit:
              cheapestAlternative.provisionalQualityFit,
            evidenceType: cheapestAlternative.evidenceType,
            rationale: cheapestAlternative.rationale,
            evidenceUrl: cheapestAlternative.evidenceUrl,
            isExperimentallyValidated: false,
          },
        ]
      : [];

  return {
    routingShare,
    selectedModelTrafficShare,
    selectedModelMonthlyCost,
    routedAlternativesMonthlyCost,
    blendedMonthlyCost,
    potentialMonthlySavings,
    potentialAnnualizedSavings: potentialMonthlySavings.times(12),
    recommendations: routingRecommendations,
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

  // 3. Calculate selected model baseline and optimized costs.
  const baseCostResult = calculateCostEngineResult(
    validatedWorkload,
    selectedPricing,
    assumptions
  );

  // 4. Fetch quality-eligible alternative model recommendations.
  const recommendations = await recommendModels(
    validatedWorkload,
    selectedModelId
  );

  // Calculate traffic routing using the cheapest eligible alternative.
const routing = calculateRoutingResult(
  validatedWorkload,
  selectedPricing,
  assumptions,
  recommendations
);

// Apply existing optimizations only to traffic retained by the selected model.
const selectedTrafficMultiplier =
  routing.selectedModelTrafficShare.dividedBy(100);

const scaledContributions: OptimizationContribution[] =
  baseCostResult.contributions.map((contribution) => ({
    ...contribution,
    savings: contribution.savings.times(selectedTrafficMultiplier),
  }));

// Combine retained selected-model cost with routed alternative cost.
const optimizedCost = Decimal.max(
  new Decimal(0),
  baseCostResult.optimizedCost
    .times(selectedTrafficMultiplier)
    .plus(routing.routedAlternativesMonthlyCost)
);

const monthlySavings = baseCostResult.baseline.totalCost.minus(
  optimizedCost
);

const costResult: CostEngineResult = {
  ...baseCostResult,
  optimizedCost,
  monthlySavings,
  annualizedSavings: monthlySavings.times(12),
  contributions: [
    ...scaledContributions,
    ...(routing.potentialMonthlySavings.greaterThan(0)
      ? [
          {
            lever: "routing" as const,
            savings: routing.potentialMonthlySavings,
            explanation:
              "Savings from routing eligible traffic to a cheaper alternative.",
          },
        ]
      : []),
  ],
  assumptions: [
    ...baseCostResult.assumptions,
    `Effective routing share: ${routing.routingShare.toFixed(2)}%`,
  ],
};

  // 5. Calculate potential savings using the cheapest alternative.
  // These savings are informational and are not applied to optimizedCost.
  const cheapestAlternative = recommendations[0];

  let modelDowngrade: ModelDowngradeRecommendation | null = null;

  if (cheapestAlternative) {
    const potentialMonthlySavings = Decimal.max(
      new Decimal(0),
      costResult.baseline.totalCost.minus(
        cheapestAlternative.estimatedMonthlyCost
      )
    );

    if (potentialMonthlySavings.greaterThan(0)) {
      modelDowngrade = {
        ...cheapestAlternative,
        potentialMonthlySavings,
        potentialAnnualizedSavings: potentialMonthlySavings.times(12),
      };
    }
  }

  // 6. Return the complete estimation result.
  return {
    selectedModel: {
      modelId: selectedPricing.modelId,
      providerId: selectedPricing.providerId,
      displayName: selectedPricing.displayName,
    },
    costResult,
    recommendations,
    modelDowngrade,
    routing,
  };
}

