
export type ApiNumericValue = string | number;

export interface CostBreakdown {
  inputCost: ApiNumericValue;
  outputCost: ApiNumericValue;
  totalCost: ApiNumericValue;
}

export interface OptimizationContribution {
  lever:
    | "model_downgrade"
    | "routing"
    | "prompt_caching"
    | "batch_pricing"
    | "committed_capacity";
  savings: ApiNumericValue;
  explanation: string;
}

export interface CostResult {
  baseline: CostBreakdown;
  optimizedCost: ApiNumericValue;
  monthlySavings: ApiNumericValue;
  annualizedSavings: ApiNumericValue;
  contributions: OptimizationContribution[];
  assumptions: string[];
}

export interface ModelRecommendation {
  modelId: string;
  providerId: string;
  displayName: string;
  estimatedMonthlyCost: ApiNumericValue;
  inputCost: ApiNumericValue;
  outputCost: ApiNumericValue;
  suitabilityStatus: "provisional";
  provisionalQualityFit:
    | "frontier_candidate"
    | "balanced_candidate"
    | "cost_efficient_candidate";
  evidenceType:
    | "official_documentation"
    | "public_benchmark"
    | "community_feedback";
  evidenceUrl: string;
  rationale: string;
  isExperimentallyValidated: false;
}

export interface SelectedModel {
  modelId: string;
  providerId: string;
  displayName: string;
}

export interface WorkloadEstimation {
  workloadIndex: number;
  selectedModel: SelectedModel;
  costResult: CostResult;
  recommendations: ModelRecommendation[];
}
