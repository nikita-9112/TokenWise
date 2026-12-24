import { Router } from "express";
import { createIntakeController } from "../controllers/intake.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { intakeRequestSchema } from "../utils/intake.schema.js";
import { intakeRateLimiter } from "../middleware/intake-rate-limit.middleware.js";

const router = Router();

router.post(
  "/",
  intakeRateLimiter,
  validateBody(intakeRequestSchema),
  createIntakeController
);

export default router;