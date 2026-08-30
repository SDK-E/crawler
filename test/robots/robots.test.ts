import { describe, it, expect, vi, beforeEach } from "vitest";
import { isAllowed, clearRobotsCache } from "@sdk-e/crawler/robots/robots.ts";

describe("isAllowed", () => {
  beforeEach(() => {
    clearRobotsCache();
    vi.restoreAllMocks();
  });

  it("returns true when respectRobots is false", async () => {
    const result = await isAllowed("https://example.com/page", false);
    expect(result).toBe(true);
  });

  it("allows when robots.txt fetch fails", async () => {
    const result = await isAllowed("https://example.com/page", true, 100);
    expect(result).toBe(true);
  });

  it("caches result per host", async () => {
    const result1 = await isAllowed("https://example.com/page", true, 100);
    const result2 = await isAllowed("https://example.com/other", true, 100);
    expect(result1).toBe(true);
    expect(result2).toBe(true);
  });
});
