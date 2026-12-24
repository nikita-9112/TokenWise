
import { useEffect, useState } from "react";
import { fetchModels } from "../services/model.service";
import type { Model } from "../services/model.service";
import type { WorkloadInput } from "../types/workload";
import { useNavigate } from "react-router-dom";
import { createReport } from "../services/report.service";

import WorkloadModal from "../components/workload/WorkloadModal";
import WorkloadForm from "../components/workload/WorkloadForm";
import WorkloadList from "../components/workload/WorkloadList";

import AIIntakeForm from "../components/workload/AIIntakeForm";
import AIWorkloadReview from "../components/workload/AIWorkloadReview";
import type { IntakeResult } from "../services/intake.service";

function WorkloadPage() {
  const navigate = useNavigate();
const [isAnalyzing, setIsAnalyzing] = useState(false);
const [analysisError, setAnalysisError] = useState("");
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formResetKey, setFormResetKey] = useState(0);

  const [isAIIntakeOpen, setIsAIIntakeOpen] = useState(false);
  const [isAIReviewOpen, setIsAIReviewOpen] = useState(false);
  const [aiFormResetKey, setAiFormResetKey] = useState(0);
  const [extractedResult, setExtractedResult] =
  useState<IntakeResult | null>(null);


  // Restore previously saved workloads when the page loads.
  const [workloads, setWorkloads] = useState<WorkloadInput[]>(() => {
    try {
      const savedWorkloads = localStorage.getItem("tokenwise-workloads");
      return savedWorkloads ? JSON.parse(savedWorkloads) : [];
    } catch {
      return [];
    }
  });

  // Fetch available models from the backend.
  useEffect(() => {
    async function loadModels() {
      try {
        const data = await fetchModels();
        setModels(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load models"
        );
      } finally {
        setLoading(false);
      }
    }

    loadModels();
  }, []);

  // Automatically save workloads whenever they change.
  useEffect(() => {
    localStorage.setItem(
      "tokenwise-workloads",
      JSON.stringify(workloads)
    );
  }, [workloads]);

  function handleAddWorkload(workload: WorkloadInput) {
    setWorkloads((prev) => [...prev, workload]);
    setFormResetKey((prev) => prev + 1);
  }
  function handleRemoveWorkload(index: number) {
    setWorkloads((prev) => prev.filter((_, i) => i !== index));
  }
  function handleAIExtract(result: IntakeResult) {
    setExtractedResult(result);
    setIsAIIntakeOpen(false);
    setIsAIReviewOpen(true);
  }
  
  function handleAddAIWorkloads(newWorkloads: WorkloadInput[]) {
    setWorkloads((prev) => [...prev, ...newWorkloads]);
    setFormResetKey((prev) => prev + newWorkloads.length);
    setAiFormResetKey((prev) => prev + 1);
    setIsAIReviewOpen(false);
    setExtractedResult(null);
  }

  async function handleAnalyze() {
    if (workloads.length === 0) return;
  
    try {
      setIsAnalyzing(true);
      setAnalysisError("");
  
      const result = await createReport({
        currency: "USD",
        workloads,
      });

      console.log(result);
      console.log(result?.report?.publicId);
  
      navigate(`/reports/${result.report.publicId}`);
    } catch (err) {
      setAnalysisError(
        err instanceof Error ? err.message : "Failed to analyze workloads"
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAF8]">
        <p className="text-sm font-medium text-slate-500">
          Loading TokenWise...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAF8] px-5">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#243B32]">

      {/* Navbar */}
      <header className="border-b border-slate-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-xl font-black text-white">
              T
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight">
                TokenWise
              </h1>
              <p className="text-[9px] font-semibold tracking-[0.2em] text-slate-400">
                AI COST INTELLIGENCE
              </p>
            </div>
          </div>

          <span className="hidden text-xs font-medium text-slate-400 sm:block">
            Smarter AI spending starts here.
          </span>

        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-[#E8F5EC] px-6 py-8 sm:px-10 sm:py-10">

          <div className="relative z-10 max-w-2xl">

            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold tracking-wider text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              AI COST OPTIMIZATION
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Your AI spend,
              <br />
              <span className="text-emerald-700">
                under control.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Compare AI model costs, discover smarter alternatives
              and optimize your monthly spending without compromising
              on quality.
            </p>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
            >
              <span className="text-lg">+</span>
              Add your workload
            </button>
            
            <button
              type="button"
              onClick={() => setIsAIIntakeOpen(true)}
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-white px-6 py-3.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
            >
              <span className="text-lg">✦</span>
              Describe with AI
            </button>


            <p className="mt-3 text-xs text-slate-500">
              Configure up to 20 workloads in one analysis.
            </p>

          </div>

          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-12 -top-16 hidden h-64 w-64 rounded-full border-[35px] border-white/40 sm:block" />

          <div className="pointer-events-none absolute -bottom-24 right-36 hidden h-52 w-52 rounded-full bg-[#CDEAD5]/60 sm:block" />

        </section>

        {/* Features */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-blue-100 bg-[#EAF3FF] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg">
              ◈
            </div>
            <h3 className="mt-4 font-bold text-slate-800">
              Compare models
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Explore costs across 6 AI providers and 17 models.
            </p>
          </div>

          <div className="rounded-xl border border-pink-100 bg-[#FCEEF3] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg">
              ↗
            </div>
            <h3 className="mt-4 font-bold text-slate-800">
              Find savings
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Identify opportunities to reduce your AI expenses.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-[#E8F5EC] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg">
              ✓
            </div>
            <h3 className="mt-4 font-bold text-slate-800">
              Quality-aware
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Discover alternatives based on your quality requirements.
            </p>
          </div>

        </section>

        {/* Workload list */}
        <WorkloadList
          workloads={workloads}
          models={models}
          onRemove={handleRemoveWorkload}
          onAddClick={() => setIsModalOpen(true)}
        />

        {workloads.length > 0 && (
          <div className="mt-8 flex flex-col items-end gap-3">
            {analysisError && (
              <p className="text-sm text-red-600">{analysisError}</p>
            )}

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze Workloads →"}
            </button>
          </div>
        )}
      </main>

      {/* Workload modal */}
      <WorkloadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
       <WorkloadForm
        key={formResetKey}
        models={models}
        existingWorkloadsCount={workloads.length}
        onAddWorkload={handleAddWorkload}
        onClose={() => setIsModalOpen(false)}
      />
      </WorkloadModal>


      {/* AI Intake Modal */}
      <WorkloadModal
        isOpen={isAIIntakeOpen}
        onClose={() => setIsAIIntakeOpen(false)}
      >
        <AIIntakeForm
          key={aiFormResetKey}
          onExtract={handleAIExtract}
          onClose={() => setIsAIIntakeOpen(false)}
        />
      </WorkloadModal>

      {/* AI Review Modal */}
      <WorkloadModal
        isOpen={isAIReviewOpen}
        onClose={() => {
          setIsAIReviewOpen(false);
          setExtractedResult(null);
        }}
      >
        {extractedResult && (
          <AIWorkloadReview
            extractedWorkloads={extractedResult.workloads}
            missingInformation={extractedResult.missingInformation}
            models={models}
            onAddWorkloads={handleAddAIWorkloads}
            onClose={() => {
              setIsAIReviewOpen(false);
              setExtractedResult(null);
            }}
          />
        )}
      </WorkloadModal>


      {/* Footer */}
      <footer className="mt-12 border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-6 text-center sm:px-8">
          <p className="text-xs text-slate-400">
            © 2026 TokenWise. Make every token count.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default WorkloadPage;
