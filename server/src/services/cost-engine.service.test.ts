
import { describe, it, expect } from "vitest";
import { beforeEach } from "vitest";
beforeEach(() => {
  vi.resetAllMocks();
});

import { Decimal } from "decimal.js";

import {
  calculateBaselineCost,
  calculatePromptCachingSavings,
  calculateBatchPricingSavings,
  calculateCommittedCapacitySavings,
  calculateCostEngineResult,
  recommendModels,
  estimateWorkloadCost
} from "./cost-engine.service.js";
import type {
  WorkloadInput,
  ModelPricing,
  OptimizationAssumptions,
} from "../types/cost-engine.types.js";
import type { ModelSuitabilityCandidate } from "./model-suitability.service.js";
import { vi } from "vitest";
import { getSuitableModels } from "./model-suitability.service.js";
import { getModelPricing } from "./model-pricing.service.js";





vi.mock("./model-suitability.service.js", () => ({
  getSuitableModels: vi.fn(),
}));

vi.mock("./model-pricing.service.js", () => ({
  getModelPricing: vi.fn(),
}));




const workload: WorkloadInput = {
  requestsPerMonth: 10_000,
  averageInputTokens: 1_000,
  averageOutputTokens: 300,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedPrefixShare: 20,
  batchEligibleShare: 0,
};

const pricing: ModelPricing = {
  modelId: "mistral-large-4-0",
  providerId: "mistral",
  displayName: "Mistral Large 4",
  inputPricePerMillion: new Decimal("0.70"),
  outputPricePerMillion: new Decimal("2.10"),
};

const cachingAssumptions: OptimizationAssumptions = {
  cacheHitRate: 50,
  routingShare: 0,
  committedCapacityEligibleShare: 0,
  committedCapacityDiscount: 20,
};




describe("Cost Engine - Baseline Calculation", () => {
  it("calculates input, output and total cost correctly", () => {
    const result = calculateBaselineCost(workload, pricing);

    expect(result.inputCost.toFixed(2)).toBe("7.00");
    expect(result.outputCost.toFixed(2)).toBe("6.30");
    expect(result.totalCost.toFixed(2)).toBe("13.30");
  });

  it("returns zero cost when requests are zero", () => {
    const result = calculateBaselineCost(
      { ...workload, requestsPerMonth: 0 },
      pricing
    );

    expect(result.totalCost.toFixed(2)).toBe("0.00");
  });

  it("returns zero cost when token volumes are zero", () => {
    const result = calculateBaselineCost(
      {
        ...workload,
        averageInputTokens: 0,
        averageOutputTokens: 0,
      },
      pricing
    );

    expect(result.totalCost.toFixed(2)).toBe("0.00");
  });

  it("rejects negative request counts", () => {
    const invalidWorkload = {
      ...workload,
      requestsPerMonth: -100,
    } as WorkloadInput;

    expect(() =>
      calculateBaselineCost(invalidWorkload, pricing)
    ).toThrow("Invalid workload input");
  });

  it("rejects negative model prices", () => {
    const invalidPricing = {
      ...pricing,
      inputPricePerMillion: new Decimal("-0.70"),
    };

    expect(() =>
      calculateBaselineCost(workload, invalidPricing)
    ).toThrow("Invalid model pricing");
  });
});



