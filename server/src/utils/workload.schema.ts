
import { z } from "zod";

const taskTypes = [
  "chat",
  "classification_extraction",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic",
] as const;

const qualityRequirements = [
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
] as const;

export const workloadLineSchema = z.object({
  providerId: z.string().trim().min(1),
  modelId: z.string().trim().min(1),

  requestsPerMonth: z.number().int().nonnegative().safe(),
  averageInputTokens: z.number().int().nonnegative().safe(),
  averageOutputTokens: z.number().int().nonnegative().safe(),

  taskType: z.enum(taskTypes),

  qualityRequirement: z.enum(qualityRequirements),

  repeatedPrefixShare: z.number().min(0).max(100),
  batchEligibleShare: z.number().min(0).max(100),
});

export const createReportSchema = z.object({
  currency: z.literal("USD").default("USD"),

  workloads: z
    .array(workloadLineSchema)
    .min(1, "At least one workload is required")
    .max(20, "Maximum 20 workloads are allowed"),
});

export type CreateReportInput = z.infer<typeof createReportSchema>;
export type WorkloadLineInput = z.infer<typeof workloadLineSchema>;
