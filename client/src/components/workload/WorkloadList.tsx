
import type { WorkloadInput } from "../../types/workload";
import type { Model } from "../../services/model.service";

interface WorkloadListProps {
  workloads: WorkloadInput[];
  models: Model[];
  onRemove: (index: number) => void;
  onAddClick: () => void;
}

export default function WorkloadList({
  workloads,
  models,
  onRemove,
  onAddClick,
}: WorkloadListProps) {
  return (
    <section className="mt-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-widest text-emerald-700">
            CONFIGURATION
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-800">
            Your workloads
          </h3>
        </div>

        <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
          {workloads.length} / 20 ADDED
        </span>
      </div>

      {workloads.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-700">
            +
          </div>

          <p className="mt-4 font-semibold text-slate-700">
            No workloads added yet
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Start by adding your first AI workload.
          </p>

          <button
            type="button"
            onClick={onAddClick}
            className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Add your first workload
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {workloads.map((workload, index) => {
            const model = models.find(
              (item) => item.id === workload.modelId
            );

            return (
              <div
                key={`${workload.modelId}-${index}`}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700">
                      #{String(index + 1).padStart(2, "0")}
                    </span>

                    <h4 className="font-bold text-slate-800">
                      {model?.display_name || workload.modelId}
                    </h4>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {workload.providerId} · {workload.taskType} ·{" "}
                    {workload.qualityRequirement}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {workload.requestsPerMonth.toLocaleString()} requests/month
                    {" · "}
                    {workload.averageInputTokens.toLocaleString()} input tokens
                    {" · "}
                    {workload.averageOutputTokens.toLocaleString()} output tokens
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="rounded-lg border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
