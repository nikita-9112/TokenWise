
import { useEffect, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import {
  fetchReport,
  type PublicReport,
} from "../services/report.service";

import SummaryCards from "../components/results/SummaryCards";
import WorkloadBreakdown from "../components/results/WorkloadBreakdown";
import RecommendationList from "../components/results/RecommendationList";
import OptimizationBreakdown from "../components/results/OptimizationBreakdown";
import CostComparisonChart from "../components/results/CostComparisonChart";
import OptimizationSavingsChart from "../components/results/OptimizationSavingsChart";

import LeadCaptureModal from "../components/results/LeadCaptureModal";
import { getShareUrl } from "../services/api";

function ResultsPage() {
  const { publicId } = useParams<{ publicId: string }>();
  const [searchParams] = useSearchParams();

const isSharedVisitor = searchParams.get("shared") === "true";
  const [report, setReport] = useState<PublicReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);


  const handleShare = async () => {
    if (!publicId) return;
  
    const shareUrl = getShareUrl(publicId);
  
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Shareable report link copied!");
    } catch {
      alert(`Copy this link: ${shareUrl}`);
    }
  };

  const [selectedWorkloadIndex, setSelectedWorkloadIndex] =
    useState<number | null>(null);

  useEffect(() => {
    async function loadReport() {
      if (!publicId) {
        setError("Invalid report URL");
        setLoading(false);
        return;
      }

      try {
        const data = await fetchReport(publicId);
        setReport(data);
        setSelectedWorkloadIndex(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load report"
        );
      } finally {
        setLoading(false);
      }
    }

    loadReport();
  }, [publicId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAF8]">
        <p className="text-sm font-medium text-slate-500">
          Loading your report...
        </p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F7FAF8] px-5">
        <p className="text-sm text-red-600">
          {error || "Report not found"}
        </p>
        <Link to="/" className="text-sm font-semibold text-emerald-700">
          Back to Home
        </Link>
      </div>
    );
  }

  const workloads = report.inputSnapshot.workloads;
  const estimations = report.resultSnapshot;

  const isSingleWorkload = workloads.length === 1;

  const activeWorkloadIndex = isSingleWorkload
    ? 0
    : selectedWorkloadIndex;

  const selectedWorkload =
    activeWorkloadIndex !== null
      ? workloads[activeWorkloadIndex]
      : null;

  const selectedEstimation =
    activeWorkloadIndex !== null
      ? estimations.find(
          (item) => item.workloadIndex === activeWorkloadIndex
        )
      : null;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: report.currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#243B32]">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
          <Link to="/" className="text-xl font-extrabold">
            TokenWise
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-widest text-emerald-700">
              COST ANALYSIS REPORT
            </p>

            <h1 className="mt-2 text-3xl font-extrabold">
              Your AI spending analysis
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Report ID: {report.publicId}
            </p>
          </div>

          {!isSharedVisitor ? (
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <span>↗</span>
              Share Report
            </button>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Create Your Own AI Cost Report →
            </Link>
          )}
        </div>

        {/* CONSOLIDATED REPORT */}
        {activeWorkloadIndex === null && (
          <>
            <SummaryCards
              estimations={estimations}
              currency={report.currency}
            />

            <CostComparisonChart
              estimations={estimations}
              workloads={workloads}
              currency={report.currency}
            />

            <section className="mt-10">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                  Your Workloads
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Select a workload to explore its detailed cost analysis.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {workloads.map((workload, index) => {
                  const estimation = estimations.find(
                    (item) => item.workloadIndex === index
                  );

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedWorkloadIndex(index)}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-emerald-300 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {formatLabel(workload.taskType)}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {estimation?.selectedModel.displayName ??
                              workload.modelId}
                          </p>
                        </div>

                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          View report →
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">
                            Current cost
                          </p>
                          <p className="mt-1 font-semibold text-gray-900">
                            {estimation
                              ? formatCurrency(
                                  Number(
                                    estimation.costResult.baseline.totalCost
                                  )
                                )
                              : "—"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Optimized cost
                          </p>
                          <p className="mt-1 font-semibold text-emerald-700">
                            {estimation
                              ? formatCurrency(
                                  Number(estimation.costResult.optimizedCost)
                                )
                              : "—"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <p className="text-xs text-gray-500">
                          {workload.requestsPerMonth.toLocaleString()} requests/month
                          {" · "}
                          {formatLabel(workload.providerId)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* INDIVIDUAL WORKLOAD REPORT */}
        {activeWorkloadIndex !== null && selectedWorkload && (
          <>
           {workloads.length > 1 && (
              <div className="sticky top-0 z-30 -mx-4 mb-6 border-b border-emerald-100 bg-emerald-50/95 px-4 py-3 shadow-sm backdrop-blur-sm sm:-mx-6 sm:px-6">
                <button
                  onClick={() => setSelectedWorkloadIndex(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <span>←</span>
                  Back to all workloads
                </button>
              </div>
            )}
            <div className="mb-7">
              <p className="text-xs font-bold tracking-widest text-emerald-700">
                WORKLOAD DETAILS
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {formatLabel(selectedWorkload.taskType)}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {selectedWorkload.requestsPerMonth.toLocaleString()} requests/month
                {" · "}
                {formatLabel(selectedWorkload.providerId)}
              </p>
            </div>

            {selectedEstimation ? (
              <>
                <SummaryCards
                  estimations={[selectedEstimation]}
                  currency={report.currency}
                />

                <WorkloadBreakdown
                  estimations={[selectedEstimation]}
                  workloads={workloads}
                  currency={report.currency}
                />

                <section className="mt-10">
                  <h2 className="text-xl font-bold text-gray-900">
                    Recommended Models
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Alternative models based on your workload's quality requirements.
                  </p>

                  <RecommendationList
                    recommendations={selectedEstimation.recommendations}
                    currency={report.currency}
                  />
                </section>

                <OptimizationBreakdown
                  contributions={selectedEstimation.costResult.contributions}
                  currency={report.currency}
                />

                <OptimizationSavingsChart
                  contributions={selectedEstimation.costResult.contributions}
                  currency={report.currency}
                  baselineCost={selectedEstimation.costResult.baseline.totalCost}
                  optimizedCost={selectedEstimation.costResult.optimizedCost}
                  monthlySavings={selectedEstimation.costResult.monthlySavings}
                />
              </>
            ) : (
              <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-gray-500">
                Detailed estimation is not available for this workload.
              </p>
            )}
          </>
        )}

        <section className="mt-14 rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Want to stay updated?
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
            Share your details to receive updates about your AI cost analysis.
          </p>

          <button
            type="button"
            onClick={() => setIsLeadModalOpen(true)}
            className="mt-5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Get Report Updates
          </button>
        </section>

        {isLeadModalOpen && (
          <LeadCaptureModal
            publicId={report.publicId}
            onClose={() => setIsLeadModalOpen(false)}
          />
        )}
      </main>
    </div>
  );
}

export default ResultsPage;
