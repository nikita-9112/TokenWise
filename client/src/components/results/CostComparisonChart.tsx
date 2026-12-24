
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import type { WorkloadEstimation } from "../../types/report";

interface CostComparisonChartProps {
  estimations: WorkloadEstimation[];
  workloads: {
    taskType: string;
  }[];
  currency: string;
}

function CostComparisonChart({
  estimations,
  workloads,
  currency,
}: CostComparisonChartProps) {
  const data = estimations.map((estimation) => ({
    workload:
      workloads[estimation.workloadIndex]?.taskType.replaceAll("_", " ") ??
      `Workload ${estimation.workloadIndex + 1}`,
    current: Number(estimation.costResult.baseline.totalCost),
    optimized: Number(estimation.costResult.optimizedCost),
  }));

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Workload Cost Comparison
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Compare your current and optimized monthly costs.
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
            barGap={8}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="workload"
              tick={{ fill: "#64748B", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              interval={0}
              tickFormatter={(value: string) =>
                value.length > 14 ? `${value.slice(0, 14)}...` : value
              }
            />

            <YAxis
              tickFormatter={(value) => formatCurrency(value)}
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={85}
            />

            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
              }}
            />

            <Legend />

            <Bar
              dataKey="current"
              name="Current cost"
              fill="#93C5FD"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="optimized"
              name="Optimized cost"
              fill="#34D399"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default CostComparisonChart;
