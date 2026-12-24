
import type { Request, Response, NextFunction } from "express";
import { createLead } from "../services/lead.service.js";
import { sendSuccess } from "../utils/response.util.js";
import type { CreateLeadRequest } from "../utils/lead.schema.js";

export async function createLeadController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.body as CreateLeadRequest;

    const lead = await createLead(input);

    if (!lead) {
      const error = new Error("Report not found or unavailable") as Error & {
        statusCode?: number;
      };

      error.statusCode = 404;
      throw error;
    }

    return sendSuccess(
      res,
      "Lead submitted successfully",
      { lead },
      201
    );
  } catch (error) {
    next(error);
  }
}
