import { describe, it, expect, vi, afterEach } from "vitest";
import { isAllowed, clearRobotsCache } from "@sdk-e/crawler/robots/robots.ts";

describe("robots cache", () => {
  afterEach(() => {
    clearRobotsCache();
    vi.restoreAllMocks();
  });

  it("allows when respectRobots is false", async () => {
    const allowed = await isAllowed("https://example.com/any", false);
    expect(allowed).toBe(true);
  });

  it("caches robots.txt result", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("User-agent: *\nAllow: /", { status: 200 }));

    await isAllowed("https://example.com/page", true, 0);
    await isAllowed("https://example.com/other", true, 0);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("allows when robots.txt fetch fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("fail"));

    const allowed = await isAllowed("https://example.com/page", true, 0);
    expect(allowed).toBe(true);
  });
});
