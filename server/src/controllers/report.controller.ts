import type { Request, Response, NextFunction } from "express";
import { createReport } from "../services/report.service.js";
import { sendSuccess } from "../utils/response.util.js";
import type { CreateReportInput } from "../utils/workload.schema.js";

export async function createReportController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.body as CreateReportInput;

    const report = await createReport(input);

    return sendSuccess(
      res,
      "Report created successfully",
      report,
      201
    );
  } catch (error) {
    next(error);
  }
}