
import type { WorkloadEstimation } from "../../types/report";

interface SummaryCardsProps {
  estimations: WorkloadEstimation[];
  currency: string;
}

function SummaryCards({ estimations, currency }: SummaryCardsProps) {
  const totals = estimations.reduce(
    (acc, estimation) => ({
      current: acc.current + Number(estimation.costResult.baseline.totalCost),
      optimized: acc.optimized + Number(estimation.costResult.optimizedCost),
      monthlySavings: acc.monthlySavings + Number(estimation.costResult.monthlySavings),
      annualizedSavings: acc.annualizedSavings + Number(estimation.costResult.annualizedSavings),
    }),
    {
      current: 0,
      optimized: 0,
      monthlySavings: 0,
      annualizedSavings: 0,
    }
  );

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const cards = [
    {
      label: "Current monthly cost",
      value: totals.current,
      description: "Your estimated monthly spend",
      color: "bg-blue-50 border-blue-100",
      textColor: "text-blue-700",
    },
    {
      label: "Optimized monthly cost",
      value: totals.optimized,
      description: "After applicable optimizations",
      color: "bg-green-50 border-green-100",
      textColor: "text-green-700",
    },
    {
      label: "Monthly savings",
      value: totals.monthlySavings,
      description: "Estimated savings per month",
      color: "bg-emerald-50 border-emerald-100",
      textColor: "text-emerald-700",
    },
    {
      label: "Annualized savings",
      value: totals.annualizedSavings,
      description: "Estimated savings over 12 months",
      color: "bg-pink-50 border-pink-100",
      textColor: "text-pink-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-2xl border p-5 ${card.color}`}
        >
          <p className="text-sm font-medium text-gray-600">
            {card.label}
          </p>

          <h3 className={`mt-3 text-2xl font-bold ${card.textColor}`}>
            {formatCurrency(card.value)}
          </h3>

          <p className="mt-2 text-xs text-gray-500">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
