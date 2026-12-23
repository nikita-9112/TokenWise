import { useEffect, useState } from "react";
import { fetchModels } from "../services/model.service";
import type { Model } from "../services/model.service";
import type {
  TaskType,
  QualityRequirement,
} from "../types/workload";
import type { WorkloadInput } from "../types/workload";



function WorkloadPage() {
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedModel, setSelectedModel] = useState("");

  const [requestsPerMonth, setRequestsPerMonth] = useState(10000);
const [averageInputTokens, setAverageInputTokens] = useState(1000);
const [averageOutputTokens, setAverageOutputTokens] = useState(500);
const [repeatedPrefixShare, setRepeatedPrefixShare] = useState(0);
const [batchEligibleShare, setBatchEligibleShare] = useState(0);

const [workloads, setWorkloads] = useState<WorkloadInput[]>([]);
const [formError, setFormError] = useState("");

const [taskType, setTaskType] = useState<TaskType>("chat");

const [qualityRequirement, setQualityRequirement] =
  useState<QualityRequirement>("good_enough");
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

  useEffect(() => {
    const savedWorkloads = localStorage.getItem("tokenwise-workloads");
  
    if (savedWorkloads) {
      try {
        setWorkloads(JSON.parse(savedWorkloads));
      } catch {
        localStorage.removeItem("tokenwise-workloads");
      }
    }
  }, []);

  if (loading) {
    return <p>Loading models...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const providers = Array.from(
    new Map(
      models.map((model) => [
        model.provider_id,
        model.provider_id,
      ])
    ).values()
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
  
    if (workloads.length >= 20) {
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
  
    setWorkloads((prev) => [...prev, newWorkload]);
    setFormError("");
  }

  function handleRemoveWorkload(index: number) {
    setWorkloads((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <main>
      <h1>TokenWise</h1>
      <p>Optimize your AI model spending.</p>
      <div>
        {providers.map((pro) =>(
          <h1>{pro}</h1>
        ))}
      </div>

      <label htmlFor="provider">Select Provider</label>

      <select
        id="provider"
        value={selectedProvider}
        onChange={(e) => {
          setSelectedProvider(e.target.value);
          setSelectedModel("");
        }}
      >
        <option value="">Choose a provider</option>

        {providers.map((provider) => (
          <option key={provider} value={provider}>
            {provider}
          </option>
        ))}
      </select>

      <label htmlFor="model">Select Model</label>

      <select
        id="model"
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
        disabled={!selectedProvider}
      >
        <option value="">Choose a model</option>

        {filteredModels.map((model) => (
          <option key={model.id} value={model.id}>
            {model.display_name}
          </option>
        ))}
      </select>

      <div>
        <label>Requests per month</label>
        <input
          type="number"
          min="1"
          value={requestsPerMonth}
          onChange={(e) => setRequestsPerMonth(Number(e.target.value))}
        />
      </div>

      <div>
        <label>Average input tokens</label>
        <input
          type="number"
          min="0"
          value={averageInputTokens}
          onChange={(e) => setAverageInputTokens(Number(e.target.value))}
        />
      </div>

      <div>
        <label>Average output tokens</label>
        <input
          type="number"
          min="0"
          value={averageOutputTokens}
          onChange={(e) => setAverageOutputTokens(Number(e.target.value))}
        />
      </div>

      <div>
        <label>Repeated prefix share (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          value={repeatedPrefixShare}
          onChange={(e) => setRepeatedPrefixShare(Number(e.target.value))}
        />
      </div>

      <div>
        <label>Batch eligible share (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          value={batchEligibleShare}
          onChange={(e) => setBatchEligibleShare(Number(e.target.value))}
        />
      </div>

      <div>
      <label>Task Type</label>
      <select
        value={taskType}
        onChange={(e) => setTaskType(e.target.value as TaskType)}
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
      <label>Quality Requirement</label>
      <select
        value={qualityRequirement}
        onChange={(e) =>
          setQualityRequirement(e.target.value as QualityRequirement)
        }
      >
        <option value="must_stay_frontier">Must stay frontier</option>
        <option value="good_enough">Good enough</option>
        <option value="cheapest_that_works">Cheapest that works</option>
      </select>
    </div>

    {formError && <p style={{ color: "red" }}>{formError}</p>}

    <button type="button" onClick={handleAddWorkload}>
      Add Workload
    </button>

    <section>
      <h2>Added Workloads ({workloads.length}/20)</h2>

      {workloads.map((workload, index) => (
        <div key={index}>
          <h3>Workload {index + 1}</h3>
          <p>Provider: {workload.providerId}</p>
          <p>Model: {workload.modelId}</p>
          <p>Requests/month: {workload.requestsPerMonth}</p>
          <p>Task: {workload.taskType}</p>
          <p>Quality: {workload.qualityRequirement}</p>

          <button
            type="button"
            onClick={() => handleRemoveWorkload(index)}
            >
            Remove
            </button>
        </div>


      ))}
    </section>
    
  
    </main>
  );
}

export default WorkloadPage;