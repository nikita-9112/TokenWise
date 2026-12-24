import { describe, it, expect, vi, beforeEach } from "vitest";
import { pool } from "../config/db.js";

import {
  getIndiaCurrentDate,
  calculateGroqCost,
  calculateMaximumReservation,
  reserveGroqBudget,
  settleGroqUsage,
  releaseGroqBudget,
  markGroqUsageUnresolved,
  getGroqDailyUsage,
} from "./groq-budget.service.js";

vi.mock("../config/db.js", () => ({
  pool: {
    query: vi.fn(),
  },
}));

describe("Groq Budget Service", () => {
  describe("getIndiaCurrentDate", () => {
    it("should return date in YYYY-MM-DD format", () => {
      const date = getIndiaCurrentDate();

      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe("calculateGroqCost", () => {
    it("should calculate input and output token costs correctly", () => {
      const cost = calculateGroqCost(1_000_000, 1_000_000);

      expect(cost).toBe(0.53);
    });

    it("should return zero when token usage is zero", () => {
      const cost = calculateGroqCost(0, 0);

      expect(cost).toBe(0);
    });

    it("should calculate small token usage correctly", () => {
      const cost = calculateGroqCost(1000, 1000);

      expect(cost).toBe(0.00053);
    });
  });

  describe("calculateMaximumReservation", () => {
    it("should include prompt safety margin and maximum completion tokens", () => {
      const reservation = calculateMaximumReservation();

      expect(reservation).toBe(0.00286432);
    });
  });
});

describe("Groq Budget Database Operations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should reserve budget when sufficient budget is available", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rowCount: 1,
      rows: [{ usage_date: "2026-12-24" }],
    } as never);

    const result = await reserveGroqBudget();

    expect(result.reservation).toBe(calculateMaximumReservation());
    expect(pool.query).toHaveBeenCalledOnce();
  });

  it("should reject reservation when daily budget is exhausted", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rowCount: 0,
      rows: [],
    } as never);

    await expect(reserveGroqBudget()).rejects.toMatchObject({
      statusCode: 429,
    });
  });

  it("should settle successful Groq usage", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rowCount: 1,
      rows: [],
    } as never);

    const result = await settleGroqUsage(
      "2026-12-24",
      0.01,
      1000,
      1000
    );

    expect(result.actualCost).toBe(0.00053);
    expect(pool.query).toHaveBeenCalledOnce();
  });

  it("should release reservation after a definite failure", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rowCount: 1,
      rows: [],
    } as never);

    await expect(
      releaseGroqBudget("2026-12-24", 0.01)
    ).resolves.toBeUndefined();

    expect(pool.query).toHaveBeenCalledOnce();
  });

  it("should move reservation into unresolved cost", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rowCount: 1,
      rows: [],
    } as never);

    await expect(
      markGroqUsageUnresolved("2026-12-24", 0.01)
    ).resolves.toBeUndefined();

    expect(pool.query).toHaveBeenCalledOnce();
  });

  it("should return zero usage when no database row exists", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rowCount: 0,
      rows: [],
    } as never);

    const result = await getGroqDailyUsage();

    expect(result.actualCostUsd).toBe(0);
    expect(result.reservedCostUsd).toBe(0);
    expect(result.unresolvedCostUsd).toBe(0);
    expect(result.totalUsedBudgetUsd).toBe(0);
    expect(result.remainingBudgetUsd).toBe(1);
  });
});