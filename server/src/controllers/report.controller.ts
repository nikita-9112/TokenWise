
import type { Request, Response, NextFunction } from "express";
import {
  createReport,
  getReportByPublicId,
} from "../services/report.service.js";
import { sendSuccess } from "../utils/response.util.js";
import type { CreateReportInput } from "../utils/workload.schema.js";

import { estimateWorkloadCost } from "../services/cost-engine.service.js";
import { optimizationAssumptionsSchema } from "../utils/cost-engine.schema.js";

export async function createReportController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.body as CreateReportInput;

    const estimations: Array<Record<string, unknown>> = [];
    const assumptions = optimizationAssumptionsSchema.parse({});

    for (let i = 0; i < input.workloads.length; i++) {
      const workload = input.workloads[i];

      const estimation = await estimateWorkloadCost(
        workload,
        workload.modelId,
        assumptions
      );

      estimations.push({
        workloadIndex: i,
        ...estimation,
      });
    }

    const report = await createReport(input, estimations);

    return sendSuccess(
      res,
      "Report created successfully",
      {
        report,
        estimations,
      },
      201
    );
  } catch (error) {
    next(error);
  }
}

export async function getReportController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { publicId } = req.params;

    if (typeof publicId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID",
      });
    }

    const report = await getReportByPublicId(publicId);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    const inputSnapshot = report.input_snapshot;

    const publicInputSnapshot = {
      currency: inputSnapshot.currency,
      workloads: inputSnapshot.workloads.map((workload: any) => ({
        providerId: workload.providerId,
        modelId: workload.modelId,
        requestsPerMonth: workload.requestsPerMonth,
        averageInputTokens: workload.averageInputTokens,
        averageOutputTokens: workload.averageOutputTokens,
        taskType: workload.taskType,
        qualityRequirement: workload.qualityRequirement,
        repeatedPrefixShare: workload.repeatedPrefixShare,
        batchEligibleShare: workload.batchEligibleShare,
      })),
    };

    const publicResultSnapshot = report.result_snapshot.map(
      (estimation: any) => ({
        workloadIndex: estimation.workloadIndex,

        selectedModel: {
          modelId: estimation.selectedModel.modelId,
          providerId: estimation.selectedModel.providerId,
          displayName: estimation.selectedModel.displayName,
        },

        costResult: estimation.costResult,

        recommendations: (estimation.recommendations ?? []).map(
          (recommendation: any) => ({
            modelId: recommendation.modelId,
            providerId: recommendation.providerId,
            displayName: recommendation.displayName,
            estimatedMonthlyCost: recommendation.estimatedMonthlyCost,
            inputCost: recommendation.inputCost,
            outputCost: recommendation.outputCost,
            inputPricePerMillion:
              recommendation.inputPricePerMillion,
            outputPricePerMillion:
              recommendation.outputPricePerMillion,
            suitabilityStatus: recommendation.suitabilityStatus,
            provisionalQualityFit: recommendation.provisionalQualityFit,
            evidenceType: recommendation.evidenceType,
            evidenceUrl: recommendation.evidenceUrl,
            rationale: recommendation.rationale,
            isExperimentallyValidated:
              recommendation.isExperimentallyValidated,
          })
        ),

        modelDowngrade: estimation.modelDowngrade
          ? {
              modelId: estimation.modelDowngrade.modelId,
              providerId: estimation.modelDowngrade.providerId,
              displayName: estimation.modelDowngrade.displayName,
              estimatedMonthlyCost:
                estimation.modelDowngrade.estimatedMonthlyCost,
              inputCost: estimation.modelDowngrade.inputCost,
              outputCost: estimation.modelDowngrade.outputCost,
              inputPricePerMillion:
                estimation.modelDowngrade.inputPricePerMillion,
              outputPricePerMillion:
                estimation.modelDowngrade.outputPricePerMillion,
              potentialMonthlySavings:
                estimation.modelDowngrade.potentialMonthlySavings,
              potentialAnnualizedSavings:
                estimation.modelDowngrade.potentialAnnualizedSavings,
              suitabilityStatus:
                estimation.modelDowngrade.suitabilityStatus,
              provisionalQualityFit:
                estimation.modelDowngrade.provisionalQualityFit,
              evidenceType: estimation.modelDowngrade.evidenceType,
              evidenceUrl: estimation.modelDowngrade.evidenceUrl,
              rationale: estimation.modelDowngrade.rationale,
              isExperimentallyValidated:
                estimation.modelDowngrade.isExperimentallyValidated,
            }
          : null,
      })
    );

    return sendSuccess(
      res,
      "Report fetched successfully",
      {
        publicId: report.public_id,
        status: report.status,
        currency: report.currency,
        inputSnapshot: publicInputSnapshot,
        resultSnapshot: publicResultSnapshot,
        createdAt: report.created_at,
      }
    );
  } catch (error) {
    next(error);
  }
}