describe("Cost Engine - Model Recommendations", () => {
  it("returns the three lowest-cost alternatives", async () => {
    const candidates: ModelSuitabilityCandidate[] = [
      {
        modelId: "model-a",
        providerId: "openai",
        displayName: "Model A",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Documented chat capabilities.",
        evidenceUrl: "https://example.com/a",
        isExperimentallyValidated: false,
      },
      {
        modelId: "model-b",
        providerId: "anthropic",
        displayName: "Model B",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Documented chat capabilities.",
        evidenceUrl: "https://example.com/b",
        isExperimentallyValidated: false,
      },
      {
        modelId: "model-c",
        providerId: "google",
        displayName: "Model C",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Documented chat capabilities.",
        evidenceUrl: "https://example.com/c",
        isExperimentallyValidated: false,
      },
      {
        modelId: "model-d",
        providerId: "mistral",
        displayName: "Model D",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Documented chat capabilities.",
        evidenceUrl: "https://example.com/d",
        isExperimentallyValidated: false,
      },
    ];

    const pricingRecords: ModelPricing[] = [
      {
        modelId: "model-a",
        providerId: "openai",
        displayName: "Model A",
        inputPricePerMillion: new Decimal("3"),
        outputPricePerMillion: new Decimal("0"),
      },
      {
        modelId: "model-b",
        providerId: "anthropic",
        displayName: "Model B",
        inputPricePerMillion: new Decimal("1"),
        outputPricePerMillion: new Decimal("0"),
      },
      {
        modelId: "model-c",
        providerId: "google",
        displayName: "Model C",
        inputPricePerMillion: new Decimal("2"),
        outputPricePerMillion: new Decimal("0"),
      },
      {
        modelId: "model-d",
        providerId: "mistral",
        displayName: "Model D",
        inputPricePerMillion: new Decimal("4"),
        outputPricePerMillion: new Decimal("0"),
      },
    ];

    vi.mocked(getSuitableModels).mockResolvedValue(candidates);
    vi.mocked(getModelPricing).mockResolvedValue(pricingRecords);

    const result = await recommendModels(workload, "current-model");

    expect(result).toHaveLength(3);
    expect(result.map((model) => model.modelId)).toEqual([
      "model-b",
      "model-c",
      "model-a",
    ]);
  });

  it("excludes the currently selected model", async () => {
    const candidates: ModelSuitabilityCandidate[] = [
      {
        modelId: "current-model",
        providerId: "openai",
        displayName: "Current Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Current selection.",
        evidenceUrl: "https://example.com/current",
        isExperimentallyValidated: false,
      },
    ];

    vi.mocked(getSuitableModels).mockResolvedValue(candidates);
    vi.mocked(getModelPricing).mockResolvedValue([]);

    const result = await recommendModels(workload, "current-model");

    expect(result).toHaveLength(0);
    expect(getModelPricing).not.toHaveBeenCalled();
  });

  it("keeps recommendations clearly marked as provisional", async () => {
    const candidates: ModelSuitabilityCandidate[] = [
      {
        modelId: "model-a",
        providerId: "openai",
        displayName: "Model A",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Documented chat capabilities.",
        evidenceUrl: "https://example.com/a",
        isExperimentallyValidated: false,
      },
    ];

    const pricingRecords: ModelPricing[] = [
      {
        modelId: "model-a",
        providerId: "openai",
        displayName: "Model A",
        inputPricePerMillion: new Decimal("1"),
        outputPricePerMillion: new Decimal("1"),
      },
    ];

    vi.mocked(getSuitableModels).mockResolvedValue(candidates);
    vi.mocked(getModelPricing).mockResolvedValue(pricingRecords);

    const result = await recommendModels(workload, "current-model");

    expect(result).toHaveLength(1);
    expect(result[0].suitabilityStatus).toBe("provisional");
    expect(result[0].isExperimentallyValidated).toBe(false);
    expect(result[0].evidenceUrl).toBe("https://example.com/a");
  });

  it("recommends only frontier candidates when quality requirement is must_stay_frontier", async () => {
    const candidates: ModelSuitabilityCandidate[] = [
      {
        modelId: "frontier-model",
        providerId: "openai",
        displayName: "Frontier Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "frontier_candidate",
        evidenceType: "official_documentation",
        rationale: "Frontier capability candidate.",
        evidenceUrl: "https://example.com/frontier",
        isExperimentallyValidated: false,
      },
      {
        modelId: "balanced-model",
        providerId: "anthropic",
        displayName: "Balanced Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Balanced capability candidate.",
        evidenceUrl: "https://example.com/balanced",
        isExperimentallyValidated: false,
      },
      {
        modelId: "cost-model",
        providerId: "google",
        displayName: "Cost Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "cost_efficient_candidate",
        evidenceType: "official_documentation",
        rationale: "Cost-efficient candidate.",
        evidenceUrl: "https://example.com/cost",
        isExperimentallyValidated: false,
      },
    ];
  
    const pricingRecords: ModelPricing[] = [
      {
        modelId: "frontier-model",
        providerId: "openai",
        displayName: "Frontier Model",
        inputPricePerMillion: new Decimal("3"),
        outputPricePerMillion: new Decimal("1"),
      },
      {
        modelId: "balanced-model",
        providerId: "anthropic",
        displayName: "Balanced Model",
        inputPricePerMillion: new Decimal("1"),
        outputPricePerMillion: new Decimal("1"),
      },
      {
        modelId: "cost-model",
        providerId: "google",
        displayName: "Cost Model",
        inputPricePerMillion: new Decimal("0.5"),
        outputPricePerMillion: new Decimal("0.5"),
      },
    ];
  
    vi.mocked(getSuitableModels).mockResolvedValue(candidates);
    vi.mocked(getModelPricing).mockResolvedValue(pricingRecords);
  
    const result = await recommendModels(
      {
        ...workload,
        qualityRequirement: "must_stay_frontier",
      },
      "current-model"
    );
  
    expect(result).toHaveLength(1);
    expect(result[0].modelId).toBe("frontier-model");
    expect(result[0].provisionalQualityFit).toBe("frontier_candidate");
  });

  it("allows frontier and balanced candidates for good_enough quality requirement", async () => {
    const candidates: ModelSuitabilityCandidate[] = [
      {
        modelId: "frontier-model",
        providerId: "openai",
        displayName: "Frontier Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "frontier_candidate",
        evidenceType: "official_documentation",
        rationale: "Frontier candidate.",
        evidenceUrl: "https://example.com/frontier",
        isExperimentallyValidated: false,
      },
      {
        modelId: "balanced-model",
        providerId: "anthropic",
        displayName: "Balanced Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Balanced candidate.",
        evidenceUrl: "https://example.com/balanced",
        isExperimentallyValidated: false,
      },
      {
        modelId: "cost-model",
        providerId: "google",
        displayName: "Cost Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "cost_efficient_candidate",
        evidenceType: "official_documentation",
        rationale: "Cost-efficient candidate.",
        evidenceUrl: "https://example.com/cost",
        isExperimentallyValidated: false,
      },
    ];
  
    const pricingRecords: ModelPricing[] = candidates.map((candidate) => ({
      modelId: candidate.modelId,
      providerId: candidate.providerId,
      displayName: candidate.displayName,
      inputPricePerMillion: new Decimal("1"),
      outputPricePerMillion: new Decimal("1"),
    }));
  
    vi.mocked(getSuitableModels).mockResolvedValue(candidates);
    vi.mocked(getModelPricing).mockResolvedValue(pricingRecords);
  
    const result = await recommendModels(
      {
        ...workload,
        qualityRequirement: "good_enough",
      },
      "current-model"
    );
  
    expect(result).toHaveLength(2);
    expect(result.map((model) => model.modelId)).toEqual([
      "frontier-model",
      "balanced-model",
    ]);
  });

  it("allows all supported quality-fit candidates for cheapest_that_works", async () => {
    const candidates: ModelSuitabilityCandidate[] = [
      {
        modelId: "frontier-model",
        providerId: "openai",
        displayName: "Frontier Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "frontier_candidate",
        evidenceType: "official_documentation",
        rationale: "Frontier candidate.",
        evidenceUrl: "https://example.com/frontier",
        isExperimentallyValidated: false,
      },
      {
        modelId: "balanced-model",
        providerId: "anthropic",
        displayName: "Balanced Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "balanced_candidate",
        evidenceType: "official_documentation",
        rationale: "Balanced candidate.",
        evidenceUrl: "https://example.com/balanced",
        isExperimentallyValidated: false,
      },
      {
        modelId: "cost-model",
        providerId: "google",
        displayName: "Cost Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "cost_efficient_candidate",
        evidenceType: "official_documentation",
        rationale: "Cost-efficient candidate.",
        evidenceUrl: "https://example.com/cost",
        isExperimentallyValidated: false,
      },
      {
        modelId: "unknown-model",
        providerId: "mistral",
        displayName: "Unknown Model",
        taskType: "chat",
        suitabilityStatus: "provisional",
        provisionalQualityFit: "insufficient_evidence",
        evidenceType: "official_documentation",
        rationale: "Insufficient evidence.",
        evidenceUrl: "https://example.com/unknown",
        isExperimentallyValidated: false,
      },
    ];
  
    const pricingRecords: ModelPricing[] = candidates.map((candidate) => ({
      modelId: candidate.modelId,
      providerId: candidate.providerId,
      displayName: candidate.displayName,
      inputPricePerMillion: new Decimal("1"),
      outputPricePerMillion: new Decimal("1"),
    }));
  
    vi.mocked(getSuitableModels).mockResolvedValue(candidates);
    vi.mocked(getModelPricing).mockResolvedValue(pricingRecords);
  
    const result = await recommendModels(
      {
        ...workload,
        qualityRequirement: "cheapest_that_works",
      },
      "current-model"
    );
  
    expect(result).toHaveLength(3);
    expect(result.map((model) => model.modelId)).toEqual([
      "frontier-model",
      "balanced-model",
      "cost-model",
    ]);

  });

});


