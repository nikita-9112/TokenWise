import { Router } from "express";

import {
  createReportController,
  getReportController,
} from "../controllers/report.controller.js";

import { validateBody } from "../middleware/validate.middleware.js";
import { createReportSchema } from "../utils/workload.schema.js";
import { generateReportOgImage } from "../services/report-preview.service.js";

const router = Router();

router.post(
  "/",
  validateBody(createReportSchema),
  createReportController
);

router.get("/:publicId/og-image.png", async (req, res) => {
  const { publicId } = req.params;

  if (!/^[a-f0-9]{32}$/.test(publicId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid report ID",
    });
  }

  const image = await generateReportOgImage(publicId);

  if (!image) {
    return res.status(404).json({
      success: false,
      message: "Report not found",
    });
  }

  res.set({
    "Content-Type": "image/png",
    "Cache-Control": "public, max-age=3600",
  });

  return res.send(image);
});

router.get("/:publicId", getReportController);

export default router;