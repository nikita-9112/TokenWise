
import { rateLimit } from "express-rate-limit";

export const intakeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many intake requests. Please try again after 15 minutes.",
  },
});
