
import { Decimal } from "decimal.js";

export type DecimalValue = InstanceType<typeof Decimal>;

export type TaskType =
  | "chat"
  | "classification_extraction"
  | "summarisation"
  | "code_generation"
  | "rag_qa"
  | "agentic";

export type QualityRequirement =
  | "must_stay_frontier"
  | "good_enough"
  | "cheapest_that_works";

export interface WorkloadInput {
  requestsPerMonth: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
}

export interface ModelPricing {
  modelId: string;
  providerId: string;
  displayName: string;

  inputPricePerMillion: DecimalValue;
  outputPricePerMillion: DecimalValue;

  cachedInputPricePerMillion?: DecimalValue;
  batchInputPricePerMillion?: DecimalValue;
  batchOutputPricePerMillion?: DecimalValue;
}

export interface ModelSuitability {
  modelId: string;
  taskType: TaskType;

  provisionalQualityFit:
    | "frontier_candidate"
    | "balanced_candidate"
    | "cost_efficient_candidate"
    | "insufficient_evidence";

  evidenceType:
    | "official_documentation"
    | "public_benchmark"
    | "community_feedback"
    | "experimental";

  rationale: string;
  evidenceUrl: string;
  isExperimentallyValidated: boolean;
}

export interface CostBreakdown {
  inputCost: DecimalValue;
  outputCost: DecimalValue;
  totalCost: DecimalValue;
}

export interface OptimizationContribution {
  lever:
    | "model_downgrade"
    | "routing"
    | "prompt_caching"
    | "batch_pricing"
    | "committed_capacity";

  savings: DecimalValue;
  explanation: string;
}

export interface CostEngineResult {
  baseline: CostBreakdown;
  optimizedCost: DecimalValue;
  monthlySavings: DecimalValue;
  annualizedSavings: DecimalValue;
  contributions: OptimizationContribution[];
  assumptions: string[];
}

export interface ModelRecommendation {
  modelId: string;
  providerId: string;
  displayName: string;

  estimatedMonthlyCost: DecimalValue;
  inputCost: DecimalValue;
  outputCost: DecimalValue;

  // Unit pricing used to calculate the alternative model's cost.
  inputPricePerMillion: DecimalValue;
  outputPricePerMillion: DecimalValue;

  suitabilityStatus: "provisional";

  provisionalQualityFit:
    | "frontier_candidate"
    | "balanced_candidate"
    | "cost_efficient_candidate";

  evidenceType:
    | "official_documentation"
    | "public_benchmark"
    | "community_feedback";

  rationale: string;
  evidenceUrl: string;
  isExperimentallyValidated: false;
}

export interface ModelDowngradeRecommendation
  extends ModelRecommendation {
  // Savings are potential, not automatically applied to optimized cost.
  potentialMonthlySavings: DecimalValue;
  potentialAnnualizedSavings: DecimalValue;
}

export interface OptimizationAssumptions {
  cacheHitRate: number;
  routingShare: number;
  committedCapacityEligibleShare: number;
  committedCapacityDiscount: number;
}

export interface DatabaseCostEstimationResult {
  selectedModel: {
    modelId: string;
    providerId: string;
    displayName: string;
  };

  costResult: CostEngineResult;

  recommendations: ModelRecommendation[];

  modelDowngrade: ModelDowngradeRecommendation | null;

  routing: RoutingResult ;
}



export interface RoutingRecommendation {
  modelId: string;
  providerId: string;
  displayName: string;

  routedTrafficShare: DecimalValue;
  estimatedRoutedMonthlyCost: DecimalValue;

  provisionalQualityFit:
    | "frontier_candidate"
    | "balanced_candidate"
    | "cost_efficient_candidate";

  evidenceType:
    | "official_documentation"
    | "public_benchmark"
    | "community_feedback";

  rationale: string;
  evidenceUrl: string;
  isExperimentallyValidated: false;
}

export interface RoutingResult {
  routingShare: DecimalValue;
  selectedModelTrafficShare: DecimalValue;

  selectedModelMonthlyCost: DecimalValue;
  routedAlternativesMonthlyCost: DecimalValue;

  blendedMonthlyCost: DecimalValue;
  potentialMonthlySavings: DecimalValue;
  potentialAnnualizedSavings: DecimalValue;

  recommendations: RoutingRecommendation[];
}
