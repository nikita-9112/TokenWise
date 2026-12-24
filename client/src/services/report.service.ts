import { apiRequest } from "./api";
import type { CreateReportInput } from "../types/workload";
import type { WorkloadEstimation } from "../types/report";

interface CreateReportResponse {
  success: boolean;
  message: string;
  data: {
    report: {
      publicId: string;
    };
    estimations: unknown[];
  };
}

export async function createReport(input: CreateReportInput) {
  const response = await apiRequest<CreateReportResponse>(
    "/reports",
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );

  return response.data;
}



export interface PublicReport {
  publicId: string;
  status: string;
  currency: string;
  inputSnapshot: {
    currency: string;
    workloads: {
      providerId: string;
      modelId: string;
      requestsPerMonth: number;
      averageInputTokens: number;
      averageOutputTokens: number;
      taskType: string;
      qualityRequirement: string;
      repeatedPrefixShare: number;
      batchEligibleShare: number;
    }[];
  };
  resultSnapshot: WorkloadEstimation[];
  createdAt: string;
}

interface GetReportResponse {
  success: boolean;
  message: string;
  data: PublicReport;
}

export async function fetchReport(publicId: string) {
  const response = await apiRequest<GetReportResponse>(
    `/reports/${publicId}`
  );

  return response.data;
}