// caching tests cases:

describe("Cost Engine - Prompt Caching", () => {
  const cachingPricing: ModelPricing = {
    ...pricing,
    inputPricePerMillion: new Decimal("1"),
    cachedInputPricePerMillion: new Decimal("0.25"),
  };

  it("calculates prompt caching savings correctly", () => {
    const result = calculatePromptCachingSavings(
      workload,
      cachingPricing,
      cachingAssumptions
    );

    // 10M input tokens × 20% repeated prefix × 50% cache hits
    // = 1M cached tokens.
    // Savings = 1M × ($1 - $0.25) / 1M = $0.75.
    expect(result.toFixed(2)).toBe("0.75");
  });

  it("returns zero savings when cache hit rate is zero", () => {
    const result = calculatePromptCachingSavings(
      workload,
      cachingPricing,
      { ...cachingAssumptions, cacheHitRate: 0 }
    );

    expect(result.toFixed(2)).toBe("0.00");
  });

  it("returns zero savings when cached pricing is unavailable", () => {
    const result = calculatePromptCachingSavings(
      workload,
      pricing,
      cachingAssumptions
    );

    expect(result.toFixed(2)).toBe("0.00");
  });

  it("returns zero savings when cached pricing is not cheaper", () => {
    const expensiveCachePricing: ModelPricing = {
      ...cachingPricing,
      cachedInputPricePerMillion: new Decimal("1.20"),
    };

    const result = calculatePromptCachingSavings(
      workload,
      expensiveCachePricing,
      cachingAssumptions
    );

    expect(result.toFixed(2)).toBe("0.00");
  });

  it("rejects invalid caching assumptions", () => {
    const invalidAssumptions = {
      ...cachingAssumptions,
      cacheHitRate: 150,
    };

    expect(() =>
      calculatePromptCachingSavings(
        workload,
        cachingPricing,
        invalidAssumptions
      )
    ).toThrow("Invalid input for prompt caching calculation");
  });

  it("excludes batch-eligible traffic from caching savings", () => {
    const result = calculatePromptCachingSavings(
      { ...workload, batchEligibleShare: 50 },
      cachingPricing,
      cachingAssumptions
    );
  
    // Only 50% of input traffic remains eligible for caching.
    // Expected savings = $0.75 × 50% = $0.375.
    expect(result.toFixed(3)).toBe("0.375");
  });


});

