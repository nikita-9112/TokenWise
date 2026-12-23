import type { Request, Response, NextFunction } from "express";
import { getActiveModels } from "../services/model.service.js";
import { sendSuccess } from "../utils/response.util.js";

export async function getModelsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const models = await getActiveModels();

    return sendSuccess(
      res,
      "Models fetched successfully",
      models
    );
  } catch (error) {
    next(error);
  }
}