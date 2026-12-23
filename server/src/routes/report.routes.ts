import { Router } from "express";

import {
  createReportController,
  getReportController,
} from "../controllers/report.controller.js";

import { validateBody } from "../middleware/validate.middleware.js";
import { createReportSchema } from "../utils/workload.schema.js";

const router = Router();

router.post(
  "/",
  validateBody(createReportSchema),
  createReportController
);

router.get("/:publicId", getReportController);

export default router;