// Batch pricing test cases

describe("Cost Engine - Batch Pricing", () => {
  const batchWorkload: WorkloadInput = {
    ...workload,
    batchEligibleShare: 50,
  };

  const batchPricing: ModelPricing = {
    ...pricing,
    inputPricePerMillion: new Decimal("1"),
    outputPricePerMillion: new Decimal("2"),
    batchInputPricePerMillion: new Decimal("0.5"),
    batchOutputPricePerMillion: new Decimal("1"),
  };

  it("calculates batch pricing savings correctly", () => {
    const result = calculateBatchPricingSavings(
      batchWorkload,
      batchPricing
    );

    // Input: 10M tokens × 50% × ($1 - $0.50) = $2.50
    // Output: 3M tokens × 50% × ($2 - $1) = $1.50
    // Total savings = $4.00
    expect(result.toFixed(2)).toBe("4.00");
  });

  it("returns zero savings when batch-eligible share is zero", () => {
    const result = calculateBatchPricingSavings(
      { ...batchWorkload, batchEligibleShare: 0 },
      batchPricing
    );
  
    expect(result.toFixed(2)).toBe("0.00");
  });

  it("returns zero savings when batch pricing is unavailable", () => {
    const result = calculateBatchPricingSavings(
      batchWorkload,
      pricing
    );
  
    expect(result.toFixed(2)).toBe("0.00");
  });

  it("does not return negative savings when batch prices are higher", () => {
    const expensiveBatchPricing: ModelPricing = {
      ...batchPricing,
      batchInputPricePerMillion: new Decimal("1.50"),
      batchOutputPricePerMillion: new Decimal("3.00"),
    };
  
    const result = calculateBatchPricingSavings(
      batchWorkload,
      expensiveBatchPricing
    );
  
    expect(result.toFixed(2)).toBe("0.00");
  });


  it("rejects invalid workload input", () => {
    const invalidWorkload = {
      ...batchWorkload,
      batchEligibleShare: 150,
    } as WorkloadInput;
  
    expect(() =>
      calculateBatchPricingSavings(invalidWorkload, batchPricing)
    ).toThrow("Invalid input for batch pricing calculation");
  });
});

