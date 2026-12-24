
import { Router } from "express";
import { createLeadController } from "../controllers/lead.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { createLeadSchema } from "../utils/lead.schema.js";
import { leadRateLimiter } from "../middleware/lead-rate-limit.middleware.js";

const router = Router();

router.post(
  "/",
  leadRateLimiter,
  validateBody(createLeadSchema),
  createLeadController
);

export default router;
