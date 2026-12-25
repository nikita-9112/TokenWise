
import sharp from "sharp";
import { getReportByPublicId } from "./report.service.js";

export async function generateReportOgImage(publicId: string) {
  const report = await getReportByPublicId(publicId);

  if (!report) {
    return null;
  }

  const estimations = report.result_snapshot as Array<{
    costResult: {
      baseline: {
        totalCost: string | number;
      };
      optimizedCost: string | number;
      monthlySavings: string | number;
    };
  }>;

  const totals = estimations.reduce(
    (acc, estimation) => ({
      current:
        acc.current +
        Number(estimation.costResult.baseline.totalCost),
      optimized:
        acc.optimized +
        Number(estimation.costResult.optimizedCost),
      savings:
        acc.savings +
        Number(estimation.costResult.monthlySavings),
    }),
    {
      current: 0,
      optimized: 0,
      savings: 0,
    }
  );

  const inputSnapshot = report.input_snapshot as {
    workloads: unknown[];
  };

  const currency = report.currency;
  const workloadCount = inputSnapshot.workloads.length;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#101827"/>

      <text x="80" y="100"
        font-size="38" font-weight="bold"
        fill="#ffffff" font-family="Arial">
        TokenWise
      </text>

      <text x="80" y="190"
        font-size="28" fill="#a5b4fc"
        font-family="Arial">
        Your AI workload can save
      </text>

      <text x="80" y="290"
        font-size="82" font-weight="bold"
        fill="#34d399" font-family="Arial">
        ${formatCurrency(totals.savings)}
      </text>

      <text x="80" y="340"
        font-size="24" fill="#94a3b8"
        font-family="Arial">
        Estimated monthly savings
      </text>

      <line x1="80" y1="390" x2="1120" y2="390"
        stroke="#334155" stroke-width="2"/>

      <text x="80" y="455"
        font-size="22" fill="#94a3b8"
        font-family="Arial">
        Current monthly cost
      </text>

      <text x="80" y="500"
        font-size="32" fill="#ffffff"
        font-family="Arial">
        ${formatCurrency(totals.current)}
      </text>

      <text x="470" y="455"
        font-size="22" fill="#94a3b8"
        font-family="Arial">
        Optimized monthly cost
      </text>

      <text x="470" y="500"
        font-size="32" fill="#34d399"
        font-family="Arial">
        ${formatCurrency(totals.optimized)}
      </text>

      <text x="900" y="455"
        font-size="22" fill="#94a3b8"
        font-family="Arial">
        Workloads
      </text>

      <text x="900" y="500"
        font-size="32" fill="#ffffff"
        font-family="Arial">
        ${workloadCount}
      </text>

      <text x="80" y="580"
        font-size="20" fill="#64748b"
        font-family="Arial">
        Analyze your AI costs with TokenWise
      </text>
    </svg>
  `;

  return sharp(Buffer.from(svg))
    .png()
    .toBuffer();
}
