
import type { Request, Response, NextFunction } from "express";
import { extractWorkload } from "../services/intake.service.js";
import { sendSuccess } from "../utils/response.util.js";
import type { IntakeRequest } from "../utils/intake.schema.js";

export async function createIntakeController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { description } = req.body as IntakeRequest;

    const result = await extractWorkload(description);

    return sendSuccess(
      res,
      "Workload extracted successfully",
      result
    );
  } catch (error) {
    next(error);
  }
}
