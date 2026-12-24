
import type { WorkloadEstimation } from "../../types/report";

interface WorkloadBreakdownProps {
  estimations: WorkloadEstimation[];
  workloads: {
    taskType: string;
    requestsPerMonth: number;
  }[];
  currency: string;
}

function WorkloadBreakdown({
  estimations,
  workloads,
  currency,
}: WorkloadBreakdownProps) {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <section className="mt-10">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900">
          Workload Breakdown
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Individual cost analysis for each workload.
        </p>
      </div>

      <div className="space-y-4">
        {estimations.map((estimation) => {
          const workload = workloads[estimation.workloadIndex];
          const cost = estimation.costResult;

          return (
            <div
              key={estimation.workloadIndex}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {estimation.selectedModel.displayName}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {formatLabel(estimation.selectedModel.providerId)}
                    {" · "}
                    {formatLabel(workload?.taskType ?? "unknown")}
                  </p>
                </div>

                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {workload?.requestsPerMonth.toLocaleString() ?? "—"} requests/month
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-gray-500">Current cost</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {formatCurrency(Number(cost.baseline.totalCost))}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Optimized cost</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {formatCurrency(Number(cost.optimizedCost))}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Monthly savings</p>
                  <p className="mt-1 font-semibold text-emerald-700">
                    {formatCurrency(Number(cost.monthlySavings))}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WorkloadBreakdown;
