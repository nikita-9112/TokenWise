
import type { ModelRecommendation } from "../../types/report";

interface RecommendationListProps {
  recommendations: ModelRecommendation[];
  currency: string;
}

function RecommendationList({
  recommendations,
  currency,
}: RecommendationListProps) {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

  if (recommendations.length === 0) {
    return (
      <p className="mt-4 text-sm text-gray-500">
        No eligible recommendations available for this workload.
      </p>
    );
  }

  return (
    <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
      {recommendations.map((recommendation, index) => (
        <article
          key={recommendation.modelId}
          className="rounded-2xl border border-gray-200 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Option {index + 1}
            </span>

            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
              {formatLabel(recommendation.provisionalQualityFit)}
            </span>
          </div>

          <h3 className="mt-4 font-semibold text-gray-900">
            {recommendation.displayName}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {formatLabel(recommendation.providerId)}
          </p>

          <p className="mt-4 text-xl font-bold text-gray-900">
            {formatCurrency(Number(recommendation.estimatedMonthlyCost))}
          </p>

          <p className="text-xs text-gray-500">
            Estimated monthly cost
          </p>

          <div className="mt-4 border-t border-gray-100 pt-3">
            <p className="text-xs font-medium text-gray-600">
              Why this model?
            </p>
            <p className="mt-1 text-sm text-gray-600">
              {recommendation.rationale}
            </p>
          </div>

          <a
            href={recommendation.evidenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs font-medium text-blue-700 hover:underline"
          >
            View evidence ↗
          </a>

          <p className="mt-2 text-xs text-amber-700">
            Provisional recommendation · Not experimentally validated
          </p>
        </article>
      ))}
    </div>
  );
}

export default RecommendationList;
