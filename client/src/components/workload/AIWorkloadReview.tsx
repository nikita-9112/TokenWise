
import { useState } from "react";
import type { Model } from "../../services/model.service";
import type { AIExtractedWorkload } from "../../services/intake.service";
import type {
  TaskType,
  QualityRequirement,
  WorkloadInput,
} from "../../types/workload";

interface AIWorkloadReviewProps {
  extractedWorkloads: AIExtractedWorkload[];
  missingInformation: string[];
  models: Model[];
  onAddWorkloads: (workloads: WorkloadInput[]) => void;
  onClose: () => void;
}

export default function AIWorkloadReview({
  extractedWorkloads,
  missingInformation,
  models,
  onAddWorkloads,
  onClose,
}: AIWorkloadReviewProps) {
  const [workloads, setWorkloads] = useState<AIExtractedWorkload[]>(
    extractedWorkloads
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [formError, setFormError] = useState("");

  const activeWorkload = workloads[activeIndex];

  function updateWorkload<K extends keyof AIExtractedWorkload>(
    field: K,
    value: AIExtractedWorkload[K]
  ) {
    setWorkloads((current) =>
      current.map((workload, index) =>
        index === activeIndex
          ? { ...workload, [field]: value }
          : workload
      )
    );
  }

 
  function handleAddWorkloads() {
    setFormError("");

    if (workloads.length === 0) {
      setFormError("No workloads were extracted.");
      return;
    }

    const validatedWorkloads: WorkloadInput[] = [];

    for (let index = 0; index < workloads.length; index++) {
      const workload = workloads[index];

      if (
        !workload.providerId ||
        !workload.modelId ||
        !workload.requestsPerMonth ||
        workload.requestsPerMonth < 1 ||
        workload.averageInputTokens === null ||
        workload.averageOutputTokens === null ||
        workload.averageInputTokens < 0 ||
        workload.averageOutputTokens < 0 ||
        workload.taskType === null ||
        workload.qualityRequirement === null ||
        workload.repeatedPrefixShare === null ||
        workload.batchEligibleShare === null ||
        workload.repeatedPrefixShare < 0 ||
        workload.repeatedPrefixShare > 100 ||
        workload.batchEligibleShare < 0 ||
        workload.batchEligibleShare > 100
      ) {
        setActiveIndex(index);
        setFormError(
          `Please complete all fields in Workload ${index + 1} with valid values.`
        );
        return;
      }

      const selectedModel = models.find(
        (model) =>
          model.id === workload.modelId &&
          model.provider_id === workload.providerId
      );

      if (!selectedModel) {
        setActiveIndex(index);
        setFormError(
          `Please select a valid model for Workload ${index + 1}.`
        );
        return;
      }

      validatedWorkloads.push({
        providerId: workload.providerId,
        modelId: workload.modelId,
        requestsPerMonth: workload.requestsPerMonth,
        averageInputTokens: workload.averageInputTokens,
        averageOutputTokens: workload.averageOutputTokens,
        taskType: workload.taskType,
        qualityRequirement: workload.qualityRequirement,
        repeatedPrefixShare: workload.repeatedPrefixShare,
        batchEligibleShare: workload.batchEligibleShare,
      });
    }

    onAddWorkloads(validatedWorkloads);
    onClose();
  }

  const usageFields: {
    field:
      | "requestsPerMonth"
      | "averageInputTokens"
      | "averageOutputTokens"
      | "repeatedPrefixShare"
      | "batchEligibleShare";
    label: string;
    min: number;
    max?: number;
  }[] = [
    {
      field: "requestsPerMonth",
      label: "Requests per month",
      min: 1,
    },
    {
      field: "averageInputTokens",
      label: "Average input tokens",
      min: 0,
    },
    {
      field: "averageOutputTokens",
      label: "Average output tokens",
      min: 0,
    },
    {
      field: "repeatedPrefixShare",
      label: "Repeated prefix share (%)",
      min: 0,
      max: 100,
    },
    {
      field: "batchEligibleShare",
      label: "Batch eligible share (%)",
      min: 0,
      max: 100,
    },
  ];


  return (
    <div>
      <div className="mb-6 border-b border-slate-100 pb-5">
        <p className="text-xs font-bold tracking-widest text-emerald-700">
          AI EXTRACTION REVIEW
        </p>

        <h2 className="mt-2 text-2xl font-bold text-slate-800">
          Review your workloads
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Check the extracted information and complete any missing fields
          before adding your workloads.
        </p>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {workloads.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => {
              setActiveIndex(index);
              setFormError("");
            }}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              activeIndex === index
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Workload {index + 1}
          </button>
        ))}
      </div>

      {missingInformation.length > 0 && (
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            <h3 className="text-sm font-bold text-amber-800">
              Information to review
            </h3>
          </div>

          <p className="mt-2 text-xs text-amber-700">
            AI could not confidently identify the following details.
            Please review and complete them before proceeding.
          </p>

          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-amber-800">
            {missingInformation.map((info, index) => (
              <li key={index}>{info}</li>
            ))}
          </ul>
        </div>
      )}
            
      <div className="space-y-5">
        {/* Provider selection */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            AI Provider
          </label>

          <select
            value={activeWorkload.providerId ?? ""}
            onChange={(e) => {
              updateWorkload("providerId", e.target.value || null);
              updateWorkload("modelId", null);
            }}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            <option value="">Select provider</option>
            {Array.from(new Set(models.map((model) => model.provider_id))).map(
              (provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              )
            )}
          </select>
        </div>

        {/* Model selection */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            AI Model
          </label>

          <select
            value={activeWorkload.modelId ?? ""}
            onChange={(e) =>
              updateWorkload("modelId", e.target.value || null)
            }
            disabled={!activeWorkload.providerId}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 disabled:bg-slate-100"
          >
            <option value="">Select model</option>
            {models
              .filter(
                (model) => model.provider_id === activeWorkload.providerId
              )
              .map((model) => (
                <option key={model.id} value={model.id}>
                  {model.display_name}
                </option>
              ))}
          </select>

          {activeWorkload.mentionedModelName && (
            <p className="mt-2 text-xs text-amber-700">
              AI identified the model name as "{activeWorkload.mentionedModelName}".
              Please verify the catalogue selection.
            </p>
          )}
        </div>

      {/* Monthly usage */}
        <div className="grid gap-5 sm:grid-cols-2">
          {usageFields.map(({ field, label, min, max = undefined }) => (
            <div key={field}>
              <label
                htmlFor={field}
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {label}
              </label>

              <input
                id={field}
                type="number"
                min={min}
                max={max}
                value={activeWorkload[field] ?? ""}
                onChange={(e) => {
                  const value = e.target.value;
                  updateWorkload(field, value === "" ? null : Number(value));
                }}
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-emerald-500 ${
                  activeWorkload[field] === null
                    ? "border-amber-300 bg-amber-50"
                    : "border-slate-200 bg-white"
                }`}
              />

              {activeWorkload[field] === null && (
                <p className="mt-1 text-xs text-amber-700">
                  Missing information — please enter a value.
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Task and quality requirements */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Task type
            </label>

            <select
              value={activeWorkload.taskType ?? ""}
              onChange={(e) =>
                updateWorkload(
                  "taskType",
                  (e.target.value || null) as TaskType | null
                )
              }
              className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-emerald-500 ${
                activeWorkload.taskType === null
                  ? "border-amber-300 bg-amber-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <option value="">Select task type</option>
              <option value="chat">Chat</option>
              <option value="classification_extraction">
                Classification / Extraction
              </option>
              <option value="summarisation">Summarisation</option>
              <option value="code_generation">Code Generation</option>
              <option value="rag_qa">RAG / Q&A</option>
              <option value="agentic">Agentic</option>
            </select>

            {activeWorkload.taskType === null && (
              <p className="mt-1 text-xs text-amber-700">
                Please specify the task type.
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Quality requirement
            </label>

            <select
              value={activeWorkload.qualityRequirement ?? ""}
              onChange={(e) =>
                updateWorkload(
                  "qualityRequirement",
                  (e.target.value || null) as QualityRequirement | null
                )
              }
              className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-emerald-500 ${
                activeWorkload.qualityRequirement === null
                  ? "border-amber-300 bg-amber-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <option value="">Select quality requirement</option>
              <option value="must_stay_frontier">Must stay frontier</option>
              <option value="good_enough">Good enough</option>
              <option value="cheapest_that_works">Cheapest that works</option>
            </select>

            {activeWorkload.qualityRequirement === null && (
              <p className="mt-1 text-xs text-amber-700">
                Please specify the quality requirement.
              </p>
            )}
          </div>
        </div>

      </div>


      {formError && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>


        <button
          type="button"
          onClick={handleAddWorkloads}
          className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          + Add {workloads.length} Workload{workloads.length > 1 ? "s" : ""}
        </button>

      </div>
    </div>
  );
}
