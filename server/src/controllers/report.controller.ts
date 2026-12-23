import type { Request, Response, NextFunction } from "express";
import { createReport } from "../services/report.service.js";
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