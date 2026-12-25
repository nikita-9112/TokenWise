
import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import {
  notFoundHandler,
  errorHandler,
} from "./middleware/error.middleware.js";

import reportRoutes from "./routes/report.routes.js";
import modelRoutes from "./routes/model.routes.js";
import intakeRoutes from "./routes/intake.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import reportPreviewRoutes from "./routes/report-preview.routes.js";

const app = express();
const PORT = env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());



app.use("/api/health", healthRoutes);
app.use("/api/reports", reportRoutes);
app.use("/share", reportPreviewRoutes);
app.use("/api/models", modelRoutes);
app.use("/api/intake", intakeRoutes);
app.use("/api/leads", leadRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TokenWise API is running!",
  });
});

app.listen(PORT, () => {
  console.log(`TokenWise server running on port ${PORT}`);
});