// Committed capacity test cases

describe("Cost Engine - Committed Capacity", () => {
  it("calculates committed-capacity savings correctly", () => {
    const baselineCost = new Decimal("1000");

    const assumptions: OptimizationAssumptions = {
      cacheHitRate: 0,
      routingShare: 0,
      committedCapacityEligibleShare: 60,
      committedCapacityDiscount: 20,
    };

    const result = calculateCommittedCapacitySavings(
      baselineCost,
      assumptions
    );

    // $1,000 × 60% eligible spend × 20% discount = $120.
    expect(result.toFixed(2)).toBe("120.00");
  });

  it("returns zero savings when eligible share is zero", () => {
    const result = calculateCommittedCapacitySavings(
      new Decimal("1000"),
      {
        ...cachingAssumptions,
        committedCapacityEligibleShare: 0,
        committedCapacityDiscount: 20,
      }
    );
  
    expect(result.toFixed(2)).toBe("0.00");
  });

  it("applies the discount to the full spend when eligible share is 100%", () => {
    const result = calculateCommittedCapacitySavings(
      new Decimal("1000"),
      {
        ...cachingAssumptions,
        committedCapacityEligibleShare: 100,
        committedCapacityDiscount: 20,
      }
    );
  
    expect(result.toFixed(2)).toBe("200.00");
  });

  it("rejects invalid committed-capacity assumptions", () => {
    const invalidAssumptions: OptimizationAssumptions = {
      ...cachingAssumptions,
      committedCapacityDiscount: 150,
    };
  
    expect(() =>
      calculateCommittedCapacitySavings(
        new Decimal("1000"),
        invalidAssumptions
      )
    ).toThrow("Invalid assumptions for committed capacity calculation");
  });

  it("rejects negative baseline costs", () => {
    expect(() =>
      calculateCommittedCapacitySavings(
        new Decimal("-1000"),
        cachingAssumptions
      )
    ).toThrow("Invalid baseline cost for committed capacity calculation");
  });

  it("calculates committed-capacity savings on remaining spend", () => {
    const remainingCost = new Decimal("700");
  
    const result = calculateCommittedCapacitySavings(
      remainingCost,
      {
        ...cachingAssumptions,
        committedCapacityEligibleShare: 60,
        committedCapacityDiscount: 20,
      }
    );
  
    // $700 × 60% × 20% = $84.
    expect(result.toFixed(2)).toBe("84.00");
  });
});

