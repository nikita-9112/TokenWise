
import { pool } from "../config/db.js";

export async function getActiveModels() {
  const result = await pool.query(
    `SELECT
      id,
      provider_id,
      display_name
    FROM model_catalogue
    WHERE is_active = TRUE
    ORDER BY provider_id, display_name`
  );

  return result.rows;
}
