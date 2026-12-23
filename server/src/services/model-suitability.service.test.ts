
import { describe, it, expect } from "vitest";
import { getSuitableModels } from "./model-suitability.service.js";

describe("Model Suitability Service", () => {
  it("retrieves six active candidates for chat", async () => {
    const candidates = await getSuitableModels("chat");

    expect(candidates).toHaveLength(6);
    expect(candidates.every(
      (candidate) => candidate.taskType === "chat"
    )).toBe(true);
  }, 15000);

  it("marks documentation-backed recommendations as provisional", async () => {
    const candidates = await getSuitableModels("chat");

    expect(candidates.every(
      (candidate) =>
        candidate.suitabilityStatus === "provisional" &&
        candidate.isExperimentallyValidated === false
    )).toBe(true);
  });

  it("includes evidence and provider information", async () => {
    const candidates = await getSuitableModels("chat");

    expect(candidates.every(
      (candidate) =>
        candidate.providerId.length > 0 &&
        candidate.evidenceUrl.startsWith("https://") &&
        candidate.rationale.length > 0
    )).toBe(true);
  });
});
