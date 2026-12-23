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

    return sendSuccess(
      res,
      "Report fetched successfully",
      report
    );

  } catch (error) {
    next(error);
  }
}