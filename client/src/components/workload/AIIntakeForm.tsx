
import { useState } from "react";
import { extractWorkloads } from "../../services/intake.service";
import type { IntakeResult } from "../../services/intake.service";

interface AIIntakeFormProps {
  onExtract: (result: IntakeResult) => void;
  onClose: () => void;
}

export default function AIIntakeForm({
  onExtract,
  onClose,
}: AIIntakeFormProps) {
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (description.trim().length < 10) {
      setError("Please describe your workload in at least 10 characters.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");

      const result = await extractWorkloads(description.trim());
      onExtract(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to analyze your description. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  return (
    <div>
      <div className="mb-6 border-b border-slate-100 pb-5 pr-10">
        <p className="text-xs font-bold tracking-widest text-emerald-700">
          AI-POWERED INTAKE
        </p>

        <h2 className="mt-2 text-2xl font-bold text-slate-800">
          Describe your workload
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Explain how you use AI models in plain English. We'll extract
          the workload details for you to review.
        </p>
      </div>

      <label
        htmlFor="workload-description"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Your workload description
      </label>

      <textarea
        id="workload-description"
        rows={6}
        maxLength={2000}
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
          setError("");
        }}
        placeholder="Example: We use Claude Sonnet 5.6 for customer support. Around 50,000 requests per month, with 1,000 input tokens and 300 output tokens per request. We need frontier-level quality..."
        className={inputClass + " resize-y"}
      />

      <p className="mt-2 text-right text-xs text-slate-400">
        {description.length}/2000 characters
      </p>

      {error && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={isLoading || description.trim().length < 10}
          className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Analyzing..." : "✨ Analyze with AI"}
        </button>
      </div>
    </div>
  );
}