describe("Cost Engine - Combined Calculation", () => {
  it("calculates combined savings without double-counting", () => {
    const testWorkload: WorkloadInput = {
      ...workload,
      averageInputTokens: 1000,
      averageOutputTokens: 300,
      repeatedPrefixShare: 20,
      batchEligibleShare: 50,
    };

    const testPricing: ModelPricing = {
      ...pricing,
      inputPricePerMillion: new Decimal("1"),
      outputPricePerMillion: new Decimal("2"),
      cachedInputPricePerMillion: new Decimal("0.25"),
      batchInputPricePerMillion: new Decimal("0.5"),
      batchOutputPricePerMillion: new Decimal("1"),
    };

    const assumptions: OptimizationAssumptions = {
      ...cachingAssumptions,
      cacheHitRate: 50,
      committedCapacityEligibleShare: 60,
      committedCapacityDiscount: 20,
    };

    const result = calculateCostEngineResult(
      testWorkload,
      testPricing,
      assumptions
    );

    expect(result.baseline.totalCost.toFixed(2)).toBe("16.00");
    expect(result.optimizedCost.toFixed(2)).toBe("10.23");
    expect(result.monthlySavings.toFixed(2)).toBe("5.77");
    expect(result.annualizedSavings.toFixed(2)).toBe("69.24");

    const totalContribution = result.contributions.reduce(
      (total, contribution) => total.plus(contribution.savings),
      new Decimal(0)
    );

    expect(totalContribution.toFixed(2)).toBe("5.77");
  });

  it("calculates baseline cost when caching and batch prices are unavailable", () => {
    const testPricing: ModelPricing = {
      ...pricing,
      cachedInputPricePerMillion: undefined,
      batchInputPricePerMillion: undefined,
      batchOutputPricePerMillion: undefined,
    };
  
    const assumptions: OptimizationAssumptions = {
      ...cachingAssumptions,
      cacheHitRate: 50,
      committedCapacityEligibleShare: 0,
    };
  
    const result = calculateCostEngineResult(
      workload,
      testPricing,
      assumptions
    );
  
    expect(result.optimizedCost.toFixed(2)).toBe("13.30");
    expect(result.monthlySavings.toFixed(2)).toBe("0.00");
    expect(result.contributions).toHaveLength(0);
  });

  it("returns zero savings when all optimization levers are disabled", () => {
    const assumptions: OptimizationAssumptions = {
      cacheHitRate: 0,
      routingShare: 0,
      committedCapacityEligibleShare: 0,
      committedCapacityDiscount: 20,
    };
  
    const result = calculateCostEngineResult(
      workload,
      pricing,
      assumptions
    );
  
    expect(result.optimizedCost.toFixed(2)).toBe("13.30");
    expect(result.monthlySavings.toFixed(2)).toBe("0.00");
    expect(result.annualizedSavings.toFixed(2)).toBe("0.00");
    expect(result.contributions).toHaveLength(0);
  });


  it("rejects invalid optimization assumptions", () => {
    const invalidAssumptions = {
      ...cachingAssumptions,
      cacheHitRate: 150,
    };
  
    expect(() =>
      calculateCostEngineResult(
        workload,
        pricing,
        invalidAssumptions
      )
    ).toThrow("Invalid optimization assumptions");
  });
});

describe("Cost Engine - Database Integration", () => {
  it("estimates cost using selected model pricing from the database", async () => {
    vi.mocked(getModelPricing)
      .mockResolvedValueOnce([pricing])
      .mockResolvedValueOnce([]);

    vi.mocked(getSuitableModels).mockResolvedValue([]);

    const result = await estimateWorkloadCost(
      workload,
      pricing.modelId,
      cachingAssumptions
    );

    expect(result.selectedModel.modelId).toBe(pricing.modelId);
    expect(result.selectedModel.providerId).toBe("mistral");
    expect(result.selectedModel.displayName).toBe("Mistral Large 4");

    expect(result.costResult.baseline.totalCost.toFixed(2)).toBe("13.30");
    expect(result.recommendations).toHaveLength(0);
  });

  it("rejects estimation when selected model has no applicable pricing", async () => {
    vi.mocked(getModelPricing).mockResolvedValueOnce([]);
  
    await expect(
      estimateWorkloadCost(
        workload,
        "unknown-model",
        cachingAssumptions
      )
    ).rejects.toThrow(
      "Selected model has no applicable active USD pricing"
    );
  });

  it("includes alternative model recommendations in the estimation result", async () => {
    const candidate: ModelSuitabilityCandidate = {
      modelId: "alternative-model",
      providerId: "openai",
      displayName: "Alternative Model",
      taskType: "chat",
      suitabilityStatus: "provisional",
      provisionalQualityFit: "balanced_candidate",
      evidenceType: "official_documentation",
      rationale: "Documented chat capabilities.",
      evidenceUrl: "https://example.com/model",
      isExperimentallyValidated: false,
    };
  
    const alternativePricing: ModelPricing = {
      modelId: "alternative-model",
      providerId: "openai",
      displayName: "Alternative Model",
      inputPricePerMillion: new Decimal("0.50"),
      outputPricePerMillion: new Decimal("1.00"),
    };
  
    vi.mocked(getModelPricing)
      .mockResolvedValueOnce([pricing])
      .mockResolvedValueOnce([alternativePricing]);
  
    vi.mocked(getSuitableModels).mockResolvedValue([candidate]);
  
    const result = await estimateWorkloadCost(
      workload,
      pricing.modelId,
      cachingAssumptions
    );
  
    expect(result.recommendations).toHaveLength(1);
    expect(result.recommendations[0].modelId).toBe("alternative-model");
    expect(result.recommendations[0].suitabilityStatus).toBe("provisional");
    expect(result.recommendations[0].isExperimentallyValidated).toBe(false);
  });
});