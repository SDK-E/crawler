import { describe, it, expect } from "vitest";
import { withRetry } from "@sdk-e/crawler/fetch/retry.ts";

describe("withRetry", () => {
  it("returns result on first success", async () => {
    const { result } = await withRetry(() => Promise.resolve(42), 3);
    expect(result).toBe(42);
  });

  it("retries on failure and eventually succeeds", async () => {
    let attempts = 0;
    const { result, retriesUsed } = await withRetry(() => {
      attempts++;
      if (attempts < 3) return Promise.reject(new Error("fail"));
      return Promise.resolve("ok");
    }, 3);
    expect(result).toBe("ok");
    expect(retriesUsed).toBe(2);
    expect(attempts).toBe(3);
  });

  it("throws after max retries", async () => {
    await expect(withRetry(() => Promise.reject(new Error("fail")), 2)).rejects.toThrow("fail");
  });

  it("retries with maxRetries of 0", async () => {
    await expect(withRetry(() => Promise.reject(new Error("fail")), 0)).rejects.toThrow("fail");
  });
});
