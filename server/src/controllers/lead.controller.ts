
import type { Request, Response, NextFunction } from "express";
import {
  createLead,
  findLeadByPublicIdAndEmail,
} from "../services/lead.service.js";
import { sendReportLinkEmail } from "../services/email.service.js";
import { sendSuccess } from "../utils/response.util.js";
import type {
  CreateLeadRequest,
  ResendLeadEmailRequest,
} from "../utils/lead.schema.js";

export async function createLeadController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.body as CreateLeadRequest;

    const lead = await createLead(input);

    if (!lead) {
      const error = new Error("Report not found or unavailable") as Error & {
        statusCode?: number;
      };

      error.statusCode = 404;
      throw error;
    }

    let emailSent = false;

    try {
      await sendReportLinkEmail({
        email: input.email,
        publicId: input.publicId,
      });

      emailSent = true;
    } catch (error) {
      console.error(
        "Report email delivery failed:",
        error instanceof Error ? error.message : "Unknown error"
      );
    }

    return sendSuccess(
      res,
      emailSent
        ? "Lead submitted and report email sent successfully"
        : "Lead submitted successfully, but report email could not be sent",
      {
        lead,
        emailSent,
      },
      201
    );
  } catch (error) {
    next(error);
  }
}

export async function resendLeadEmailController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.body as ResendLeadEmailRequest;

    const lead = await findLeadByPublicIdAndEmail(
      input.publicId,
      input.email
    );

    if (!lead) {
      const error = new Error(
        "No matching lead found for this report and email."
      ) as Error & { statusCode?: number };

      error.statusCode = 404;
      throw error;
    }

    try {
      await sendReportLinkEmail({
        email: lead.email,
        publicId: input.publicId,
      });
    } catch (error) {
      console.error(
        "Report email resend failed:",
        error instanceof Error ? error.message : "Unknown error"
      );

      const resendError = new Error(
        "Unable to resend the report email. Please try again later."
      ) as Error & { statusCode?: number };

      resendError.statusCode = 502;
      throw resendError;
    }

    return sendSuccess(
      res,
      "Report email resent successfully",
      { emailSent: true },
      200
    );
  } catch (error) {
    next(error);
  }
}
