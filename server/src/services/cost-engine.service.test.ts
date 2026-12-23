
import { describe, it, expect } from "vitest";
import { Decimal } from "decimal.js";

import { calculateBaselineCost } from "./cost-engine.service.js";
import type {
  WorkloadInput,
  ModelPricing,
} from "../types/cost-engine.types.js";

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
