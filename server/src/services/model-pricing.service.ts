
import { Decimal } from "decimal.js";
import { pool } from "../config/db.js";
import type { ModelPricing } from "../types/cost-engine.types.js";

export async function getModelPricing(
  modelIds: string[]
): Promise<ModelPricing[]> {
  if (modelIds.length === 0) {
    return [];
  }

  const result = await pool.query(
    `SELECT DISTINCT ON (mp.model_id)
       mp.model_id,
       mc.provider_id,
       mc.display_name,
       mp.input_price_per_million,
       mp.output_price_per_million,
       mp.cached_input_price_per_million,
       mp.batch_input_price_per_million,
       mp.batch_output_price_per_million
     FROM model_prices mp
     INNER JOIN model_catalogue mc
       ON mc.id = mp.model_id
     WHERE mp.model_id = ANY($1::text[])
       AND mc.is_active = TRUE
       AND mp.currency = 'USD'
       AND mp.effective_from <= CURRENT_DATE
       AND (
         mp.effective_to IS NULL
         OR mp.effective_to >= CURRENT_DATE
       )
     ORDER BY mp.model_id, mp.effective_from DESC, mp.checked_at DESC`,
    [modelIds]
  );

  return result.rows.map((row) => ({
    modelId: row.model_id,
    providerId: row.provider_id,
    displayName: row.display_name,
    inputPricePerMillion: new Decimal(row.input_price_per_million),
    outputPricePerMillion: new Decimal(row.output_price_per_million),
    ...(row.cached_input_price_per_million !== null
      ? {
          cachedInputPricePerMillion: new Decimal(
            row.cached_input_price_per_million
          ),
        }
      : {}),
    ...(row.batch_input_price_per_million !== null
      ? {
          batchInputPricePerMillion: new Decimal(
            row.batch_input_price_per_million
          ),
        }
      : {}),
    ...(row.batch_output_price_per_million !== null
      ? {
          batchOutputPricePerMillion: new Decimal(
            row.batch_output_price_per_million
          ),
        }
      : {}),
  }));
}
