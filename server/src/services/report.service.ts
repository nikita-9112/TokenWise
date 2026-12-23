import { randomBytes } from "node:crypto";
import { pool } from "../config/db.js";
import type { CreateReportInput } from "../utils/workload.schema.js";

export async function createReport(input: CreateReportInput, resultSnapshot: unknown) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Verify that every selected model belongs to its provider.
    for (const workload of input.workloads) {
      const modelResult = await client.query(
        `SELECT id
        FROM model_catalogue
        WHERE id = $1
          AND provider_id = $2
          AND is_active = TRUE`,
        [workload.modelId, workload.providerId]
      );

      if (modelResult.rowCount === 0) {
        const error = new Error(
          `Invalid or inactive model: ${workload.modelId}`
        ) as Error & { statusCode?: number };

        error.statusCode = 400;
        throw error;
      }
    }

    // Generate a unique public ID for sharing the report.
    const publicId = randomBytes(16).toString("hex");


    // Create the report.
    const reportResult = await client.query(
      `INSERT INTO reports (
        public_id,
        currency,
        input_snapshot,
        result_snapshot,
        status,
        is_public
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, public_id, status, created_at`,
      [
        publicId,
        input.currency,
        JSON.stringify(input),
        JSON.stringify(resultSnapshot),
        "draft",
        true
      ]
    );

    const report = reportResult.rows[0];

    // Insert each workload line.
    for (const workload of input.workloads) {
      await client.query(
        `INSERT INTO workload_lines (
          report_id,
          provider_id,
          model_id,
          requests_per_month,
          avg_input_tokens,
          avg_output_tokens,
          task_type,
          quality_requirement,
          repeated_prefix_share,
          batch_eligible_share
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          report.id,
          workload.providerId,
          workload.modelId,
          workload.requestsPerMonth,
          workload.averageInputTokens,
          workload.averageOutputTokens,
          workload.taskType,
          workload.qualityRequirement,
          workload.repeatedPrefixShare,
          workload.batchEligibleShare,
        ]
      );
    }

    await client.query("COMMIT");

    return {
      id: report.id,
      publicId: report.public_id,
      status: report.status,
      createdAt: report.created_at,
      workloadCount: input.workloads.length,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getReportByPublicId(publicId: string) {
  const result = await pool.query(
    `SELECT
      id,
      public_id,
      status,
      currency,
      input_snapshot,
      result_snapshot,
      created_at
    FROM reports
    WHERE public_id = $1 AND is_public = TRUE`,
    [publicId]
  );

  return result.rows[0] ?? null;
}