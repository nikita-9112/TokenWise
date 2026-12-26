import { describe, it, expect, vi } from "vitest";

const { queryMock } = vi.hoisted(() => ({
  queryMock: vi.fn(),
}));

vi.mock("../config/db.js", () => ({
  pool: {
    query: queryMock,
  },
}));

import { getSuitableModels } from "./model-suitability.service.js";

const mockCandidates = Array.from({ length: 6 }, (_, index) => ({
  model_id: `model-${index + 1}`,
  provider_id: `provider-${index + 1}`,
  display_name: `Test Model ${index + 1}`,
  task_type: "chat",
  suitability_status: "provisional",
  provisional_quality_fit: "balanced_candidate",
  evidence_type: "official_documentation",
  rationale: "Official documentation supports this candidate.",
  evidence_url: "https://example.com/model",
  is_experimentally_validated: false,
}));

describe("Model Suitability Service", () => {
  it("retrieves six active candidates for chat", async () => {
    queryMock.mockResolvedValueOnce({ rows: mockCandidates });

    const candidates = await getSuitableModels("chat");

    expect(candidates).toHaveLength(6);
    expect(candidates.every(
      (candidate) => candidate.taskType === "chat"
    )).toBe(true);
  });

  it("marks recommendations as provisional", async () => {
    queryMock.mockResolvedValueOnce({ rows: mockCandidates });

    const candidates = await getSuitableModels("chat");

    expect(candidates.every(
      (candidate) =>
        candidate.suitabilityStatus === "provisional" &&
        candidate.isExperimentallyValidated === false
    )).toBe(true);
  });

  it("includes evidence and provider information", async () => {
    queryMock.mockResolvedValueOnce({ rows: mockCandidates });

    const candidates = await getSuitableModels("chat");

    expect(candidates.every(
      (candidate) =>
        candidate.providerId.length > 0 &&
        candidate.evidenceUrl.startsWith("https://") &&
        candidate.rationale.length > 0
    )).toBe(true);
  });
});