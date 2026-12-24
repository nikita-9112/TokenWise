
import { pool } from "../config/db.js";

export interface CreateLeadInput {
  publicId: string;
  email: string;
  companyName?: string;
  role?: string;
  monthlySpendBand?: string;
  consentToContact: boolean;
}


export async function createLead(input: CreateLeadInput) {
  try {
    const result = await pool.query(
      `INSERT INTO leads (
        report_id,
        email,
        company_name,
        role,
        monthly_spend_band,
        consent_to_contact,
        consented_at
      )
      SELECT
        r.id,
        $2,
        $3,
        $4,
        $5,
        $6,
        CASE WHEN $6 = TRUE THEN NOW() ELSE NULL END
      FROM reports r
      WHERE r.public_id = $1
        AND r.is_public = TRUE
      RETURNING id, email, created_at`,
      [
        input.publicId,
        input.email,
        input.companyName ?? null,
        input.role ?? null,
        input.monthlySpendBand ?? null,
        input.consentToContact,
      ]
    );

    return result.rows[0] ?? null;
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      const duplicateError = new Error(
        "You have already submitted your details for this report."
      ) as Error & { statusCode?: number };

      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    throw error;
  }
}



export async function findLeadByPublicIdAndEmail(
  publicId: string,
  email: string
) {
  const result = await pool.query(
    `SELECT
       l.id,
       l.email,
       l.created_at
     FROM leads l
     INNER JOIN reports r
       ON r.id = l.report_id
     WHERE r.public_id = $1
       AND r.is_public = TRUE
       AND LOWER(TRIM(l.email)) = LOWER(TRIM($2))
     LIMIT 1`,
    [publicId, email]
  );

  return result.rows[0] ?? null;
}
