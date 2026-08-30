import { describe, it, expect, beforeEach } from "vitest";
import { rateLimit, resetRateLimits } from "@sdk-e/crawler/fetch/rate-limiter.ts";

describe("rateLimit", () => {
  beforeEach(() => {
    resetRateLimits();
  });

  it("resolves immediately on first call", async () => {
    await expect(rateLimit("example.com", 1000)).resolves.toBeUndefined();
  });

  it("throttles subsequent calls", async () => {
    await rateLimit("example.com", 100);
    const start = Date.now();
    await rateLimit("example.com", 100);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(80);
  });

  it("uses separate buckets per hostname", async () => {
    await rateLimit("host-a.com", 100);
    await rateLimit("host-b.com", 100);
    const start = Date.now();
    await rateLimit("host-a.com", 100);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(80);
  });

  it("resolves immediately after enough time passes", async () => {
    await rateLimit("example.com", 50);
    await new Promise((r) => setTimeout(r, 60));
    const start = Date.now();
    await rateLimit("example.com", 50);
    expect(Date.now() - start).toBeLessThan(20);
  });
});
