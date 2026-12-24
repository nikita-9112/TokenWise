import { describe, it, expect } from "vitest";
import Groq from "groq-sdk";
import { isDefiniteGroqApiRejection } from "./intake.service.js";

describe("isDefiniteGroqApiRejection", () => {
  it.each([400, 401, 403, 404, 413, 422])(
    "should classify status %i as a definite rejection",
    (status) => {
      const error = new Groq.APIError(
        status,
        { error: { message: "Request rejected" } },
        "Request rejected",
        new Headers()
      );

      expect(isDefiniteGroqApiRejection(error)).toBe(true);
    }
  );

  it.each([408, 429, 500, 503])(
    "should classify status %i as an uncertain failure",
    (status) => {
      const error = new Groq.APIError(
        status,
        { error: { message: "Request failed" } },
        "Request failed",
        new Headers()
      );

      expect(isDefiniteGroqApiRejection(error)).toBe(false);
    }
  );

  it("should reject non-Groq errors as uncertain", () => {
    expect(
      isDefiniteGroqApiRejection(new Error("Network failure"))
    ).toBe(false);
  });
});