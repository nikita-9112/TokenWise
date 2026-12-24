
import { Router } from "express";
import {
  createLeadController,
  resendLeadEmailController,
} from "../controllers/lead.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { leadRateLimiter } from "../middleware/lead-rate-limit.middleware.js";
import {
  createLeadSchema,
  resendLeadEmailSchema,
} from "../utils/lead.schema.js";

const router = Router();

router.post(
  "/",
  leadRateLimiter,
  validateBody(createLeadSchema),
  createLeadController
);

router.post(
  "/resend",
  leadRateLimiter,
  validateBody(resendLeadEmailSchema),
  resendLeadEmailController
);

export default router;
