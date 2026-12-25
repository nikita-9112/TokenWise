
import { Router } from "express";
import { env } from "../config/env.js";
import { getReportByPublicId } from "../services/report.service.js";

const router = Router();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

router.get("/:publicId", async (req, res) => {
  const { publicId } = req.params;

  if (!/^[a-f0-9]{32}$/.test(publicId)) {
    return res.status(400).send("Invalid report ID");
  }

  const report = await getReportByPublicId(publicId);

  if (!report) {
    return res.status(404).send("Report not found");
  }

  const backendUrl = `${req.protocol}://${req.get("host")}`;
  const shareUrl = `${backendUrl}/share/${publicId}`;
  const imageUrl = `${backendUrl}/api/reports/${publicId}/og-image.png`;
  const frontendUrl = `${env.FRONTEND_URL}/reports/${publicId}?shared=true`;

  const title = "Your AI Cost Optimization Report | TokenWise";
  const description =
    "Discover your AI workload costs, optimization opportunities, and estimated monthly savings with TokenWise.";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(shareUrl)}" />
  <meta property="og:image" content="${escapeHtml(imageUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />

  <script>
    window.location.replace(${JSON.stringify(frontendUrl)});
  </script>
</head>
<body>
  <p>Your report is ready.</p>
  <a href="${escapeHtml(frontendUrl)}">View your TokenWise report</a>
</body>
</html>`;

  res.set("Cache-Control", "no-cache");
  return res.type("html").send(html);
});

export default router;
