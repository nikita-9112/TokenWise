
import type { OptimizationContribution } from "../../types/report";

interface OptimizationSavingsChartProps {
  contributions: OptimizationContribution[];
  currency: string;
  baselineCost: string | number;
  optimizedCost: string | number;
  monthlySavings: string | number;
}

function OptimizationSavingsChart({
  contributions,
  currency,
  baselineCost,
  optimizedCost,
  monthlySavings,
}: OptimizationSavingsChartProps)  {
  const savings = contributions.filter(
    (item) => Number(item.savings) > 0
  );

  const totalSavings = savings.reduce(
    (total, item) => total + Number(item.savings),
    0
  );

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          How Your Costs Are Optimized
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Understand how each optimization contributes to your monthly savings.
        </p>
      </div>

      {totalSavings <= 0 ? (
        <div className="rounded-xl bg-slate-50 p-6 text-center">
          <p className="font-semibold text-gray-800">
            No optimization savings identified.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            No applicable optimization generated savings for this workload.
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-xl bg-emerald-50 p-5">
            <p className="text-sm font-medium text-emerald-800">
              Total monthly savings
            </p>

            <h3 className="mt-2 text-3xl font-bold text-emerald-700">
              {formatCurrency(totalSavings)}
            </h3>

            <p className="mt-1 text-xs text-emerald-700">
              Saved through applicable optimizations
            </p>
          </div>

          <div className="mt-7 space-y-6">
            {savings.map((item, index) => {
              const amount = Number(item.savings);
              const percentage = (amount / totalSavings) * 100;

              return (
                <div key={`${item.lever}-${index}`}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {formatLabel(item.lever)}
                      </h4>

                      <p className="mt-1 text-sm text-gray-500">
                        {item.explanation}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="font-bold text-emerald-700">
                        {formatCurrency(amount)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {percentage.toFixed(1)}% of total savings
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 space-y-4 border-t border-slate-100 pt-5">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-500">Before optimization</span>
              <span className="font-semibold text-gray-800">
                {formatCurrency(Number(baselineCost))}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-500">After optimization</span>
              <span className="font-semibold text-emerald-700">
                {formatCurrency(Number(optimizedCost))}
              </span>
            </div>

            <div className="flex justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="font-semibold text-gray-800">
                Total monthly savings
              </span>
              <span className="text-lg font-bold text-emerald-700">
                {formatCurrency(Number(monthlySavings))}
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default OptimizationSavingsChart;
