import { describe, it, expect } from "vitest";
import Groq from "groq-sdk";
import { isDefiniteGroqApiRejection } from "./intake.service.js";
import { aiIntakeResultSchema } from "../utils/intake.schema.js";

describe("isDefiniteGroqApiRejection", () => {
  it.each([400, 401, 403, 404, 413, 422])(
    "should classify status %i as a definite rejection",
    (status) => {
      const error = new Groq.APIError(
        status,
        { error: { message: "Request rejected" } },
        "Request rejected",
        new Headers()
      );

      expect(isDefiniteGroqApiRejection(error)).toBe(true);
    }
  );

  it.each([408, 429, 500, 503])(
    "should classify status %i as an uncertain failure",
    (status) => {
      const error = new Groq.APIError(
        status,
        { error: { message: "Request failed" } },
        "Request failed",
        new Headers()
      );

      expect(isDefiniteGroqApiRejection(error)).toBe(false);
    }
  );

  it("should reject non-Groq errors as uncertain", () => {
    expect(
      isDefiniteGroqApiRejection(new Error("Network failure"))
    ).toBe(false);
  });
});

describe("AI Intake Output Validation", () => {
  it("should accept a valid AI-generated workload response", () => {
    const result = aiIntakeResultSchema.safeParse({
      workloads: [
        {
          providerId: "openai",
          modelId: "gpt-4.1",
          mentionedModelName: "GPT-4.1",
          requestsPerMonth: 10000,
          averageInputTokens: 1000,
          averageOutputTokens: 500,
          taskType: "chat",
          qualityRequirement: "good_enough",
          repeatedPrefixShare: 20,
          batchEligibleShare: 30,
        },
      ],
      missingInformation: [],
    });

    expect(result.success).toBe(true);
  });

  it("should reject invalid AI-generated workload values", () => {
    const result = aiIntakeResultSchema.safeParse({
      workloads: [
        {
          providerId: "openai",
          modelId: "gpt-4.1",
          mentionedModelName: "GPT-4.1",
          requestsPerMonth: -100,
          averageInputTokens: 1000,
          averageOutputTokens: 500,
          taskType: "invalid_task",
          qualityRequirement: "good_enough",
          repeatedPrefixShare: 150,
          batchEligibleShare: 30,
        },
      ],
      missingInformation: [],
    });

    expect(result.success).toBe(false);
  });
});