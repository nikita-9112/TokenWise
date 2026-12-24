
import { z } from "zod";

export const createLeadSchema = z.object({
  publicId: z.string().regex(/^[a-f0-9]{32}$/, "Invalid report ID"),

  email: z.string().trim().email("Please enter a valid email").max(254),

  companyName: z.string().trim().max(150).optional(),

  role: z.string().trim().max(100).optional(),

  monthlySpendBand: z
    .enum([
      "under_50",
      "50_500",
      "500_1000",
      "1000_5000",
      "5000_plus",
    ])
    .optional(),

  consentToContact: z.boolean().default(false),
});

export type CreateLeadRequest = z.infer<typeof createLeadSchema>;



export const resendLeadEmailSchema = z.object({
  publicId: z.string().regex(/^[a-f0-9]{32}$/, "Invalid report ID"),

  email: z.string().trim().email("Please enter a valid email").max(254),
});

export type ResendLeadEmailRequest = z.infer<
  typeof resendLeadEmailSchema
>;
