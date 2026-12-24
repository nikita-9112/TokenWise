
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(5000),

  DATABASE_URL: z
    .string()
    .min(1, "DATABASE_URL is required"),

  GROQ_API_KEY: z
    .string()
    .min(1, "GROQ_API_KEY is required"),

  GROQ_MODEL: z.string().min(1).default("openai/gpt-oss-20b"),

  RESEND_API_KEY: z
    .string()
    .min(1, "RESEND_API_KEY is required"),

  RESEND_FROM_EMAIL: z
    .string()
    .email()
    .default("onboarding@resend.dev"),

  FRONTEND_URL: z
    .string()
    .url("FRONTEND_URL must be a valid URL"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment configuration:");
  console.error(parsedEnv.error.flatten().fieldErrors);

  process.exit(1);
}

export const env = parsedEnv.data;
