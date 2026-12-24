import { z } from "zod";

export const intakeRequestSchema = z.object({
  description: z
    .string()
    .trim()
    .min(10, "Please provide a more detailed workload description")
    .max(2000, "Description cannot exceed 2000 characters"),
});

// here null means = no information provided to ai

export const aiIntakeResultSchema = z.object({
  workloads: z.array(
    z.object({
      providerId: z.string().nullable(),
      modelId: z.string().nullable(),
      mentionedModelName: z.string().nullable(),

      requestsPerMonth: z.number().int().nonnegative().nullable(),
      averageInputTokens: z.number().int().nonnegative().nullable(),
      averageOutputTokens: z.number().int().nonnegative().nullable(),

      taskType: z.enum([
        "chat",
        "classification_extraction",
        "summarisation",
        "code_generation",
        "rag_qa",
        "agentic",
      ]).nullable(),

      qualityRequirement: z.enum([
        "must_stay_frontier",
        "good_enough",
        "cheapest_that_works",
      ]).nullable(),

      repeatedPrefixShare: z.number().min(0).max(100).nullable(),
      batchEligibleShare: z.number().min(0).max(100).nullable(),

    })
  ).min(1).max(20),

  missingInformation: z.array(z.string()),
});

export type IntakeRequest = z.infer<typeof intakeRequestSchema>;