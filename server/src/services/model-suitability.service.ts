
import { pool } from "../config/db.js";
import type { TaskType } from "../types/cost-engine.types.js";

export interface ModelSuitabilityCandidate {
  modelId: string;
  providerId: string;
  displayName: string;
  taskType: TaskType;
  suitabilityStatus: "provisional";

  provisionalQualityFit:
    | "frontier_candidate"
    | "balanced_candidate"
    | "cost_efficient_candidate"
    | "insufficient_evidence";

  evidenceType:
    | "official_documentation"
    | "public_benchmark"
    | "community_feedback";
  rationale: string;
  evidenceUrl: string;
  isExperimentallyValidated: boolean;
}

export async function getSuitableModels(
  taskType: TaskType
): Promise<ModelSuitabilityCandidate[]> {
  const result = await pool.query(
    `SELECT
       ms.model_id,
       mc.provider_id,
       mc.display_name,
       ms.task_type,
       ms.suitability_status,
       ms.provisional_quality_fit,
       ms.evidence_type,
       ms.rationale,
       ms.evidence_url,
       ms.is_experimentally_validated
     FROM model_suitability ms
     INNER JOIN model_catalogue mc
       ON mc.id = ms.model_id
     WHERE ms.task_type = $1
       AND mc.is_active = TRUE
     ORDER BY mc.provider_id, mc.display_name`,
    [taskType]
  );

  return result.rows.map((row) => ({
    modelId: row.model_id,
    providerId: row.provider_id,
    displayName: row.display_name,
    taskType: row.task_type,
    suitabilityStatus: row.suitability_status,
    provisionalQualityFit: row.provisional_quality_fit,
    evidenceType: row.evidence_type,
    rationale: row.rationale,
    evidenceUrl: row.evidence_url,
    isExperimentallyValidated: row.is_experimentally_validated,
  }));
}
