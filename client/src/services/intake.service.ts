
import { apiRequest } from "./api";
import type {
  TaskType,
  QualityRequirement,
} from "../types/workload";

export interface AIExtractedWorkload {
  providerId: string | null;
  modelId: string | null;
  mentionedModelName: string | null;

  requestsPerMonth: number | null;
  averageInputTokens: number | null;
  averageOutputTokens: number | null;

  taskType: TaskType | null;
  qualityRequirement: QualityRequirement | null;

  repeatedPrefixShare: number | null;
  batchEligibleShare: number | null;
}

export interface IntakeResult {
  workloads: AIExtractedWorkload[];
  missingInformation: string[];
}

interface IntakeResponse {
  success: boolean;
  message: string;
  data: IntakeResult;
}

export async function extractWorkloads(description: string) {
  const response = await apiRequest<IntakeResponse>("/intake", {
    method: "POST",
    body: JSON.stringify({ description }),
  });

  return response.data;
}
