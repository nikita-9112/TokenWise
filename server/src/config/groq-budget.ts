export const GROQ_BUDGET = {
  dailyLimitUsd: 1,

  pricing: {
    inputPerMillionTokens: 0.17,
    outputPerMillionTokens: 0.36,
  },

  timezone: "Asia/Kolkata",

  maxPromptTokens: 12000,
  maxCompletionTokens: 2048,

  reservationSafetyMarginTokens: 512,
} as const;