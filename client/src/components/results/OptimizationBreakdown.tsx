
import type { OptimizationContribution } from "../../types/report";

interface OptimizationBreakdownProps {
  contributions: OptimizationContribution[];
  currency: string;
}

function OptimizationBreakdown({
  contributions,
  currency,
}: OptimizationBreakdownProps) {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

  const totalSavings = contributions.reduce(
    (total, contribution) => total + Number(contribution.savings),
    0
  );

  return (
    <section className="mt-10">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900">
          Where Do Your Savings Come From?
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Breakdown of savings from each applicable optimization.
        </p>
      </div>

      {contributions.length === 0 || totalSavings <= 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-medium text-gray-800">
            No optimization savings identified.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Your current workload configuration may already be cost-efficient,
            or the applicable optimization assumptions are not enabled.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {contributions
            .filter((item) => Number(item.savings) > 0)
            .map((item, index) => (
              <div
                key={`${item.lever}-${index}`}
                className="flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-medium text-gray-900">
                    {formatLabel(item.lever)}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.explanation}
                  </p>
                </div>

                <p className="shrink-0 font-semibold text-emerald-700">
                  -{formatCurrency(Number(item.savings))}
                </p>
              </div>
            ))}
        </div>
      )}

      <p className="mt-4 text-right text-sm font-semibold text-gray-700">
        Total contribution: {formatCurrency(totalSavings)} / month
      </p>
    </section>
  );
}

export default OptimizationBreakdown;
