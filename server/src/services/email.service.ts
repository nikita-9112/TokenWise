
import { Resend } from "resend";
import { env } from "../config/env.js";

const resend = new Resend(env.RESEND_API_KEY);

interface SendReportEmailInput {
  email: string;
  publicId: string;
}

export async function sendReportLinkEmail(
  input: SendReportEmailInput
) {
  const reportUrl = `${env.FRONTEND_URL.replace(/\/$/, "")}/reports/${input.publicId}`;

  const { data, error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: input.email,
    subject: "Your TokenWise AI Cost Report is Ready",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; color: #1e293b;">
        <h1 style="color: #059669;">TokenWise</h1>

        <h2>Your AI Cost Report is Ready!</h2>

        <p>
          Thank you for using TokenWise. Your AI workload cost analysis
          has been generated successfully.
        </p>

        <p>
          You can view your report using the button below.
        </p>

        <a
          href="${reportUrl}"
          style="display: inline-block; background: #059669; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold;"
        >
          View Your Report
        </a>

        <p style="margin-top: 24px; font-size: 13px; color: #64748b;">
          If the button does not work, copy and paste this link into your browser:
        </p>

        <p style="font-size: 13px; word-break: break-all;">
          ${reportUrl}
        </p>

        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />

        <p style="font-size: 12px; color: #94a3b8;">
          This is an automated transactional email from TokenWise.
        </p>
      </div>
    `,
    text: `
Your TokenWise AI Cost Report is Ready!

Thank you for using TokenWise.

View your report here:
${reportUrl}

This is an automated transactional email from TokenWise.
    `,
  });

  if (error) {
    throw new Error(`Failed to send report email: ${error.message}`);
  }

  return {
    emailId: data?.id,
    reportUrl,
  };
}
