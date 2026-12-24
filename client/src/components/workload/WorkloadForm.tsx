
import { useState } from "react";
import type { Model } from "../../services/model.service";
import type {
  TaskType,
  QualityRequirement,
  WorkloadInput,
} from "../../types/workload";

interface WorkloadFormProps {
  models: Model[];
  existingWorkloadsCount: number;
  onAddWorkload: (workload: WorkloadInput) => void;
  onClose: () => void;
}

const providerDetails: Record<
  string,
  { name: string; initials: string }
> = {
  openai: { name: "OpenAI", initials: "OA" },
  anthropic: { name: "Anthropic", initials: "AN" },
  google: { name: "Google Gemini", initials: "G" },
  mistral: { name: "Mistral", initials: "MI" },
  deepseek: { name: "DeepSeek", initials: "DS" },
  together: { name: "Together AI", initials: "TA" },
};

export default function WorkloadForm({
  models,
  existingWorkloadsCount,
  onAddWorkload,
  onClose,
}: WorkloadFormProps) {
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedModel, setSelectedModel] = useState("");

  const [requestsPerMonth, setRequestsPerMonth] = useState(10000);
  const [averageInputTokens, setAverageInputTokens] = useState(1000);
  const [averageOutputTokens, setAverageOutputTokens] = useState(500);
  const [repeatedPrefixShare, setRepeatedPrefixShare] = useState(0);
  const [batchEligibleShare, setBatchEligibleShare] = useState(0);

  const [taskType, setTaskType] = useState<TaskType>("chat");
  const [qualityRequirement, setQualityRequirement] =
    useState<QualityRequirement>("good_enough");

  const [formError, setFormError] = useState("");

  const providers = Array.from(
    new Set(models.map((model) => model.provider_id))
  );

  const filteredModels = models.filter(
    (model) => model.provider_id === selectedProvider
  );

  function handleAddWorkload() {
    if (!selectedProvider || !selectedModel) {
      setFormError("Please select a provider and model.");
      return;
    }

    if (
      !Number.isFinite(requestsPerMonth) ||
      !Number.isFinite(averageInputTokens) ||
      !Number.isFinite(averageOutputTokens) ||
      requestsPerMonth < 1 ||
      averageInputTokens < 0 ||
      averageOutputTokens < 0 ||
      repeatedPrefixShare < 0 ||
      repeatedPrefixShare > 100 ||
      batchEligibleShare < 0 ||
      batchEligibleShare > 100
    ) {
      setFormError("Please enter valid workload values.");
      return;
    }

    if (existingWorkloadsCount >= 20) {
      setFormError("Maximum 20 workloads are allowed.");
      return;
    }

    const newWorkload: WorkloadInput = {
      providerId: selectedProvider,
      modelId: selectedModel,
      requestsPerMonth,
      averageInputTokens,
      averageOutputTokens,
      taskType,
      qualityRequirement,
      repeatedPrefixShare,
      batchEligibleShare,
    };

    onAddWorkload(newWorkload);
    onClose();
  }

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  return (
    <div>
      <div className="mb-7 border-b border-slate-100 pb-5 pr-10">
        <p className="text-xs font-bold tracking-widest text-emerald-700">
          NEW ANALYSIS
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-800">
          Configure your workload
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Enter your model and usage details to estimate AI spending.
        </p>
      </div>

      {/* Provider selection */}
      <section className="mb-8">
        <h3 className="mb-4 text-xs font-bold tracking-widest text-slate-400">
          01 / MODEL SELECTION
        </h3>

        <label className="mb-3 block text-sm font-semibold text-slate-700">
          Choose AI Provider
        </label>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {providers.map((provider) => {
            const details = providerDetails[provider];
            const isSelected = selectedProvider === provider;

            return (
              <button
                key={provider}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedProvider(provider);
                  setSelectedModel("");
                }}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100"
                    : "border-slate-200 hover:border-emerald-300 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isSelected
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {details?.initials ?? provider.slice(0, 2).toUpperCase()}
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-700">
                    {details?.name ?? provider}
                  </span>
                  <span className="text-xs text-slate-400">
                    {models.filter((m) => m.provider_id === provider).length} models
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Model
          </label>

          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            disabled={!selectedProvider}
            className={inputClass}
          >
            <option value="">Choose a model</option>
            {filteredModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.display_name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Monthly usage */}
      <section className="mb-8">
        <h3 className="mb-4 text-xs font-bold tracking-widest text-slate-400">
          02 / MONTHLY USAGE
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              id: "requests",
              label: "Requests per month",
              value: requestsPerMonth,
              set: setRequestsPerMonth,
              min: 1,
            },
            {
              id: "input",
              label: "Average input tokens",
              value: averageInputTokens,
              set: setAverageInputTokens,
              min: 0,
            },
            {
              id: "output",
              label: "Average output tokens",
              value: averageOutputTokens,
              set: setAverageOutputTokens,
              min: 0,
            },
            {
              id: "prefix",
              label: "Repeated prefix share (%)",
              value: repeatedPrefixShare,
              set: setRepeatedPrefixShare,
              min: 0,
              max: 100,
            },
            {
              id: "batch",
              label: "Batch eligible share (%)",
              value: batchEligibleShare,
              set: setBatchEligibleShare,
              min: 0,
              max: 100,
            },
          ].map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                type="number"
                min={field.min}
                max={field.max}
                value={field.value}
                onChange={(e) => field.set(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Quality requirements */}
      <section className="mb-7">
        <h3 className="mb-4 text-xs font-bold tracking-widest text-slate-400">
          03 / QUALITY REQUIREMENTS
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Task type
            </label>
            <select
              value={taskType}
              onChange={(e) => setTaskType(e.target.value as TaskType)}
              className={inputClass}
            >
              <option value="chat">Chat</option>
              <option value="classification_extraction">
                Classification / Extraction
              </option>
              <option value="summarisation">Summarisation</option>
              <option value="code_generation">Code Generation</option>
              <option value="rag_qa">RAG / Q&A</option>
              <option value="agentic">Agentic</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Quality requirement
            </label>
            <select
              value={qualityRequirement}
              onChange={(e) =>
                setQualityRequirement(e.target.value as QualityRequirement)
              }
              className={inputClass}
            >
              <option value="must_stay_frontier">Must stay frontier</option>
              <option value="good_enough">Good enough</option>
              <option value="cheapest_that_works">Cheapest that works</option>
            </select>
          </div>
        </div>
      </section>

      {formError && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleAddWorkload}
          className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          + Add workload
        </button>
      </div>
    </div>
  );
}
